import fs from "node:fs";
import path from "node:path";

const SOURCE_DIR = "c:\\Users\\Intel\\Downloads\\GOW\\god_of_war\\god_of_war";
const OUT_DIR = "c:\\Users\\Intel\\Downloads\\GOW\\god_of_war\\web-game\\public\\assets\\god_of_war_resources";
const IMG_DIR = path.join(OUT_DIR, "images");
const AUDIO_DIR = path.join(OUT_DIR, "audio");

fs.mkdirSync(IMG_DIR, { recursive: true });
fs.mkdirSync(AUDIO_DIR, { recursive: true });

const TYPE_NAMES = {
  0: "MIDI Music",
  1: "WAV Sound Effect",
  245: "Level / Map Data",
  247: "Animation Bank",
  250: "String / Text Table",
  251: "Palette / CLUT",
  253: "PNG Image",
  254: "Sprite Slice Table",
  255: "Binary / Font Table",
};

function readPngDimensions(buf) {
  if (buf.length < 24) return null;
  if (buf[0] !== 0x89 || buf[1] !== 0x50 || buf[2] !== 0x4e || buf[3] !== 0x47) return null;
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  };
}

function getMagicHex(buf) {
  return Array.from(buf.subarray(0, Math.min(8, buf.length)))
    .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
    .join(" ");
}

// 1. Copy i.png and read MANIFEST.MF
const iconSrc = path.join(SOURCE_DIR, "i.png");
let iconInfo = null;
if (fs.existsSync(iconSrc)) {
  const iconBuf = fs.readFileSync(iconSrc);
  fs.writeFileSync(path.join(OUT_DIR, "i.png"), iconBuf);
  const dims = readPngDimensions(iconBuf);
  iconInfo = {
    name: "i.png",
    size: iconBuf.length,
    url: "/assets/god_of_war_resources/i.png",
    width: dims?.width ?? null,
    height: dims?.height ?? null,
  };
}

const manifestPath = path.join(SOURCE_DIR, "META-INF", "MANIFEST.MF");
const manifestText = fs.existsSync(manifestPath)
  ? fs.readFileSync(manifestPath, "utf8")
  : "";

// 2. Scan .java source files (read-only)
const rootEntries = fs.readdirSync(SOURCE_DIR, { withFileTypes: true });
const javaFiles = rootEntries
  .filter((e) => e.isFile() && e.name.endsWith(".java"))
  .map((e) => {
    const full = path.join(SOURCE_DIR, e.name);
    const content = fs.readFileSync(full, "utf8");
    const stat = fs.statSync(full);
    return {
      name: e.name,
      size: stat.size,
      lines: content.split(/\r?\n/).length,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

// 3. Unpack RP* packs
const rpFiles = rootEntries
  .filter((e) => e.isFile() && /^RP\d+$/.test(e.name))
  .map((e) => ({ name: e.name, num: parseInt(e.name.slice(2), 10) }))
  .sort((a, b) => a.num - b.num);

const packs = [];
const resources = [];
const typeCounts = {};

for (const rp of rpFiles) {
  const full = path.join(SOURCE_DIR, rp.name);
  const buf = fs.readFileSync(full);
  let pos = 0;
  const flags = buf.readUInt8(pos);
  pos += 1;
  const sizeWidth = (1 + (flags & 1)) << 1; // 2 or 4
  const entryCount = buf.readUInt16BE(pos);
  pos += 2;

  const sizes = [];
  for (let i = 0; i < entryCount; i++) {
    let sz = 0;
    for (let b = 0; b < sizeWidth; b++) {
      sz = (sz << 8) | buf.readUInt8(pos++);
    }
    sizes.push(sz >>> 0);
  }

  const types = [];
  for (let i = 0; i < entryCount; i++) {
    types.push(buf.readUInt8(pos++));
  }

  const dataLen = buf.readUInt32BE(pos);
  pos += 4;

  let dataOffset = pos;
  const packSummary = {
    pack: rp.name,
    pack_num: rp.num,
    file_size: buf.length,
    flags,
    size_width_bytes: sizeWidth,
    entry_count: entryCount,
    data_len: dataLen,
  };
  packs.push(packSummary);

  for (let i = 0; i < entryCount; i++) {
    const size = sizes[i];
    const type_u8 = types[i];
    const res_id = (rp.num << 10) | i;
    const res_id_hex = `0x${res_id.toString(16).toUpperCase().padStart(4, "0")}`;
    const payload = buf.subarray(dataOffset, dataOffset + size);
    dataOffset += size;

    const isPng =
      payload.length >= 8 &&
      payload[0] === 0x89 &&
      payload[1] === 0x50 &&
      payload[2] === 0x4e &&
      payload[3] === 0x47;
    const isWav =
      payload.length >= 12 &&
      payload.subarray(0, 4).toString("ascii") === "RIFF" &&
      payload.subarray(8, 12).toString("ascii") === "WAVE";
    const isMidi =
      payload.length >= 4 &&
      payload.subarray(0, 4).toString("ascii") === "MThd";

    let kind = "binary";
    let previewUrl = null;
    let width = null;
    let height = null;

    if (isPng) {
      kind = "image";
      const fileName = `${rp.name}_res_${res_id}.png`;
      fs.writeFileSync(path.join(IMG_DIR, fileName), payload);
      previewUrl = `/assets/god_of_war_resources/images/${fileName}`;
      const dims = readPngDimensions(payload);
      width = dims?.width ?? null;
      height = dims?.height ?? null;
    } else if (isWav) {
      kind = "audio_wav";
      const fileName = `${rp.name}_res_${res_id}.wav`;
      fs.writeFileSync(path.join(AUDIO_DIR, fileName), payload);
      previewUrl = `/assets/god_of_war_resources/audio/${fileName}`;
    } else if (isMidi) {
      kind = "audio_midi";
      const fileName = `${rp.name}_res_${res_id}.mid`;
      fs.writeFileSync(path.join(AUDIO_DIR, fileName), payload);
      previewUrl = `/assets/god_of_war_resources/audio/${fileName}`;
    }

    const type_name = TYPE_NAMES[type_u8] ?? `Type ${type_u8}`;
    typeCounts[type_name] = (typeCounts[type_name] || 0) + 1;

    resources.push({
      pack: rp.name,
      pack_num: rp.num,
      index_in_pack: i,
      res_id,
      res_id_hex,
      type_u8,
      type_name,
      kind,
      original_size: size,
      magic_hex: getMagicHex(payload),
      preview_url: previewUrl,
      width,
      height,
    });
  }
}

const outManifest = {
  source_folder: SOURCE_DIR,
  generated_at: new Date().toISOString(),
  manifest_mf: manifestText,
  icon: iconInfo,
  java_files: javaFiles,
  summary: {
    pack_count: packs.length,
    total_resources: resources.length,
    image_count: resources.filter((r) => r.kind === "image").length,
    wav_count: resources.filter((r) => r.kind === "audio_wav").length,
    midi_count: resources.filter((r) => r.kind === "audio_midi").length,
    type_counts: typeCounts,
  },
  packs,
  resources,
};

fs.writeFileSync(
  path.join(OUT_DIR, "manifest.json"),
  JSON.stringify(outManifest, null, 2),
  "utf8"
);

console.log("Extraction complete:", JSON.stringify(outManifest.summary, null, 2));
