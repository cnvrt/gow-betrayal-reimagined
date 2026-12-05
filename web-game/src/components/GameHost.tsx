"use client";

import React, { useEffect, useState } from "react";
import { LEVEL_METADATA, NATIVE_HEIGHT, NATIVE_WIDTH } from "../game/constants";
import {
  EVENT_CAMERA_PAN,
  EVENT_SELECT_KRATOS_ANIM,
  EVENT_SELECT_LEVEL,
  EVENT_SELECT_SCENE,
  EVENT_TELEMETRY_UPDATE,
  EVENT_TOGGLE_DEBUG_FLAG,
  EVENT_VIRTUAL_KEY,
  EVENT_VIRTUAL_KEY_DOWN,
  EVENT_VIRTUAL_KEY_UP,
  GameEvents,
} from "../game/systems/EventBus";
import type { DebugTelemetry } from "../game/types/assets";
import PhaserCanvas from "./PhaserCanvas";

export default function GameHost() {
  const [telemetry, setTelemetry] = useState<DebugTelemetry | null>(null);
  const [showInspector, setShowInspector] = useState<boolean>(false);
  const [manuallyToggled, setManuallyToggled] = useState<boolean>(false);
  const activeKeys = React.useRef(new Set<string>());

  useEffect(() => {
    return GameEvents.on<DebugTelemetry>(EVENT_TELEMETRY_UPDATE, (data) => {
      setTelemetry(data);
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (manuallyToggled) {
        setShowInspector(window.innerWidth > 860);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [manuallyToggled]);

  useEffect(() => {
    const handleClearKeys = () => {
      activeKeys.current.clear();
      updateGlobalInputState();
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, "UP");
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, "DOWN");
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, "LEFT");
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, "RIGHT");
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, "ACTION");
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, "WEAPON");
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, "POWERUP");
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, "PAUSE");
    };

    window.addEventListener("blur", handleClearKeys);
    document.addEventListener("visibilitychange", handleClearKeys);
    return () => {
      window.removeEventListener("blur", handleClearKeys);
      document.removeEventListener("visibilitychange", handleClearKeys);
    };
  }, []);

  const currentLevelId = telemetry?.levelResId ?? 9217;
  const currentAnimIdx = telemetry?.kratosAnimIndex ?? 0;
  const maxAnims = telemetry?.kratosTotalAnims ?? 122;

  const updateGlobalInputState = () => {
    if (typeof window !== "undefined") {
      const keys = Array.from(activeKeys.current);
      const actionMap: Record<string, number> = {
        UP: 1,
        LEFT: 2,
        POWERUP: 3,
        RIGHT: 5,
        DOWN: 6,
        ACTION: 8,
        WEAPON: 27,
        PAUSE: 29,
      };
      let heldMask = 0;
      for (const k of keys) {
        if (actionMap[k]) heldMask |= (1 << actionMap[k]);
      }
      (window as any).__GOW_INPUT_STATE__ = {
        activeVirtualKeys: keys,
        heldMask: heldMask,
        pressedMask: keys.length > 0 ? 1 : 0,
      };
    }
  };

  const bindHoldKey = (action: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {}
      activeKeys.current.add(action);
      updateGlobalInputState();
      GameEvents.emit(EVENT_VIRTUAL_KEY_DOWN, action);
    },
    onPointerUp: (e: React.PointerEvent) => {
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {}
      activeKeys.current.delete(action);
      updateGlobalInputState();
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, action);
    },
    onPointerCancel: (e: React.PointerEvent) => {
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {}
      activeKeys.current.delete(action);
      updateGlobalInputState();
      GameEvents.emit(EVENT_VIRTUAL_KEY_UP, action);
    },
  });

  const pulseKey = (action: string) => {
    GameEvents.emit(EVENT_VIRTUAL_KEY, action);
  };

  return (
    <main className="app-shell">
      <header className="top-banner">
        <div className="brand-block">
          <span className="badge-phase">PHASE 7 OPTIMIZED</span>
          <h1>GOD OF WAR: BETRAYAL (2007 J2ME)</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div className="specs-pill">
            Native Viewport: <strong>{NATIVE_WIDTH} × {NATIVE_HEIGHT}</strong> (3:4 Aspect Locked • High-Res 22×22 Tiles)
          </div>
          <a
            href="/characters"
            className="ctrl-btn"
            style={{ width: "auto", flex: "none", padding: "6px 12px", textDecoration: "none" }}
          >
            🎭 Characters & Assets
          </a>
          <a
            href="/resources"
            className="ctrl-btn"
            style={{ width: "auto", flex: "none", padding: "6px 12px", textDecoration: "none" }}
          >
            📦 Resources
          </a>
          <button
            type="button"
            className={`ctrl-btn ${showInspector ? "active" : ""}`}
            data-testid="toggle-inspector"
            onClick={() => {
              setManuallyToggled(true);
              setShowInspector((prev) => !prev);
            }}
            style={{ width: "auto", flex: "none", padding: "6px 12px" }}
          >
            🛠 Inspector
          </button>
        </div>
      </header>

      <section className="workspace-grid">
        {/* Left / Center: Handset Frame + Virtual Keypad */}
        <div className="handset-column">
          <div className="handset-bezel">
            <div className="handset-speaker" />
            <div className="canvas-aspect-box">
              <PhaserCanvas />
            </div>
            <div className="handset-label">SONY ERICSSON / NOKIA S60 • {NATIVE_WIDTH}×{NATIVE_HEIGHT}</div>
          </div>

          {/* Virtual D-Pad & Action Controls for Mobile & Desktop */}
          <div className="virtual-pad-bar">
            {/* Top Softkey Bar: WEAPON (LSK), POWER UP (#), & PAUSE (RSK) */}
            <div className="softkey-bar" style={{ display: "flex", justifyContent: "space-between", width: "100%", marginBottom: "8px", gap: "8px" }}>
              <button
                type="button"
                className="pad-btn"
                data-testid="vk-WEAPON"
                {...bindHoldKey("WEAPON")}
                title="Cycle Weapon / Magic (X / K / *)"
                style={{ flex: 1 }}
              >
                ★ WPN (*)
              </button>
              <button
                type="button"
                className="pad-btn"
                data-testid="vk-POWERUP"
                {...bindHoldKey("POWERUP")}
                onClick={() => {
                  pulseKey("POWERUP");
                  GameEvents.emit("powerup-toggle");
                }}
                title="Power Up Menu (E / U / #)"
                style={{ flex: 1 }}
              >
                # PWR UP
              </button>
              <button
                type="button"
                tabIndex={-1}
                className="pad-btn pause-pulse-btn"
                data-testid="vk-PAUSE"
                {...bindHoldKey("PAUSE")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pulseKey("PAUSE");
                  }
                }}
                title="Pause Game / Menu (P / Escape)"
                style={{ flex: 1 }}
              >
                ⏸ MENU
              </button>
            </div>

            <div className="dpad-cluster">
              <button
                type="button"
                className="pad-btn"
                data-testid="vk-UP"
                {...bindHoldKey("UP")}
                title="Jump / Double Jump / Climb Up (W / Up / 2)"
              >
                ▲ JUMP (2)
              </button>
              <div className="dpad-mid-row">
                <button
                  type="button"
                  className="pad-btn"
                  data-testid="vk-LEFT"
                  {...bindHoldKey("LEFT")}
                  title="Run Left / Climb Turn (A / Left / 4)"
                >
                  ◄ LEFT (4)
                </button>
                <button
                  type="button"
                  className="pad-btn action-btn"
                  data-testid="vk-ACTION"
                  {...bindHoldKey("ACTION")}
                  title="Attack / Action (Space / Z / J / 5)"
                >
                  ⚔ ACT (5)
                </button>
                <button
                  type="button"
                  className="pad-btn"
                  data-testid="vk-RIGHT"
                  {...bindHoldKey("RIGHT")}
                  title="Run Right / Climb Turn (D / Right / 6)"
                >
                  ► RIGHT (6)
                </button>
              </div>
              <div className="dpad-mid-row">
                <button
                  type="button"
                  className="pad-btn"
                  data-testid="vk-DOWN"
                  {...bindHoldKey("DOWN")}
                  title="Crouch / Open Chest / Pull Lever / Drop (S / Down / 8)"
                >
                  ▼ DOWN (8)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Phase 4 State Machine, Physics & Asset Inspector Panel */}
        {showInspector && (
          <aside className="debug-panel">
          <div className="panel-card">
            <h2>SCENE &amp; LEVEL SELECTOR</h2>
            <div className="scene-tabs">
              {(["PlayScene", "MenuScene", "SplashScene"] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  className={`tab-btn ${telemetry?.activeScene === sc ? "active" : ""}`}
                  onClick={() => GameEvents.emit(EVENT_SELECT_SCENE, sc)}
                >
                  {sc.replace("Scene", "")}
                </button>
              ))}
            </div>

            <label className="control-label" htmlFor="level-select">
              Decoded Level Bitstream (type=245):
            </label>
            <select
              id="level-select"
              className="control-select"
              value={currentLevelId}
              onChange={(e) => {
                GameEvents.emit(EVENT_SELECT_SCENE, "PlayScene");
                GameEvents.emit(EVENT_SELECT_LEVEL, Number(e.target.value));
              }}
            >
              {LEVEL_METADATA.map((lvl) => (
                <option key={lvl.resId} value={lvl.resId}>
                  [{lvl.resId}] {lvl.title} (Pal: {lvl.paletteVariant === -1 ? "Default" : lvl.paletteVariant})
                </option>
              ))}
            </select>
          </div>

          <div className="panel-card">
            <h2>KRATOS ANIMATION INSPECTOR (28672)</h2>
            <div className="anim-stepper">
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => GameEvents.emit(EVENT_SELECT_KRATOS_ANIM, currentAnimIdx - 1)}
              >
                [ Prev
              </button>
              <span className="anim-counter">
                Anim <strong>#{currentAnimIdx}</strong> / {maxAnims - 1}
              </span>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => GameEvents.emit(EVENT_SELECT_KRATOS_ANIM, currentAnimIdx + 1)}
              >
                Next ]
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={Math.max(1, maxAnims - 1)}
              value={currentAnimIdx}
              onChange={(e) => GameEvents.emit(EVENT_SELECT_KRATOS_ANIM, Number(e.target.value))}
              className="anim-slider"
            />
          </div>

          <div className="panel-card">
            <h2>CAMERA &amp; LAYER TOGGLES</h2>
            <div className="toggle-grid">
              <button
                type="button"
                className={`ctrl-btn ${telemetry?.showHitboxes ? "active" : ""}`}
                onClick={() => GameEvents.emit(EVENT_TOGGLE_DEBUG_FLAG, "hitboxes")}
              >
                Hitboxes (H)
              </button>
              <button
                type="button"
                className={`ctrl-btn ${telemetry?.showCollisionGrid ? "active" : ""}`}
                onClick={() => GameEvents.emit(EVENT_TOGGLE_DEBUG_FLAG, "collision")}
              >
                Collision Grid (G)
              </button>
              <button
                type="button"
                className={`ctrl-btn ${telemetry?.showHud ? "active" : ""}`}
                onClick={() => GameEvents.emit(EVENT_TOGGLE_DEBUG_FLAG, "hud")}
              >
                HUD Layer
              </button>
              <button
                type="button"
                className={`ctrl-btn ${telemetry?.showDebugOverlay ? "active" : ""}`}
                onClick={() => GameEvents.emit(EVENT_TOGGLE_DEBUG_FLAG, "debugOverlay")}
              >
                Canvas Telemetry
              </button>
            </div>

            <div className="cam-pan-row">
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => GameEvents.emit(EVENT_CAMERA_PAN, { dx: -64, dy: 0 })}
              >
                Cam ◄
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => GameEvents.emit(EVENT_CAMERA_PAN, { dx: 0, dy: -64 })}
              >
                Cam ▲
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => GameEvents.emit(EVENT_TOGGLE_DEBUG_FLAG, "resetCamera")}
              >
                Track Kratos
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => GameEvents.emit(EVENT_CAMERA_PAN, { dx: 0, dy: 64 })}
              >
                Cam ▼
              </button>
              <button
                type="button"
                className="ctrl-btn"
                onClick={() => GameEvents.emit(EVENT_CAMERA_PAN, { dx: 64, dy: 0 })}
              >
                Cam ►
              </button>
            </div>
          </div>

          <div className="panel-card telemetry-card">
            <h2>LIVE PHYSICS &amp; RENDER TELEMETRY</h2>
            {telemetry ? (
              <dl className="telemetry-list">
                <div>
                  <dt>Active Scene</dt>
                  <dd>{telemetry.activeScene}</dd>
                </div>
                <div>
                  <dt>Kratos State (e.hE)</dt>
                  <dd>
                    <strong>
                      #{telemetry.kratosStateId ?? 0} ({telemetry.kratosStateName ?? "IDLE"})
                    </strong>
                  </dd>
                </div>
                <div>
                  <dt>Sensor &amp; Posture Flags</dt>
                  <dd>{telemetry.kratosFlags ?? "GROUND"}</dd>
                </div>
                <div>
                  <dt>Input State (e.s / e.t)</dt>
                  <dd>{telemetry.activeInput ?? "s:0(NONE) t:0(NONE)"}</dd>
                </div>
                <div>
                  <dt>Kratos World &amp; Tile</dt>
                  <dd>
                    px({telemetry.kratosPos.x}, {telemetry.kratosPos.y}) • tile(
                    {telemetry.kratosTilePos?.tx ?? 0}, {telemetry.kratosTilePos?.ty ?? 0}) • sub(
                    {telemetry.kratosSubTile?.hl ?? 0}, {telemetry.kratosSubTile?.hm ?? 0})
                  </dd>
                </div>
                <div>
                  <dt>Root Motion Step (a, b)</dt>
                  <dd>
                    dx={telemetry.kratosRootMotion.dx}, dy={telemetry.kratosRootMotion.dy}
                  </dd>
                </div>
                <div>
                  <dt>Camera Scroll (iV, iW)</dt>
                  <dd>
                    ({telemetry.cameraPos.x}, {telemetry.cameraPos.y})
                  </dd>
                </div>
                <div>
                  <dt>Level Resource ID</dt>
                  <dd>
                    {telemetry.levelResId} ({telemetry.levelTitle})
                  </dd>
                </div>
                <div>
                  <dt>Active Anim / KF / CF</dt>
                  <dd>
                    Seq #{telemetry.kratosAnimIndex} • KF #{telemetry.kratosKeyframeIndex} → CF #
                    {telemetry.kratosCompFrameIndex} ({telemetry.kratosPartCount} parts,{" "}
                    {telemetry.kratosBoxCount} boxes)
                  </dd>
                </div>
                <div>
                  <dt>Rendered Stamps / Entities</dt>
                  <dd>
                    {telemetry.renderedStampsCount} stamp parts • {telemetry.renderedEntitiesCount} anim players
                  </dd>
                </div>
                <div>
                  <dt>Active Enemies</dt>
                  <dd data-testid="telemetry-enemies">{telemetry.enemiesSummary ?? "none"}</dd>
                </div>
                <div>
                  <dt>Doors / Gates</dt>
                  <dd data-testid="telemetry-doors">{telemetry.doorsSummary ?? "none"}</dd>
                </div>
              </dl>
            ) : (
              <p className="muted-status">Waiting for PhaserBootScene telemetry...</p>
            )}
          </div>
        </aside>
      )}
      </section>
    </main>
  );
}
