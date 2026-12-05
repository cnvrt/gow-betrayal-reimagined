"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ANIM_TO_SLICE_MAP } from "@/game/constants";
import { AudioManager } from "@/game/systems/AudioManager";

interface ManifestResource {
  res_id: number | null;
  res_id_hex: string;
  pack: string;
  type_name: string;
  original_size: number;
  extracted_paths?: string[];
  status: string;
  notes?: string;
}

interface AnimKeyframe {
  comp_frame_index: number;
  duration_ms: number;
  root_motion_dx?: number;
  root_motion_dy?: number;
}

interface AnimSequence {
  anim_index: number;
  keyframe_count: number;
  loop_count: number;
  infinite_loop: boolean;
  keyframes: AnimKeyframe[];
}

interface CompositePart {
  slice_index: number;
  offset_x: number;
  offset_y: number;
  flip_flags: number;
}

interface CompositeFrame {
  parts: CompositePart[];
}

interface AnimBankData {
  res_id: number;
  animations: AnimSequence[];
  composite_frames: CompositeFrame[];
}

interface SliceDef {
  index: number;
  a: number;
  b: number;
  u: number;
  v: number;
  w: number;
  h: number;
}

interface SliceTableData {
  res_id: number;
  image_res_id: number;
  slices: SliceDef[];
}

const CHARACTER_LABELS: Record<number, { name: string; category: string }> = {
  28672: { name: "Kratos (Player)", category: "Character" },
  13312: { name: "Enemy Bank 1 (Spartan / Soldier)", category: "Enemy" },
  14336: { name: "Enemy Bank 2 (Guard / Minotaur / Beast)", category: "Enemy" },
  15360: { name: "Enemy Bank 3 (Undead / Harpy / Cyclops)", category: "Enemy" },
  16384: { name: "Enemy Bank 4 (Ceryx / Boss / Guardian)", category: "Boss / Enemy" },
  17408: { name: "Enemy Bank 5 (Dead Rider / Minotaur Boss)", category: "Boss / Enemy" },
  18432: { name: "Argos / Giant Beast", category: "Boss / Enemy" },
  7168: { name: "VFX, Blood, Ash & Orbs", category: "VFX" },
  6144: { name: "Interactive Prop 6144", category: "Prop" },
  6145: { name: "Traps, Spikes & Pendulums (6145)", category: "Trap / Prop" },
  5120: { name: "Chests (5120)", category: "Prop" },
  5121: { name: "Pushable Boxes (5121)", category: "Prop" },
  5122: { name: "Destructible Walls (5122)", category: "Prop" },
  3072: { name: "Breakable Props (3072)", category: "Prop" },
  3073: { name: "Environment Stamps (3073)", category: "Environment" },
  3074: { name: "Waterfall, Torches & Bubbles (3074)", category: "Environment" },
  2048: { name: "Pots & Urns (2048)", category: "Prop" },
  2049: { name: "Doors & Gates (2049)", category: "Prop" },
  2050: { name: "Levers & Switches (2050)", category: "Prop" },
  4096: { name: "Misc Prop (4096)", category: "Prop" },
  1024: { name: "UI / Portraits (1024)", category: "UI" },
  1025: { name: "HUD & Power-Up UI (1025)", category: "UI" },
  1026: { name: "UI Element (1026)", category: "UI" },
  1027: { name: "Context Prompt Arrow (1027)", category: "UI" },
  8192: { name: "Splash Logos (8192)", category: "UI" },
};

const AUDIO_DESCRIPTIONS: Record<number, { title: string; kind: "Music (MIDI)" | "SFX (WAV)" }> = {
  1054: { title: "UI Cursor / Move", kind: "SFX (WAV)" },
  1055: { title: "UI Confirm / Select", kind: "SFX (WAV)" },
  1056: { title: "Blade Slash 1", kind: "SFX (WAV)" },
  1057: { title: "Blade Slash 2", kind: "SFX (WAV)" },
  1058: { title: "Heavy Impact / Hit", kind: "SFX (WAV)" },
  1059: { title: "Kratos Hurt / Grunt", kind: "SFX (WAV)" },
  1060: { title: "Orb Collect", kind: "SFX (WAV)" },
  1061: { title: "Enemy Death / Ash", kind: "SFX (WAV)" },
  1062: { title: "Chest / Gate Fanfare", kind: "SFX (WAV)" },
  1063: { title: "Main Title Theme (MIDI)", kind: "Music (MIDI)" },
  1064: { title: "Level Intro Horn / Stinger", kind: "SFX (WAV)" },
};

export default function CharactersAndResourcesPage() {
  const [tab, setTab] = useState<"characters" | "resources" | "audio">("characters");
  const [resources, setResources] = useState<ManifestResource[]>([]);
  const [selectedBankId, setSelectedBankId] = useState<number>(28672);
  const [animBank, setAnimBank] = useState<AnimBankData | null>(null);
  const [sliceTable, setSliceTable] = useState<SliceTableData | null>(null);
  const [spriteImg, setSpriteImg] = useState<HTMLImageElement | null>(null);
  const [selectedAnimIdx, setSelectedAnimIdx] = useState<number>(0);
  const [keyframeIdx, setKeyframeIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(3);
  const [flipX, setFlipX] = useState<boolean>(false);
  const [resFilter, setResFilter] = useState<string>("");
  const [resTypeFilter, setResTypeFilter] = useState<string>("ALL");
  const [playingAudioId, setPlayingAudioId] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeWavRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetch("/assets/asset_manifest.json")
      .then((r) => r.json())
      .then((data) => {
        setResources(data.resources || []);
      })
      .catch(() => {});
  }, []);

  const bankIds = useMemo(() => {
    const ids = Object.keys(ANIM_TO_SLICE_MAP).map(Number);
    ids.sort((a, b) => {
      if (a === 28672) return -1;
      if (b === 28672) return 1;
      return a - b;
    });
    return ids;
  }, []);

  useEffect(() => {
    if (resources.length === 0) return;

    let cancelled = false;
    const sliceId = ANIM_TO_SLICE_MAP[selectedBankId];
    if (!sliceId) return;

    setSelectedAnimIdx(0);
    setKeyframeIdx(0);

    Promise.all([
      fetch(`/assets/extracted/animations/anim_${selectedBankId}.json`).then((r) => r.json()),
      fetch(`/assets/extracted/slices/slice_${sliceId}.json`).then((r) => r.json()),
    ])
      .then(([animData, sliceData]: [AnimBankData, SliceTableData]) => {
        if (cancelled) return;
        setAnimBank(animData);
        setSliceTable(sliceData);

        const imgRes = resources.find((r) => r.res_id === sliceData.image_res_id);
        const pngPath = imgRes?.extracted_paths?.find((p) => p.endsWith(".png"));
        if (!pngPath) {
          setSpriteImg(null);
          return;
        }

        const img = new Image();
        img.onload = () => {
          if (!cancelled) setSpriteImg(img);
        };
        img.src = `/assets/${pngPath}`;
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [selectedBankId, resources]);

  const currentAnim = animBank?.animations?.[selectedAnimIdx] ?? null;

  useEffect(() => {
    if (!isPlaying || !currentAnim || currentAnim.keyframes.length <= 1) return;
    const kf = currentAnim.keyframes[keyframeIdx % currentAnim.keyframes.length];
    const delay = Math.max(40, kf?.duration_ms || 100);
    const timer = setTimeout(() => {
      setKeyframeIdx((prev) => (prev + 1) % currentAnim.keyframes.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [isPlaying, currentAnim, keyframeIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle grid + origin crosshair
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    const cx = Math.floor(canvas.width / 2);
    const cy = Math.floor(canvas.height * 0.72);
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, canvas.height);
    ctx.moveTo(0, cy);
    ctx.lineTo(canvas.width, cy);
    ctx.stroke();

    if (!animBank || !sliceTable || !spriteImg || !currentAnim) return;
    const kf = currentAnim.keyframes[keyframeIdx % Math.max(1, currentAnim.keyframes.length)];
    if (!kf) return;
    const cf = animBank.composite_frames[kf.comp_frame_index];
    if (!cf) return;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(flipX ? -zoom : zoom, zoom);

    for (const part of cf.parts) {
      const slice = sliceTable.slices[part.slice_index];
      if (!slice || slice.w <= 0 || slice.h <= 0) continue;
      const pf = part.flip_flags & 3;
      const pFlipX = (pf & 2) !== 0;
      const pFlipY = (pf & 1) !== 0;
      const partX = (pFlipX ? -1 : 1) * part.offset_x;
      const partY = (pFlipY ? -1 : 1) * part.offset_y;
      const drawX = partX - (pFlipX ? slice.w - slice.a : slice.a);
      const drawY = partY - (pFlipY ? slice.h - slice.b : slice.b);

      ctx.save();
      ctx.translate(drawX + (pFlipX ? slice.w : 0), drawY + (pFlipY ? slice.h : 0));
      ctx.scale(pFlipX ? -1 : 1, pFlipY ? -1 : 1);
      ctx.drawImage(spriteImg, slice.u, slice.v, slice.w, slice.h, 0, 0, slice.w, slice.h);
      ctx.restore();
    }

    ctx.restore();
  }, [animBank, sliceTable, spriteImg, currentAnim, keyframeIdx, zoom, flipX]);

  const audioResources = useMemo(
    () => resources.filter((r) => /AUDIO|WAV|MIDI|SOUND/i.test(r.type_name)),
    [resources]
  );

  const resourceTypes = useMemo(() => {
    const s = new Set(resources.map((r) => r.type_name));
    return ["ALL", ...Array.from(s).sort()];
  }, [resources]);

  const filteredResources = useMemo(() => {
    const q = resFilter.trim().toLowerCase();
    return resources.filter((r) => {
      if (resTypeFilter !== "ALL" && r.type_name !== resTypeFilter) return false;
      if (!q) return true;
      return (
        String(r.res_id ?? "").includes(q) ||
        r.type_name.toLowerCase().includes(q) ||
        r.pack.toLowerCase().includes(q) ||
        (r.notes ?? "").toLowerCase().includes(q) ||
        (r.extracted_paths ?? []).some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [resources, resFilter, resTypeFilter]);

  useEffect(() => {
    return () => {
      if (activeWavRef.current) {
        activeWavRef.current.pause();
        activeWavRef.current = null;
      }
      AudioManager.getInstance().stopAll();
    };
  }, []);

  const playAudioItem = async (res: ManifestResource) => {
    if (activeWavRef.current) {
      activeWavRef.current.pause();
      activeWavRef.current = null;
    }
    const audioMgr = AudioManager.getInstance();
    if (playingAudioId === res.res_id) {
      audioMgr.stopAll();
      setPlayingAudioId(null);
      return;
    }

    if (res.res_id === 1063) {
      await audioMgr.initAudio();
      audioMgr.playSlot(0);
      setPlayingAudioId(1063);
      return;
    }

    audioMgr.stopSlot(0);

    const wavPath = res.extracted_paths?.find((p) => p.endsWith(".wav"));
    if (wavPath) {
      const el = new Audio(`/assets/${wavPath}`);
      activeWavRef.current = el;
      setPlayingAudioId(res.res_id);
      el.onended = () => setPlayingAudioId(null);
      el.play().catch(() => setPlayingAudioId(null));
    }
  };

  return (
    <main style={{ minHeight: "100vh", background: "#120c09", color: "#f1e2c8", padding: "20px", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 18, borderBottom: "1px solid #3a2417", paddingBottom: 12 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, color: "#f3b45b" }}>
              God of War: Betrayal — Characters, Animations, Resources & Audio
            </h1>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#bda488" }}>
              Total Animation Banks: {bankIds.length} • Total Resources: {resources.length} • Audio Tracks: {audioResources.length}
            </p>
          </div>
          <Link
            href="/"
            style={{ background: "#8b2416", color: "#fff", padding: "8px 14px", borderRadius: 6, textDecoration: "none", fontWeight: 600, fontSize: 13 }}
          >
            ← Back to Game
          </Link>
        </header>

        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          {(
            [
              ["characters", `Characters & Animations (${bankIds.length})`],
              ["resources", `Resources (${resources.length})`],
              ["audio", `Sound & Music (${audioResources.length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              style={{
                padding: "8px 14px",
                borderRadius: 6,
                border: "1px solid #533220",
                background: tab === id ? "#a62e1b" : "#1f1510",
                color: "#f7ead4",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "characters" && (
          <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 16 }}>
            <aside style={{ background: "#1b120d", border: "1px solid #3a2417", borderRadius: 8, padding: 12, maxHeight: "75vh", overflowY: "auto" }}>
              <div style={{ fontSize: 12, color: "#c9a882", marginBottom: 8, fontWeight: 600 }}>
                SELECT CHARACTER / BANK
              </div>
              {bankIds.map((id) => {
                const info = CHARACTER_LABELS[id] ?? { name: `Bank ${id}`, category: "Entity" };
                const active = id === selectedBankId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedBankId(id)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "8px 10px",
                      marginBottom: 6,
                      borderRadius: 6,
                      border: active ? "1px solid #e69d45" : "1px solid #2e1d13",
                      background: active ? "#331b12" : "#150e0a",
                      color: "#f5e6cf",
                      cursor: "pointer",
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{info.name}</div>
                    <div style={{ fontSize: 11, color: "#b69877" }}>
                      Bank #{id} • Slice #{ANIM_TO_SLICE_MAP[id]} • {info.category}
                    </div>
                  </button>
                );
              })}
            </aside>

            <section style={{ background: "#1b120d", border: "1px solid #3a2417", borderRadius: 8, padding: 16 }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 18, color: "#f3b45b" }}>
                    {CHARACTER_LABELS[selectedBankId]?.name ?? `Bank ${selectedBankId}`}
                  </h2>
                  <div style={{ fontSize: 13, color: "#d5bea0", marginTop: 2 }}>
                    No. of Animations:{" "}
                    <strong style={{ color: "#ffd27d" }}>
                      {animBank ? animBank.animations.length : "Loading..."}
                    </strong>{" "}
                    • Selected Anim: <strong>#{selectedAnimIdx}</strong> • Keyframe:{" "}
                    <strong>
                      {currentAnim ? `${(keyframeIdx % Math.max(1, currentAnim.keyframes.length)) + 1}/${currentAnim.keyframes.length}` : "-"}
                    </strong>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    style={{ padding: "6px 12px", borderRadius: 5, border: "1px solid #533220", background: "#2b1911", color: "#fff", cursor: "pointer" }}
                  >
                    {isPlaying ? "⏸ Pause" : "▶ Play"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setKeyframeIdx((k) => (currentAnim ? (k + 1) % Math.max(1, currentAnim.keyframes.length) : 0));
                    }}
                    style={{ padding: "6px 10px", borderRadius: 5, border: "1px solid #533220", background: "#2b1911", color: "#fff", cursor: "pointer" }}
                  >
                    Step +1
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlipX((f) => !f)}
                    style={{ padding: "6px 10px", borderRadius: 5, border: "1px solid #533220", background: flipX ? "#8b2416" : "#2b1911", color: "#fff", cursor: "pointer" }}
                  >
                    Flip X
                  </button>
                  <select
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    style={{ padding: "6px 8px", borderRadius: 5, border: "1px solid #533220", background: "#2b1911", color: "#fff" }}
                  >
                    <option value={2}>2x</option>
                    <option value={3}>3x</option>
                    <option value={4}>4x</option>
                  </select>
                </div>
              </div>

              <canvas
                ref={canvasRef}
                width={420}
                height={280}
                style={{
                  width: "100%",
                  maxWidth: 520,
                  height: 280,
                  background: "#0d0806",
                  border: "1px solid #3d271a",
                  borderRadius: 6,
                  imageRendering: "pixelated",
                  display: "block",
                  marginBottom: 14,
                }}
              />

              <div style={{ fontSize: 12, color: "#c9a882", marginBottom: 8, fontWeight: 600 }}>
                ANIMATIONS LIST ({animBank?.animations.length ?? 0})
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxHeight: 210, overflowY: "auto" }}>
                {(animBank?.animations ?? []).map((anim) => {
                  const active = anim.anim_index === selectedAnimIdx;
                  return (
                    <button
                      key={anim.anim_index}
                      type="button"
                      onClick={() => {
                        setSelectedAnimIdx(anim.anim_index);
                        setKeyframeIdx(0);
                      }}
                      style={{
                        minWidth: 74,
                        padding: "6px 8px",
                        borderRadius: 5,
                        border: active ? "1px solid #f3b45b" : "1px solid #382317",
                        background: active ? "#8b2416" : "#150e0a",
                        color: "#f5e6cf",
                        cursor: "pointer",
                        fontSize: 12,
                      }}
                    >
                      Anim #{anim.anim_index}
                      <span style={{ display: "block", fontSize: 10, color: "#cbb08f" }}>
                        {anim.keyframe_count}f
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {tab === "resources" && (
          <section style={{ background: "#1b120d", border: "1px solid #3a2417", borderRadius: 8, padding: 16 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
              <input
                type="text"
                placeholder="Search by res_id, pack, path, or notes..."
                value={resFilter}
                onChange={(e) => setResFilter(e.target.value)}
                style={{ flex: 1, minWidth: 240, padding: "8px 10px", borderRadius: 6, border: "1px solid #533220", background: "#120c09", color: "#fff" }}
              />
              <select
                value={resTypeFilter}
                onChange={(e) => setResTypeFilter(e.target.value)}
                style={{ padding: "8px 10px", borderRadius: 6, border: "1px solid #533220", background: "#120c09", color: "#fff" }}
              >
                {resourceTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ maxHeight: "70vh", overflowY: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ textAlign: "left", borderBottom: "1px solid #3a2417", color: "#f3b45b" }}>
                    <th style={{ padding: 8 }}>Res ID</th>
                    <th style={{ padding: 8 }}>Pack</th>
                    <th style={{ padding: 8 }}>Type</th>
                    <th style={{ padding: 8 }}>Size</th>
                    <th style={{ padding: 8 }}>Extracted Path / Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResources.map((r, idx) => (
                    <tr key={`${r.res_id ?? r.res_id_hex}-${idx}`} style={{ borderBottom: "1px solid #261810" }}>
                      <td style={{ padding: 8, fontFamily: "monospace" }}>{r.res_id ?? r.res_id_hex}</td>
                      <td style={{ padding: 8 }}>{r.pack}</td>
                      <td style={{ padding: 8 }}>{r.type_name}</td>
                      <td style={{ padding: 8 }}>{r.original_size} B</td>
                      <td style={{ padding: 8, color: "#cbb08f" }}>
                        {r.extracted_paths?.[0] ?? ""} {r.notes ? `— ${r.notes}` : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {tab === "audio" && (
          <section style={{ background: "#1b120d", border: "1px solid #3a2417", borderRadius: 8, padding: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 12 }}>
              {audioResources.map((res) => {
                const meta = res.res_id ? AUDIO_DESCRIPTIONS[res.res_id] : undefined;
                const isThisPlaying = playingAudioId === res.res_id;
                return (
                  <div
                    key={res.res_id ?? res.res_id_hex}
                    style={{
                      background: "#150e0a",
                      border: "1px solid #382317",
                      borderRadius: 8,
                      padding: 12,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "#f3b45b" }}>
                        {meta?.title ?? `Audio #${res.res_id}`}
                      </div>
                      <div style={{ fontSize: 11, color: "#bda488", marginTop: 2 }}>
                        Res #{res.res_id} • {meta?.kind ?? res.type_name} • {res.original_size} B
                      </div>
                      <div style={{ fontSize: 11, color: "#8f775d", marginTop: 2 }}>
                        {res.extracted_paths?.[0] ?? ""}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => playAudioItem(res)}
                      style={{
                        padding: "7px 12px",
                        borderRadius: 6,
                        border: "1px solid #6b3d24",
                        background: isThisPlaying ? "#a62e1b" : "#2b1911",
                        color: "#fff",
                        cursor: "pointer",
                        fontWeight: 600,
                        fontSize: 12,
                      }}
                    >
                      {isThisPlaying ? "■ Stop" : "▶ Play"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
