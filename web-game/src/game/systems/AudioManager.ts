import { AssetRegistry } from "./AssetRegistry";

export interface SoundSlot {
  resId: number;
  slug: string;
  loopCount: number;
  priority: number;
  buffer: AudioBuffer | null;
}

export interface MidiNoteEvent {
  timeSec: number;
  durationSec: number;
  midiNote: number;
  velocity: number;
  channel: number;
  program: number;
  channelVolume: number;
}

export interface AudioRuntimeStats {
  contextState: string;
  buffersLoaded: number;
  midiLoaded: boolean;
  midiTotalNotes: number;
  midiDurationSec: number;
  bgmPlaying: boolean;
  bgmCurrentTimeSec: number;
  bgmNotesTriggered: number;
  bgmLoopCount: number;
  sfxPlayCounts: Record<string, number>;
  resIdPlayCounts: Record<number, number>;
}

/**
 * Authentic Audio Manager implementing `d.java` audio pipeline:
 * - Pre-rendered GeneralUser GS SoundFont WAV BGM for Menu/Title (`resource_038_bgm.wav`)
 * - Authentic SMF Type 1 MIDI Parser for telemetry & fallback synth (`resource_038.mid` / `1063_music_00_title_theme.mid`)
 * - Web Audio PCM buffer player for SFX (`1054`..`1062`, `1064`)
 * - Live audio telemetry via `getStats()` and `(window as any).__GOW_AUDIO_STATS__`
 */
export class AudioManager {
  private static instance: AudioManager | null = null;
  private static readonly SOUND_ENABLED_KEY = "gow_sound_enabled";

  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private soundSlots: Map<number, SoundSlot> = new Map();
  private activeSources: Map<number, AudioBufferSourceNode> = new Map();
  private slotTokens: Map<number, number> = new Map();
  private globalAudioGeneration: number = 0;
  private unlockListenersInstalled: boolean = false;
  private initPromise: Promise<void> | null = null;

  public isMuted: boolean = false;
  public masterVolume: number = 0.8;
  public isInitialized: boolean = false;

  // Pre-rendered BGM buffer & playback nodes (Slot 0)
  private bgmBuffer: AudioBuffer | null = null;
  private bgmBufferSource: AudioBufferSourceNode | null = null;
  private bgmGainNode: GainNode | null = null;
  private bgmTelemetryTimer: ReturnType<typeof setInterval> | null = null;

  // MIDI state & parsed notes (retained for telemetry and oscillator fallback)
  private parsedMidiNotes: MidiNoteEvent[] = [];
  private midiTotalDurationSec: number = 0;
  private isMidiLoaded: boolean = false;

  // BGM Sequencer state
  private isBgmPlaying: boolean = false;
  private bgmStartTime: number = 0;
  private bgmCurrentTimeSec: number = 0;
  private bgmNotesTriggered: number = 0;
  private bgmLoopCount: number = 0;
  private bgmScheduledIndex: number = 0;
  private bgmSchedulerTimer: ReturnType<typeof setInterval> | null = null;
  private activeBgmMidiNodes: Set<{ stop: () => void; disconnect: () => void }> = new Set();

  // Telemetry play counts
  private sfxPlayCounts: Record<string, number> = {
    cursor: 0,
    confirm: 0,
    slash1: 0,
    slash2: 0,
    impact: 0,
    hit: 0,
    grunt: 0,
    enemy_death: 0,
    orb: 0,
    fanfare: 0,
    horn: 0,
  };

  private resIdPlayCounts: Record<number, number> = {
    1054: 0,
    1055: 0,
    1056: 0,
    1057: 0,
    1058: 0,
    1059: 0,
    1060: 0,
    1061: 0,
    1062: 0,
    1063: 0,
    1064: 0,
  };

  public static get(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public static getInstance(): AudioManager {
    return AudioManager.get();
  }

  constructor() {
    this.loadSoundPreference();
    this.initSlots();
    this.updateGlobalTelemetry();
  }

  private loadSoundPreference(): void {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem(AudioManager.SOUND_ENABLED_KEY);
      if (stored === "0") {
        this.isMuted = true;
      } else if (stored === "1") {
        this.isMuted = false;
      }
    } catch {
      // Ignore storage access errors
    }
  }

  private initSlots(): void {
    // Exact slots from e.java line 1482-1484 (iR.a(slot, resId, loops, priority)):
    // Slot 0: Title theme 1063
    this.soundSlots.set(0, {
      resId: 1063,
      slug: "music_00_title_theme",
      loopCount: -1,
      priority: 0,
      buffer: null,
    });
    // Slot 1: Level intro horn 1064
    this.soundSlots.set(1, {
      resId: 1064,
      slug: "sfx_10_level_intro_horn",
      loopCount: 1,
      priority: 0,
      buffer: null,
    });
    // Slot 2: QTE finisher fanfare 1062
    this.soundSlots.set(2, {
      resId: 1062,
      slug: "sfx_09_qte_finisher_fanfare",
      loopCount: 1,
      priority: 0,
      buffer: null,
    });

    // SFX slots
    const sfxList = [
      { id: 1054, slug: "1054_sfx_01_blade_slash_1.wav", name: "slash1" },
      { id: 1055, slug: "1055_sfx_02_blade_slash_2.wav", name: "slash2" },
      { id: 1056, slug: "1056_sfx_03_heavy_impact.wav", name: "impact" },
      { id: 1057, slug: "1057_sfx_04_flesh_hit.wav", name: "hit" },
      { id: 1058, slug: "1058_sfx_05_damage_grunt.wav", name: "grunt" },
      { id: 1059, slug: "1059_sfx_06_magic_orb_pickup.wav", name: "orb" },
      { id: 1060, slug: "1060_sfx_07_menu_cursor_tick.wav", name: "cursor" },
      { id: 1061, slug: "1061_sfx_08_menu_confirm_block.wav", name: "confirm" },
    ];

    sfxList.forEach((sfx, idx) => {
      this.soundSlots.set(10 + idx, {
        resId: sfx.id,
        slug: sfx.slug,
        loopCount: 1,
        priority: 1,
        buffer: null,
      });
    });
  }

  public async initAudio(): Promise<void> {
    if (typeof window === "undefined") return;
    this.loadSoundPreference();
    if (this.initPromise) {
      return this.initPromise;
    }
    if (this.isInitialized) return;

    this.initPromise = (async () => {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) {
          this.initPromise = null;
          return;
        }
        this.ctx = new AudioCtx();
        this.getNoiseBuffer();

        // Unlock immediately if called from a user gesture, and bind one-time fallback unlock listeners
        if (this.ctx.state === "suspended") {
          this.installUnlockListeners();
          this.ctx.resume().then(() => this.updateGlobalTelemetry()).catch(() => {});
        }

        await this.loadAllBuffers();
        this.isInitialized = true;
        this.updateGlobalTelemetry();
      } catch (e) {
        console.warn("[AudioManager] Web Audio init failed:", e);
        this.initPromise = null;
      }
    })();

    return this.initPromise;
  }

  private async loadAllBuffers(): Promise<void> {
    if (!this.ctx) return;
    const ctx = this.ctx;

    // 1. Fetch & decode pre-rendered SoundFont BGM WAV into bgmBuffer
    const loadBgmWavPromise = (async () => {
      try {
        const bgmRes = await fetch("/assets/extracted/audio/bgm/resource_038_bgm.wav");
        if (!bgmRes.ok) return;
        const arrayBuf = await bgmRes.arrayBuffer();
        this.bgmBuffer = await ctx.decodeAudioData(arrayBuf);
        const slot0 = this.soundSlots.get(0);
        if (slot0) {
          slot0.buffer = this.bgmBuffer;
        }
      } catch (err) {
        console.warn("[AudioManager] Failed to load BGM WAV, falling back to MIDI synth:", err);
      }
    })();

    // 2. Fetch & parse Slot 0 BGM MIDI (`resource_038.mid`, fallback to `1063_music_00_title_theme.mid`)
    // Kept intact for telemetry (`midiTotalNotes`, `midiDurationSec`) and oscillator fallback.
    const loadMidiPromise = (async () => {
      const midiUrls = [
        "/assets/extracted/audio/midi/resource_038.mid",
        "/assets/extracted/audio/midi/1063_music_00_title_theme.mid",
      ];
      for (const midiUrl of midiUrls) {
        try {
          const midiRes = await fetch(midiUrl);
          if (!midiRes.ok) continue;
          const arrayBuf = await midiRes.arrayBuffer();
          const parsed = this.parseMidi(arrayBuf);
          if (parsed.notes.length > 0) {
            this.parsedMidiNotes = parsed.notes;
            this.midiTotalDurationSec = parsed.totalDurationSec;
            this.isMidiLoaded = true;
            break;
          }
        } catch (err) {
          console.warn(`[AudioManager] Failed to load MIDI from ${midiUrl}:`, err);
        }
      }
    })();

    // 3. Load WAV SFX buffers
    const loadSfxPromises = Array.from(this.soundSlots.values())
      .filter((slot) => slot.resId !== 1063)
      .map(async (slot) => {
        try {
          let filePath = "";
          if (slot.resId === 1064) {
            filePath = "/assets/extracted/audio/wav/1064_sfx_10_level_intro_horn.wav";
          } else if (slot.resId === 1062) {
            filePath = "/assets/extracted/audio/wav/1062_sfx_09_qte_finisher_fanfare.wav";
          } else {
            filePath = `/assets/extracted/audio/wav/${slot.slug}`;
          }

          const res = await fetch(filePath);
          if (!res.ok) return;
          const arrayBuf = await res.arrayBuffer();
          slot.buffer = await ctx.decodeAudioData(arrayBuf);
        } catch (err) {
          // Fallback or silent fail
        }
      });

    await Promise.all([loadBgmWavPromise, loadMidiPromise, ...loadSfxPromises]);
    this.updateGlobalTelemetry();
  }

  /**
   * Authentic SMF Type 0/1 binary parser tracking tempo, per-channel Program Change (`0xC0`),
   * and per-channel volume (`CC 7` main volume & `CC 11` expression, default `100`).
   */
  private parseMidi(buffer: ArrayBuffer): { notes: MidiNoteEvent[]; totalDurationSec: number } {
    const data = new Uint8Array(buffer);
    if (data.length < 14) return { notes: [], totalDurationSec: 0 };

    // Check MThd
    if (
      data[0] !== 0x4d ||
      data[1] !== 0x54 ||
      data[2] !== 0x68 ||
      data[3] !== 0x64
    ) {
      return { notes: [], totalDurationSec: 0 };
    }

    const division = (data[12] << 8) | data[13];
    const ppqn = division > 0 ? division : 960;

    // Collect MTrk chunks
    let offset = 14;
    const tracks: Uint8Array[] = [];
    while (offset + 8 <= data.length) {
      const chunkMagic =
        data[offset] === 0x4d &&
        data[offset + 1] === 0x54 &&
        data[offset + 2] === 0x72 &&
        data[offset + 3] === 0x6b;
      const chunkLen =
        ((data[offset + 4] << 24) |
          (data[offset + 5] << 16) |
          (data[offset + 6] << 8) |
          data[offset + 7]) >>>
        0;
      offset += 8;
      if (chunkMagic && offset + chunkLen <= data.length) {
        tracks.push(data.subarray(offset, offset + chunkLen));
      }
      offset += chunkLen;
    }

    function readVarLen(trk: Uint8Array, pos: number): { value: number; bytesRead: number } {
      let value = 0;
      let bytesRead = 0;
      while (pos < trk.length) {
        const byte = trk[pos++];
        bytesRead++;
        value = (value << 7) | (byte & 0x7f);
        if ((byte & 0x80) === 0) break;
      }
      return { value, bytesRead };
    }

    const tempoChanges: { tick: number; usPerBeat: number }[] = [
      { tick: 0, usPerBeat: 500000 },
    ];
    const controlEvents: {
      tick: number;
      trackIdx: number;
      seq: number;
      channel: number;
      kind: "program" | "cc7" | "cc11";
      value: number;
    }[] = [];
    const rawNotes: {
      channel: number;
      note: number;
      velocity: number;
      startTick: number;
      endTick: number;
      trackIdx: number;
      seq: number;
    }[] = [];

    tracks.forEach((trk, trackIdx) => {
      let pos = 0;
      let currentTick = 0;
      let runningStatus = 0;
      let seq = 0;
      const activeNotes = new Map<
        number,
        { tick: number; vel: number; channel: number; note: number; seq: number }
      >();

      while (pos < trk.length) {
        const delta = readVarLen(trk, pos);
        pos += delta.bytesRead;
        currentTick += delta.value;

        if (pos >= trk.length) break;
        let status = trk[pos];
        if (status >= 0x80) {
          // Only update runningStatus for channel voice messages (0x80..0xEF);
          // Meta (0xFF) never overwrites runningStatus, and SysEx (0xF0/0xF7) clears it.
          if (status <= 0xef) {
            runningStatus = status;
          } else if (status === 0xf0 || status === 0xf7 || (status >= 0xf1 && status <= 0xf6)) {
            runningStatus = 0;
          }
          pos++;
        } else {
          if (runningStatus === 0) {
            pos++;
            continue;
          }
          status = runningStatus;
        }

        if (status === 0xff) {
          if (pos >= trk.length) break;
          const metaType = trk[pos++];
          const len = readVarLen(trk, pos);
          pos += len.bytesRead;
          if (metaType === 0x51 && len.value === 3 && pos + 3 <= trk.length) {
            const usPerBeat = (trk[pos] << 16) | (trk[pos + 1] << 8) | trk[pos + 2];
            tempoChanges.push({ tick: currentTick, usPerBeat });
          } else if (metaType === 0x2f) {
            pos += len.value;
            break;
          }
          pos += len.value;
        } else if (status === 0xf0 || status === 0xf7) {
          const len = readVarLen(trk, pos);
          pos += len.bytesRead + len.value;
        } else if (status >= 0x80 && status <= 0xef) {
          const cmd = status & 0xf0;
          const channel = status & 0x0f;
          const eventSeq = seq++;

          if (cmd === 0x90) {
            if (pos + 2 > trk.length) break;
            const note = trk[pos++];
            const vel = trk[pos++];
            const key = (channel << 8) | note;
            if (vel > 0) {
              const prev = activeNotes.get(key);
              if (prev) {
                rawNotes.push({
                  channel: prev.channel,
                  note: prev.note,
                  velocity: prev.vel,
                  startTick: prev.tick,
                  endTick: Math.max(prev.tick + 1, currentTick),
                  trackIdx,
                  seq: prev.seq,
                });
              }
              activeNotes.set(key, { tick: currentTick, vel, channel, note, seq: eventSeq });
            } else {
              const act = activeNotes.get(key);
              if (act) {
                rawNotes.push({
                  channel,
                  note,
                  velocity: act.vel,
                  startTick: act.tick,
                  endTick: currentTick,
                  trackIdx,
                  seq: act.seq,
                });
                activeNotes.delete(key);
              }
            }
          } else if (cmd === 0x80) {
            if (pos + 2 > trk.length) break;
            const note = trk[pos++];
            pos++; // velocity ignored
            const key = (channel << 8) | note;
            const act = activeNotes.get(key);
            if (act) {
              rawNotes.push({
                channel,
                note,
                velocity: act.vel,
                startTick: act.tick,
                endTick: currentTick,
                trackIdx,
                seq: act.seq,
              });
              activeNotes.delete(key);
            }
          } else if (cmd === 0xc0) {
            if (pos + 1 > trk.length) break;
            const program = trk[pos++];
            controlEvents.push({
              tick: currentTick,
              trackIdx,
              seq: eventSeq,
              channel,
              kind: "program",
              value: program,
            });
          } else if (cmd === 0xb0) {
            if (pos + 2 > trk.length) break;
            const cc = trk[pos++];
            const val = trk[pos++];
            if (cc === 7 || cc === 11) {
              controlEvents.push({
                tick: currentTick,
                trackIdx,
                seq: eventSeq,
                channel,
                kind: cc === 7 ? "cc7" : "cc11",
                value: Math.min(127, Math.max(0, val)),
              });
            }
          } else if (cmd === 0xd0) {
            pos += 1;
          } else {
            pos += 2;
          }
        } else if (status === 0xf2) {
          pos += 2;
        } else if (status === 0xf1 || status === 0xf3) {
          pos += 1;
        }
      }

      // Close dangling active notes
      for (const [, act] of activeNotes) {
        rawNotes.push({
          channel: act.channel,
          note: act.note,
          velocity: act.vel,
          startTick: act.tick,
          endTick: Math.max(act.tick + Math.round(ppqn * 0.5), currentTick),
          trackIdx,
          seq: act.seq,
        });
      }
    });

    tempoChanges.sort((a, b) => a.tick - b.tick);
    controlEvents.sort((a, b) => a.tick - b.tick || a.trackIdx - b.trackIdx || a.seq - b.seq);
    rawNotes.sort((a, b) => a.startTick - b.startTick || a.trackIdx - b.trackIdx || a.seq - b.seq);

    function tickToSeconds(targetTick: number): number {
      let sec = 0;
      let lastTick = 0;
      let currentUs = 500000;
      for (const tc of tempoChanges) {
        if (targetTick <= tc.tick) break;
        sec += ((tc.tick - lastTick) * currentUs) / (ppqn * 1000000);
        lastTick = tc.tick;
        currentUs = tc.usPerBeat;
      }
      sec += ((targetTick - lastTick) * currentUs) / (ppqn * 1000000);
      return sec;
    }

    const channelPrograms = new Array<number>(16).fill(0);
    const channelMainVolume = new Array<number>(16).fill(100);
    const channelExpression = new Array<number>(16).fill(127);

    let ctrlIdx = 0;
    const parsedNotes: MidiNoteEvent[] = rawNotes.map((n) => {
      while (ctrlIdx < controlEvents.length) {
        const c = controlEvents[ctrlIdx];
        const beforeNote =
          c.tick < n.startTick ||
          (c.tick === n.startTick &&
            (c.trackIdx < n.trackIdx || (c.trackIdx === n.trackIdx && c.seq < n.seq)));
        if (!beforeNote) break;

        if (c.kind === "program") {
          channelPrograms[c.channel] = c.value;
        } else if (c.kind === "cc7") {
          channelMainVolume[c.channel] = c.value;
        } else {
          channelExpression[c.channel] = c.value;
        }
        ctrlIdx++;
      }

      const startSec = tickToSeconds(n.startTick);
      const endSec = tickToSeconds(n.endTick);
      const channelVolume = Math.round(
        (channelMainVolume[n.channel] * channelExpression[n.channel]) / 127
      );

      return {
        timeSec: startSec,
        durationSec: Math.max(0.06, endSec - startSec),
        midiNote: n.note,
        velocity: n.velocity,
        channel: n.channel,
        program: channelPrograms[n.channel],
        channelVolume,
      };
    });

    let maxEndSec = 0;
    for (const n of parsedNotes) {
      if (n.timeSec + n.durationSec > maxEndSec) {
        maxEndSec = n.timeSec + n.durationSec;
      }
    }

    return {
      notes: parsedNotes,
      totalDurationSec: maxEndSec > 0 ? maxEndSec : 28.0,
    };
  }

  private installUnlockListeners(): void {
    if (typeof window === "undefined" || this.unlockListenersInstalled) return;
    this.unlockListenersInstalled = true;

    const cleanup = () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("click", unlock);
      window.removeEventListener("touchstart", unlock);
      this.unlockListenersInstalled = false;
    };

    const unlock = () => {
      const ctx = this.ctx;
      if (!ctx) {
        cleanup();
        return;
      }
      if (ctx.state === "suspended") {
        ctx
          .resume()
          .then(() => {
            if (ctx.state !== "suspended") {
              cleanup();
            }
            this.updateGlobalTelemetry();
          })
          .catch(() => {});
      } else {
        cleanup();
      }
    };

    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    window.addEventListener("click", unlock);
    window.addEventListener("touchstart", unlock);
  }

  /**
   * Play sound in slot matching `e.z(int)` / `d.a(int)` in e.java line 1220.
   */
  public playSlot(slotId: number, sfxNameOverride?: string): void {
    if (this.isMuted) return;

    const token = (this.slotTokens.get(slotId) ?? 0) + 1;
    this.slotTokens.set(slotId, token);
    const gen = this.globalAudioGeneration;

    if (!this.isInitialized || !this.ctx) {
      if (typeof window !== "undefined") {
        this.initAudio().then(() => {
          if (
            this.isMuted ||
            !this.ctx ||
            !this.isInitialized ||
            this.globalAudioGeneration !== gen ||
            this.slotTokens.get(slotId) !== token
          ) {
            return;
          }
          this.playSlot(slotId, sfxNameOverride);
        });
      }
      return;
    }

    const slot = this.soundSlots.get(slotId);
    if (!slot) return;

    if (this.ctx.state === "suspended") {
      this.installUnlockListeners();
      this.ctx
        .resume()
        .then(() => {
          if (
            this.isMuted ||
            !this.ctx ||
            this.ctx.state !== "running" ||
            this.globalAudioGeneration !== gen ||
            this.slotTokens.get(slotId) !== token
          ) {
            this.updateGlobalTelemetry();
            return;
          }
          this.playSlotUnlocked(slotId, slot, sfxNameOverride);
        })
        .catch(() => {});
      return;
    }

    this.playSlotUnlocked(slotId, slot, sfxNameOverride);
  }

  private playSlotUnlocked(
    slotId: number,
    slot: SoundSlot,
    sfxNameOverride?: string
  ): void {
    if (!this.ctx || this.isMuted) return;

    // Track resId play count
    this.resIdPlayCounts[slot.resId] = (this.resIdPlayCounts[slot.resId] || 0) + 1;

    // Map slot to sfxName if applicable
    const slotToSfx: Record<number, string> = {
      0: "music",
      1: "horn",
      2: "fanfare",
      10: "slash1",
      11: "slash2",
      12: "impact",
      13: "hit",
      14: "grunt",
      15: "orb",
      16: "cursor",
      17: "confirm",
    };
    const sfxName = sfxNameOverride ?? slotToSfx[slotId];
    if (sfxName && sfxName !== "music") {
      this.sfxPlayCounts[sfxName] = (this.sfxPlayCounts[sfxName] || 0) + 1;
    }

    if (slot.resId === 1063) {
      if (this.bgmBuffer) {
        this.playBufferBGM();
      } else {
        this.playSynthBGM();
      }
      this.updateGlobalTelemetry();
      return;
    }

    if (!slot.buffer) {
      this.updateGlobalTelemetry();
      return;
    }

    // Stop existing sound in slot if playing
    this.stopSlot(slotId);

    const src = this.ctx.createBufferSource();
    src.buffer = slot.buffer;
    src.loop = slot.loopCount === -1;

    const gainNode = this.ctx.createGain();
    gainNode.gain.value = this.masterVolume;

    src.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    src.start(0);
    this.activeSources.set(slotId, src);

    src.onended = () => {
      if (this.activeSources.get(slotId) === src) {
        this.activeSources.delete(slotId);
      }
    };

    this.updateGlobalTelemetry();
  }

  public stopSlot(slotId: number): void {
    this.slotTokens.set(slotId, (this.slotTokens.get(slotId) ?? 0) + 1);
    if (slotId === 0) {
      this.stopBGM();
      return;
    }

    const src = this.activeSources.get(slotId);
    if (src) {
      try {
        src.onended = null;
        src.stop();
        src.disconnect();
      } catch (e) {}
      this.activeSources.delete(slotId);
    }
    this.updateGlobalTelemetry();
  }

  public stopAll(): void {
    this.globalAudioGeneration++;
    this.stopBGM();
    for (const [slotId] of this.activeSources) {
      this.stopSlot(slotId);
    }
    this.updateGlobalTelemetry();
  }

  /**
   * Play pre-rendered SoundFont BGM buffer via a looping AudioBufferSourceNode.
   */
  private playBufferBGM(): void {
    if (this.isMuted || !this.ctx || !this.bgmBuffer) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume().then(() => this.updateGlobalTelemetry()).catch(() => {});
    }

    if (this.isBgmPlaying) return;

    const src = this.ctx.createBufferSource();
    src.buffer = this.bgmBuffer;
    src.loop = true;
    src.loopStart = 0;
    src.loopEnd = this.bgmBuffer.duration;

    const gainNode = this.ctx.createGain();
    gainNode.gain.value = this.isMuted ? 0 : this.masterVolume;

    src.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    this.bgmBufferSource = src;
    this.bgmGainNode = gainNode;
    this.isBgmPlaying = true;
    this.bgmStartTime = this.ctx.currentTime;
    this.bgmCurrentTimeSec = 0;
    this.bgmLoopCount = 0;

    src.onended = () => {
      if (this.bgmBufferSource === src) {
        try {
          src.disconnect();
        } catch (e) {}
        try {
          gainNode.disconnect();
        } catch (e) {}
        this.bgmBufferSource = null;
        this.bgmGainNode = null;
        this.isBgmPlaying = false;
        if (this.bgmTelemetryTimer) {
          clearInterval(this.bgmTelemetryTimer);
          this.bgmTelemetryTimer = null;
        }
        this.updateGlobalTelemetry();
      }
    };

    src.start(0);

    if (this.bgmTelemetryTimer) {
      clearInterval(this.bgmTelemetryTimer);
    }
    this.bgmTelemetryTimer = setInterval(() => {
      this.updateGlobalTelemetry();
    }, 250);

    this.updateGlobalTelemetry();
  }

  /**
   * Synthesize God of War Title Theme BGM using parsed SMF Type 1 MIDI events.
   * Fallback used only if the pre-rendered WAV fails to load.
   * Uses lookahead scheduling window (150ms) via setInterval.
   */
  public playSynthBGM(): void {
    if (this.isMuted || !this.ctx) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume().then(() => this.updateGlobalTelemetry());
    }

    if (this.isBgmPlaying) return;

    this.isBgmPlaying = true;
    this.bgmStartTime = this.ctx.currentTime;
    this.bgmCurrentTimeSec = 0;
    this.bgmScheduledIndex = 0;

    // Start lookahead scheduler (runs every 40ms, schedules 150ms in advance)
    if (this.bgmSchedulerTimer) {
      clearInterval(this.bgmSchedulerTimer);
    }

    this.bgmSchedulerTimer = setInterval(() => {
      this.tickBgmScheduler();
    }, 40);

    // Initial tick immediately
    this.tickBgmScheduler();
    this.updateGlobalTelemetry();
  }

  private stopBGM(): void {
    if (this.bgmSchedulerTimer) {
      clearInterval(this.bgmSchedulerTimer);
      this.bgmSchedulerTimer = null;
    }
    if (this.bgmTelemetryTimer) {
      clearInterval(this.bgmTelemetryTimer);
      this.bgmTelemetryTimer = null;
    }
    if (this.bgmBufferSource) {
      try {
        this.bgmBufferSource.onended = null;
        this.bgmBufferSource.stop();
      } catch (e) {}
      try {
        this.bgmBufferSource.disconnect();
      } catch (e) {}
      this.bgmBufferSource = null;
    }
    if (this.bgmGainNode) {
      try {
        this.bgmGainNode.disconnect();
      } catch (e) {}
      this.bgmGainNode = null;
    }
    for (const node of this.activeBgmMidiNodes) {
      try {
        node.stop();
        node.disconnect();
      } catch (e) {}
    }
    this.activeBgmMidiNodes.clear();
    this.isBgmPlaying = false;
    this.bgmCurrentTimeSec = 0;
    this.updateGlobalTelemetry();
  }

  private tickBgmScheduler(): void {
    if (!this.ctx || !this.isBgmPlaying || this.isMuted) return;

    const now = this.ctx.currentTime;
    let elapsed = now - this.bgmStartTime;

    // Loop check
    if (this.midiTotalDurationSec > 0 && elapsed >= this.midiTotalDurationSec) {
      this.bgmStartTime = now;
      elapsed = 0;
      this.bgmScheduledIndex = 0;
      this.bgmLoopCount++;
    }

    this.bgmCurrentTimeSec = elapsed;

    if (this.parsedMidiNotes.length === 0) {
      // Fallback drone if MIDI failed to load
      if (this.activeBgmMidiNodes.size === 0) {
        this.playFallbackDrone();
      }
      this.updateGlobalTelemetry();
      return;
    }

    // Schedule notes in window [elapsed, elapsed + 0.150]
    const lookaheadSec = 0.15;
    const windowEnd = elapsed + lookaheadSec;

    while (this.bgmScheduledIndex < this.parsedMidiNotes.length) {
      const note = this.parsedMidiNotes[this.bgmScheduledIndex];
      if (note.timeSec > windowEnd) {
        break;
      }

      if (note.timeSec >= elapsed - 0.05) {
        const noteAudioStartTime = this.bgmStartTime + note.timeSec;
        this.scheduleMidiNote(note, noteAudioStartTime);
        this.bgmNotesTriggered++;
      }
      this.bgmScheduledIndex++;
    }

    this.updateGlobalTelemetry();
  }

  /**
   * Lazily allocate or return the reusable mono white-noise AudioBuffer.
   */
  private getNoiseBuffer(): AudioBuffer | null {
    if (!this.ctx) return null;
    if (!this.noiseBuffer || this.noiseBuffer.sampleRate !== this.ctx.sampleRate) {
      const length = Math.ceil(this.ctx.sampleRate * 2.0);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.noiseBuffer;
  }

  /**
   * Track active BGM audio nodes so `stopSlot(0)` cleanly silences and disconnects every voice.
   */
  private registerBgmNodes(
    sources: AudioScheduledSourceNode[],
    nodes: AudioNode[],
    primarySource: AudioScheduledSourceNode
  ): void {
    const nodeRef = {
      stop: () => {
        for (const src of sources) {
          try {
            src.stop();
          } catch (e) {}
        }
      },
      disconnect: () => {
        for (const node of nodes) {
          try {
            node.disconnect();
          } catch (e) {}
        }
      },
    };

    this.activeBgmMidiNodes.add(nodeRef);
    primarySource.onended = () => {
      this.activeBgmMidiNodes.delete(nodeRef);
      nodeRef.disconnect();
    };
  }

  private scheduleMidiNote(note: MidiNoteEvent, startTime: number): void {
    if (!this.ctx || this.isMuted) return;

    try {
      const t0 = Math.max(startTime, this.ctx.currentTime);
      const baseGain =
        Math.max(0, note.velocity / 127) *
        Math.max(0, note.channelVolume / 127) *
        this.masterVolume;
      if (baseGain <= 0.0001) return;

      if (note.channel === 9) {
        this.scheduleDrumNote(note.midiNote, t0, baseGain);
      } else if (note.program === 119) {
        this.scheduleReverseCymbal(note.durationSec, t0, baseGain);
      } else if (note.program === 47) {
        this.scheduleTimpani(note.midiNote, t0, baseGain);
      } else {
        this.scheduleOrchestralNote(note, t0, baseGain);
      }
    } catch (e) {
      // Audio node scheduling guard
    }
  }

  private scheduleDrumNote(midiNote: number, t0: number, baseGain: number): void {
    if (!this.ctx) return;

    // 36 (Bass Drum 1) & 41 (Low Floor Tom): sine pitch drop + punchy envelope
    if (midiNote === 36 || midiNote === 41) {
      const isKick = midiNote === 36;
      const startFreq = isKick ? 135 : 105;
      const endFreq = isKick ? 38 : 48;
      const decaySec = isKick ? 0.22 : 0.2;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(startFreq, t0);
      osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + 0.12);

      const peakGain = Math.max(baseGain * (isKick ? 0.3 : 0.26), 0.0002);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(peakGain, t0 + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + decaySec);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + decaySec + 0.01);
      this.registerBgmNodes([osc], [osc, gain], osc);
      return;
    }

    // 76 (Hi Wood Block) & 77 (Low Wood Block): short resonant wood click
    if (midiNote === 76 || midiNote === 77) {
      const freq = midiNote === 76 ? 820 : 610;
      const decaySec = 0.04;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t0);

      const peakGain = Math.max(baseGain * 0.16, 0.0002);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(peakGain, t0 + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + decaySec);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + decaySec + 0.005);
      this.registerBgmNodes([osc], [osc, gain], osc);
      return;
    }

    // Filtered white-noise percussion specs (Hi-Hats, Tambourine, Maracas, Shaker, Cymbals, fallback)
    const spec = AudioManager.NOISE_PERCUSSION_SPECS[midiNote] ?? AudioManager.DEFAULT_NOISE_PERCUSSION;

    const noise = this.getNoiseBuffer();
    if (!noise) return;

    const src = this.ctx.createBufferSource();
    src.buffer = noise;

    const filter = this.ctx.createBiquadFilter();
    filter.type = spec.filterType;
    filter.frequency.setValueAtTime(spec.freq, t0);
    filter.Q.setValueAtTime(spec.q, t0);

    const gain = this.ctx.createGain();
    const peakGain = Math.max(baseGain * spec.gainScale, 0.0002);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(peakGain, t0 + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + spec.decaySec);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    src.start(t0);
    src.stop(t0 + spec.decaySec + 0.01);
    this.registerBgmNodes([src], [src, filter, gain], src);
  }

  private static readonly NOISE_PERCUSSION_SPECS: Record<
    number,
    { filterType: BiquadFilterType; freq: number; q: number; decaySec: number; gainScale: number }
  > = {
    42: { filterType: "highpass", freq: 8500, q: 0.7, decaySec: 0.045, gainScale: 0.14 },
    44: { filterType: "highpass", freq: 7500, q: 0.7, decaySec: 0.065, gainScale: 0.14 },
    54: { filterType: "bandpass", freq: 7800, q: 1.4, decaySec: 0.085, gainScale: 0.14 },
    70: { filterType: "bandpass", freq: 8200, q: 2.0, decaySec: 0.055, gainScale: 0.1 },
    82: { filterType: "bandpass", freq: 7000, q: 1.6, decaySec: 0.09, gainScale: 0.1 },
    52: { filterType: "bandpass", freq: 3500, q: 1.1, decaySec: 0.45, gainScale: 0.18 },
    57: { filterType: "highpass", freq: 3500, q: 0.7, decaySec: 0.45, gainScale: 0.18 },
  };

  private static readonly DEFAULT_NOISE_PERCUSSION: {
    filterType: BiquadFilterType;
    freq: number;
    q: number;
    decaySec: number;
    gainScale: number;
  } = {
    filterType: "bandpass",
    freq: 2200,
    q: 1.0,
    decaySec: 0.08,
    gainScale: 0.12,
  };

  private scheduleReverseCymbal(durationSec: number, t0: number, baseGain: number): void {
    if (!this.ctx) return;
    const noise = this.getNoiseBuffer();
    if (!noise) return;

    const duration = Math.max(durationSec, 0.08);
    const peakTime = t0 + duration;
    const releaseEnd = peakTime + 0.025;

    const src = this.ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, t0);
    filter.frequency.exponentialRampToValueAtTime(4200, peakTime);
    filter.Q.setValueAtTime(0.9, t0);

    const gain = this.ctx.createGain();
    const peakGain = Math.max(baseGain * 0.2, 0.0002);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peakGain, peakTime);
    gain.gain.linearRampToValueAtTime(0.0001, releaseEnd);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    src.start(t0);
    src.stop(releaseEnd + 0.01);
    this.registerBgmNodes([src], [src, filter, gain], src);
  }

  private scheduleTimpani(midiNote: number, t0: number, baseGain: number): void {
    if (!this.ctx) return;

    const freq = 440 * Math.pow(2, (midiNote - 69) / 12);
    const decaySec = 0.28;

    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq * 1.06, t0);
    osc.frequency.exponentialRampToValueAtTime(freq, t0 + 0.05);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, t0);
    filter.Q.setValueAtTime(1.1, t0);

    const gain = this.ctx.createGain();
    const peakGain = Math.max(baseGain * 0.26, 0.0002);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(peakGain, t0 + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + decaySec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(t0);
    osc.stop(t0 + decaySec + 0.02);
    this.registerBgmNodes([osc], [osc, filter, gain], osc);
  }

  private getOrchestralProfile(program: number): {
    waveA: OscillatorType;
    waveB: OscillatorType;
    filterFreq: number;
    filterQ: number;
    attack: number;
    decay: number;
    sustainRatio: number;
    release: number;
    gainScale: number;
  } {
    switch (program) {
      case 52: // Choir Aahs
        return {
          waveA: "sawtooth",
          waveB: "triangle",
          filterFreq: 950,
          filterQ: 1.2,
          attack: 0.06,
          decay: 0.08,
          sustainRatio: 0.85,
          release: 0.14,
          gainScale: 0.13,
        };
      case 48:
      case 49: // String Ensemble
        return {
          waveA: "sawtooth",
          waveB: "sawtooth",
          filterFreq: 1900,
          filterQ: 0.7,
          attack: 0.05,
          decay: 0.06,
          sustainRatio: 0.8,
          release: 0.12,
          gainScale: 0.1,
        };
      case 44: // Tremolo Strings
        return {
          waveA: "sawtooth",
          waveB: "sawtooth",
          filterFreq: 1400,
          filterQ: 0.8,
          attack: 0.025,
          decay: 0.05,
          sustainRatio: 0.78,
          release: 0.09,
          gainScale: 0.11,
        };
      case 61:
      case 62: // Brass Section / Synth Brass
        return {
          waveA: "sawtooth",
          waveB: "sawtooth",
          filterFreq: 1650,
          filterQ: 0.9,
          attack: 0.03,
          decay: 0.06,
          sustainRatio: 0.82,
          release: 0.1,
          gainScale: 0.11,
        };
      case 4: // Low Ostinato
        return {
          waveA: "sawtooth",
          waveB: "triangle",
          filterFreq: 750,
          filterQ: 0.8,
          attack: 0.02,
          decay: 0.05,
          sustainRatio: 0.75,
          release: 0.08,
          gainScale: 0.12,
        };
      default:
        return {
          waveA: "triangle",
          waveB: "sawtooth",
          filterFreq: 1500,
          filterQ: 0.7,
          attack: 0.03,
          decay: 0.06,
          sustainRatio: 0.8,
          release: 0.1,
          gainScale: 0.1,
        };
    }
  }

  private scheduleOrchestralNote(note: MidiNoteEvent, t0: number, baseGain: number): void {
    if (!this.ctx) return;

    const freq = 440 * Math.pow(2, (note.midiNote - 69) / 12);
    const duration = Math.max(note.durationSec, 0.06);
    const profile = this.getOrchestralProfile(note.program);

    const oscA = this.ctx.createOscillator();
    const oscB = this.ctx.createOscillator();
    oscA.type = profile.waveA;
    oscB.type = profile.waveB;
    oscA.frequency.setValueAtTime(freq, t0);
    oscB.frequency.setValueAtTime(freq, t0);
    oscA.detune.setValueAtTime(-4, t0);
    oscB.detune.setValueAtTime(4, t0);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(profile.filterFreq, t0);
    filter.Q.setValueAtTime(profile.filterQ, t0);

    const gain = this.ctx.createGain();
    const peakGain = Math.max(baseGain * profile.gainScale, 0.0003);
    const sustainGain = Math.max(peakGain * profile.sustainRatio, 0.0002);

    const attack = Math.min(profile.attack, duration * 0.4);
    const decay = Math.min(profile.decay, Math.max(0.005, duration - attack));
    const tAttack = t0 + attack;
    const tDecay = tAttack + decay;
    const tNoteOff = t0 + duration;
    const tReleaseEnd = tNoteOff + profile.release;

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(peakGain, tAttack);
    gain.gain.linearRampToValueAtTime(sustainGain, tDecay);
    if (tNoteOff > tDecay + 0.0001) {
      gain.gain.setValueAtTime(sustainGain, tNoteOff);
    }
    gain.gain.exponentialRampToValueAtTime(0.0001, tReleaseEnd);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    oscA.start(t0);
    oscB.start(t0);
    oscA.stop(tReleaseEnd + 0.01);
    oscB.stop(tReleaseEnd + 0.01);

    this.registerBgmNodes([oscA, oscB], [oscA, oscB, filter, gain], oscA);
  }

  private playFallbackDrone(): void {
    if (!this.ctx || this.isMuted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(55, this.ctx.currentTime);
    gain.gain.setValueAtTime(this.masterVolume * 0.1, this.ctx.currentTime);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    const nodeRef = {
      stop: () => osc.stop(),
      disconnect: () => {
        osc.disconnect();
        gain.disconnect();
      },
    };
    this.activeBgmMidiNodes.add(nodeRef);
  }

  public playSfx(sfxName: string): void {
    if (this.isMuted) return;

    const mapping: Record<string, number> = {
      slash1: 10,
      slash2: 11,
      impact: 12,
      hit: 13,
      grunt: 14,
      enemy_death: 14,
      orb: 15,
      cursor: 16,
      confirm: 17,
      fanfare: 2,
      horn: 1,
    };

    const slot = mapping[sfxName];
    if (slot !== undefined) {
      this.playSlot(slot, sfxName);
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(
          AudioManager.SOUND_ENABLED_KEY,
          this.isMuted ? "0" : "1"
        );
      } catch {
        // Ignore storage write errors
      }
    }
    if (this.isMuted) {
      this.stopAll();
    } else {
      this.updateGlobalTelemetry();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  private getBuffersLoadedCount(): number {
    let count = 0;
    for (const slot of this.soundSlots.values()) {
      if (slot.buffer !== null) count++;
    }
    return count;
  }

  public getStats(): AudioRuntimeStats {
    let bgmCurrentTimeSec = this.bgmCurrentTimeSec;
    let bgmLoopCount = this.bgmLoopCount;

    if (this.isBgmPlaying && this.bgmBufferSource && this.bgmBuffer && this.ctx) {
      const dur =
        this.bgmBuffer.duration > 0
          ? this.bgmBuffer.duration
          : this.midiTotalDurationSec || 28.0;
      const elapsed = Math.max(0, this.ctx.currentTime - this.bgmStartTime);
      bgmCurrentTimeSec = dur > 0 ? elapsed % dur : elapsed;
      bgmLoopCount = dur > 0 ? Math.floor(elapsed / dur) : 0;
      this.bgmCurrentTimeSec = bgmCurrentTimeSec;
      this.bgmLoopCount = bgmLoopCount;
    }

    return {
      contextState: this.ctx ? this.ctx.state : "uninitialized",
      buffersLoaded: this.getBuffersLoadedCount(),
      midiLoaded: this.isMidiLoaded,
      midiTotalNotes: this.parsedMidiNotes.length,
      midiDurationSec: Number(this.midiTotalDurationSec.toFixed(2)),
      bgmPlaying: this.isBgmPlaying,
      bgmCurrentTimeSec: Number(bgmCurrentTimeSec.toFixed(2)),
      bgmNotesTriggered: this.bgmNotesTriggered,
      bgmLoopCount,
      sfxPlayCounts: { ...this.sfxPlayCounts },
      resIdPlayCounts: { ...this.resIdPlayCounts },
    };
  }

  private updateGlobalTelemetry(): void {
    if (typeof window !== "undefined") {
      (window as any).__GOW_AUDIO_STATS__ = this.getStats();
    }
  }
}
