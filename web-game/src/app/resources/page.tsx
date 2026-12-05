"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface JavaFileInfo {
  name: string;
  size: number;
  lines: number;
}

interface PackInfo {
  pack: string;
  pack_num: number;
  file_size: number;
  flags: number;
  size_width_bytes: number;
  entry_count: number;
  data_len: number;
}

interface ResourceEntry {
  pack: string;
  pack_num: number;
  index_in_pack: number;
  res_id: number;
  res_id_hex: string;
  type_u8: number;
  type_name: string;
  kind: "image" | "audio_wav" | "audio_midi" | "binary";
  original_size: number;
  magic_hex: string;
  preview_url: string | null;
  width: number | null;
  height: number | null;
}

interface ResourcesManifest {
  source_folder: string;
  generated_at: string;
  manifest_mf: string;
  icon: {
    name: string;
    size: number;
    url: string;
    width: number | null;
    height: number | null;
  } | null;
  java_files: JavaFileInfo[];
  summary: {
    pack_count: number;
    total_resources: number;
    image_count: number;
    wav_count: number;
    midi_count: number;
    type_counts: Record<string, number>;
  };
  packs: PackInfo[];
  resources: ResourceEntry[];
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ResourcesPage() {
  const [manifest, setManifest] = useState<ResourcesManifest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "resources" | "images" | "audio">("overview");
  const [packFilter, setPackFilter] = useState<string>("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedResource, setSelectedResource] = useState<ResourceEntry | null>(null);

  useEffect(() => {
    fetch("/assets/god_of_war_resources/manifest.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: ResourcesManifest) => {
        setManifest(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Failed to load manifest");
        setLoading(false);
      });
  }, []);

  const filteredResources = useMemo(() => {
    if (!manifest) return [];
    const q = searchQuery.trim().toLowerCase();
    return manifest.resources.filter((r) => {
      if (packFilter !== "ALL" && r.pack !== packFilter) return false;
      if (typeFilter !== "ALL" && r.type_name !== typeFilter) return false;
      if (!q) return true;
      return (
        r.pack.toLowerCase().includes(q) ||
        String(r.res_id).includes(q) ||
        r.res_id_hex.toLowerCase().includes(q) ||
        r.type_name.toLowerCase().includes(q)
      );
    });
  }, [manifest, packFilter, typeFilter, searchQuery]);

  const imageResources = useMemo(
    () => (manifest ? manifest.resources.filter((r) => r.kind === "image") : []),
    [manifest]
  );

  const audioResources = useMemo(
    () =>
      manifest
        ? manifest.resources.filter((r) => r.kind === "audio_wav" || r.kind === "audio_midi")
        : [],
    [manifest]
  );

  const uniqueTypes = useMemo(
    () => (manifest ? Object.keys(manifest.summary.type_counts).sort() : []),
    [manifest]
  );

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #27150d 0%, #120c09 65%)",
        color: "#f5e6d3",
        padding: "24px 20px 48px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            paddingBottom: 16,
            borderBottom: "1px solid rgba(243, 180, 91, 0.25)",
            marginBottom: 20,
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: "#d97706", fontWeight: 700, letterSpacing: 1.5 }}>
              DECOMPILED JAR ARCHIVE • GOD_OF_WAR
            </div>
            <h1 style={{ margin: "4px 0 0", fontSize: 28, color: "#f3b45b", letterSpacing: 0.5 }}>
              📦 God of War JAR Resources Explorer
            </h1>
            <p style={{ margin: "6px 0 0", fontSize: 13, color: "#cbb79e" }}>
              Unpacked directly from{" "}
              <code style={{ color: "#f3b45b" }}>god_of_war/god_of_war/</code> (RP1–RP33,{" "}
              <code>i.png</code>, <code>MANIFEST.MF</code> &amp; <code>.java</code> sources)
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link
              href="/"
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                background: "rgba(243, 180, 91, 0.14)",
                border: "1px solid rgba(243, 180, 91, 0.4)",
                color: "#f3b45b",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              🎮 Back to Game
            </Link>
            <Link
              href="/characters"
              style={{
                padding: "8px 14px",
                borderRadius: 8,
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                color: "#f5e6d3",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              🎭 Characters &amp; Assets
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
          {[
            { id: "overview", label: "📋 Overview & Sources" },
            {
              id: "resources",
              label: `🗂 All RP Resources (${manifest?.summary.total_resources ?? "..."})`,
            },
            {
              id: "images",
              label: `🖼 Images Gallery (${manifest?.summary.image_count ?? "..."})`,
            },
            {
              id: "audio",
              label: `🔊 Audio & Sound (${
                (manifest?.summary.wav_count ?? 0) + (manifest?.summary.midi_count ?? 0)
              })`,
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                style={{
                  padding: "9px 16px",
                  borderRadius: 8,
                  border: active
                    ? "1px solid #f3b45b"
                    : "1px solid rgba(243, 180, 91, 0.22)",
                  background: active ? "rgba(217, 119, 6, 0.28)" : "rgba(255, 255, 255, 0.04)",
                  color: active ? "#fde68a" : "#e5d5c3",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: 14,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {loading && (
          <div style={{ padding: 40, textAlign: "center", color: "#cbb79e" }}>
            Loading unpacked JAR resources...
          </div>
        )}

        {error && (
          <div
            style={{
              padding: 20,
              borderRadius: 10,
              background: "rgba(185, 28, 28, 0.2)",
              border: "1px solid rgba(248, 113, 113, 0.4)",
              color: "#fecaca",
            }}
          >
            Failed to load manifest: {error}
          </div>
        )}

        {!loading && !error && manifest && (
          <>
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div style={{ display: "grid", gap: 20 }}>
                {/* Summary Stat Cards */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                    gap: 12,
                  }}
                >
                  {[
                    { label: "RP Packs", value: manifest.summary.pack_count },
                    { label: "Total RP Entries", value: manifest.summary.total_resources },
                    { label: "PNG Images", value: manifest.summary.image_count },
                    { label: "WAV SFX", value: manifest.summary.wav_count },
                    { label: "MIDI Music", value: manifest.summary.midi_count },
                    { label: "Decompiled .java", value: manifest.java_files.length },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 10,
                        background: "rgba(255, 255, 255, 0.04)",
                        border: "1px solid rgba(243, 180, 91, 0.2)",
                      }}
                    >
                      <div style={{ fontSize: 12, color: "#cbb79e" }}>{stat.label}</div>
                      <div style={{ fontSize: 26, fontWeight: 700, color: "#f3b45b", marginTop: 4 }}>
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Manifest + Icon + Java Files */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                    gap: 16,
                  }}
                >
                  {/* META-INF & i.png */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: "rgba(0, 0, 0, 0.32)",
                      border: "1px solid rgba(243, 180, 91, 0.22)",
                    }}
                  >
                    <h2 style={{ margin: "0 0 12px", fontSize: 17, color: "#f3b45b" }}>
                      📜 META-INF/MANIFEST.MF &amp; App Icon
                    </h2>
                    {manifest.icon && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          marginBottom: 14,
                          padding: 10,
                          borderRadius: 8,
                          background: "rgba(255, 255, 255, 0.04)",
                        }}
                      >
                        <img
                          src={manifest.icon.url}
                          alt="i.png"
                          style={{
                            width: 48,
                            height: 48,
                            imageRendering: "pixelated",
                            border: "1px solid rgba(243, 180, 91, 0.3)",
                            borderRadius: 6,
                            background: "#000",
                          }}
                        />
                        <div style={{ fontSize: 13 }}>
                          <div style={{ fontWeight: 700, color: "#fde68a" }}>
                            {manifest.icon.name}
                          </div>
                          <div style={{ color: "#cbb79e" }}>
                            {manifest.icon.width} × {manifest.icon.height} px •{" "}
                            {formatBytes(manifest.icon.size)}
                          </div>
                        </div>
                      </div>
                    )}
                    <pre
                      style={{
                        margin: 0,
                        padding: 12,
                        borderRadius: 8,
                        background: "#0b0705",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        fontSize: 12,
                        color: "#e5d5c3",
                        overflowX: "auto",
                        lineHeight: 1.5,
                      }}
                    >
                      {manifest.manifest_mf.trim()}
                    </pre>
                  </div>

                  {/* Java Source Files */}
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: "rgba(0, 0, 0, 0.32)",
                      border: "1px solid rgba(243, 180, 91, 0.22)",
                    }}
                  >
                    <h2 style={{ margin: "0 0 12px", fontSize: 17, color: "#f3b45b" }}>
                      ☕ Decompiled Java Sources ({manifest.java_files.length} files)
                    </h2>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                      <thead>
                        <tr style={{ color: "#f3b45b", borderBottom: "1px solid rgba(243,180,91,0.2)" }}>
                          <th style={{ textAlign: "left", padding: "6px 8px" }}>File</th>
                          <th style={{ textAlign: "right", padding: "6px 8px" }}>Lines</th>
                          <th style={{ textAlign: "right", padding: "6px 8px" }}>Size</th>
                        </tr>
                      </thead>
                      <tbody>
                        {manifest.java_files.map((jf) => (
                          <tr
                            key={jf.name}
                            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                          >
                            <td style={{ padding: "7px 8px", fontFamily: "monospace", color: "#fde68a" }}>
                              {jf.name}
                            </td>
                            <td style={{ padding: "7px 8px", textAlign: "right", color: "#cbb79e" }}>
                              {jf.lines.toLocaleString()}
                            </td>
                            <td style={{ padding: "7px 8px", textAlign: "right", color: "#cbb79e" }}>
                              {formatBytes(jf.size)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* RP Packs Table */}
                <div
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    background: "rgba(0, 0, 0, 0.32)",
                    border: "1px solid rgba(243, 180, 91, 0.22)",
                  }}
                >
                  <h2 style={{ margin: "0 0 12px", fontSize: 17, color: "#f3b45b" }}>
                    📦 Resource Packs (RP1 – RP33)
                  </h2>
                  <p style={{ margin: "0 0 12px", fontSize: 12, color: "#cbb79e" }}>
                    Click any pack to inspect its unpacked entries.
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(175px, 1fr))",
                      gap: 10,
                    }}
                  >
                    {manifest.packs.map((p) => (
                      <button
                        key={p.pack}
                        onClick={() => {
                          setPackFilter(p.pack);
                          setTypeFilter("ALL");
                          setActiveTab("resources");
                        }}
                        style={{
                          textAlign: "left",
                          padding: "10px 12px",
                          borderRadius: 8,
                          background: "rgba(255, 255, 255, 0.04)",
                          border: "1px solid rgba(243, 180, 91, 0.2)",
                          color: "#f5e6d3",
                          cursor: "pointer",
                        }}
                      >
                        <div style={{ fontWeight: 700, color: "#f3b45b", fontSize: 15 }}>
                          {p.pack}
                        </div>
                        <div style={{ fontSize: 12, color: "#cbb79e", marginTop: 3 }}>
                          {p.entry_count} entries • {formatBytes(p.file_size)}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ALL RESOURCES TAB */}
            {activeTab === "resources" && (
              <div style={{ display: "grid", gap: 16 }}>
                {/* Filter Bar */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    alignItems: "center",
                    padding: 12,
                    borderRadius: 10,
                    background: "rgba(0, 0, 0, 0.3)",
                    border: "1px solid rgba(243, 180, 91, 0.2)",
                  }}
                >
                  <input
                    type="text"
                    placeholder="Search res_id, hex, pack, type..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      flex: "1 1 220px",
                      padding: "8px 12px",
                      borderRadius: 6,
                      border: "1px solid rgba(243, 180, 91, 0.3)",
                      background: "#160e0a",
                      color: "#f5e6d3",
                      fontSize: 13,
                    }}
                  />
                  <select
                    value={packFilter}
                    onChange={(e) => setPackFilter(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      borderRadius: 6,
                      border: "1px solid rgba(243, 180, 91, 0.3)",
                      background: "#160e0a",
                      color: "#f5e6d3",
                      fontSize: 13,
                    }}
                  >
                    <option value="ALL">All Packs ({manifest.packs.length})</option>
                    {manifest.packs.map((p) => (
                      <option key={p.pack} value={p.pack}>
                        {p.pack} ({p.entry_count})
                      </option>
                    ))}
                  </select>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      borderRadius: 6,
                      border: "1px solid rgba(243, 180, 91, 0.3)",
                      background: "#160e0a",
                      color: "#f5e6d3",
                      fontSize: 13,
                    }}
                  >
                    <option value="ALL">All Types ({manifest.summary.total_resources})</option>
                    {uniqueTypes.map((t) => (
                      <option key={t} value={t}>
                        {t} ({manifest.summary.type_counts[t]})
                      </option>
                    ))}
                  </select>
                  <span style={{ fontSize: 13, color: "#cbb79e" }}>
                    Showing {filteredResources.length} of {manifest.resources.length}
                  </span>
                </div>

                {/* Selected Resource Preview Panel */}
                {selectedResource && (
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: "rgba(217, 119, 6, 0.12)",
                      border: "1px solid rgba(243, 180, 91, 0.45)",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 18,
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12, color: "#f3b45b", fontWeight: 700 }}>
                        SELECTED ENTRY • {selectedResource.pack}
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>
                        res_id {selectedResource.res_id} ({selectedResource.res_id_hex}) —{" "}
                        {selectedResource.type_name}
                      </div>
                      <div style={{ fontSize: 13, color: "#cbb79e", marginTop: 4 }}>
                        Size: {formatBytes(selectedResource.original_size)} • Type Byte:{" "}
                        {selectedResource.type_u8} • Magic:{" "}
                        <code>{selectedResource.magic_hex}</code>
                        {selectedResource.width && selectedResource.height
                          ? ` • ${selectedResource.width}×${selectedResource.height} px`
                          : ""}
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      {selectedResource.kind === "image" && selectedResource.preview_url && (
                        <img
                          src={selectedResource.preview_url}
                          alt={`res_${selectedResource.res_id}`}
                          style={{
                            maxHeight: 160,
                            maxWidth: 320,
                            imageRendering: "pixelated",
                            background: "#000",
                            border: "1px solid rgba(243, 180, 91, 0.35)",
                            borderRadius: 6,
                            padding: 4,
                          }}
                        />
                      )}
                      {selectedResource.kind === "audio_wav" && selectedResource.preview_url && (
                        <audio controls src={selectedResource.preview_url} />
                      )}
                      {selectedResource.kind === "audio_midi" && selectedResource.preview_url && (
                        <a
                          href={selectedResource.preview_url}
                          download
                          style={{
                            padding: "8px 12px",
                            borderRadius: 6,
                            background: "#d97706",
                            color: "#120c09",
                            fontWeight: 700,
                            textDecoration: "none",
                            fontSize: 13,
                          }}
                        >
                          ⬇ Download MIDI
                        </a>
                      )}
                      <button
                        onClick={() => setSelectedResource(null)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: 6,
                          border: "1px solid rgba(255,255,255,0.2)",
                          background: "transparent",
                          color: "#f5e6d3",
                          cursor: "pointer",
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )}

                {/* Resources Table */}
                <div
                  style={{
                    overflowX: "auto",
                    borderRadius: 12,
                    border: "1px solid rgba(243, 180, 91, 0.22)",
                    background: "rgba(0, 0, 0, 0.3)",
                  }}
                >
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr
                        style={{
                          background: "rgba(243, 180, 91, 0.1)",
                          color: "#f3b45b",
                          textAlign: "left",
                        }}
                      >
                        <th style={{ padding: "10px 12px" }}>Pack</th>
                        <th style={{ padding: "10px 12px" }}>res_id</th>
                        <th style={{ padding: "10px 12px" }}>Type</th>
                        <th style={{ padding: "10px 12px", textAlign: "right" }}>Size</th>
                        <th style={{ padding: "10px 12px" }}>Magic Bytes</th>
                        <th style={{ padding: "10px 12px" }}>Preview</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredResources.map((r) => (
                        <tr
                          key={`${r.pack}-${r.res_id}`}
                          onClick={() => setSelectedResource(r)}
                          style={{
                            borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                            cursor: "pointer",
                            background:
                              selectedResource?.res_id === r.res_id
                                ? "rgba(217, 119, 6, 0.16)"
                                : "transparent",
                          }}
                        >
                          <td style={{ padding: "8px 12px", fontWeight: 700, color: "#fde68a" }}>
                            {r.pack}
                          </td>
                          <td style={{ padding: "8px 12px", fontFamily: "monospace" }}>
                            {r.res_id}{" "}
                            <span style={{ color: "#9c8770", fontSize: 11 }}>({r.res_id_hex})</span>
                          </td>
                          <td style={{ padding: "8px 12px" }}>{r.type_name}</td>
                          <td style={{ padding: "8px 12px", textAlign: "right", color: "#cbb79e" }}>
                            {formatBytes(r.original_size)}
                          </td>
                          <td
                            style={{
                              padding: "8px 12px",
                              fontFamily: "monospace",
                              fontSize: 11,
                              color: "#cbb79e",
                            }}
                          >
                            {r.magic_hex}
                          </td>
                          <td style={{ padding: "8px 12px" }}>
                            {r.kind === "image" && r.preview_url ? (
                              <span style={{ color: "#86efac", fontSize: 12 }}>
                                🖼 PNG ({r.width}×{r.height})
                              </span>
                            ) : r.kind === "audio_wav" ? (
                              <span style={{ color: "#93c5fd", fontSize: 12 }}>🔊 WAV Audio</span>
                            ) : r.kind === "audio_midi" ? (
                              <span style={{ color: "#c4b5fd", fontSize: 12 }}>🎵 MIDI</span>
                            ) : (
                              <span style={{ color: "#9c8770", fontSize: 12 }}>Binary</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* IMAGES GALLERY TAB */}
            {activeTab === "images" && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                  gap: 14,
                }}
              >
                {manifest.icon && (
                  <div
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      background: "rgba(0, 0, 0, 0.35)",
                      border: "1px solid rgba(243, 180, 91, 0.3)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        height: 140,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#0b0705",
                        borderRadius: 8,
                      }}
                    >
                      <img
                        src={manifest.icon.url}
                        alt="i.png"
                        style={{ maxHeight: 128, maxWidth: "100%", imageRendering: "pixelated" }}
                      />
                    </div>
                    <div style={{ fontWeight: 700, color: "#f3b45b", fontSize: 14 }}>
                      i.png (MIDlet Icon)
                    </div>
                    <div style={{ fontSize: 12, color: "#cbb79e" }}>
                      {manifest.icon.width}×{manifest.icon.height} px •{" "}
                      {formatBytes(manifest.icon.size)}
                    </div>
                  </div>
                )}

                {imageResources.map((img) => (
                  <div
                    key={img.res_id}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      background: "rgba(0, 0, 0, 0.35)",
                      border: "1px solid rgba(243, 180, 91, 0.2)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        height: 140,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#0b0705",
                        borderRadius: 8,
                        overflow: "hidden",
                        padding: 6,
                      }}
                    >
                      {img.preview_url && (
                        <img
                          src={img.preview_url}
                          alt={`res_${img.res_id}`}
                          style={{ maxHeight: 128, maxWidth: "100%", imageRendering: "pixelated" }}
                        />
                      )}
                    </div>
                    <div style={{ fontWeight: 700, color: "#fde68a", fontSize: 14 }}>
                      {img.pack} • res_id {img.res_id}
                    </div>
                    <div style={{ fontSize: 12, color: "#cbb79e" }}>
                      {img.width}×{img.height} px • {formatBytes(img.original_size)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* AUDIO TAB */}
            {activeTab === "audio" && (
              <div style={{ display: "grid", gap: 12 }}>
                {audioResources.map((a) => (
                  <div
                    key={a.res_id}
                    style={{
                      padding: 14,
                      borderRadius: 10,
                      background: "rgba(0, 0, 0, 0.35)",
                      border: "1px solid rgba(243, 180, 91, 0.22)",
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, color: "#f3b45b", fontSize: 15 }}>
                        {a.pack} • res_id {a.res_id} ({a.res_id_hex})
                      </div>
                      <div style={{ fontSize: 12, color: "#cbb79e", marginTop: 3 }}>
                        {a.type_name} • {formatBytes(a.original_size)}
                      </div>
                    </div>

                    {a.kind === "audio_wav" && a.preview_url ? (
                      <audio controls src={a.preview_url} />
                    ) : a.preview_url ? (
                      <a
                        href={a.preview_url}
                        download
                        style={{
                          padding: "8px 14px",
                          borderRadius: 8,
                          background: "rgba(243, 180, 91, 0.2)",
                          border: "1px solid rgba(243, 180, 91, 0.45)",
                          color: "#fde68a",
                          textDecoration: "none",
                          fontWeight: 600,
                          fontSize: 13,
                        }}
                      >
                        ⬇ Download MIDI ({formatBytes(a.original_size)})
                      </a>
                    ) : null}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
