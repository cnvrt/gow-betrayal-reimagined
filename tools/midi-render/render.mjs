import fs from "node:fs";
import path from "node:path";
import {
  audioToWav,
  BasicMIDI,
  SoundBankLoader,
  SpessaSynthProcessor,
  SpessaSynthSequencer,
  wavToAudio,
} from "spessasynth_core";

const SAMPLE_RATE = 44100;
const BUFFER_SIZE = 128;
const TAIL_SEC = 1.5;
const TARGET_PEAK_DBFS = -1.0;

const SF2_PATH = path.resolve(import.meta.dirname, "GeneralUser-GS.sf2");
const MIDI_PATH = path.resolve(
  "c:/Users/Intel/Downloads/GOW/god_of_war/web-game/public/assets/extracted/audio/midi/resource_038.mid"
);
const OUT_WEB_WAV = path.resolve(
  "c:/Users/Intel/Downloads/GOW/god_of_war/web-game/public/assets/extracted/audio/bgm/resource_038_bgm.wav"
);
const OUT_ANALYSIS_WAV = path.resolve(
  "c:/Users/Intel/Downloads/GOW/god_of_war/resource-analysis/extracted/audio/bgm/resource_038_bgm.wav"
);

function verifySf2Header(buf) {
  if (buf.length < 12) {
    throw new Error(`SF2 too small (${buf.length} bytes)`);
  }
  const riff = buf.subarray(0, 4).toString("ascii");
  const sfbk = buf.subarray(8, 12).toString("ascii");
  if (riff !== "RIFF" || sfbk !== "sfbk") {
    throw new Error(`Invalid SF2 header: expected RIFF....sfbk, got ${riff}....${sfbk}`);
  }
}

async function main() {
  const sfBuf = fs.readFileSync(SF2_PATH);
  verifySf2Header(sfBuf);

  const midBuf = fs.readFileSync(MIDI_PATH);
  const midi = BasicMIDI.fromArrayBuffer(
    midBuf.buffer.slice(midBuf.byteOffset, midBuf.byteOffset + midBuf.byteLength)
  );
  const soundBank = SoundBankLoader.fromArrayBuffer(
    sfBuf.buffer.slice(sfBuf.byteOffset, sfBuf.byteOffset + sfBuf.byteLength)
  );

  console.log("[render] MIDI loaded:", {
    format: midi.format,
    ppqn: midi.timeDivision,
    durationSec: midi.duration,
    tempoChanges: midi.tempoChanges,
  });

  const synth = new SpessaSynthProcessor(SAMPLE_RATE, {
    eventsEnabled: false,
  });
  synth.soundBankManager.addSoundBank(soundBank, "main");
  await synth.ready;
  synth.setSystemParameter("autoAllocateVoices", true);

  const seq = new SpessaSynthSequencer(synth);
  seq.skipToFirstNoteOn = false;
  seq.loadNewSongList([midi]);
  seq.loopCount = 0;
  seq.play();

  const exactFrames = Math.round(SAMPLE_RATE * midi.duration);
  const tailFrames = Math.round(SAMPLE_RATE * TAIL_SEC);
  const totalFrames = exactFrames + tailFrames;

  const rawL = new Float32Array(totalFrames);
  const rawR = new Float32Array(totalFrames);

  let filled = 0;
  while (filled < totalFrames) {
    seq.processTick();
    const count = Math.min(BUFFER_SIZE, totalFrames - filled);
    synth.process(rawL, rawR, filled, count);
    filled += count;
  }

  // Copy exact MIDI length region and wrap/fold the ~1.5 s release tail onto the start
  // so that looping from exactFrames - 1 -> 0 has continuous reverb/release decay.
  const outL = new Float32Array(exactFrames);
  const outR = new Float32Array(exactFrames);
  outL.set(rawL.subarray(0, exactFrames));
  outR.set(rawR.subarray(0, exactFrames));

  const fadeOutFrames = Math.round(0.15 * SAMPLE_RATE);
  const fadeStart = Math.max(0, tailFrames - fadeOutFrames);
  for (let i = 0; i < tailFrames && i < exactFrames; i++) {
    let gain = 1.0;
    if (i >= fadeStart) {
      const t = (i - fadeStart) / Math.max(1, tailFrames - fadeStart);
      gain = 0.5 * (1.0 + Math.cos(Math.PI * t));
    }
    outL[i] += rawL[exactFrames + i] * gain;
    outR[i] += rawR[exactFrames + i] * gain;
  }

  // Normalize peak to -1.0 dBFS
  let rawPeak = 0;
  for (let i = 0; i < exactFrames; i++) {
    const aL = Math.abs(outL[i]);
    const aR = Math.abs(outR[i]);
    if (aL > rawPeak) rawPeak = aL;
    if (aR > rawPeak) rawPeak = aR;
  }
  if (rawPeak <= 1e-6) {
    throw new Error(`Rendered audio is effectively silent (peak=${rawPeak})`);
  }

  const targetPeak = Math.pow(10, TARGET_PEAK_DBFS / 20);
  const normScale = targetPeak / rawPeak;
  let sumSq = 0;
  let normPeak = 0;
  for (let i = 0; i < exactFrames; i++) {
    const l = outL[i] * normScale;
    const r = outR[i] * normScale;
    outL[i] = l;
    outR[i] = r;
    const a = Math.max(Math.abs(l), Math.abs(r));
    if (a > normPeak) normPeak = a;
    sumSq += 0.5 * (l * l + r * r);
  }

  const rms = Math.sqrt(sumSq / exactFrames);
  const peakDbfs = 20 * Math.log10(normPeak);
  const rmsDbfs = 20 * Math.log10(rms);

  const wavBuffer = audioToWav([outL, outR], SAMPLE_RATE, {
    normalizeAudio: false,
  });
  const wavBytes = new Uint8Array(wavBuffer);

  for (const outPath of [OUT_WEB_WAV, OUT_ANALYSIS_WAV]) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, wavBytes);
  }

  // Round-trip read verification
  const readBack = fs.readFileSync(OUT_WEB_WAV);
  const decoded = wavToAudio(
    readBack.buffer.slice(readBack.byteOffset, readBack.byteOffset + readBack.byteLength)
  );
  let int16Max = 0;
  for (let off = 44; off + 1 < readBack.length; off += 2) {
    const s = Math.abs(readBack.readInt16LE(off));
    if (s > int16Max) int16Max = s;
  }

  console.log("[render] Complete:", {
    sf2Bytes: sfBuf.length,
    wavBytes: readBack.length,
    sampleRate: decoded.sampleRate,
    channels: decoded.audioData.length,
    frames: decoded.audioData[0].length,
    durationSec: Number((decoded.audioData[0].length / decoded.sampleRate).toFixed(6)),
    rawPeak: Number(rawPeak.toFixed(6)),
    normScale: Number(normScale.toFixed(6)),
    peakFloat: Number(normPeak.toFixed(6)),
    peakDbfs: Number(peakDbfs.toFixed(3)),
    rmsDbfs: Number(rmsDbfs.toFixed(3)),
    int16Max,
    seamSampleEnd: Number(outL[exactFrames - 1].toFixed(5)),
    seamSampleStart: Number(outL[0].toFixed(5)),
    outputs: [OUT_WEB_WAV, OUT_ANALYSIS_WAV],
  });
}

main().catch((err) => {
  console.error("[render] FAILED:", err);
  process.exit(1);
});
