import * as Phaser from "phaser";
import { LEVEL_METADATA, MAX_TICK_MS, MIN_TICK_MS, NATIVE_HEIGHT, NATIVE_WIDTH, TILE_SIZE } from "../constants";
import { AssetRegistry } from "../systems/AssetRegistry";
import { BitmapFontRenderer } from "../systems/BitmapFontRenderer";
import { CameraController } from "../systems/CameraController";
import { CompositeAnimPlayer } from "../systems/CompositeAnimPlayer";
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
} from "../systems/EventBus";
import { InputManager } from "../systems/InputManager";
import { KratosController } from "../systems/KratosController";
import { LevelRenderer, type SoulBarrierInstance } from "../systems/LevelRenderer";
import { SliceLoader } from "../systems/SliceLoader";
import { OrbManager } from "../systems/OrbManager";
import { EnemyManager } from "../systems/EnemyManager";
import { EnemyController } from "../systems/EnemyController";
import { QTEManager } from "../systems/QTEManager";
import { ProgressionManager } from "../systems/ProgressionManager";
import { AudioManager } from "../systems/AudioManager";
import { parseCheatParams, tileCoordToPixel, type CheatParams } from "../systems/CheatParams";
import type { AnimHitbox } from "../types/assets";

/**
 * PlayScene: Phase 4 Gameplay Engine, Camera, Player Movement, Animation & Collision Scene.
 *
 * Implements:
 * - Layered LevelRenderer (Base 16x16 Tileset 2058 + Static Background/Foreground Stamps 3073/3076 + Interactive Props)
 * - KratosController (`e.java` state machine `s(int)`, root-motion physics, gravity, and sub-tile DDA collision solver `f(int, int)` / `g(int, int)`)
 * - InputManager (`s` single-tick press & `t` held directional/action priority matching `e.i()` / `e.j()`)
 * - CameraController (`e.m()` 8-bit fixed-point tracking, `±44` px look-ahead, `+52` px climb offset, Group 3 pan zones, door focus, and landing shake)
 * - Authentic Top-Left HUD (`1025`/`1036`, dynamic weapon icon `5 + fQ`, Health/Magic Bars, Red Orb Counter `1031`, and `@` Context Prompt `1027` at `(12, 183)`)
 * - Debug Mode (Hitbox/Hurtbox wireframes `J[]`, Kratos collision sensor box, 16-bit Tile Collision Grid `jb[]`, and live state telemetry)
 */
export class PlayScene extends Phaser.Scene {
  private levelRenderer!: LevelRenderer;
  private cameraController!: CameraController;
  private inputManager!: InputManager;
  private kratos!: KratosController;
  private orbManager!: OrbManager;
  private enemyManager!: EnemyManager;
  private qteManager!: QTEManager;
  private progressionManager!: ProgressionManager;
  private audioManager: AudioManager = AudioManager.get();

  private hudContainer!: Phaser.GameObjects.Container;
  private hudOrbsContainer!: Phaser.GameObjects.Container;
  private lastDisplayedOrbs: number = -1;
  private bossEnemy: EnemyController | null = null;
  private hudWeaponIcon?: Phaser.GameObjects.Image;
  private hudBarsGfx?: Phaser.GameObjects.Graphics;
  private lastHudHp: number = -1;
  private lastHudMp: number = -1;
  private lastHudMaxHp: number = -1;
  private lastHudMaxMp: number = -1;
  private hudHealthBar?: Phaser.GameObjects.Graphics;
  private hudComboText?: Phaser.GameObjects.Text;
  private lastWeaponIconIdx: number = -1;
  private contextPromptPlayer?: CompositeAnimPlayer;
  private lastContextAnimIdx: number = -1;

  private debugOverlayGraphics!: Phaser.GameObjects.Graphics;
  private debugHudText!: Phaser.GameObjects.Text;

  private currentLevelResId: number = 9217;
  private isPaused: boolean = false;
  private isGameOver: boolean = false;
  private isVictory: boolean = false;
  private pauseMenuContainer?: Phaser.GameObjects.Container;
  private gameOverContainer?: Phaser.GameObjects.Container;
  private victoryContainer?: Phaser.GameObjects.Container;
  private selectedPauseIdx: number = 0;
  public tickCount: number = 0;

  public showHitboxes: boolean = false;
  public showCollisionGrid: boolean = false;
  public showHud: boolean = true;
  public showDebugOverlay: boolean = false;

  public uiMode: "PLAY" | "CUTSCENE" | "DIALOGUE" | "POWERUP" | "SECRET_CHEST" = "PLAY";
  private secretChestContainer?: Phaser.GameObjects.Container;
  private secretChestStatusTextContainer?: Phaser.GameObjects.Container;
  private secretChestIconPlayer?: CompositeAnimPlayer;
  private secretChestKind: "gorgon_eye" | "phoenix_feather" | null = null;
  private secretChestRemaining: number = 0;
  private secretChestStepTimerMs: number = 0;
  private secretChestLingerMs: number = 0;
  private secretChestTargetMax: number = 0;
  private secretChestSecondPhaseShown: boolean = false;
  private grabbedEnemy: EnemyController | null = null;
  private qteTargetEnemy: EnemyController | null = null;

  private dialogueCurId: number = -1;
  private dialogueEndId: number = -1;
  private dialogueContainer?: Phaser.GameObjects.Container;
  private dialoguePages: string[][] = [];
  private dialoguePageIndex: number = 0;
  private dialogueSpeaker: number = -1;
  private dialogueBlinkTimer: number = 0;
  private dialogueArrow?: Phaser.GameObjects.Graphics;
  private pendingLevelComplete: boolean = false;

  private cutsceneStep: number = 0;
  private cutsceneAnimChain: number[] = [];
  private cutsceneChainIdx: number = 0;
  private cutsceneElapsedMs: number = 0;
  private cutsceneFallVy: number = 0;
  private cutsceneFallTimerMs: number = 0;

  public selectedWeaponIdx: number = 0; // 0 = Blades, 1 = Artemis, 2 = Medusa, 3 = Hades
  private powerUpContainer?: Phaser.GameObjects.Container;
  private powerUpMaskGfx?: Phaser.GameObjects.Graphics;
  private powerUpTextContainer?: Phaser.GameObjects.Container;
  private powerUpFlashTimerMs: number = 0;
  private powerUpDrainHold: number = 0;
  private powerUpScrolling: boolean = false;
  private powerUpPendingWeaponIdx: number = 0;
  private powerUpOrigSlices: number[][] | null = null;
  private lastVirtualPowerUpDownAt: number = 0;
  private suppressVirtualPowerUpCount: number = 0;
  private powerUpFireTex?: Phaser.Textures.CanvasTexture;
  private powerUpFireBuf: Uint8Array = new Uint8Array(144 * 95);
  private powerUpFireToggle: boolean = false;
  private powerUpFireTimer: number = 0;
  private powerUpFireImgData?: ImageData;
  private powerUpBloodPlayer?: CompositeAnimPlayer;
  private powerUpFramePlayer?: CompositeAnimPlayer;

  private softkeyContainer!: Phaser.GameObjects.Container;
  private softkeyLeftText: string = "";
  private softkeyRightText: string = "";
  private softkeyCenterText: string = "";
  private softkeyLeftGfx?: Phaser.GameObjects.Container;
  private softkeyRightGfx?: Phaser.GameObjects.Container;
  private softkeyCenterGfx?: Phaser.GameObjects.Container;

  private grappleIcon?: Phaser.GameObjects.Image | null;
  private overheadPromptActive: boolean = false;

  // Manual animation preview override (`[` / `]` or dropdown selector)
  private manualAnimOverride: boolean = false;
  private lastCulledCamX: number = -9999;
  private lastCulledCamY: number = -9999;
  private telemetryFrameCount: number = 0;

  private hitEnemiesThisSwing: Map<EnemyController, Set<number>> = new Map();
  private lastKratosAttackState: number = -1;
  private lastKratosAnimIndex: number = -1;
  private hadesCastTriggered: boolean = false;
  private shouldResumeSave: boolean = false;
  private cheatsConfig?: CheatParams;
  private godMode: boolean = false;
  private oneHitKill: boolean = false;
  private cheatsEnabled: boolean = false;
  private lastSavedCheckpointKey: string = "";
  private saveThrottleMs: number = 0;

  private cleanupListeners: (() => void)[] = [];

  constructor() {
    super({ key: "PlayScene" });
  }

  init(data?: { levelResId?: number; resumeFromSave?: boolean; cheatsConfig?: CheatParams }): void {
    this.currentLevelResId = data?.levelResId ?? 9217;
    this.shouldResumeSave = Boolean(data?.resumeFromSave);
    this.cheatsConfig = data?.cheatsConfig ?? parseCheatParams();
    if (
      !this.shouldResumeSave &&
      this.currentLevelResId !== 9216 &&
      this.cheatsConfig.levelResId !== undefined
    ) {
      this.currentLevelResId = this.cheatsConfig.levelResId;
    }
    this.selectedWeaponIdx = 0;
    this.lastSavedCheckpointKey = "";
    this.lastDisplayedOrbs = -1;
    this.lastHudHp = -1;
    this.lastHudMp = -1;
    this.lastHudMaxHp = -1;
    this.lastHudMaxMp = -1;
    this.lastWeaponIconIdx = -1;
    this.lastContextAnimIdx = -1;
    this.bossEnemy = null;
    this.godMode = false;
    this.oneHitKill = false;
    this.cheatsEnabled = false;
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#141824");
    this.cameraController = new CameraController(this);
    this.levelRenderer = new LevelRenderer(this);
    this.inputManager = new InputManager(this);
    this.orbManager = new OrbManager(this);
    this.enemyManager = new EnemyManager(this, this.levelRenderer);
    this.qteManager = new QTEManager(this);
    this.progressionManager = new ProgressionManager();

    // Wire lever-triggered door camera focus (`e.x(int)` lines 7689-7691)
    this.levelRenderer.onDoorCameraFocus = (focusX: number, focusY: number) => {
      this.cameraController.setFocusTarget(focusX, focusY);
    };
    this.levelRenderer.onSecretChestOpened = (kind) => {
      this.handleSecretChestOpened(kind);
    };

    this.debugOverlayGraphics = this.add.graphics().setDepth(60);
    this.hudContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(70);
    this.debugHudText = this.add
      .text(3, NATIVE_HEIGHT - 36, "", {
        fontFamily: "monospace",
        fontSize: "8px",
        color: "#00ff88",
        backgroundColor: "#000000bb",
        padding: { x: 2, y: 1 },
      })
      .setScrollFactor(0)
      .setDepth(160)
      .setVisible(this.showDebugOverlay);

    // Play level intro horn
    this.audioManager = AudioManager.get();
    this.audioManager.initAudio().then(() => {
      this.audioManager.playSlot(1);
    });

    // Create procedural fire canvas texture (144x91) for authentic J2ME power-up view
    if (!this.textures.exists("powerup_fire")) {
      this.powerUpFireTex = this.textures.createCanvas("powerup_fire", 144, 91)!;
    } else {
      this.powerUpFireTex = this.textures.get("powerup_fire") as Phaser.Textures.CanvasTexture;
      if (this.powerUpFireTex.width !== 144 || this.powerUpFireTex.height !== 91) {
        this.textures.remove("powerup_fire");
        this.powerUpFireTex = this.textures.createCanvas("powerup_fire", 144, 91)!;
        this.powerUpFireImgData = undefined;
      }
    }

    const resumedFromSave = this.shouldResumeSave;
    this.loadLevel(this.currentLevelResId);
    this.shouldResumeSave = false;
    if (resumedFromSave) {
      this.restoreSavedState();
    }
    if (this.cheatsConfig?.hasCheatParam) {
      if (this.cheatsConfig.orbs !== undefined && this.kratos && this.progressionManager) {
        const targetOrbs = resumedFromSave
          ? Math.max(this.progressionManager.redOrbs, this.cheatsConfig.orbs)
          : this.cheatsConfig.orbs;
        this.progressionManager.redOrbs = targetOrbs;
        this.kratos.hu = targetOrbs;
        if (this.hudOrbsContainer && this.lastDisplayedOrbs !== targetOrbs) {
          this.lastDisplayedOrbs = targetOrbs;
          this.hudOrbsContainer.removeAll(true);
          BitmapFontRenderer.renderText(
            this,
            1031,
            String(targetOrbs),
            79,
            43,
            "center",
            this.hudOrbsContainer
          );
        }
      }
      if (this.cheatsConfig.god) {
        this.godMode = true;
        if (this.kratos) {
          this.kratos.hn = this.kratos.hq;
        }
      }
      if (this.cheatsConfig.ohk) {
        this.oneHitKill = true;
      }
      if (this.cheatsConfig.cheats) {
        this.cheatsEnabled = true;
      }
      const targetPos = this.cheatsConfig.telepx
        ? this.cheatsConfig.telepx
        : this.cheatsConfig.tele
          ? tileCoordToPixel(this.cheatsConfig.tele)
          : null;
      if (targetPos && this.kratos) {
        this.uiMode = "PLAY";
        this.dialogueCurId = -1;
        this.dialogueEndId = -1;
        this.dialogueContainer?.setVisible(false);
        this.cutsceneAnimChain = [];
        this.cutsceneChainIdx = 0;
        this.cutsceneElapsedMs = 0;
        this.cutsceneFallVy = 0;
        this.cutsceneFallTimerMs = 0;
        if (this.kratos.hE !== 0) {
          this.kratos.setState(0);
        }
        this.applyKratosTeleport(targetPos.x, targetPos.y);
      }
    }
    this.buildHud();
    this.buildSoftkeyBar();

    if (typeof window !== "undefined") {
      const onBeforeUnload = () => this.saveGameState();
      const onPageHide = () => this.saveGameState();
      const onVisibilityChange = () => {
        if (typeof document !== "undefined" && document.visibilityState === "hidden") {
          this.saveGameState();
        }
      };
      window.addEventListener("beforeunload", onBeforeUnload);
      window.addEventListener("pagehide", onPageHide);
      if (typeof document !== "undefined") {
        document.addEventListener("visibilitychange", onVisibilityChange);
      }
      this.cleanupListeners.push(() => {
        window.removeEventListener("beforeunload", onBeforeUnload);
        window.removeEventListener("pagehide", onPageHide);
        if (typeof document !== "undefined") {
          document.removeEventListener("visibilitychange", onVisibilityChange);
        }
      });
    }

    // Clickable softkey bar (y >= NATIVE_HEIGHT - 16)
    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      if (pointer.y >= NATIVE_HEIGHT - 16) {
        if (this.uiMode === "POWERUP") {
          if (this.powerUpScrolling || this.powerUpFlashTimerMs > 0) return;
          if (pointer.x < NATIVE_WIDTH / 2) {
            const curOrbs = this.kratos ? this.kratos.hu : 0;
            const { level: curLvl } = this.getPowerUpWeaponState();
            if (curOrbs > 0 && curLvl <= 3) {
              this.handlePowerUpUpgradeStep(50);
            }
          } else {
            this.closePowerUp();
          }
        } else if (this.uiMode === "DIALOGUE") {
          if (pointer.x < NATIVE_WIDTH / 2) {
            this.advanceDialoguePage();
          } else if (pointer.x >= NATIVE_WIDTH - 66) {
            this.togglePause();
          }
        } else if (this.uiMode === "CUTSCENE") {
          if (pointer.x >= NATIVE_WIDTH - 66) {
            this.skipCutscene();
          }
        } else if (this.uiMode === "SECRET_CHEST") {
          if (this.secretChestRemaining <= 0 && pointer.x < NATIVE_WIDTH / 2) {
            this.closeSecretChestModal();
          }
        } else if (this.uiMode === "PLAY") {
          if (pointer.x >= NATIVE_WIDTH - 66) {
            this.togglePause();
          }
        }
      }
    });
    this.grappleIcon = SliceLoader.createSliceImage(this, 1040, 19, 0, 0, 0, -1);
    if (this.grappleIcon) {
      this.grappleIcon.setDepth(60).setScrollFactor(1).setVisible(false);
    }
    this.setupInputs();
    this.setupEventBus();
    this.setupTestHooks();
  }

  public loadLevel(levelResId: number): void {
    this.isPaused = false;
    this.isGameOver = false;
    this.isVictory = false;
    this.pendingLevelComplete = false;
    this.uiMode = "PLAY";
    this.destroySecretChestModal();
    this.lastHudHp = -1;
    this.lastHudMp = -1;
    this.lastHudMaxHp = -1;
    this.lastHudMaxMp = -1;
    this.grabbedEnemy = null;
    this.qteTargetEnemy = null;
    this.dialogueCurId = -1;
    this.dialogueEndId = -1;
    this.dialogueContainer?.setVisible(false);
    this.powerUpScrolling = false;
    this.powerUpFlashTimerMs = 0;
    this.powerUpDrainHold = 0;
    this.powerUpContainer?.setVisible(false);
    this.powerUpBloodPlayer?.destroy();
    this.powerUpBloodPlayer = undefined;
    this.powerUpFramePlayer?.destroy();
    this.powerUpFramePlayer = undefined;
    this.powerUpMaskGfx = undefined;
    this.powerUpTextContainer = undefined;
    this.powerUpContainer?.destroy(true);
    this.powerUpContainer = undefined;
    this.cutsceneStep = 0;
    this.cutsceneElapsedMs = 0;
    this.cutsceneFallVy = 0;
    this.cutsceneFallTimerMs = 0;
    this.hitEnemiesThisSwing.clear();
    this.overheadPromptActive = false;
    this.pauseMenuContainer?.setVisible(false);
    this.gameOverContainer?.setVisible(false);
    this.victoryContainer?.setVisible(false);

    const registry = AssetRegistry.get();
    const level = registry.levels.get(levelResId) ?? registry.levels.get(9217)!;
    this.currentLevelResId = level.res_id;
    this.progressionManager.chapterIndex = Math.max(0, level.chapter_index ?? 0);

    // 1. Build layered level tilemap, stamps, interactive props, and collision grid
    this.levelRenderer.buildLevel(level, this.progressionManager.secretChestsBitmask);
    this.levelRenderer.renderDebugCollisionGrid(this.showCollisionGrid);
    this.enemyManager.populateFromLevel(level);
    this.orbManager.clear();
    this.qteManager.cancel();

    // Differentiate arena gate guardians from real end-of-chapter bosses
    for (const enemy of this.enemyManager.enemies) {
      (enemy as any)._deathHandled = false;
      enemy.onRespawn = () => {
        (enemy as any)._deathHandled = false;
      };
      const sx = enemy.spawnX ?? enemy.config.spawnX ?? enemy.x;
      const sy = enemy.spawnY ?? enemy.config.spawnY ?? enemy.y;
      const tx = Math.floor(sx / TILE_SIZE);
      const ty = Math.floor(sy / TILE_SIZE);

      const insideBarrier = this.levelRenderer.findSoulBarrierAtTile(tx, ty) !== null;

      if (
        (insideBarrier && !enemy.config.isArgos && !enemy.config.isCeryx) ||
        (level.res_id === 9217 && sx <= 2400 && !enemy.config.isArgos && !enemy.config.isCeryx)
      ) {
        (enemy as any).isBoss = false;
        (enemy.config as any).isBoss = false;
        if (this.enemyManager.activeBoss === enemy) {
          this.enemyManager.activeBoss = null;
        }
      }
    }
    this.bossEnemy = this.enemyManager.enemies.find((e) => e.config.isCeryx) ?? null;
    if (this.bossEnemy) {
      this.bossEnemy.onCeryxDefeatComplete = () => {
        const stringsTable = AssetRegistry.get().strings.get(10240);
        if (stringsTable?.strings[243]) {
          this.startDialogueOrCutscene(243, 245);
        } else {
          this.triggerVictory();
        }
      };
    }

    // 2. Configure camera bounds & Kratos spawn (`Group 26`)
    this.cameraController.setWorldBounds(level.dimensions.width_px, level.dimensions.height_px);
    const spawnX = level.player_spawn.x || 160;
    const spawnY = level.player_spawn.y || 160;

    // 3. Spawn KratosController (`28672` bank -> `28673` slice -> `28674` PNG)
    if (this.kratos) {
      this.kratos.destroy();
    }
    this.kratos = new KratosController(
      this,
      this.levelRenderer,
      this.cameraController,
      spawnX,
      spawnY,
      level.palette_variant
    );
    this.kratos.hy = level.header.hy_flag !== false;
    this.kratos.player.setFlip(!this.kratos.hy, false);
    this.kratos.player.container.setDepth(35);
    this.levelRenderer.entitiesLayer.sort("depth");
    this.manualAnimOverride = false;

    this.cameraController.freeLookMode = false;
    this.cameraController.centerOn(this.kratos.ge, this.kratos.gf, this.kratos.hy);

    this.kratos.hq = this.progressionManager.maxHealth;
    this.kratos.hn = this.progressionManager.maxHealth;
    this.kratos.hr = this.progressionManager.maxMagic;
    this.kratos.hp = this.progressionManager.maxMagic;
    this.kratos.hu = this.progressionManager.redOrbs;
    this.kratos.gT = this.progressionManager.bladesLevel;
    this.kratos.gU = this.progressionManager.artemisLevel;
    this.kratos.gZ = this.progressionManager.medusaLevel;
    this.kratos.ha = this.progressionManager.hadesLevel;
    this.kratos.hb = this.progressionManager.bladesOrbs;
    this.kratos.hc = this.progressionManager.artemisOrbs;
    this.kratos.hd = this.progressionManager.medusaOrbs;
    this.kratos.he = this.progressionManager.hadesOrbs;
    if (this.hudOrbsContainer) {
      this.lastDisplayedOrbs = this.kratos.hu;
      this.hudOrbsContainer.removeAll(true);
      BitmapFontRenderer.renderText(this, 1031, String(this.lastDisplayedOrbs), 79, 43, "center", this.hudOrbsContainer);
    }

    this.lastCulledCamX = -9999;
    this.lastCulledCamY = -9999;
    this.levelRenderer.cullToViewport(this.cameraController.scrollX, this.cameraController.scrollY);

    if (this.inputManager) {
      this.inputManager.s = 0;
      this.inputManager.t = 0;
    }
    this.updateHudBars(true);
    if (!this.shouldResumeSave) {
      this.checkGroup8AndGrappleTriggers();
    }

    this.emitTelemetry(true);
  }

  /**
   * Builds the authentic top-left HUD from `god_of_war/e.java` (`e.f(Graphics)` lines 2401-2426)
   * and bottom-left context prompt indicator (`1027` / `1040` at `(17, NATIVE_HEIGHT - 30)`):
   * - `1025` Anim `4` (`1036` / `1048`): HUD Blade Emblem & Frame at `(0, 0)`
   * - `1036` slice `38 + fQ`: Active Weapon/Magic Icon at `(12, 27)`
   * - Green Health Meter (`x=56, y=17..20`) & Blue Magic Meter (`x=56, y=23..25`)
   * - `1031` / `1033`: Red Orb Counter centered at `(79, 43)`
   */
  private buildHud(): void {
    this.hudContainer.removeAll(true);

    // 1. HUD Blade Emblem & Frame (`slot 133 = bank 1025 anim 4` in `e.r()` line 3812)
    const hudEmblem = new CompositeAnimPlayer(this, 1025, -1, 4, 1036);
    hudEmblem.setPosition(0, 0);
    this.hudContainer.add(hudEmblem.container);

    // 2. Active Weapon/Power Icon (`aL[38 + fN].a(var1, 12, 27, 0)`)
    this.lastWeaponIconIdx = -1;
    this.updateHudWeaponIcon(this.kratos ? this.kratos.fQ : 0);

    // 3. Health & Magic Bars (`god_of_war/e.java` lines 2409-2424)
    if (this.hudBarsGfx) {
      this.hudBarsGfx.destroy();
    }
    this.hudBarsGfx = this.add.graphics();
    this.hudBarsGfx.setScrollFactor(0);
    this.hudContainer.add(this.hudBarsGfx);
    this.updateHudBars(true);

    // 4. Red Orb Counter (`((a)this).a(var1, String.valueOf(this.hr), 79, 33, 1)`)
    this.hudOrbsContainer = this.add.container(0, 0);
    this.hudContainer.add(this.hudOrbsContainer);
    this.lastDisplayedOrbs = this.kratos ? this.kratos.hu : (this.progressionManager ? this.progressionManager.redOrbs : 0);
    BitmapFontRenderer.renderText(this, 1031, String(this.lastDisplayedOrbs), 79, 43, "center", this.hudOrbsContainer);

    // 5. Context Prompt / Arrow Indicator (`slot 131 = bank 1027 / slice 1040` at `(17, G - 30)`)
    if (this.contextPromptPlayer) {
      this.contextPromptPlayer.destroy();
    }
    this.contextPromptPlayer = new CompositeAnimPlayer(this, 1027, -1, 0, 1040);
    this.contextPromptPlayer.setPosition(17, NATIVE_HEIGHT - 30);
    this.contextPromptPlayer.container.setDepth(75).setVisible(false);
    this.lastContextAnimIdx = -1;
  }

  private updateHudWeaponIcon(fQ: number): void {
    const sliceIdx = 38 + (fQ & 3);
    if (sliceIdx === this.lastWeaponIconIdx) return;
    this.lastWeaponIconIdx = sliceIdx;
    if (this.hudWeaponIcon) {
      this.hudWeaponIcon.destroy();
      this.hudWeaponIcon = undefined;
    }
    const icon = SliceLoader.createSliceImage(this, 1036, sliceIdx, 12, 27, 0, -1);
    if (icon) {
      this.hudWeaponIcon = icon;
      this.hudContainer.add(icon);
    }
  }

  private updateHudBars(force: boolean = false): void {
    if (!this.hudBarsGfx || !this.kratos) return;
    const hp = this.kratos.hn;
    const maxHp = this.kratos.hq || 1024;
    const mp = this.kratos.hp;
    const maxMp = this.kratos.hr || 1024;

    if (
      !force &&
      hp === this.lastHudHp &&
      mp === this.lastHudMp &&
      maxHp === this.lastHudMaxHp &&
      maxMp === this.lastHudMaxMp
    ) {
      return;
    }
    this.lastHudHp = hp;
    this.lastHudMp = mp;
    this.lastHudMaxHp = maxHp;
    this.lastHudMaxMp = maxMp;

    const maxHpW = (Math.max(256, maxHp) * 9) >> 8;
    const maxMpW = (Math.max(256, maxMp) * 9) >> 8;
    const hpW = (Math.max(0, Math.min(hp, maxHp)) * 9) >> 8;
    const mpW = (Math.max(0, Math.min(mp, maxMp)) * 9) >> 8;

    this.hudBarsGfx.clear();
    // Outlines & background slots (`god_of_war/e.java` lines 2409-2424)
    this.hudBarsGfx.lineStyle(1, 0x424242, 1);
    this.hudBarsGfx.strokeRect(56, 17, maxHpW, 4);
    this.hudBarsGfx.strokeRect(56, 23, maxMpW, 3);
    this.hudBarsGfx.fillStyle(0x000000, 1);
    this.hudBarsGfx.fillRect(56, 18, maxHpW, 3);
    this.hudBarsGfx.fillRect(56, 23, maxMpW, 3);

    // Green Health fill (`0x48FE00`)
    if (hpW > 0) {
      this.hudBarsGfx.fillStyle(0x48fe00, 1);
      this.hudBarsGfx.fillRect(56, 18, hpW, 3);
    }

    // Blue Magic fill (`0x0196FF`)
    if (mpW > 0) {
      this.hudBarsGfx.fillStyle(0x0196ff, 1);
      this.hudBarsGfx.fillRect(56, 23, mpW, 3);
    }
  }

  private previewKratosAnimation(animIdx: number): void {
    if (!this.kratos) return;
    this.manualAnimOverride = true;
    this.kratos.player.setAnimation(animIdx, true);
  }

  private setupInputs(): void {
    // Keyboard shortcuts for animation inspection & debug overlays
    this.input.keyboard?.on("keydown-OPEN_BRACKET", () => {
      this.previewKratosAnimation(this.kratos.player.animIndex - 1);
    });
    this.input.keyboard?.on("keydown-CLOSED_BRACKET", () => {
      this.previewKratosAnimation(this.kratos.player.animIndex + 1);
    });
    this.input.keyboard?.on("keydown-H", () => {
      this.showHitboxes = !this.showHitboxes;
    });
    this.input.keyboard?.on("keydown-G", () => {
      this.showCollisionGrid = !this.showCollisionGrid;
      this.levelRenderer.renderDebugCollisionGrid(this.showCollisionGrid);
    });
    this.input.keyboard?.on("keydown-F1", () => {
      this.showDebugOverlay = !this.showDebugOverlay;
      this.debugHudText.setVisible(this.showDebugOverlay);
    });

    // Original J2ME ENABLECHEATS=1 keyboard shortcuts (gated by ?cheats=1)
    this.input.keyboard?.on("keydown", (ev: KeyboardEvent) => {
      if (!this.cheatsEnabled || !this.kratos) return;
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      if ((ev.code === "Digit0" || ev.code === "Numpad0") && !ev.repeat) {
        this.godMode = !this.godMode;
        if (this.godMode) {
          this.kratos.hn = this.kratos.hq;
          this.updateHudBars(true);
        }
      } else if (ev.code === "Digit9" || ev.code === "Numpad9") {
        if (this.uiMode === "POWERUP") {
          this.kratos.hu += 20;
          this.progressionManager.redOrbs = this.kratos.hu;
          this.refreshPowerUpDynamicUI();
          this.updateSoftkeyBar();
        } else if (
          this.uiMode === "PLAY" &&
          !this.isPaused &&
          !this.isGameOver &&
          !this.isVictory &&
          !ev.repeat
        ) {
          this.kratos.hn = this.kratos.hq;
          this.updateHudBars(true);
        }
      } else if (ev.code === "Digit7" || ev.code === "Numpad7") {
        if (this.uiMode === "POWERUP") {
          this.kratos.hu = Math.max(0, this.kratos.hu - 20);
          this.progressionManager.redOrbs = this.kratos.hu;
          this.refreshPowerUpDynamicUI();
          this.updateSoftkeyBar();
        } else if (
          this.uiMode === "PLAY" &&
          !this.isPaused &&
          !this.isGameOver &&
          !this.isVictory &&
          !ev.repeat
        ) {
          this.godMode = false;
          this.kratos.hn = 0;
          if (this.kratos.hE !== 52 && this.kratos.hE !== 53) {
            this.kratos.setState(52);
          }
          this.updateHudBars(true);
        }
      } else if (ev.code === "KeyO" && !ev.repeat) {
        this.oneHitKill = !this.oneHitKill;
      }
    });

    // Pause toggle (POWERUP close/cancel is handled exclusively via InputManager in updatePowerUp)
    this.input.keyboard?.on("keydown-P", () => {
      if (this.uiMode === "POWERUP" || this.uiMode === "SECRET_CHEST") return;
      if (this.uiMode === "CUTSCENE") {
        this.skipCutscene();
      } else {
        this.togglePause();
      }
    });
    this.input.keyboard?.on("keydown-ESCAPE", () => {
      if (this.uiMode === "POWERUP" || this.uiMode === "SECRET_CHEST") return;
      if (this.uiMode === "CUTSCENE") {
        this.skipCutscene();
      } else if (this.isGameOver || this.isVictory) {
        this.goToMainMenu();
      } else {
        this.togglePause();
      }
    });

    // Pause menu navigation (POWERUP cycling is handled exclusively via InputManager in updatePowerUp)
    this.input.keyboard?.on("keydown-UP", () => {
      if (this.uiMode === "POWERUP" || this.uiMode === "SECRET_CHEST") return;
      if (this.isPaused) {
        this.selectedPauseIdx = 0;
        AudioManager.getInstance().playSfx("cursor");
        this.renderPauseMenu();
      }
    });
    this.input.keyboard?.on("keydown-W", () => {
      if (this.uiMode === "POWERUP" || this.uiMode === "SECRET_CHEST") return;
      if (this.isPaused) {
        this.selectedPauseIdx = 0;
        AudioManager.getInstance().playSfx("cursor");
        this.renderPauseMenu();
      }
    });
    this.input.keyboard?.on("keydown-DOWN", () => {
      if (this.uiMode === "POWERUP" || this.uiMode === "SECRET_CHEST") return;
      if (this.isPaused) {
        this.selectedPauseIdx = 1;
        AudioManager.getInstance().playSfx("cursor");
        this.renderPauseMenu();
      }
    });
    this.input.keyboard?.on("keydown-S", () => {
      if (this.uiMode === "POWERUP" || this.uiMode === "SECRET_CHEST") return;
      if (this.isPaused) {
        this.selectedPauseIdx = 1;
        AudioManager.getInstance().playSfx("cursor");
        this.renderPauseMenu();
      }
    });

    // Confirmation keys (POWERUP upgrade is handled exclusively via InputManager in updatePowerUp)
    this.input.keyboard?.on("keydown-SPACE", () => {
      if (this.uiMode === "POWERUP") return;
      if (this.uiMode === "SECRET_CHEST") {
        if (this.secretChestRemaining <= 0) {
          this.closeSecretChestModal();
        }
        return;
      }
      if (this.uiMode === "DIALOGUE") {
        this.advanceDialoguePage();
      } else if (this.isPaused) {
        this.confirmPauseSelection();
      } else if (this.isGameOver) {
        this.retryGame();
      } else if (this.isVictory) {
        this.nextChapter();
      }
    });
    this.input.keyboard?.on("keydown-ENTER", () => {
      if (this.uiMode === "POWERUP") return;
      if (this.uiMode === "SECRET_CHEST") {
        if (this.secretChestRemaining <= 0) {
          this.closeSecretChestModal();
        }
        return;
      }
      if (this.uiMode === "DIALOGUE") {
        this.advanceDialoguePage();
      } else if (this.isPaused) {
        this.confirmPauseSelection();
      } else if (this.isGameOver) {
        this.retryGame();
      } else if (this.isVictory) {
        this.nextChapter();
      }
    });

    // Main menu shortcut
    this.input.keyboard?.on("keydown-M", () => {
      if (this.isPaused || this.isGameOver || this.isVictory) {
        this.goToMainMenu();
      }
    });
  }

  private setupEventBus(): void {
    this.cleanupListeners.push(
      GameEvents.on<number>(EVENT_SELECT_LEVEL, (levelResId) => {
        if (typeof levelResId === "number") {
          this.loadLevel(levelResId);
        }
      }),
      GameEvents.on<number>(EVENT_SELECT_KRATOS_ANIM, (animIdx) => {
        if (typeof animIdx === "number") {
          this.previewKratosAnimation(animIdx);
        }
      }),
      GameEvents.on<string>(EVENT_SELECT_SCENE, (sceneKey) => {
        if (sceneKey && sceneKey !== "PlayScene") {
          this.scene.start(sceneKey);
        }
      }),
      GameEvents.on<string>(EVENT_TOGGLE_DEBUG_FLAG, (flag) => {
        if (flag === "hitboxes") {
          this.showHitboxes = !this.showHitboxes;
        } else if (flag === "collision") {
          this.showCollisionGrid = !this.showCollisionGrid;
          this.levelRenderer.renderDebugCollisionGrid(this.showCollisionGrid);
        } else if (flag === "hud") {
          this.showHud = !this.showHud;
          this.hudContainer.setVisible(this.showHud);
        } else if (flag === "debugOverlay") {
          this.showDebugOverlay = !this.showDebugOverlay;
          this.debugHudText.setVisible(this.showDebugOverlay);
        } else if (flag === "resetCamera") {
          this.cameraController.freeLookMode = false;
          this.cameraController.centerOn(this.kratos.ge, this.kratos.gf, this.kratos.hy);
        }
      }),
      GameEvents.on<{ dx: number; dy: number }>(EVENT_CAMERA_PAN, (delta) => {
        if (delta) {
          this.cameraController.freeLookMode = true;
          this.cameraController.panBy(delta.dx, delta.dy);
        }
      }),
      GameEvents.on<string>(EVENT_VIRTUAL_KEY_DOWN, (name) => {
        if (name === "POWERUP") {
          this.lastVirtualPowerUpDownAt = typeof performance !== "undefined" ? performance.now() : Date.now();
          return;
        }
        if (this.uiMode === "POWERUP") {
          return;
        }
        if (this.uiMode === "SECRET_CHEST") {
          if ((name === "ACTION" || name === "WEAPON") && this.secretChestRemaining <= 0) {
            this.closeSecretChestModal();
          }
          return;
        }
        if (this.uiMode === "CUTSCENE") {
          if (name === "PAUSE") {
            this.skipCutscene();
            return;
          }
        }
        if (this.uiMode === "DIALOGUE") {
          if (name === "ACTION" || name === "WEAPON") {
            this.advanceDialoguePage();
            return;
          }
          if (name === "PAUSE") {
            this.togglePause();
            return;
          }
        }
        if (name === "PAUSE") {
          this.togglePause();
          return;
        }
        if (this.isPaused) {
          if (name === "UP") {
            this.selectedPauseIdx = 0;
            AudioManager.getInstance().playSfx("cursor");
            this.renderPauseMenu();
          } else if (name === "DOWN") {
            this.selectedPauseIdx = 1;
            AudioManager.getInstance().playSfx("cursor");
            this.renderPauseMenu();
          } else if (name === "ACTION") {
            this.confirmPauseSelection();
          } else if (name === "WEAPON") {
            this.goToMainMenu();
          }
          return;
        }
        if (this.isGameOver) {
          if (name === "ACTION") {
            this.retryGame();
          } else if (name === "WEAPON") {
            this.goToMainMenu();
          }
          return;
        }
        if (this.isVictory) {
          if (name === "ACTION") {
            this.nextChapter();
          } else if (name === "WEAPON") {
            this.goToMainMenu();
          }
          return;
        }
        this.manualAnimOverride = false;
        this.cameraController.freeLookMode = false;
      }),
      GameEvents.on<string>(EVENT_VIRTUAL_KEY_UP, () => {
        // Handled by InputManager
      }),
      GameEvents.on<string>(EVENT_VIRTUAL_KEY, (action) => {
        if (action === "POWERUP") {
          const now = typeof performance !== "undefined" ? performance.now() : Date.now();
          if (this.lastVirtualPowerUpDownAt > 0 && now - this.lastVirtualPowerUpDownAt < 1000) {
            this.suppressVirtualPowerUpCount++;
          }
          this.lastVirtualPowerUpDownAt = 0;
          return;
        }
        if (this.uiMode === "POWERUP") {
          return;
        }
        if (this.uiMode === "SECRET_CHEST") {
          if ((action === "ACTION" || action === "WEAPON") && this.secretChestRemaining <= 0) {
            this.closeSecretChestModal();
          }
          return;
        }
        if (this.uiMode === "CUTSCENE") {
          if (action === "PAUSE") {
            this.skipCutscene();
            return;
          }
        }
        if (this.uiMode === "DIALOGUE") {
          if (action === "ACTION" || action === "WEAPON") {
            this.advanceDialoguePage();
            return;
          }
          if (action === "PAUSE") {
            this.togglePause();
            return;
          }
        }
        if (action === "PAUSE") {
          this.togglePause();
          return;
        }
        if (this.isPaused) {
          if (action === "UP") {
            this.selectedPauseIdx = 0;
            AudioManager.getInstance().playSfx("cursor");
            this.renderPauseMenu();
          } else if (action === "DOWN") {
            this.selectedPauseIdx = 1;
            AudioManager.getInstance().playSfx("cursor");
            this.renderPauseMenu();
          } else if (action === "ACTION") {
            this.confirmPauseSelection();
          } else if (action === "WEAPON") {
            this.goToMainMenu();
          }
          return;
        }
        if (this.isGameOver) {
          if (action === "ACTION") {
            this.retryGame();
          } else if (action === "WEAPON") {
            this.goToMainMenu();
          }
          return;
        }
        if (this.isVictory) {
          if (action === "ACTION") {
            this.nextChapter();
          } else if (action === "WEAPON") {
            this.goToMainMenu();
          }
          return;
        }
        if (action === "NEXT_ANIM") {
          this.previewKratosAnimation(this.kratos.player.animIndex + 1);
        } else if (action === "PREV_ANIM") {
          this.previewKratosAnimation(this.kratos.player.animIndex - 1);
        } else {
          this.manualAnimOverride = false;
          this.cameraController.freeLookMode = false;
        }
      })
    );

    this.events.once("shutdown", () => {
      this.input.keyboard?.removeAllListeners();
      for (const fn of this.cleanupListeners) fn();
      this.cleanupListeners = [];
      this.inputManager.destroy();
      this.levelRenderer.clear();
      this.enemyManager.clear();
      this.orbManager.destroy();
      this.qteManager.destroy();
      this.kratos?.destroy();
      this.contextPromptPlayer?.destroy();
      this.contextPromptPlayer = undefined;
      this.hudWeaponIcon?.destroy();
      this.hudWeaponIcon = undefined;
      this.hudBarsGfx?.destroy();
      this.hudBarsGfx = undefined;
      this.hudOrbsContainer?.destroy();
      this.hudOrbsContainer = undefined as any;
      this.hudContainer?.destroy();
      this.hudContainer = undefined as any;
      this.debugOverlayGraphics?.destroy();
      this.debugOverlayGraphics = undefined as any;
      this.debugHudText?.destroy();
      this.debugHudText = undefined as any;
      this.pauseMenuContainer?.destroy();
      this.pauseMenuContainer = undefined;
      this.gameOverContainer?.destroy();
      this.gameOverContainer = undefined;
      this.victoryContainer?.destroy();
      this.victoryContainer = undefined;
      this.softkeyContainer?.destroy();
      this.softkeyContainer = undefined as any;
      this.softkeyLeftGfx = undefined;
      this.softkeyRightGfx = undefined;
      this.softkeyCenterGfx = undefined;
      this.dialogueArrow = undefined;
      this.dialogueContainer?.destroy();
      this.dialogueContainer = undefined;
      this.restorePowerUpOrigSlices();
      this.powerUpBloodPlayer?.destroy();
      this.powerUpBloodPlayer = undefined;
      this.powerUpFramePlayer?.destroy();
      this.powerUpFramePlayer = undefined;
      this.powerUpMaskGfx = undefined;
      this.powerUpTextContainer = undefined;
      this.powerUpContainer?.destroy();
      this.powerUpContainer = undefined;
      this.destroySecretChestModal();
      this.grappleIcon?.destroy();
      this.grappleIcon = undefined;
      if (typeof document !== "undefined") {
        document.getElementById("gow-test-bridge")?.remove();
      }
      AudioManager.getInstance().stopAll();
    });
    this.events.once("destroy", () => {
      for (const fn of this.cleanupListeners) fn();
      this.cleanupListeners = [];
    });
  }

  public togglePause(): void {
    if (this.isGameOver || this.isVictory || this.uiMode === "SECRET_CHEST") return;
    this.isPaused = !this.isPaused;
    AudioManager.getInstance().playSfx("cursor");

    if (this.isPaused) {
      this.selectedPauseIdx = 0;
      this.saveGameState();
      this.renderPauseMenu();
    } else if (this.pauseMenuContainer) {
      this.pauseMenuContainer.setVisible(false);
    }
    this.emitTelemetry(true);
  }

  public renderPauseMenu(): void {
    if (!this.pauseMenuContainer) {
      this.pauseMenuContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(150);
    }
    this.pauseMenuContainer.removeAll(true);
    const bg = this.add.graphics();
    bg.setScrollFactor(0);
    bg.fillStyle(0x000000, 0.85);
    bg.fillRect(0, 0, NATIVE_WIDTH, NATIVE_HEIGHT);
    this.pauseMenuContainer.add(bg);

    BitmapFontRenderer.renderText(this, 1032, "PAUSED", NATIVE_WIDTH / 2, 55, "center", this.pauseMenuContainer);

    const opt0 = this.selectedPauseIdx === 0 ? "> RESUME (P)" : "  RESUME (P)";
    const opt1 = this.selectedPauseIdx === 1 ? "> MAIN MENU (M)" : "  MAIN MENU (M)";

    BitmapFontRenderer.renderText(
      this,
      this.selectedPauseIdx === 0 ? 1032 : 1031,
      opt0,
      NATIVE_WIDTH / 2,
      100,
      "center",
      this.pauseMenuContainer
    );
    BitmapFontRenderer.renderText(
      this,
      this.selectedPauseIdx === 1 ? 1032 : 1031,
      opt1,
      NATIVE_WIDTH / 2,
      125,
      "center",
      this.pauseMenuContainer
    );
    this.pauseMenuContainer.setVisible(true);
  }

  public confirmPauseSelection(): void {
    if (!this.isPaused) return;
    AudioManager.getInstance().playSfx("confirm");
    if (this.selectedPauseIdx === 0) {
      this.togglePause();
    } else {
      this.goToMainMenu();
    }
  }

  public triggerGameOver(): void {
    if (this.isGameOver) return;
    this.isGameOver = true;
    AudioManager.getInstance().playSfx("grunt");

    if (!this.gameOverContainer) {
      this.gameOverContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(160);
    }
    this.gameOverContainer.removeAll(true);
    const bg = this.add.graphics();
    bg.setScrollFactor(0);
    bg.fillStyle(0x400000, 0.88);
    bg.fillRect(0, 0, NATIVE_WIDTH, NATIVE_HEIGHT);
    this.gameOverContainer.add(bg);

    BitmapFontRenderer.renderText(this, 1032, "YOU ARE DEAD", NATIVE_WIDTH / 2, 65, "center", this.gameOverContainer);
    BitmapFontRenderer.renderText(this, 1032, "> RETRY (SPACE / ACT)", NATIVE_WIDTH / 2, 110, "center", this.gameOverContainer);
    BitmapFontRenderer.renderText(this, 1031, "  MAIN MENU (M / WPN)", NATIVE_WIDTH / 2, 135, "center", this.gameOverContainer);
    this.gameOverContainer.setVisible(true);
    this.emitTelemetry(true);
  }

  public retryGame(): void {
    if (!this.isGameOver) return;
    this.isGameOver = false;
    this.gameOverContainer?.setVisible(false);
    if (this.kratos) {
      this.kratos.hn = this.progressionManager ? this.progressionManager.maxHealth : 1024;
      this.kratos.hq = this.progressionManager ? this.progressionManager.maxHealth : 1024;
      this.kratos.isDeathSequenceDone = false;
      this.kratos.deathGroundTimerMs = 0;
    }
    this.loadLevel(this.currentLevelResId);
  }

  public triggerVictory(): void {
    if (this.isVictory) return;
    this.isVictory = true;
    AudioManager.getInstance().playSfx("fanfare");

    if (!this.victoryContainer) {
      this.victoryContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(200);
    }
    this.victoryContainer.removeAll(true);
    const bg = this.add.graphics();
    bg.setScrollFactor(0);
    bg.fillStyle(0x0a1020, 0.92);
    bg.fillRect(0, 0, NATIVE_WIDTH, NATIVE_HEIGHT);
    this.victoryContainer.add(bg);

    const totalOrbs = this.progressionManager ? this.progressionManager.totalRedOrbs : (this.kratos ? this.kratos.hu : 0);
    BitmapFontRenderer.renderText(this, 1032, "VICTORY", NATIVE_WIDTH / 2, 45, "center", this.victoryContainer);
    BitmapFontRenderer.renderText(this, 1031, "CHAPTER COMPLETE", NATIVE_WIDTH / 2, 70, "center", this.victoryContainer);
    BitmapFontRenderer.renderText(this, 1031, "ORBS COLLECTED: " + totalOrbs, NATIVE_WIDTH / 2, 95, "center", this.victoryContainer);
    BitmapFontRenderer.renderText(this, 1031, "> NEXT (SPACE / ACT)", NATIVE_WIDTH / 2, 130, "center", this.victoryContainer);
    BitmapFontRenderer.renderText(this, 1031, "  MAIN MENU (M / WPN)", NATIVE_WIDTH / 2, 155, "center", this.victoryContainer);
    this.victoryContainer.setVisible(true);
    this.emitTelemetry(true);
  }

  public nextChapter(): void {
    if (!this.isVictory) return;
    this.isVictory = false;
    this.victoryContainer?.setVisible(false);
    const storyChapters = LEVEL_METADATA.filter((l) => l.chapterIndex >= 0);
    const curIdx = storyChapters.findIndex((l) => l.resId === this.currentLevelResId);
    if (curIdx < 0 || curIdx + 1 >= storyChapters.length) {
      this.goToMainMenu();
      return;
    }
    const nextResId = storyChapters[curIdx + 1].resId;
    this.loadLevel(nextResId);
    this.saveGameState();
  }

  public goToMainMenu(): void {
    this.saveGameState();
    this.isPaused = false;
    this.isGameOver = false;
    this.isVictory = false;
    this.pauseMenuContainer?.setVisible(false);
    this.gameOverContainer?.setVisible(false);
    this.victoryContainer?.setVisible(false);
    this.scene.start("MenuScene");
  }

  private getEnemySoulBarrier(enemy: EnemyController): SoulBarrierInstance | null {
    const sx = enemy.spawnX ?? enemy.config.spawnX ?? enemy.x;
    const sy = enemy.spawnY ?? enemy.config.spawnY ?? enemy.y;
    return (
      this.levelRenderer.findSoulBarrierAtTile(
        Math.floor(sx / TILE_SIZE),
        Math.floor(sy / TILE_SIZE)
      ) ??
      this.levelRenderer.findSoulBarrierAtTile(
        Math.floor(enemy.x / TILE_SIZE),
        Math.floor(enemy.y / TILE_SIZE)
      )
    );
  }

  private handleEnemyDeath(enemy: EnemyController): void {
    if ((enemy as any)._deathHandled) return;
    (enemy as any)._deathHandled = true;

    const sx = enemy.spawnX ?? enemy.config.spawnX ?? enemy.x;
    const sy = enemy.spawnY ?? enemy.config.spawnY ?? enemy.y;
    const unlockedBarrier = this.levelRenderer.onEnemyKilled(sx, sy, enemy.x, enemy.y);
    const enemyBarrier = this.getEnemySoulBarrier(enemy);

    // Check if enemy belongs to a SoulBarrier arena:
    // - If just unlocked, stop all enemies strictly inside that barrier from respawning.
    // - If still locked, ensure Arena mode (9216) keeps respawning infinitely, and in story mode
    //   rely on authentic `eg` waves with a safety net if no other enemy inside the barrier is alive/pending.
    if (unlockedBarrier) {
      for (const e of this.enemyManager.enemies) {
        if (this.getEnemySoulBarrier(e) === unlockedBarrier) {
          e.remainingWaves = 0;
        }
      }
    } else if (enemyBarrier && !enemyBarrier.unlocked) {
      if (this.currentLevelResId === 9216) {
        enemy.remainingWaves = Math.max(1, enemy.remainingWaves);
        enemy.active = true;
      } else if (enemy.remainingWaves > 0) {
        enemy.active = true;
      } else if (enemyBarrier.currentKills < enemyBarrier.killsRequired) {
        const anyOtherAliveOrPending = this.enemyManager.enemies.some(
          (e) =>
            e !== enemy &&
            this.getEnemySoulBarrier(e) === enemyBarrier &&
            (e.alive || e.remainingWaves > 0)
        );
        if (!anyOtherAliveOrPending) {
          enemy.remainingWaves = 1;
          enemy.active = true;
        }
      }
    }

    if (!enemy.suppressDeathOrbs) {
      const orbVal = enemy.config.orbDrop || 15;
      const orbType = enemy.config.isMinotaur && enemy.dV === 13 ? 1 : 0;
      const orbY = orbType === 1 ? enemy.y - (enemy.height >> 1) : enemy.y - 12;
      this.orbManager.spawnChestOrbs(orbType, enemy.x, orbY, orbVal);
    }

    if (this.currentLevelResId === 22528 && enemy.config.isArgos) {
      const stringsTable = AssetRegistry.get().strings.get(10240);
      if (stringsTable?.strings[266]) {
        this.startDialogueOrCutscene(266, 274);
      }
    }
  }

  private applyKratosTeleport(rawX: number, rawY: number): void {
    if (!this.kratos) return;
    const dims = this.levelRenderer.level?.dimensions;
    const x = dims
      ? Phaser.Math.Clamp(
          Math.round(rawX),
          TILE_SIZE,
          Math.max(TILE_SIZE, dims.width_px - TILE_SIZE)
        )
      : Math.round(rawX);
    const y = dims
      ? Phaser.Math.Clamp(
          Math.round(rawY),
          TILE_SIZE,
          Math.max(TILE_SIZE, dims.height_px - TILE_SIZE)
        )
      : Math.round(rawY);

    this.kratos.ge = x;
    this.kratos.gf = y;
    this.kratos.gc = x;
    this.kratos.gd = y;
    this.kratos.ga = x;
    this.kratos.gb = y;
    (this.kratos as any).gi = x << 8;
    (this.kratos as any).gj = y << 8;
    this.kratos.hl = (x % TILE_SIZE) << 8;
    this.kratos.hm = (y % TILE_SIZE) << 8;
    (this.kratos as any).gg = 0;
    this.kratos.gh = -1;
    this.kratos.gA = Math.floor(x / TILE_SIZE);
    this.kratos.gB = Math.floor(y / TILE_SIZE);
    this.kratos.player.setPosition(x, y);
    this.cameraController.centerOn(this.kratos.ge, this.kratos.gf, this.kratos.hy);
    this.lastCulledCamX = this.cameraController.scrollX;
    this.lastCulledCamY = this.cameraController.scrollY;
    this.levelRenderer.cullToViewport(this.cameraController.scrollX, this.cameraController.scrollY);
    this.enemyManager?.checkAmbushTriggers(x, y, this.levelRenderer);
    this.emitTelemetry(true);
  }

  private setupTestHooks(): void {
    const testApi = {
      getState: () => ({
        scene: "PlayScene",
        levelResId: this.currentLevelResId,
        isPaused: this.isPaused,
        isGameOver: this.isGameOver,
        isVictory: this.isVictory,
        godMode: this.godMode,
        oneHitKill: this.oneHitKill,
        cheatsEnabled: this.cheatsEnabled,
        uiMode: this.uiMode,
        powerUpOpen: this.uiMode === "POWERUP",
        selectedWeaponIdx: this.selectedWeaponIdx,
        isGrabActive: Boolean(this.grabbedEnemy),
        softkeyLeft: this.softkeyLeftText,
        softkeyRight: this.softkeyRightText,
        softkeyCenter: this.softkeyCenterText,
        selectedPauseIdx: this.selectedPauseIdx,
        tickCount: this.tickCount,
        kratos: {
          x: this.kratos ? this.kratos.ge : 0,
          y: this.kratos ? this.kratos.gf : 0,
          hp: this.kratos ? this.kratos.hn : 0,
          maxHp: this.kratos ? this.kratos.hq : 1024,
          mp: this.kratos ? this.kratos.hp : 0,
          maxMp: this.kratos ? this.kratos.hr : 1024,
          state: this.kratos ? this.kratos.hE : 0,
          orbs: this.progressionManager ? this.progressionManager.totalRedOrbs : 0,
        },
        gorgonEyesCount: this.progressionManager ? this.progressionManager.gorgonEyesCount : 0,
        phoenixFeathersCount: this.progressionManager ? this.progressionManager.phoenixFeathersCount : 0,
        secretChestsBitmask: this.progressionManager ? this.progressionManager.secretChestsBitmask : 0,
        enemies: this.enemyManager
          ? this.enemyManager.enemies.map((e) => ({
              id: (e as any).id ?? 0,
              x: e.x,
              y: e.y,
              hp: e.hp,
              state: e.dV,
              dV: e.dV,
              facingRight: e.facingRight,
              isBoss: (e as any).isBoss ?? false,
              isArgos: Boolean(e.config.isArgos),
              alive: e.alive,
              active: e.active,
              visible: e.player?.container?.visible ?? false,
              animBankId: e.config.animBankId,
              archetype: e.config.archetype,
              ec: (e as any).ec,
            }))
          : [],
        kratosOrbs: this.kratos?.hu ?? 0,
        displayedHudOrbs: this.lastDisplayedOrbs,
        activeOrbs: this.orbManager?.getActiveOrbCount() ?? 0,
        soulBarriers: (this.levelRenderer?.soulBarriers ?? []).map((b) => ({ ...b })),
        doors: (this.levelRenderer?.doors ?? []).map((d) => ({
          cW: d.cW,
          cY: d.cY,
          cX: d.cX,
          cZ: d.cZ,
          x: d.cQ,
          y: d.cR,
          tx: d.cO,
          ty: d.cP,
          widthTiles: d.cS,
          heightTiles: d.cU,
          solidFlagAtBase: (this.levelRenderer.getTileFlags(d.cO, d.cP) & 1) !== 0,
        })),
        chests: (this.levelRenderer?.chests ?? []).map((c) => ({
          x: c.fu,
          y: c.fv,
          w: c.fr,
          h: c.fs,
          fx: c.fx,
          fw: c.fw,
          ft: c.ft,
        })),
        breakables: (this.levelRenderer?.breakables ?? []).map((b) => ({
          x: b.x,
          y: b.y,
          w: b.width,
          h: b.height,
          broken: b.broken,
          animIndex: b.animIndex,
          rewardGiven: b.rewardGiven,
        })),
        destructibleWalls: (this.levelRenderer?.platforms ?? [])
          .map((p: any) => ({
            x: p.fc ?? p.fh,
            y: p.fg ?? p.fi,
            w: p.fb ?? p.fj,
            h: p.fh ?? p.fk,
            fe: p.fe,
            fd: p.fd ?? 1,
          }))
          .filter((p: any) => p.fd === 1),
      }),
      teleportKratos: (x: number, y: number) => {
        this.applyKratosTeleport(x, y);
      },
      damageKratos: (amount: number) => {
        if (!this.kratos) return;
        if (this.kratos.hE === 52 || this.kratos.hE === 53 || this.kratos.hn <= 0) return;
        if (this.godMode) {
          this.kratos.hn = this.kratos.hq;
          return;
        }
        this.kratos.applyDamage(amount);
        if (this.kratos.hn <= 0) {
          if (this.kratos.hE !== 52) {
            this.kratos.setState(52);
          }
        }
      },
      triggerVictory: () => {
        this.triggerVictory();
      },
      spawnTestOrb: () => {
        if (!this.kratos) return;
        this.orbManager.spawnChestOrbs(0, this.kratos.ge, this.kratos.gf, 10);
      },
      togglePause: () => {
        this.togglePause();
      },
      selectPauseItem: (idx: number) => {
        this.selectedPauseIdx = idx;
        this.renderPauseMenu();
      },
      confirmPause: () => {
        this.confirmPauseSelection();
      },
      teleportToPillar: () => testApi.teleportKratos(1232, 480),
      teleportToWater: () => testApi.teleportKratos(2960, 240),
      teleportToArgos: () => testApi.teleportKratos(1350, 560),
      openPowerUp: () => this.openPowerUp(),
      closePowerUp: () => this.closePowerUp(),
    };

    (window as any).__GOW_TEST__ = testApi;

    if (typeof document !== "undefined") {
      let bridgeEl = document.getElementById("gow-test-bridge");
      if (!bridgeEl) {
        bridgeEl = document.createElement("div");
        bridgeEl.id = "gow-test-bridge";
        bridgeEl.setAttribute(
          "style",
          "position:fixed;bottom:2px;right:2px;z-index:9999;opacity:0.01;pointer-events:auto;display:flex;gap:2px;"
        );
        document.body.appendChild(bridgeEl);
      }
      bridgeEl.innerHTML = "";

      const makeBtn = (id: string, text: string, onClick: () => void) => {
        const btn = document.createElement("button");
        btn.id = id;
        btn.textContent = text;
        btn.onclick = onClick;
        bridgeEl!.appendChild(btn);
      };

      makeBtn("btn-test-arena", "Arena", () => testApi.teleportKratos(1390, 560));
      makeBtn("btn-test-gate", "Gate", () => testApi.teleportKratos(1632, 512));
      makeBtn("btn-test-chest", "Chest", () => testApi.teleportKratos(1152, 528));
      makeBtn("btn-test-pot", "Pot", () => testApi.teleportKratos(592, 528));
      makeBtn("btn-test-pillar", "Pillar", () => testApi.teleportKratos(1232, 480));
      makeBtn("btn-test-water", "Water", () => testApi.teleportKratos(2960, 240));
      makeBtn("btn-test-argos", "Argos", () => testApi.teleportKratos(1350, 560));
      makeBtn("btn-test-postgate", "PostGate", () => testApi.teleportKratos(1850, 560));

      const stateEl = document.createElement("div");
      stateEl.id = "gow-test-state";
      stateEl.style.cssText =
        "width:1px;height:1px;overflow:hidden;opacity:0.01;pointer-events:none;position:fixed;bottom:0;right:0;";
      stateEl.textContent = JSON.stringify(testApi.getState());
      bridgeEl.appendChild(stateEl);

      makeBtn("btn-test-dump", "Dump", () => {
        const snap = JSON.stringify(testApi.getState());
        bridgeEl?.setAttribute("data-state", snap);
        stateEl.textContent = snap;
      });
    }
  }

  public togglePowerUp(): void {
    if (this.isGameOver || this.isVictory || this.isPaused) return;
    if (this.uiMode === "POWERUP") {
      this.closePowerUp();
    } else if (this.uiMode === "PLAY") {
      this.openPowerUp();
    }
  }

  public openPowerUp(): void {
    if (this.isGameOver || this.isVictory || this.isPaused) return;
    if (this.kratos && this.progressionManager) {
      this.kratos.hu = this.progressionManager.redOrbs;
      const weaponSyncKeys: Array<[
        "bladesLevel" | "artemisLevel" | "medusaLevel" | "hadesLevel",
        "bladesOrbs" | "artemisOrbs" | "medusaOrbs" | "hadesOrbs",
        "gT" | "gU" | "gZ" | "ha",
        "hb" | "hc" | "hd" | "he"
      ]> = [
        ["bladesLevel", "bladesOrbs", "gT", "hb"],
        ["artemisLevel", "artemisOrbs", "gU", "hc"],
        ["medusaLevel", "medusaOrbs", "gZ", "hd"],
        ["hadesLevel", "hadesOrbs", "ha", "he"],
      ];
      for (const [pmLvl, pmOrbs, kLvl, kOrbs] of weaponSyncKeys) {
        if (this.progressionManager[pmLvl] > this.kratos[kLvl]) {
          this.kratos[kLvl] = this.progressionManager[pmLvl];
          this.kratos[kOrbs] = this.progressionManager[pmOrbs];
        } else if (this.progressionManager[pmLvl] === this.kratos[kLvl]) {
          this.kratos[kOrbs] = Math.max(this.kratos[kOrbs], this.progressionManager[pmOrbs]);
        }
      }
      this.progressionManager.setWeaponProgress({
        bladesLevel: this.kratos.gT,
        artemisLevel: this.kratos.gU,
        medusaLevel: this.kratos.gZ,
        hadesLevel: this.kratos.ha,
        bladesOrbs: this.kratos.hb,
        artemisOrbs: this.kratos.hc,
        medusaOrbs: this.kratos.hd,
        hadesOrbs: this.kratos.he,
      });
    }
    this.uiMode = "POWERUP";
    this.powerUpScrolling = false;
    this.powerUpFlashTimerMs = 0;
    this.powerUpDrainHold = 0;
    if (this.inputManager) {
      this.inputManager.s = 0;
    }
    this.audioManager.playSfx("cursor");
    this.updateSoftkeyBar();

    // Pre-warm 90 steps on opening so fire is rich immediately on frame 1
    for (let i = 0; i < 90; i++) {
      this.stepPowerUpFire();
    }

    this.renderPowerUpModal();
  }

  public closePowerUp(): void {
    if (this.uiMode !== "POWERUP") return;
    this.uiMode = "PLAY";
    this.powerUpScrolling = false;
    this.powerUpFlashTimerMs = 0;
    this.powerUpDrainHold = 0;
    this.powerUpContainer?.setVisible(false);
    this.audioManager.playSfx("cursor");
    this.saveGameState();
    this.updateSoftkeyBar();

    if (this.hudOrbsContainer && this.kratos) {
      this.lastDisplayedOrbs = this.kratos.hu;
      this.hudOrbsContainer.removeAll(true);
      BitmapFontRenderer.renderText(
        this,
        1031,
        String(this.lastDisplayedOrbs),
        79,
        43,
        "center",
        this.hudOrbsContainer
      );
    }
  }

  private stepPowerUpFire(): void {
    const pal = AssetRegistry.get().palettes.get(1053) ?? AssetRegistry.get().firePalette;
    if (!pal || !this.powerUpFireTex) return;

    const w = 144;
    const h = 91;

    // Toggle boolean each step; when true, seed row 90 with random 0..255 and row 89 with Math.max(0, row90 - 4)
    this.powerUpFireToggle = !this.powerUpFireToggle;
    if (this.powerUpFireToggle) {
      for (let x = 0; x < w; x++) {
        const r = Math.floor(Math.random() * 256);
        this.powerUpFireBuf[x + 90 * w] = r;
        this.powerUpFireBuf[x + 89 * w] = Math.max(0, r - 4);
      }
    }

    // Exact upward cellular propagation algorithm (`ae()` in e.java:8162-8197)
    for (let y = 1; y < 90; y++) {
      const rowOffset = y * w;
      for (let x = 0; x < w; x++) {
        const idx = rowOffset + x;
        let sum = this.powerUpFireBuf[idx] + this.powerUpFireBuf[idx + w];
        if (y > 22) {
          const left = x > 0 ? this.powerUpFireBuf[idx - 1] : this.powerUpFireBuf[idx];
          const right = x < w - 1 ? this.powerUpFireBuf[idx + 1] : this.powerUpFireBuf[idx];
          sum = (sum + left + right) >> 2;
        } else {
          sum = sum >> 1;
        }

        sum -= 2;
        if (sum < 0) sum = 0;
        this.powerUpFireBuf[idx - w] = sum;
      }
    }

    const ctx = this.powerUpFireTex.getContext();
    if (!this.powerUpFireImgData) {
      this.powerUpFireImgData = ctx.createImageData(w, h);
    }
    const data = this.powerUpFireImgData.data;

    let bufIdx = 0;
    let pixelIdx = 0;
    const colors = pal.colors;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const heat = this.powerUpFireBuf[bufIdx++];
        const color = colors[heat];
        if (color) {
          data[pixelIdx] = Math.min(255, color.rgb[0] << 2);
          data[pixelIdx + 1] = Math.min(255, color.rgb[1] << 2);
          data[pixelIdx + 2] = Math.min(255, color.rgb[2] << 2);
        } else {
          data[pixelIdx] = 0;
          data[pixelIdx + 1] = 0;
          data[pixelIdx + 2] = 0;
        }
        data[pixelIdx + 3] = 255;
        pixelIdx += 4;
      }
    }

    ctx.putImageData(this.powerUpFireImgData, 0, 0);
    this.powerUpFireTex.refresh();
  }

  private getPowerUpWeaponState(weaponIdx: number = this.selectedWeaponIdx): { level: number; invested: number } {
    if (!this.kratos) return { level: 0, invested: 0 };
    switch (weaponIdx) {
      case 0:
        return { level: this.kratos.gT, invested: this.kratos.hb };
      case 1:
        return { level: this.kratos.gU, invested: this.kratos.hc };
      case 2:
        return { level: this.kratos.gZ, invested: this.kratos.hd };
      case 3:
        return { level: this.kratos.ha, invested: this.kratos.he };
      default:
        return { level: 0, invested: 0 };
    }
  }

  private setPowerUpWeaponState(weaponIdx: number, level: number, invested: number): void {
    if (!this.kratos) return;
    switch (weaponIdx) {
      case 0:
        this.kratos.gT = level;
        this.kratos.hb = invested;
        break;
      case 1:
        this.kratos.gU = level;
        this.kratos.hc = invested;
        break;
      case 2:
        this.kratos.gZ = level;
        this.kratos.hd = invested;
        break;
      case 3:
        this.kratos.ha = level;
        this.kratos.he = invested;
        break;
    }
  }

  public handlePowerUpUpgradeStep(amount?: number): void {
    if (this.uiMode !== "POWERUP" || this.powerUpScrolling || this.powerUpFlashTimerMs > 0) return;
    if (!this.kratos || this.kratos.hu <= 0) return;

    let { level: curLvl, invested } = this.getPowerUpWeaponState();
    if (curLvl > 3) return;

    const UPGRADE_COSTS = [1000, 2000, 3000, 4000];
    const cost = UPGRADE_COSTS[curLvl] ?? 4000;
    const needed = cost - invested;
    const drain = Math.min(this.kratos.hu, amount ?? 25, needed);

    if (drain > 0) {
      this.kratos.hu -= drain;
      invested += drain;
      this.progressionManager.redOrbs = this.kratos.hu;

      if (invested >= cost) {
        invested = 0;
        curLvl++;
        this.powerUpFlashTimerMs = 2500;
        this.powerUpDrainHold = 0;
        this.audioManager.playSfx("fanfare");
      }

      this.setPowerUpWeaponState(this.selectedWeaponIdx, curLvl, invested);
      this.progressionManager.setWeaponProgress({
        bladesLevel: this.kratos.gT,
        artemisLevel: this.kratos.gU,
        medusaLevel: this.kratos.gZ,
        hadesLevel: this.kratos.ha,
        bladesOrbs: this.kratos.hb,
        artemisOrbs: this.kratos.hc,
        medusaOrbs: this.kratos.hd,
        hadesOrbs: this.kratos.he,
      });
      this.saveGameState();
      this.refreshPowerUpDynamicUI();
    }
  }

  private ensurePowerUpOrigSlices(): void {
    if (this.powerUpOrigSlices) return;
    const bank1025 = AssetRegistry.get().animBanks.get(1025);
    if (!bank1025) return;
    const frameCount = Math.min(14, bank1025.composite_frames.length);
    this.powerUpOrigSlices = [];
    for (let i = 0; i < frameCount; i++) {
      this.powerUpOrigSlices.push(bank1025.composite_frames[i].parts.map((p) => p.slice_index));
    }
  }

  private restorePowerUpOrigSlices(): void {
    if (!this.powerUpOrigSlices) return;
    const bank1025 = AssetRegistry.get().animBanks.get(1025);
    if (bank1025) {
      for (let i = 0; i < this.powerUpOrigSlices.length; i++) {
        const cf = bank1025.composite_frames[i];
        const orig = this.powerUpOrigSlices[i];
        if (!cf || !orig) continue;
        for (let j = 0; j < orig.length && j < cf.parts.length; j++) {
          cf.parts[j].slice_index = orig[j];
        }
      }
    }
    this.powerUpOrigSlices = null;
  }

  private applyPowerUpMedallionSlices(baseSel: number): void {
    this.ensurePowerUpOrigSlices();
    const bank1025 = AssetRegistry.get().animBanks.get(1025);
    if (!bank1025 || !this.powerUpOrigSlices) return;
    const sel = ((baseSel % 4) + 4) % 4;
    for (let i = 0; i < this.powerUpOrigSlices.length; i++) {
      const cf = bank1025.composite_frames[i];
      const orig = this.powerUpOrigSlices[i];
      if (!cf || !orig) continue;
      for (let j = 0; j < orig.length && j < cf.parts.length; j++) {
        const origSlice = orig[j];
        if (origSlice >= 34 && origSlice <= 37) {
          cf.parts[j].slice_index = 34 + ((origSlice - 34 + sel) % 4);
        } else if (origSlice >= 38 && origSlice <= 41) {
          cf.parts[j].slice_index = 38 + ((origSlice - 38 + sel) % 4);
        }
      }
    }
  }

  private startPowerUpScroll(animIdx: number, pendingWeaponIdx: number): void {
    this.applyPowerUpMedallionSlices(this.selectedWeaponIdx);
    this.powerUpPendingWeaponIdx = pendingWeaponIdx;
    this.powerUpScrolling = true;
    this.powerUpDrainHold = 0;
    this.powerUpFramePlayer?.setAnimation(animIdx, true);
    this.audioManager.playSfx("cursor");
    this.updateSoftkeyBar();
  }

  private ensurePowerUpModalLayers(): void {
    const needsBuild =
      !this.powerUpContainer ||
      !this.powerUpBloodPlayer ||
      !this.powerUpFramePlayer ||
      !this.powerUpMaskGfx ||
      !this.powerUpTextContainer;

    if (!needsBuild) return;

    this.powerUpBloodPlayer?.destroy();
    this.powerUpBloodPlayer = undefined;
    this.powerUpFramePlayer?.destroy();
    this.powerUpFramePlayer = undefined;

    if (!this.powerUpContainer) {
      this.powerUpContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(152);
    } else {
      this.powerUpContainer.removeAll(true);
    }

    // 1. Solid black background (0, 0, NATIVE_WIDTH, NATIVE_HEIGHT - 14)
    const bg = this.add.graphics().setScrollFactor(0);
    bg.fillStyle(0x000000, 1);
    bg.fillRect(0, 0, NATIVE_WIDTH, NATIVE_HEIGHT - 14);
    this.powerUpContainer.add(bg);

    // 2. Bottom-right procedural fire simulation (x=96..240)
    if (this.powerUpFireTex) {
      const fireImg = this.add.image(96, NATIVE_HEIGHT - 105, "powerup_fire").setOrigin(0, 0).setScrollFactor(0);
      this.powerUpContainer.add(fireImg);
    }

    // 3. Left-Side Red Blood Column (Entity 134, Anim 3 / CF 15..18) + top clip mask
    this.powerUpBloodPlayer = new CompositeAnimPlayer(this, 1025, -1, 3, 1036);
    this.powerUpBloodPlayer.container.setScrollFactor(0);
    this.powerUpContainer.add(this.powerUpBloodPlayer.container);

    this.powerUpMaskGfx = this.add.graphics().setScrollFactor(0);
    this.powerUpContainer.add(this.powerUpMaskGfx);

    // 4. Stone Border Frame, Chains & 4 Medallions (Entity 133, Anim 2 -> CF 0)
    this.applyPowerUpMedallionSlices(this.selectedWeaponIdx);
    this.powerUpFramePlayer = new CompositeAnimPlayer(this, 1025, -1, 2, 1036);
    this.powerUpFramePlayer.setPosition(0, 0);
    this.powerUpFramePlayer.container.setScrollFactor(0);
    this.powerUpContainer.add(this.powerUpFramePlayer.container);

    // 5. Orange Directional Arrows for Title (slice_1029)
    const reg = AssetRegistry.get();
    const arrowTexKey = reg.getTextureKey(1041, -1);
    const upArrowFrame = reg.getSliceFrameName(1029, 0);
    const downArrowFrame = reg.getSliceFrameName(1029, 1);

    const arrowTitleUp = this.add.image(167, 25, arrowTexKey, upArrowFrame).setOrigin(0, 0).setScrollFactor(0);
    const arrowTitleDown = this.add.image(167, 94, arrowTexKey, downArrowFrame).setOrigin(0, 0).setScrollFactor(0);
    this.powerUpContainer.add([arrowTitleUp, arrowTitleDown]);

    // 6. Dynamic typography & level-up popup container
    this.powerUpTextContainer = this.add.container(0, 0).setScrollFactor(0);
    this.powerUpContainer.add(this.powerUpTextContainer);
  }

  private renderPowerUpModal(): void {
    this.ensurePowerUpModalLayers();
    this.applyPowerUpMedallionSlices(this.selectedWeaponIdx);
    this.powerUpFramePlayer?.setAnimation(2, true);
    this.refreshPowerUpDynamicUI();
    this.powerUpContainer?.setVisible(true);
  }

  private refreshPowerUpDynamicUI(): void {
    if (!this.powerUpContainer || !this.powerUpTextContainer) return;

    // 1. Left-Side Red Blood Column fill level (`bo`)
    const hu = this.kratos ? Math.max(0, this.kratos.hu) : 0;
    const fillByte = hu <= 0 ? 0 : (hu & 255) === 0 ? 256 : (hu & 255);
    const bo = ((256 - fillByte) * NATIVE_HEIGHT) >> 8;

    if (this.powerUpBloodPlayer) {
      this.powerUpBloodPlayer.setPosition(5, bo);
      this.powerUpBloodPlayer.container.setVisible(hu > 0);
    }
    if (this.powerUpMaskGfx) {
      this.powerUpMaskGfx.clear();
      this.powerUpMaskGfx.fillStyle(0x000000, 1);
      this.powerUpMaskGfx.fillRect(5, 0, 88, bo);
    }

    // 2. Typography (font 1031) & level-up banner popup
    this.powerUpTextContainer.removeAll(true);

    // Top-left red orb count: "~ " + hu
    BitmapFontRenderer.renderText(
      this,
      1031,
      "~ " + hu,
      14,
      16,
      "left",
      this.powerUpTextContainer
    );

    // Right-column weapon header centered at x = 171
    const WEAPON_TITLES: [string, string][] = [
      ["ATHENA'S", "BLADES"],
      ["BLADE OF", "ARTEMIS"],
      ["MEDUSA'S", "GAZE"],
      ["ARMY OF", "HADES"],
    ];
    const [line1, line2] = WEAPON_TITLES[this.selectedWeaponIdx] ?? ["ATHENA'S", "BLADES"];
    BitmapFontRenderer.renderText(this, 1031, line1, 171, 46, "center", this.powerUpTextContainer);
    BitmapFontRenderer.renderText(this, 1031, line2, 171, 63, "center", this.powerUpTextContainer);

    const { level: curLvl, invested } = this.getPowerUpWeaponState();
    const UPGRADE_COSTS = [1000, 2000, 3000, 4000];
    if (curLvl <= 3) {
      BitmapFontRenderer.renderText(this, 1031, "Level  " + (curLvl + 1), 171, 82, "center", this.powerUpTextContainer);
      const remCost = Math.max(0, (UPGRADE_COSTS[curLvl] ?? 4000) - invested);
      BitmapFontRenderer.renderText(this, 1031, remCost + "~", 205, 130, "right", this.powerUpTextContainer);
      BitmapFontRenderer.renderText(this, 1031, "For Next", 171, 148, "center", this.powerUpTextContainer);
      BitmapFontRenderer.renderText(this, 1031, "power level", 171, 165, "center", this.powerUpTextContainer);
    } else {
      BitmapFontRenderer.renderText(this, 1031, "Max Level", 171, 82, "center", this.powerUpTextContainer);
    }

    // Level-up banner popup
    if (this.powerUpFlashTimerMs > 0) {
      const bannerGfx = this.add.graphics().setScrollFactor(0);
      bannerGfx.fillStyle(0x0d0e0c, 0.95);
      bannerGfx.fillRect(60, 110, 120, 70);
      bannerGfx.lineStyle(1, 0x412418, 1);
      bannerGfx.strokeRect(59, 109, 122, 72);
      bannerGfx.lineStyle(1, 0x95573c, 1);
      bannerGfx.strokeRect(58, 108, 124, 74);
      this.powerUpTextContainer.add(bannerGfx);

      BitmapFontRenderer.renderText(this, 1031, line1, 120, 125, "center", this.powerUpTextContainer);
      BitmapFontRenderer.renderText(this, 1031, line2, 120, 143, "center", this.powerUpTextContainer);
      BitmapFontRenderer.renderText(this, 1032, "POWER UP", 120, 165, "center", this.powerUpTextContainer);
    }

    this.updateSoftkeyBar();
  }

  private updatePowerUp(dtMs: number): void {
    // Deduplicate virtual POWERUP onClick pulse emitted alongside pointerdown
    if (this.inputManager.s === 3 && this.suppressVirtualPowerUpCount > 0) {
      this.suppressVirtualPowerUpCount--;
      this.inputManager.s = 0;
    }

    // Step procedural fire simulation (~60ms) & bubbling blood column (Anim 3)
    this.powerUpFireTimer += dtMs;
    while (this.powerUpFireTimer >= 60) {
      this.stepPowerUpFire();
      this.powerUpFireTimer -= 60;
    }
    this.powerUpBloodPlayer?.update(dtMs);

    // Block inputs while level-up banner flash is active
    if (this.powerUpFlashTimerMs > 0) {
      this.powerUpDrainHold = 0;
      this.inputManager.s = 0;
      this.powerUpFlashTimerMs -= dtMs;
      if (this.powerUpFlashTimerMs <= 0) {
        this.powerUpFlashTimerMs = 0;
        this.refreshPowerUpDynamicUI();
      }
      return;
    }

    // Block inputs while chain scroll animation (Anim 0 / Anim 1) is playing
    if (this.powerUpScrolling) {
      this.powerUpDrainHold = 0;
      this.inputManager.s = 0;
      const stillPlaying = this.powerUpFramePlayer ? this.powerUpFramePlayer.update(dtMs) : false;
      if (!stillPlaying || this.powerUpFramePlayer?.finished) {
        this.powerUpScrolling = false;
        this.selectedWeaponIdx = this.powerUpPendingWeaponIdx;
        this.applyPowerUpMedallionSlices(this.selectedWeaponIdx);
        this.powerUpFramePlayer?.setAnimation(2, true);
        this.refreshPowerUpDynamicUI();
      }
      return;
    }

    // Close / Cancel (Power-Up key 3 or Right Softkey / Pause 29)
    if (this.inputManager.s === 29 || this.inputManager.s === 3) {
      this.inputManager.s = 0;
      this.closePowerUp();
      return;
    }

    // Weapon cycling with Up (Anim 1, +1 % 4) or Down (Anim 0, +3 % 4)
    if (this.inputManager.s === 1 || this.inputManager.s === 2) {
      this.inputManager.s = 0;
      this.startPowerUpScroll(1, (this.selectedWeaponIdx + 1) % 4);
      return;
    }
    if (this.inputManager.s === 5 || this.inputManager.s === 6) {
      this.inputManager.s = 0;
      this.startPowerUpScroll(0, (this.selectedWeaponIdx + 3) % 4);
      return;
    }

    // Holding / tapping Power Up (Action key 8 or Weapon / Left Softkey 27)
    const isHoldingPowerUp =
      this.inputManager.t === 8 ||
      this.inputManager.t === 27 ||
      this.inputManager.s === 8 ||
      this.inputManager.s === 27;
    if (this.inputManager.s === 8 || this.inputManager.s === 27) {
      this.inputManager.s = 0;
    }

    if (isHoldingPowerUp && this.kratos && this.kratos.hu > 0) {
      const { level: curLvl } = this.getPowerUpWeaponState();
      if (curLvl <= 3) {
        this.powerUpDrainHold = Math.min(16, this.powerUpDrainHold + 1);
        this.handlePowerUpUpgradeStep(this.powerUpDrainHold);
      } else {
        this.powerUpDrainHold = 0;
      }
    } else {
      this.powerUpDrainHold = 0;
    }

    // Advance idle frame player
    this.powerUpFramePlayer?.update(dtMs);
  }

  private handleSecretChestOpened(kind: "gorgon_eye" | "phoenix_feather"): void {
    if (!this.kratos || !this.progressionManager) return;
    const chapterIdx = Math.max(0, this.levelRenderer.level?.chapter_index ?? this.progressionManager.chapterIndex);
    this.progressionManager.chapterIndex = chapterIdx;
    const bit = kind === "gorgon_eye" ? 1 << chapterIdx : 1 << (chapterIdx + 10);
    if ((this.progressionManager.secretChestsBitmask & bit) !== 0) {
      return;
    }

    const prevMaxHp = this.kratos.hq;
    const prevMaxMp = this.kratos.hr;
    if (kind === "gorgon_eye") {
      this.progressionManager.collectGorgonEye(chapterIdx);
      if (this.progressionManager.maxHealth <= prevMaxHp) return;
      this.secretChestTargetMax = this.progressionManager.maxHealth;
    } else {
      this.progressionManager.collectPhoenixFeather(chapterIdx);
      if (this.progressionManager.maxMagic <= prevMaxMp) return;
      this.secretChestTargetMax = this.progressionManager.maxMagic;
    }

    this.uiMode = "SECRET_CHEST";
    this.secretChestKind = kind;
    this.secretChestRemaining = 192;
    this.secretChestStepTimerMs = 0;
    this.secretChestLingerMs = 0;
    this.secretChestSecondPhaseShown = false;
    if (this.inputManager) {
      this.inputManager.s = 0;
    }

    this.saveGameState();
    this.renderSecretChestModal();
    this.updateSoftkeyBar();
  }

  private renderSecretChestModal(): void {
    this.destroySecretChestModal(true);
    if (!this.secretChestKind) return;

    this.secretChestContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(140);

    const H = NATIVE_WIDTH >> 1;
    const I = NATIVE_HEIGHT >> 1;
    const A = 15;
    const boxX = H >> 3;
    const boxY = I - (I >> 1);
    const boxW = NATIVE_WIDTH - (H >> 2);
    const boxH = I + A;

    // Exact J == 104 bordered dark modal box (`god_of_war/e.java` lines 2082-2092)
    const boxGfx = this.add.graphics().setScrollFactor(0);
    boxGfx.fillStyle(0x0d0e0c, 1);
    boxGfx.fillRect(boxX, boxY, boxW, boxH);
    boxGfx.lineStyle(1, 0x412418, 1);
    boxGfx.strokeRect(boxX - 1, boxY - 1, boxW + 2, boxH + 2);
    boxGfx.lineStyle(1, 0x5a3425, 1);
    boxGfx.strokeRect(boxX - 2, boxY - 2, boxW + 4, boxH + 4);
    this.secretChestContainer.add(boxGfx);

    const corners: [number, number, number][] = [
      [boxX - 3, boxY - 2, 0],
      [NATIVE_WIDTH - boxX + 3, boxY - 2, 2],
      [boxX - 3, boxY + boxH + 2, 1],
      [NATIVE_WIDTH - boxX + 3, boxY + boxH + 2, 3],
    ];
    for (const [cx, cy, flip] of corners) {
      const cornerImg = SliceLoader.createSliceImage(this, 1030, 0, cx, cy, flip, -1);
      if (cornerImg) {
        cornerImg.setScrollFactor(0);
        this.secretChestContainer.add(cornerImg);
      }
    }

    const reg = AssetRegistry.get();
    const iconX = H;
    const iconY = I - (A << 1);
    const hasIconAssets =
      reg.animBanks.has(1026) &&
      reg.slices.has(1038) &&
      this.textures.exists(reg.getTextureKey(1050, -1));

    if (hasIconAssets) {
      this.secretChestIconPlayer = new CompositeAnimPlayer(
        this,
        1026,
        -1,
        this.secretChestKind === "gorgon_eye" ? 0 : 1,
        1038
      );
      this.secretChestIconPlayer.setPosition(iconX, iconY);
      this.secretChestIconPlayer.container.setScrollFactor(0);
      this.secretChestContainer.add(this.secretChestIconPlayer.container);
    } else {
      const fallbackIcon = this.add.graphics().setScrollFactor(0);
      fallbackIcon.fillStyle(this.secretChestKind === "gorgon_eye" ? 0x48fe00 : 0x0196ff, 1);
      fallbackIcon.fillCircle(iconX, iconY, 14);
      this.secretChestContainer.add(fallbackIcon);
    }

    const titleId = this.secretChestKind === "gorgon_eye" ? 147 : 148;
    const titleFallback =
      this.secretChestKind === "gorgon_eye" ? "Gorgon Eye Found" : "Phoenix Feather Found";
    const titleText = reg.getEnglishString(titleId) || titleFallback;
    BitmapFontRenderer.renderText(
      this,
      1031,
      titleText,
      H,
      I + A + 12,
      "center",
      this.secretChestContainer
    );

    this.secretChestStatusTextContainer = this.add.container(0, 0).setScrollFactor(0);
    this.secretChestContainer.add(this.secretChestStatusTextContainer);
    this.renderSecretChestStatusText();
  }

  private renderSecretChestStatusText(): void {
    if (!this.secretChestStatusTextContainer || !this.secretChestKind) return;
    this.secretChestStatusTextContainer.removeAll(true);

    const reg = AssetRegistry.get();
    const H = NATIVE_WIDTH >> 1;
    const I = NATIVE_HEIGHT >> 1;
    const A = 15;

    let msgId = 151;
    let fallback = "Sacrifice Accepted";
    if (this.secretChestRemaining < 96) {
      if (this.secretChestKind === "gorgon_eye") {
        msgId = 158;
        fallback = "Health Increased";
      } else {
        msgId = 189;
        fallback = "Magic Increased";
      }
    }
    const statusText = reg.getEnglishString(msgId) || fallback;
    BitmapFontRenderer.renderText(
      this,
      1031,
      statusText,
      H,
      I + (A << 1) + A + 12,
      "center",
      this.secretChestStatusTextContainer
    );
  }

  private updateSecretChest(dtMs: number): void {
    if (!this.kratos || !this.secretChestKind) {
      this.closeSecretChestModal();
      return;
    }

    this.secretChestIconPlayer?.update(dtMs);

    if (this.secretChestRemaining > 0) {
      this.inputManager.s = 0;
      this.secretChestStepTimerMs += dtMs;
      while (this.secretChestStepTimerMs >= 40 && this.secretChestRemaining > 0) {
        this.secretChestStepTimerMs -= 40;
        const step = Math.min(3, this.secretChestRemaining);
        this.secretChestRemaining -= step;

        if (this.secretChestKind === "gorgon_eye") {
          this.kratos.hq = Math.min(this.secretChestTargetMax, this.kratos.hq + step);
          this.kratos.hn = Math.min(
            this.kratos.hq,
            this.kratos.hn + Math.max(step, Math.floor(this.kratos.hq / 64))
          );
        } else {
          this.kratos.hr = Math.min(this.secretChestTargetMax, this.kratos.hr + step);
          this.kratos.hp = Math.min(
            this.kratos.hr,
            this.kratos.hp + Math.max(step, Math.floor(this.kratos.hr / 64))
          );
        }

        this.updateHudBars(true);

        if (this.secretChestRemaining < 96 && !this.secretChestSecondPhaseShown) {
          this.secretChestSecondPhaseShown = true;
          this.renderSecretChestStatusText();
        }
      }

      if (this.secretChestRemaining <= 0) {
        if (this.secretChestKind === "gorgon_eye") {
          this.kratos.hq = this.secretChestTargetMax;
          this.kratos.hn = this.secretChestTargetMax;
        } else {
          this.kratos.hr = this.secretChestTargetMax;
          this.kratos.hp = this.secretChestTargetMax;
        }
        this.updateHudBars(true);
        this.updateSoftkeyBar();
      }
      return;
    }

    if (this.inputManager.s === 8 || this.inputManager.s === 27) {
      this.inputManager.s = 0;
      this.closeSecretChestModal();
      return;
    }
    this.inputManager.s = 0;

    this.secretChestLingerMs += dtMs;
    if (this.secretChestLingerMs >= 600) {
      this.closeSecretChestModal();
    }
  }

  private closeSecretChestModal(): void {
    if (this.uiMode !== "SECRET_CHEST") return;
    if (this.kratos && this.secretChestKind) {
      if (this.secretChestKind === "gorgon_eye") {
        this.kratos.hq = Math.max(this.kratos.hq, this.secretChestTargetMax);
        this.kratos.hn = this.kratos.hq;
      } else {
        this.kratos.hr = Math.max(this.kratos.hr, this.secretChestTargetMax);
        this.kratos.hp = this.kratos.hr;
      }
    }
    this.destroySecretChestModal();
    this.uiMode = "PLAY";
    if (this.inputManager) {
      this.inputManager.s = 0;
    }
    this.saveGameState();
    this.updateHudBars(true);
    this.updateSoftkeyBar();
  }

  private destroySecretChestModal(preserveState: boolean = false): void {
    this.secretChestIconPlayer?.destroy();
    this.secretChestIconPlayer = undefined;
    this.secretChestStatusTextContainer = undefined;
    this.secretChestContainer?.destroy(true);
    this.secretChestContainer = undefined;
    if (!preserveState) {
      this.secretChestKind = null;
      this.secretChestRemaining = 0;
      this.secretChestStepTimerMs = 0;
      this.secretChestLingerMs = 0;
      this.secretChestTargetMax = 0;
      this.secretChestSecondPhaseShown = false;
    }
  }

  private saveGameState(): void {
    if (!this.kratos || !this.progressionManager) return;
    if (this.currentLevelResId === 9216) return;
    if (this.shouldResumeSave) return;
    if (this.isGameOver || this.kratos.hn <= 0) return;
    const savedMaxHealth = Math.max(this.kratos.hq, this.progressionManager.maxHealth);
    const savedMaxMagic = Math.max(this.kratos.hr, this.progressionManager.maxMagic);
    const savedCurrentHealth =
      this.uiMode === "SECRET_CHEST" && this.secretChestKind === "gorgon_eye"
        ? savedMaxHealth
        : Math.min(savedMaxHealth, this.kratos.hn);
    const savedCurrentMagic =
      this.uiMode === "SECRET_CHEST" && this.secretChestKind === "phoenix_feather"
        ? savedMaxMagic
        : Math.min(savedMaxMagic, this.kratos.hp);
    this.progressionManager.saveState({
      levelResId: this.currentLevelResId,
      chapterIndex: this.progressionManager.chapterIndex,
      checkpointX: Math.round(this.kratos.ge),
      checkpointY: Math.round(this.kratos.gf),
      maxHealth: savedMaxHealth,
      currentHealth: savedCurrentHealth,
      maxMagic: savedMaxMagic,
      currentMagic: savedCurrentMagic,
      redOrbs: this.progressionManager.redOrbs,
      careerOrbs: this.progressionManager.careerOrbs,
      gorgonEyesCount: this.progressionManager.gorgonEyesCount,
      phoenixFeathersCount: this.progressionManager.phoenixFeathersCount,
      secretChestsBitmask: this.progressionManager.secretChestsBitmask,
      bladesLevel: this.kratos.gT,
      artemisLevel: this.kratos.gU,
      medusaLevel: this.kratos.gZ,
      hadesLevel: this.kratos.ha,
      bladesOrbs: this.kratos.hb,
      artemisOrbs: this.kratos.hc,
      medusaOrbs: this.kratos.hd,
      hadesOrbs: this.kratos.he,
      selectedWeaponIdx: this.selectedWeaponIdx,
    });
  }

  private restoreSavedState(): void {
    if (!this.kratos || !this.progressionManager) return;
    const saved = this.progressionManager.loadState();
    if (!saved) return;

    const levelChapterIdx = Math.max(0, this.levelRenderer.level?.chapter_index ?? saved.chapterIndex);
    this.progressionManager.chapterIndex = levelChapterIdx;

    let mask = this.progressionManager.secretChestsBitmask;
    let migrated = false;
    if (levelChapterIdx >= 1) {
      if ((mask & 1) !== 0) {
        mask = (mask & ~1) | (1 << levelChapterIdx);
        migrated = true;
      }
      if ((mask & (1 << 10)) !== 0) {
        mask = (mask & ~(1 << 10)) | (1 << (levelChapterIdx + 10));
        migrated = true;
      }
    }
    if (migrated) {
      this.progressionManager.secretChestsBitmask = mask;
    }

    const minEyeMaxHp = 1024 + this.progressionManager.gorgonEyesCount * 192;
    const minFeatherMaxMp = 1024 + this.progressionManager.phoenixFeathersCount * 192;
    const restoredMaxHp = Math.max(saved.maxHealth, minEyeMaxHp);
    const restoredMaxMp = Math.max(saved.maxMagic, minFeatherMaxMp);

    this.progressionManager.maxHealth = restoredMaxHp;
    this.progressionManager.maxMagic = restoredMaxMp;
    this.progressionManager.currentHealth = Math.min(restoredMaxHp, Math.max(256, saved.currentHealth));
    this.progressionManager.currentMagic = Math.min(restoredMaxMp, Math.max(0, saved.currentMagic));

    this.kratos.hq = restoredMaxHp;
    this.kratos.hn = this.progressionManager.currentHealth;
    this.kratos.hr = restoredMaxMp;
    this.kratos.hp = this.progressionManager.currentMagic;
    this.kratos.hu = saved.redOrbs;
    this.kratos.gT = saved.bladesLevel ?? 0;
    this.kratos.gU = saved.artemisLevel ?? 0;
    this.kratos.gZ = saved.medusaLevel ?? 0;
    this.kratos.ha = saved.hadesLevel ?? 0;
    this.kratos.hb = saved.bladesOrbs ?? 0;
    this.kratos.hc = saved.artemisOrbs ?? 0;
    this.kratos.hd = saved.medusaOrbs ?? 0;
    this.kratos.he = saved.hadesOrbs ?? 0;

    this.levelRenderer.syncOpenedSecretChests(this.progressionManager.secretChestsBitmask);

    if (typeof saved.selectedWeaponIdx === "number") {
      this.selectedWeaponIdx = saved.selectedWeaponIdx;
      this.kratos.fQ = saved.selectedWeaponIdx;
      this.kratos.hf = this.kratos.fQ === 1;
      this.kratos.hg = this.kratos.fQ === 2;
      this.kratos.hh = this.kratos.fQ === 3;
    }

    if (
      saved.levelResId === this.currentLevelResId &&
      saved.checkpointX > 0 &&
      saved.checkpointY > 0
    ) {
      this.kratos.ge = saved.checkpointX;
      this.kratos.gf = saved.checkpointY;
      this.kratos.hl = (saved.checkpointX % TILE_SIZE) << 8;
      this.kratos.hm = (saved.checkpointY % TILE_SIZE) << 8;
      this.kratos.gA = Math.floor(saved.checkpointX / TILE_SIZE);
      this.kratos.gB = Math.floor(saved.checkpointY / TILE_SIZE);
      this.kratos.player.setPosition(saved.checkpointX, saved.checkpointY);
      this.enemyManager?.checkAmbushTriggers(saved.checkpointX, saved.checkpointY, this.levelRenderer);
      this.cameraController.centerOn(this.kratos.ge, this.kratos.gf, this.kratos.hy);

      // Clear level-start dialogue triggers so resuming a saved game doesn't replay the intro message
      const spawnX = this.levelRenderer.level?.player_spawn?.x || 160;
      const stringsTable = AssetRegistry.get().strings.get(10240);
      for (const trig of this.levelRenderer.contextTriggers) {
        const trigX = trig.x ?? ((trig.cp ?? 0) * TILE_SIZE);
        if (trigX <= spawnX + 88) {
          const raw = stringsTable?.strings[trig.cr]?.raw ?? "";
          if (raw === "!" || raw.startsWith("^")) {
            this.levelRenderer.clearContextTriggerById(trig.cr);
          }
        }
      }
    }

    this.updateHudBars(true);
    if (migrated || saved.chapterIndex !== levelChapterIdx) {
      this.saveGameState();
    }
  }

  private buildSoftkeyBar(): void {
    if (this.softkeyContainer) {
      this.softkeyContainer.destroy();
    }
    this.softkeyContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(155);

    const barY = NATIVE_HEIGHT - 16;
    const bg = this.add.graphics();
    bg.setScrollFactor(0);
    bg.fillStyle(0x000000, 1);
    bg.fillRect(0, barY, NATIVE_WIDTH, 16);
    bg.lineStyle(1, 0x95573c, 1);
    bg.lineBetween(0, barY, NATIVE_WIDTH, barY);
    bg.lineStyle(1, 0x412416, 1);
    bg.lineBetween(0, barY + 1, NATIVE_WIDTH, barY + 1);
    this.softkeyContainer.add(bg);

    this.softkeyLeftGfx = this.add.container(0, 0);
    this.softkeyRightGfx = this.add.container(0, 0);
    this.softkeyCenterGfx = this.add.container(0, 0);
    this.softkeyContainer.add([this.softkeyLeftGfx, this.softkeyRightGfx, this.softkeyCenterGfx]);

    this.softkeyLeftText = "";
    this.softkeyRightText = "";
    this.softkeyCenterText = "";
    this.updateSoftkeyBar();
  }

  private getActiveSoulBarrierForKratos(): SoulBarrierInstance | null {
    if (!this.kratos || !this.levelRenderer) return null;
    const gx = this.kratos.gA;
    const gy = this.kratos.gB;
    const flag =
      this.levelRenderer.getTileFlags(gx, gy) |
      this.levelRenderer.getTileFlags(gx, gy - 1);
    if ((flag & 32) === 0) return null;
    const barrier =
      this.levelRenderer.findSoulBarrierAtTile(gx, gy) ??
      this.levelRenderer.findSoulBarrierAtTile(gx, gy - 1);
    return barrier && !barrier.unlocked && barrier.killsRequired > 0 ? barrier : null;
  }

  private updateSoftkeyBar(): void {
    let leftText = "Weapon";
    let rightText = "Menu";
    let centerText = "";

    if (this.uiMode === "DIALOGUE") {
      leftText = "Continue";
      rightText = "Menu";
    } else if (this.uiMode === "POWERUP") {
      if (this.powerUpFlashTimerMs > 0 || this.powerUpScrolling) {
        leftText = "";
        rightText = "";
      } else {
        const curOrbs = this.kratos ? this.kratos.hu : 0;
        const { level: curLvl } = this.getPowerUpWeaponState();
        leftText = curOrbs > 0 && curLvl <= 3 ? "Power Up" : "";
        rightText = "Continue";
      }
    } else if (this.uiMode === "CUTSCENE") {
      leftText = "";
      rightText = "Skip";
    } else if (this.uiMode === "SECRET_CHEST") {
      leftText = this.secretChestRemaining <= 0 ? "Continue" : "";
      rightText = "";
    } else if (this.isPaused) {
      leftText = "";
      rightText = "Back";
    }

    if (this.kratos && this.kratos.gL >= 2 && this.kratos.gM > 0) {
      centerText = `${this.kratos.gL} Hits`;
    } else if (this.uiMode === "PLAY" && !this.isPaused && !this.isGameOver && !this.isVictory) {
      const barrier = this.getActiveSoulBarrierForKratos();
      if (barrier) {
        const remaining = Math.max(0, barrier.killsRequired - barrier.currentKills);
        if (remaining > 0) {
          centerText = `${remaining} Left`;
        }
        // Prevent arena softlock if all enemies inside died before respawnWaves was topped up
        if (this.enemyManager) {
          let anyActiveOrPending = false;
          let fallbackDead: EnemyController | null = null;
          for (const e of this.enemyManager.enemies) {
            if (this.getEnemySoulBarrier(e) === barrier) {
              if (e.alive || e.remainingWaves > 0) {
                anyActiveOrPending = true;
                break;
              }
              if (!fallbackDead) fallbackDead = e;
            }
          }
          if (!anyActiveOrPending && fallbackDead) {
            fallbackDead.remainingWaves = Math.max(1, fallbackDead.remainingWaves);
            fallbackDead.active = true;
            fallbackDead.respawnTimerMs = Math.max(
              fallbackDead.respawnTimerMs || 0,
              Math.max(0, fallbackDead.config.respawnDelayMs - 500)
            );
          }
        }
      }
    }

    const textY = NATIVE_HEIGHT - 3;
    if (leftText !== this.softkeyLeftText) {
      this.softkeyLeftText = leftText;
      this.softkeyLeftGfx?.removeAll(true);
      if (leftText) {
        BitmapFontRenderer.renderText(this, 1031, leftText, 3, textY, "left", this.softkeyLeftGfx);
      }
    }

    if (rightText !== this.softkeyRightText) {
      this.softkeyRightText = rightText;
      this.softkeyRightGfx?.removeAll(true);
      if (rightText) {
        BitmapFontRenderer.renderText(this, 1031, rightText, NATIVE_WIDTH - 3, textY, "right", this.softkeyRightGfx);
      }
    }

    if (centerText !== this.softkeyCenterText) {
      this.softkeyCenterText = centerText;
      this.softkeyCenterGfx?.removeAll(true);
      if (centerText) {
        BitmapFontRenderer.renderText(this, 1031, centerText, NATIVE_WIDTH / 2, textY, "center", this.softkeyCenterGfx);
      }
    }
  }

  private startDialogueOrCutscene(startId: number, endId: number): void {
    this.dialogueCurId = startId;
    this.dialogueEndId = endId;
    this.advanceDialogueOrCutscene();
  }

  private syncGroundedKratos(): void {
    if (!this.kratos) return;
    const footTx = this.kratos.footTileX;
    const footTy = Math.floor(this.kratos.gf / TILE_SIZE);
    const maxTy = this.levelRenderer.level
      ? this.levelRenderer.level.dimensions.height_tiles - 1
      : footTy + 8;
    let foundFloor = false;
    for (let offset = 0; offset <= 8; offset++) {
      const ty = footTy + offset;
      if (ty > maxTy) break;
      if ((this.levelRenderer.getTileFlags(footTx, ty) & 1) !== 0) {
        this.kratos.gf = ty * TILE_SIZE;
        foundFloor = true;
        break;
      }
    }
    this.kratos.gC = foundFloor;
    if (foundFloor) {
      this.kratos.setState(0);
    }
    this.kratos.gA = Math.floor(this.kratos.ge / TILE_SIZE);
    this.kratos.gB = Math.floor(this.kratos.gf / TILE_SIZE);
    this.kratos.hl = (this.kratos.ge % TILE_SIZE) << 8;
    this.kratos.hm = (this.kratos.gf % TILE_SIZE) << 8;
    this.kratos.player.setPosition(this.kratos.ge, this.kratos.gf);
  }

  private parseScriptedAnimChains(): number[][] {
    const chains: number[][] = [];
    let current: number[] = [];
    for (const animId of this.levelRenderer.scriptedAnimsA) {
      if (animId === 0) {
        if (current.length > 0) {
          chains.push(current);
          current = [];
        }
      } else {
        current.push(animId);
      }
    }
    if (current.length > 0) {
      chains.push(current);
    }
    return chains;
  }

  private advanceDialogueOrCutscene(): void {
    if (this.dialogueCurId >= this.dialogueEndId) {
      this.uiMode = "PLAY";
      this.dialogueContainer?.setVisible(false);
      this.syncGroundedKratos();
      if (this.pendingLevelComplete) {
        this.pendingLevelComplete = false;
        this.triggerVictory();
      }
      return;
    }

    const stringsTable = AssetRegistry.get().strings.get(10240);
    const strEntry = stringsTable?.strings[this.dialogueCurId];
    const raw = strEntry ? strEntry.raw : "";

    if (raw === "!") {
      this.uiMode = "CUTSCENE";
      this.dialogueContainer?.setVisible(false);
      const chains = this.parseScriptedAnimChains();
      const parsedChain = chains[this.cutsceneStep];
      if (parsedChain && parsedChain.length > 0) {
        this.cutsceneAnimChain = [...parsedChain];
      } else if (this.cutsceneStep === 0) {
        this.cutsceneAnimChain = [96];
      } else if (this.cutsceneStep === 1) {
        this.cutsceneAnimChain = [99, 59];
      } else {
        this.cutsceneAnimChain = [96];
      }
      this.cutsceneStep++;
      this.cutsceneChainIdx = 0;
      this.cutsceneElapsedMs = 0;
      this.cutsceneFallVy = 0;
      this.cutsceneFallTimerMs = 0;
      this.hitEnemiesThisSwing.clear();
      this.kratos.setState(this.cutsceneAnimChain[0]);
      return;
    }

    if (raw.startsWith("*")) {
      if (raw.length === 1) {
        this.uiMode = "PLAY";
        this.dialogueContainer?.setVisible(false);
        this.syncGroundedKratos();
        this.pendingLevelComplete = false;
        this.triggerVictory();
        return;
      }
      this.pendingLevelComplete = true;
    }

    this.uiMode = "DIALOGUE";
    let speaker = -1;
    let body = raw;
    if (raw.startsWith("^")) {
      speaker = parseInt(raw.charAt(1), 10);
      body = raw.substring(2);
      if (!Number.isNaN(speaker) && speaker > 3 && this.kratos) {
        const weaponIdx = (speaker - 4) & 3;
        this.kratos.fQ = weaponIdx;
        this.kratos.hf = weaponIdx === 1;
        this.kratos.hg = weaponIdx === 2;
        this.kratos.hh = weaponIdx === 3;
      }
    } else if (raw.startsWith("&") || raw.startsWith("*")) {
      body = raw.substring(1);
    }

    this.syncGroundedKratos();
    if (this.kratos?.gC) {
      this.kratos.setState(0);
    }

    const cleanBody = this.substituteDialogue(body);
    const maxWidth = speaker >= 0 ? NATIVE_WIDTH - 54 : NATIVE_WIDTH - 20;
    this.dialoguePages = this.wrapDialoguePages(1031, cleanBody, maxWidth);
    this.dialoguePageIndex = 0;
    this.dialogueSpeaker = speaker;
    this.renderDialoguePage();
  }

  private substituteDialogue(text: string): string {
    return text
      .replace(/\\b|\x08/g, "LEFT")
      .replace(/\\t|\t/g, "RIGHT")
      .replace(/\\r|\r/g, "UP")
      .replace(/\\n|\n/g, "DOWN")
      .replace(/\\\\/g, "5")
      .replace(/\\/g, "5")
      .replace(/&/g, "#")
      .replace(/%/g, "0")
      .replace(/\$/g, "7")
      .replace(/(^|\s)'(\s|$)/g, "$19$2");
  }

  private wrapDialoguePages(fontId: number, text: string, maxWidth: number): string[][] {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let currentLine = "";

    for (const word of words) {
      if (!word) continue;
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const w = BitmapFontRenderer.measureTextWidth(fontId, testLine);
      if (w <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) {
          lines.push(currentLine);
        }
        currentLine = word;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }

    const pages: string[][] = [];
    for (let i = 0; i < lines.length; i += 3) {
      pages.push(lines.slice(i, i + 3));
    }
    if (pages.length === 0) {
      pages.push([""]);
    }
    return pages;
  }

  private renderDialoguePage(): void {
    if (!this.dialogueContainer) {
      this.dialogueContainer = this.add.container(0, 0).setScrollFactor(0).setDepth(140);
    }
    this.dialogueContainer.removeAll(true);

    const boxH = 52;
    const bg = this.add.graphics();
    bg.setScrollFactor(0);
    bg.fillStyle(0x0d0e0c, 1);
    bg.fillRect(0, 0, NATIVE_WIDTH, boxH);
    bg.lineStyle(1, 0x412418, 1);
    bg.lineBetween(0, boxH - 3, NATIVE_WIDTH, boxH - 3);
    bg.lineStyle(1, 0x9c583c, 1);
    bg.lineBetween(0, boxH - 2, NATIVE_WIDTH, boxH - 2);
    bg.lineStyle(1, 0x412418, 1);
    bg.lineBetween(0, boxH - 1, NATIVE_WIDTH, boxH - 1);
    this.dialogueContainer.add(bg);

    const leftBracket = SliceLoader.createSliceImage(this, 1030, 0, 0, 0, 1, -1);
    if (leftBracket) this.dialogueContainer.add(leftBracket);
    const rightBracket = SliceLoader.createSliceImage(this, 1030, 0, NATIVE_WIDTH, 0, 3, -1);
    if (rightBracket) this.dialogueContainer.add(rightBracket);

    if (this.dialogueSpeaker >= 0) {
      if (this.dialogueSpeaker <= 3) {
        const portrait = SliceLoader.createSliceImage(this, 1035, this.dialogueSpeaker, 8, 9, 0, -1);
        if (portrait) this.dialogueContainer.add(portrait);
      } else {
        const slices1036 = AssetRegistry.get().slices.get(1036);
        const medSlice = slices1036?.slices[89];
        const frame = SliceLoader.createSliceImage(
          this,
          1036,
          89,
          8 - (medSlice?.a ?? 5),
          9 - (medSlice?.b ?? 22),
          0,
          -1
        );
        if (frame) this.dialogueContainer.add(frame);

        const iconSliceIdx = 38 + ((this.dialogueSpeaker - 4) & 3);
        const iconSlice = slices1036?.slices[iconSliceIdx];
        const iconX = 8 + Math.floor((32 - (iconSlice?.w ?? 24)) / 2) - (iconSlice?.a ?? -3);
        const iconY = 9 + Math.floor((31 - (iconSlice?.h ?? 24)) / 2) - (iconSlice?.b ?? -1);
        const icon = SliceLoader.createSliceImage(this, 1036, iconSliceIdx, iconX, iconY, 0, -1);
        if (icon) this.dialogueContainer.add(icon);
      }

      const border = new CompositeAnimPlayer(this, 1024, -1, 0, 1035);
      border.setPosition(8, 9);
      this.dialogueContainer.add(border.container);
    }

    const lines = this.dialoguePages[this.dialoguePageIndex] || [];
    const startX = this.dialogueSpeaker >= 0 ? 46 : 10;
    const yOffsets = [15, 29, 43];
    for (let i = 0; i < lines.length && i < 3; i++) {
      BitmapFontRenderer.renderText(this, 1031, lines[i], startX, yOffsets[i], "left", this.dialogueContainer);
    }

    this.dialogueArrow = this.add.graphics();
    this.dialogueArrow.setScrollFactor(0);
    this.dialogueArrow.fillStyle(0xcc8800, 1);
    const midX = NATIVE_WIDTH / 2;
    this.dialogueArrow.fillTriangle(midX - 4, boxH - 6, midX + 4, boxH - 6, midX, boxH - 2);
    this.dialogueContainer.add(this.dialogueArrow);

    this.dialogueContainer.setVisible(true);
  }

  private advanceDialoguePage(): void {
    this.audioManager.playSfx("cursor");
    if (this.dialoguePageIndex + 1 < this.dialoguePages.length) {
      this.dialoguePageIndex++;
      this.renderDialoguePage();
    } else {
      this.dialogueCurId++;
      this.advanceDialogueOrCutscene();
    }
  }

  private skipCutscene(): void {
    if (this.uiMode !== "CUTSCENE") return;
    this.dialogueCurId++;
    this.cutsceneElapsedMs = 0;
    this.cutsceneFallVy = 0;
    this.cutsceneFallTimerMs = 0;
    this.hitEnemiesThisSwing.clear();
    this.syncGroundedKratos();
    this.advanceDialogueOrCutscene();
  }

  private showOverheadPrompt(animId: number, isScreenFixed: boolean): void {
    if (!this.contextPromptPlayer) return;
    this.overheadPromptActive = true;
    if (isScreenFixed) {
      this.contextPromptPlayer.setPosition(20, 46);
      this.contextPromptPlayer.container.setScrollFactor(0);
    } else {
      this.contextPromptPlayer.setPosition(this.kratos.ge, this.kratos.gf - this.kratos.gH - 18);
      this.contextPromptPlayer.container.setScrollFactor(1);
    }
    if (this.lastContextAnimIdx !== animId) {
      this.lastContextAnimIdx = animId;
      this.contextPromptPlayer.setAnimation(animId);
    }
    this.contextPromptPlayer.container.setVisible(true);
  }

  private hideOverheadPrompt(): void {
    this.overheadPromptActive = false;
  }

  private checkGroup8AndGrappleTriggers(): void {
    if (!this.kratos) return;

    const fx = this.kratos.footTileX;
    const fy = this.kratos.footTileY;
    let tx = fx;
    let ty = fy;

    let hasFlag128 = (this.levelRenderer.getTileFlags(fx, fy) & 128) !== 0;
    if (!hasFlag128) {
      tx = this.kratos.gA;
      ty = this.kratos.gB;
      hasFlag128 = (this.levelRenderer.getTileFlags(tx, ty) & 128) !== 0;
    }

    if (hasFlag128) {
      const trig = this.levelRenderer.getContextTriggerAtTile(tx, ty);
      if (trig) {
        const stringsTable = AssetRegistry.get().strings.get(10240);
        const strEntry = stringsTable?.strings[trig.cr];
        const raw = strEntry ? strEntry.raw : "";
        if (raw.startsWith("@")) {
          const animId = parseInt(raw.charAt(1), 10) || 0;
          const isScreen = raw.charAt(2) === "1";
          this.showOverheadPrompt(animId, isScreen);
        } else if (raw.length > 0) {
          this.levelRenderer.clearContextTriggerById(trig.cr);
          this.startDialogueOrCutscene(trig.cr, trig.cr + (trig.cs || 1));
        }
      }
    } else {
      if (!this.kratos.aS) {
        this.hideOverheadPrompt();
      }
    }

    // Grapple swing flag & icon
    const grappleFlag = this.kratos.hy ? 2048 : 4096;
    const isGrappleActive =
      !this.kratos.gw &&
      ((this.levelRenderer.getTileFlags(fx, fy - 1) & grappleFlag) !== 0 ||
        (this.levelRenderer.getTileFlags(this.kratos.gA, this.kratos.gB - 1) & grappleFlag) !== 0);

    if (isGrappleActive && this.uiMode === "PLAY") {
      if (this.grappleIcon) {
        this.grappleIcon.setPosition(
          this.kratos.ge + (this.kratos.hy ? 36 : -36),
          this.kratos.gf - this.kratos.gH - 24
        );
        this.grappleIcon.setVisible(true);
      }
    } else if (this.grappleIcon) {
      this.grappleIcon.setVisible(false);
    }
  }

  private findClosestWeakenedEnemy(): EnemyController | null {
    let closest: EnemyController | null = null;
    let closestIsPhase2 = false;
    let minDx = 9999;
    for (const enemy of this.enemyManager.enemies) {
      if (!enemy.alive || enemy.inQTEHold) continue;
      const isPhase2 =
        (enemy.slotClass === 2 && (enemy.dV === 10 || enemy.dV === 12)) ||
        (Boolean(enemy.config.isMinotaur) && enemy.dV === 12);
      if (!enemy.isWeakened && !isPhase2) continue;
      const maxDx = Math.max(36, (enemy.width >> 1) + this.kratos.gG);
      const dx = Math.abs(this.kratos.ge - enemy.x);
      const dy = Math.abs(this.kratos.gf - enemy.y);
      if (dx <= maxDx && dy <= 44) {
        if (
          !closest ||
          (isPhase2 && !closestIsPhase2) ||
          (isPhase2 === closestIsPhase2 && dx < minDx)
        ) {
          minDx = dx;
          closest = enemy;
          closestIsPhase2 = isPhase2;
        }
      }
    }
    return closest;
  }

  private handleInteractiveOrbSpawn = (type: number, x: number, y: number, amount: number): void => {
    if (type === 0) {
      this.orbManager.spawnChestOrbs(0, x, y, amount > 0 ? amount : 150);
    } else if (type === 1) {
      this.orbManager.spawnChestOrbs(1, x, y, amount > 0 ? amount : 50);
    } else if (type === 2) {
      this.orbManager.spawnChestOrbs(2, x, y, amount > 0 ? amount : 50);
    } else {
      this.orbManager.spawnChestOrbs(0, x, y, 200);
    }
  };

  private resolveKratosAttackBoxes(boxes: AnimHitbox[]): void {
    for (let boxIdx = 0; boxIdx < boxes.length; boxIdx++) {
      const box = boxes[boxIdx];
      if (box.width <= 0 || box.height <= 0) continue;
      // Attack hitbox (bank 28672 anim 54/55/57 have flags: 0, anim 56/58/59/60 have flags 0 and 1)
      const hxLeft = this.kratos.ge + box.x1;
      const hxTop = this.kratos.gf + box.y1;
      const hxRight = hxLeft + box.width;
      const hxBottom = hxTop + box.height;

      for (const enemy of this.enemyManager.enemies) {
        if (!enemy.alive) continue;
        let hitBoxes = this.hitEnemiesThisSwing.get(enemy);
        if (hitBoxes?.has(boxIdx)) continue;

        const enLeft = enemy.x - (enemy.width >> 1);
        const enTop = enemy.y - enemy.height;
        const enRight = enLeft + enemy.width;
        const enBottom = enemy.y;

        if (
          hxRight >= enLeft &&
          hxLeft <= enRight &&
          hxBottom >= enTop &&
          hxTop <= enBottom
        ) {
          if (!hitBoxes) {
            hitBoxes = new Set<number>();
            this.hitEnemiesThisSwing.set(enemy, hitBoxes);
          }
          hitBoxes.add(boxIdx);
          const dmg = this.oneHitKill ? 10000 : this.kratos.getAttackDamage();
          const killed = enemy.takeDamage(dmg, this.kratos.ge >= enemy.x);
          if (this.kratos.hf) {
            this.kratos.consumeArtemisHitMagic();
            if (!this.kratos.hf) {
              this.selectedWeaponIdx = this.kratos.fQ;
            }
          }
          this.enemyManager.spawnBloodVfx(
            enemy.x,
            Math.min(enemy.y - 12, this.kratos.gf - 18),
            !this.kratos.hy
          );
          this.kratos.gL++;
          this.kratos.gM = 2000;
          this.cameraController.triggerShake(100);

          if (killed) {
            this.handleEnemyDeath(enemy);
          }
        }
      }
    }
  }

  private updateOrbs(dtMs: number): void {
    this.orbManager.update(
      dtMs,
      this.kratos.ge,
      this.kratos.gf,
      this.kratos.gH,
      (type, val) => {
        if (type === 0) {
          this.progressionManager.addRedOrbs(val);
          this.kratos.hu = this.progressionManager.redOrbs;
          this.saveGameState();
        } else if (type === 1) {
          this.kratos.hn = Math.min(this.kratos.hq, this.kratos.hn + val * 4);
        } else if (type === 2) {
          this.kratos.hp = Math.min(this.kratos.hr, this.kratos.hp + val * 4);
        }
      },
      (idx: number) => {
        const en = this.enemyManager.enemies[idx];
        if (!en) return null;
        return {
          x: en.x,
          y: en.y,
          h: en.height,
          alive: en.alive && en.hp > 0,
        };
      },
      (enemyIdx: number, damage: number) => {
        const en = this.enemyManager.enemies[enemyIdx];
        if (!en || !en.alive || en.hp <= 0) return;
        const fromRight = en.x < this.kratos.ge;
        const actualDmg = this.oneHitKill ? 10000 : damage;
        const killed = en.takeDamage(actualDmg, fromRight);
        this.enemyManager.spawnBloodVfx(en.x, en.y - 16, fromRight);
        if (killed) {
          this.handleEnemyDeath(en);
        }
      }
    );
  }

  update(_time: number, delta: number): void {
    if (this.isPaused || this.isGameOver || this.isVictory) return;
    if (
      this.godMode &&
      this.kratos &&
      this.kratos.hn > 0 &&
      this.kratos.hE !== 52 &&
      this.kratos.hE !== 53
    ) {
      this.kratos.hn = this.kratos.hq;
    }
    this.tickCount++;
    const dtMs = Math.min(MAX_TICK_MS, Math.max(MIN_TICK_MS, delta));
    const lvl = this.levelRenderer.level;

    if (this.tickCount % 10 === 0 && typeof document !== "undefined") {
      const bridgeEl = document.getElementById("gow-test-bridge");
      if (bridgeEl && (window as any).__GOW_TEST__) {
        try {
          const snap = JSON.stringify((window as any).__GOW_TEST__.getState());
          bridgeEl.setAttribute("data-state", snap);
          const stateEl = document.getElementById("gow-test-state");
          if (stateEl) stateEl.textContent = snap;
        } catch {
          // Ignore serialization error
        }
      }
    }

    // 1. Sample keyboard & virtual keypad inputs (`s` and `t`)
    this.inputManager.update();
    if (this.inputManager.s !== 0 || this.inputManager.t !== 0) {
      this.manualAnimOverride = false;
      this.cameraController.freeLookMode = false;
    }

    if (this.dialogueContainer && this.dialogueArrow && this.uiMode === "DIALOGUE") {
      this.dialogueBlinkTimer += dtMs;
      this.dialogueArrow.setVisible(Math.floor(this.dialogueBlinkTimer / 300) % 2 === 0);
    }

    this.updateSoftkeyBar();
    this.updateHudBars();
    this.hudContainer.setVisible(
      this.showHud && !this.isPaused && (this.uiMode === "PLAY" || this.uiMode === "SECRET_CHEST")
    );

    const camX = this.cameraController.scrollX;
    const camY = this.cameraController.scrollY;
    if (Math.abs(camX - this.lastCulledCamX) >= 8 || Math.abs(camY - this.lastCulledCamY) >= 8) {
      this.lastCulledCamX = camX;
      this.lastCulledCamY = camY;
      this.levelRenderer.cullToViewport(camX, camY);
    }
    this.levelRenderer.update(dtMs, camX, camY);
    if (this.uiMode === "DIALOGUE") {
      this.levelRenderer.updateInteractiveObjects(
        dtMs,
        this.kratos.ge,
        this.kratos.gf,
        this.kratos.gG,
        this.kratos.gH,
        this.kratos.gC,
        this.kratos.hy,
        this.kratos.hE
      );
    }

    if (this.uiMode === "SECRET_CHEST") {
      this.updateSecretChest(dtMs);
      return;
    }

    if (this.uiMode === "POWERUP") {
      this.updatePowerUp(dtMs);
      return;
    }

    if (this.uiMode === "DIALOGUE") {
      this.enemyManager.updateVfx(dtMs);
      for (const e of this.enemyManager.enemies) {
        if (!e.alive || e.hp <= 0 || e.dV === 9 || e.dV === 8 || e.dV === 7) {
          e.update(dtMs, this.kratos.ge, this.kratos.gf, this.kratos.gH);
        }
      }
      this.updateOrbs(dtMs);
      if (this.inputManager.s === 27 || this.inputManager.s === 8) {
        this.advanceDialoguePage();
        this.inputManager.s = 0;
      }
      return;
    }

    if (this.uiMode === "CUTSCENE") {
      if (this.inputManager.s === 29) {
        this.skipCutscene();
        this.inputManager.s = 0;
        return;
      }
      this.cutsceneElapsedMs += dtMs;
      const playing = this.kratos.player.update(dtMs);
      const rm = this.kratos.player.consumeRootMotion();
      if (this.kratos.hE !== 26 && (rm.dx !== 0 || rm.dy !== 0)) {
        const levelW = this.levelRenderer.level.dimensions.width_px;
        const levelH = this.levelRenderer.level.dimensions.height_px;

        // 1. Horizontal sweep with solid wall collision
        const sign = this.kratos.hy ? 1 : -1;
        const totalDx = rm.dx * sign;
        if (totalDx !== 0) {
          const stepX = Math.sign(totalDx);
          const countX = Math.abs(totalDx);
          for (let i = 0; i < countX; i++) {
            const nextX = this.kratos.ge + stepX;
            if (nextX < TILE_SIZE || nextX > levelW - TILE_SIZE) {
              break;
            }
            const sideX = nextX + (stepX > 0 ? (this.kratos.gG >> 1) : -(this.kratos.gG >> 1));
            const tx = Math.floor(sideX / TILE_SIZE);
            const tyLow = Math.floor((this.kratos.gf - 8) / TILE_SIZE);
            const tyHigh = Math.floor((this.kratos.gf - 24) / TILE_SIZE);
            const hitWall =
              (this.levelRenderer.getTileFlags(tx, tyLow) & 1) !== 0 ||
              (this.levelRenderer.getTileFlags(tx, tyHigh) & 1) !== 0;
            if (hitWall) {
              break;
            }
            this.kratos.ge = nextX;
          }
        }

        // 2. Vertical sweep with solid floor / ceiling collision
        if (rm.dy > 0) {
          for (let i = 0; i < rm.dy; i++) {
            const nextY = this.kratos.gf + 1;
            if (nextY > levelH - TILE_SIZE) {
              this.kratos.gf = levelH - TILE_SIZE;
              this.kratos.gC = true;
              break;
            }
            const ty = Math.floor(nextY / TILE_SIZE);
            const tx = this.kratos.footTileX;
            if ((this.levelRenderer.getTileFlags(tx, ty) & 1) !== 0) {
              this.kratos.gf = ty * TILE_SIZE;
              this.kratos.gC = true;
              break;
            }
            this.kratos.gf = nextY;
          }
        } else if (rm.dy < 0) {
          const countY = Math.abs(rm.dy);
          for (let i = 0; i < countY; i++) {
            const nextY = this.kratos.gf - 1;
            if (nextY - this.kratos.gH < TILE_SIZE) {
              break;
            }
            const headTy = Math.floor((nextY - this.kratos.gH) / TILE_SIZE);
            const tx = this.kratos.footTileX;
            if ((this.levelRenderer.getTileFlags(tx, headTy) & 1) !== 0) {
              this.kratos.gf = (headTy + 1) * TILE_SIZE + this.kratos.gH;
              break;
            }
            this.kratos.gf = nextY;
          }
        }

        // 3. Sync Kratos coordinates and player animation position
        this.kratos.ge = Math.max(TILE_SIZE, Math.min(levelW - TILE_SIZE, this.kratos.ge));
        this.kratos.gf = Math.max(TILE_SIZE, Math.min(levelH - TILE_SIZE, this.kratos.gf));
        this.kratos.gA = Math.floor(this.kratos.ge / TILE_SIZE);
        this.kratos.gB = Math.floor(this.kratos.gf / TILE_SIZE);
        this.kratos.hl = (this.kratos.ge % TILE_SIZE) << 8;
        this.kratos.hm = (this.kratos.gf % TILE_SIZE) << 8;
        this.kratos.player.setPosition(this.kratos.ge, this.kratos.gf);
      }

      // 4. Cutscene gravity & floor-landing (`god_of_war/e.java:4725, 4743-4753, 5245-5267`)
      let landedInCutscene = false;
      const levelH = this.levelRenderer.level.dimensions.height_px;
      if (this.kratos.hE === 26) {
        this.cutsceneFallTimerMs += dtMs;
        while (this.cutsceneFallTimerMs >= 200) {
          this.cutsceneFallTimerMs -= 200;
          this.cutsceneFallVy = Math.min(11, this.cutsceneFallVy + 4);
        }
        const stepY = Math.max(1, Math.round(this.cutsceneFallVy * (dtMs / 100)));
        const footTx = Math.floor(this.kratos.ge / TILE_SIZE);
        const maxY = levelH - TILE_SIZE;
        for (let i = 0; i < stepY; i++) {
          const nextY = this.kratos.gf + 1;
          if (nextY >= maxY) {
            this.kratos.gf = maxY;
            this.kratos.gC = true;
            landedInCutscene = true;
            break;
          }
          const landTy = Math.floor(nextY / TILE_SIZE);
          if ((this.levelRenderer.getTileFlags(footTx, landTy) & 1) !== 0) {
            this.kratos.gf = landTy * TILE_SIZE;
            this.kratos.gC = true;
            landedInCutscene = true;
            break;
          }
          this.kratos.gf = nextY;
        }
        this.kratos.gA = Math.floor(this.kratos.ge / TILE_SIZE);
        this.kratos.gB = Math.floor(this.kratos.gf / TILE_SIZE);
        this.kratos.hl = (this.kratos.ge % TILE_SIZE) << 8;
        this.kratos.hm = (this.kratos.gf % TILE_SIZE) << 8;
        this.kratos.player.setPosition(this.kratos.ge, this.kratos.gf);
        if (landedInCutscene) {
          this.cutsceneFallVy = 0;
          this.cutsceneFallTimerMs = 0;
        }
      } else {
        const footTx = Math.floor(this.kratos.ge / TILE_SIZE);
        const footTy = Math.floor(this.kratos.gf / TILE_SIZE);
        const tileFlags = this.levelRenderer.getTileFlags(footTx, footTy);
        const grounded =
          (tileFlags & 1) !== 0 || this.kratos.gk || this.kratos.gf >= levelH - TILE_SIZE;
        this.kratos.gC = grounded;
        this.kratos.gD =
          !grounded &&
          (tileFlags & 8192) !== 0 &&
          this.kratos.hF !== 99 &&
          this.kratos.hF !== 24 &&
          this.kratos.hF !== 25 &&
          this.kratos.hF !== 26;
        if (
          !grounded &&
          this.kratos.hE !== 24 &&
          this.kratos.hE !== 25 &&
          this.kratos.hE !== 26 &&
          !this.kratos.gD &&
          !this.kratos.gt &&
          !this.kratos.gr &&
          !this.kratos.gu &&
          !this.kratos.gv &&
          rm.dy >= 0
        ) {
          this.kratos.setState(26);
          this.cutsceneFallVy = 4;
          this.cutsceneFallTimerMs = 0;
        }
      }

      this.cameraController.updateTracking(
        dtMs,
        this.kratos.ge,
        this.kratos.gf,
        this.kratos.gG,
        this.kratos.gH,
        this.kratos.hy,
        this.kratos.gr,
        this.kratos.gx,
        false,
        this.levelRenderer
      );

      const boxes = this.kratos.player.getActiveBoxes();
      const attackHitboxes: { x: number; y: number; w: number; h: number }[] = [];
      for (const box of boxes) {
        if (box.width > 0 && box.height > 0) {
          attackHitboxes.push({
            x: this.kratos.ge + box.x1,
            y: this.kratos.gf + box.y1,
            w: box.width,
            h: box.height,
          });
        }
      }

      this.levelRenderer.updateInteractiveObjects(
        dtMs,
        this.kratos.ge,
        this.kratos.gf,
        this.kratos.gG,
        this.kratos.gH,
        this.kratos.gC,
        this.kratos.hy,
        this.kratos.hE,
        this.handleInteractiveOrbSpawn,
        attackHitboxes
      );

      if (boxes.length > 0) {
        this.resolveKratosAttackBoxes(boxes);
      }

      this.enemyManager.update(
        dtMs,
        this.kratos.ge,
        this.kratos.gf,
        this.kratos.gH,
        undefined,
        this.levelRenderer,
        true,
        this.kratos.gC
      );
      this.updateOrbs(dtMs);

      if (landedInCutscene || (this.kratos.hE !== 26 && (!playing || this.kratos.player.finished))) {
        this.cutsceneChainIdx++;
        this.cutsceneElapsedMs = 0;
        this.hitEnemiesThisSwing.clear();
        if (this.cutsceneChainIdx < this.cutsceneAnimChain.length) {
          this.kratos.setState(this.cutsceneAnimChain[this.cutsceneChainIdx]);
        } else {
          this.dialogueCurId++;
          this.advanceDialogueOrCutscene();
        }
      }
      return;
    }

    if (this.inputManager.s === 3) {
      if (this.suppressVirtualPowerUpCount > 0) {
        this.suppressVirtualPowerUpCount--;
        this.inputManager.s = 0;
      } else if (this.kratos.hE !== 52 && this.kratos.hE !== 53) {
        this.inputManager.s = 0;
        this.openPowerUp();
        return;
      }
    }

    // Soldier grab state 12 lock & directional finisher (infinite hold, authentic e.java:5545-5553)
    if (this.kratos.hE === 12 && this.grabbedEnemy) {
      this.grabbedEnemy.x = this.kratos.ge;
      this.grabbedEnemy.y = this.kratos.gf;
      this.grabbedEnemy.player.setPosition(this.grabbedEnemy.x, this.grabbedEnemy.y);
      this.grabbedEnemy.facingRight = this.kratos.hy;
      this.grabbedEnemy.player.setFlip(!this.grabbedEnemy.facingRight, false);

      const s = this.inputManager.s;
      if (s === 2 || s === 5 || s === 8) {
        const isActionFinisher = s === 8;
        if (!isActionFinisher) {
          this.kratos.hy = s === 5;
          this.kratos.player.setFlip(!this.kratos.hy, false);
          this.grabbedEnemy.facingRight = this.kratos.hy;
          this.grabbedEnemy.player.setFlip(!this.grabbedEnemy.facingRight, false);
        }
        this.kratos.setState(isActionFinisher ? 13 : 14);
        this.grabbedEnemy.suppressDeathOrbs = true;
        this.grabbedEnemy.killWithFinisher(isActionFinisher ? 10 : 24);
        this.orbManager.spawnChestOrbs(0, this.grabbedEnemy.x, this.grabbedEnemy.y - 16, 30);
        this.qteManager.cancel();
        this.grabbedEnemy = null;
        this.inputManager.s = 0;
      } else if (s === 1 || s === 6) {
        this.inputManager.s = 0;
      }
    } else if (this.grabbedEnemy) {
      this.grabbedEnemy.setState(0);
      this.grabbedEnemy.player.container.setDepth(30);
      this.levelRenderer.entitiesLayer.sort("depth");
      this.grabbedEnemy = null;
      if (!this.qteTargetEnemy) {
        this.qteManager.cancel();
      }
    }

    // Check Weakened Enemy Grab / QTE trigger on DOWN (s === 6)
    if (
      !this.isPaused &&
      !this.qteManager.isActive &&
      !this.qteTargetEnemy &&
      !this.grabbedEnemy &&
      this.kratos.gC &&
      (this.kratos.hE === 0 || this.kratos.hE === 9) &&
      this.inputManager.s === 6
    ) {
      const weak = this.findClosestWeakenedEnemy();
      if (weak) {
        this.inputManager.s = 0; // Prevent crouch-block clash
        if (weak.slotClass === 2 && (weak.dV === 10 || weak.dV === 12)) {
          // Path 1: Dead Rider / Cerberus Phase-2 instant kill (e.java:5577-5582)
          this.kratos.ge = weak.x;
          this.kratos.gA = Math.floor(this.kratos.ge / TILE_SIZE);
          this.kratos.hl = (this.kratos.ge % TILE_SIZE) << 8;
          this.kratos.player.setPosition(this.kratos.ge, this.kratos.gf);
          this.kratos.setState(117);
          weak.hp = 0;
          weak.alive = false;
          weak.justKilled = true;
          weak.suppressDeathOrbs = true;
          weak.setState(13);
          weak.setContainerDepth(30);
          this.orbManager.spawnChestOrbs(
            2,
            weak.x,
            weak.y - (weak.height >> 1),
            Math.max(1, (weak.config.orbDrop || 25) >> 1)
          );
        } else if (weak.config.isMinotaur && weak.dV === 12) {
          // Path 2: Minotaur Phase-2 decapitation (e.java:5526-5533)
          this.kratos.ge = weak.x;
          this.kratos.gA = Math.floor(this.kratos.ge / TILE_SIZE);
          this.kratos.hl = (this.kratos.ge % TILE_SIZE) << 8;
          this.kratos.player.setPosition(this.kratos.ge, this.kratos.gf);
          this.kratos.hy = weak.facingRight;
          this.kratos.player.setFlip(!this.kratos.hy, false);
          this.kratos.setState(113);
          weak.hp = 0;
          weak.alive = false;
          weak.justKilled = true;
          weak.suppressDeathOrbs = true;
          weak.setState(16);
          weak.setContainerDepth(30);
          this.orbManager.spawnChestOrbs(
            0,
            weak.x,
            weak.y - (weak.height >> 1),
            Math.max(1, (weak.config.orbDrop || 25) >> 1)
          );
        } else if (weak.slotClass >= 2) {
          // Path 3: Slot Class >= 2 Phase-1 QTE hold (e.java:5536-5574)
          this.kratos.ge = weak.x;
          this.kratos.gA = Math.floor(this.kratos.ge / TILE_SIZE);
          this.kratos.hl = (this.kratos.ge % TILE_SIZE) << 8;
          this.kratos.player.setPosition(this.kratos.ge, this.kratos.gf);
          weak.facingRight = !this.kratos.hy;
          weak.player.setFlip(!weak.facingRight, false);
          weak.inQTEHold = true;
          weak.setContainerDepth(30);

          let kratosState = 88;
          let enemyState = 11;
          let steps = 2;
          if (weak.config.isMinotaur) {
            kratosState = 91;
            enemyState = 14;
            steps = 3;
          } else if (weak.config.isArgos) {
            kratosState = 108;
            enemyState = 13;
            steps = 3;
          } else if (weak.config.isCeryx) {
            kratosState = 114;
            enemyState = 13;
            steps = 3;
          }

          weak.setState(enemyState);
          this.kratos.setState(kratosState);
          this.kratos.qteHoldActive = true;
          this.qteTargetEnemy = weak;
          const idx = this.enemyManager.enemies.indexOf(weak);
          this.qteManager.startQTE(
            idx,
            steps,
            weak.x,
            weak.y - weak.height - (weak.height >> 2)
          );
        } else {
          // Path 4: Slot Class 1 Legionnaire grab (e.java:5509-5516)
          this.grabbedEnemy = weak;
          const toRight = weak.x > this.kratos.ge;
          this.kratos.hy = toRight;
          this.kratos.player.setFlip(!this.kratos.hy, false);
          weak.facingRight = this.kratos.hy;
          weak.player.setFlip(!weak.facingRight, false);
          this.kratos.ge = weak.x;
          this.kratos.player.setPosition(this.kratos.ge, this.kratos.gf);
          weak.y = this.kratos.gf;
          weak.player.setPosition(weak.x, weak.y);
          this.kratos.setState(12);
          weak.setState(22);
          weak.player.container.setDepth(36);
          this.levelRenderer.entitiesLayer.sort("depth");
        }
      }
    }

    const worldDt = this.qteManager.isActive ? dtMs * 0.5 : dtMs;

    // 2. Advance Kratos state machine, root-motion physics, and DDA collision (`e.x()`)
    if (this.manualAnimOverride) {
      this.kratos.player.update(worldDt);
    } else if (this.qteManager.isActive || this.kratos.isGrabOrSpecialHold()) {
      const savedS = this.inputManager.s;
      const savedT = this.inputManager.t;
      this.inputManager.s = 0;
      this.inputManager.t = 0;
      this.kratos.update(worldDt, this.inputManager);
      this.inputManager.s = savedS;
      this.inputManager.t = savedT;
    } else {
      this.kratos.update(worldDt, this.inputManager);
    }

    if (this.kratos.isDeathSequenceDone && !this.isGameOver) {
      this.triggerGameOver();
      return;
    }

    // Group 8 Context Triggers and Grapple swing check
    this.checkGroup8AndGrappleTriggers();

    // 3. Advance interactive level objects & enemies
    const attackHitboxes: { x: number; y: number; w: number; h: number }[] = [];
    const isAttacking =
      !this.kratos.isGrabOrSpecialHold() &&
      (this.kratos.gz ||
        this.kratos.gt ||
        (this.kratos.hE >= 54 && this.kratos.hE <= 87));

    if (isAttacking) {
      const boxes = this.kratos.player.getActiveBoxes();
      for (const box of boxes) {
        const bw = box.width ?? (box as any).w ?? 0;
        const bh = box.height ?? (box as any).h ?? 0;
        const bx = box.x1 ?? (box as any).x ?? 0;
        const by = box.y1 ?? (box as any).y ?? 0;
        if (bw > 0 && bh > 0) {
          attackHitboxes.push({
            x: this.kratos.ge + bx,
            y: this.kratos.gf + by,
            w: bw,
            h: bh,
          });
        }
      }

      if (attackHitboxes.length === 0) {
        attackHitboxes.push({
          x: this.kratos.hy ? this.kratos.ge : this.kratos.ge - 36,
          y: this.kratos.gf - 36,
          w: 36,
          h: 36,
        });
      }
    }

    this.levelRenderer.updateInteractiveObjects(
      dtMs,
      this.kratos.ge,
      this.kratos.gf,
      this.kratos.gG,
      this.kratos.gH,
      this.kratos.gC,
      this.kratos.hy,
      this.kratos.hE,
      this.handleInteractiveOrbSpawn,
      attackHitboxes
    );

    // Moving push boxes crush enemies in their path (e.java push-box crush)
    for (const box of this.levelRenderer.pushBoxes) {
      if (box.moveDir === undefined) continue;
      const bx = box.eS - 2;
      const by = box.eT - box.eZ * TILE_SIZE;
      const bw = box.eY * TILE_SIZE + 4;
      const bh = box.eZ * TILE_SIZE;
      for (const enemy of this.enemyManager.enemies) {
        if (!enemy.alive || enemy.hp <= 0 || enemy.config.isArgos) continue;
        const enLeft = enemy.x - (enemy.width >> 1);
        const enTop = enemy.y - enemy.height;
        if (LevelRenderer.rectsOverlap(bx, by, bw, bh, enLeft, enTop, enemy.width, enemy.height)) {
          const fromRight = box.moveDir < 0;
          enemy.takeDamage(enemy.hp + 999, fromRight);
          this.enemyManager.spawnBloodVfx(enemy.x, enemy.y - 16, !fromRight);
          this.cameraController.triggerShake(100);
          this.handleEnemyDeath(enemy);
        }
      }
    }

    const isGrabOrSpecialActive =
      this.kratos.isGrabOrSpecialHold() ||
      Boolean(this.grabbedEnemy) ||
      this.qteManager.isActive;

    // Group 33 Traps / Spikes / Pendulums hazard collision (e.java lines 6229-6242)
    if (
      this.kratos &&
      !this.isGameOver &&
      !isGrabOrSpecialActive &&
      this.kratos.hE !== 52 &&
      this.kratos.hE !== 53
    ) {
      const kx = this.kratos.ge - (this.kratos.gG >> 1);
      const ky = this.kratos.gf - this.kratos.gH;
      for (const prop of this.levelRenderer.rootMotionProps) {
        if (prop.groupType !== 33) continue;
        const boxes = prop.player.getActiveBoxes();
        let hitTrap = false;
        for (const box of boxes) {
          if (box.width > 0 && box.height > 0) {
            if (
              LevelRenderer.rectsOverlap(
                prop.x + box.x1,
                prop.y + box.y1,
                box.width,
                box.height,
                kx,
                ky,
                this.kratos.gG,
                this.kratos.gH
              )
            ) {
              hitTrap = true;
              break;
            }
          }
        }
        if (hitTrap) {
          const dw = prop.dw ?? 5;
          const isLethalPitTrap = dw >= 300 || prop.animIndex === 11;
          if (this.godMode && !isLethalPitTrap) {
            if (this.kratos.hn > 0) {
              this.kratos.hn = this.kratos.hq;
            }
            break;
          }
          if (this.godMode && isLethalPitTrap) {
            this.kratos.hn = 0;
          } else {
            const dmg = Math.max(1, (dw * dtMs) >> 2);
            this.kratos.hn = Math.max(0, this.kratos.hn - dmg);
          }
          this.cameraController.triggerShake(120);
          if (this.kratos.hn <= 0) {
            if (!this.kratos.gC) {
              if (this.kratos.hE !== 26) {
                this.kratos.setState(26);
              }
            } else if (this.kratos.hE !== 52 && this.kratos.hE !== 53) {
              this.kratos.setState(52);
            }
          } else if (
            !this.kratos.gl &&
            !this.kratos.go &&
            !this.kratos.gz &&
            this.kratos.hE !== 60 &&
            this.kratos.hE !== 77 &&
            this.kratos.gC
          ) {
            this.kratos.setState(5);
          }
          break;
        }
      }
    }

    // Bottomless-pit out-of-bounds floor safety net (e.java:4848-4855)
    if (
      lvl &&
      this.kratos &&
      this.kratos.hn > 0 &&
      !this.isGameOver &&
      this.kratos.gf >= lvl.dimensions.height_px - 2 &&
      (this.levelRenderer.getTileFlags(this.kratos.footTileX, lvl.dimensions.height_tiles - 1) & 1) === 0
    ) {
      this.kratos.hn = 0;
      this.kratos.setState(52);
    }

    if (this.showCollisionGrid) {
      this.levelRenderer.renderDebugCollisionGrid(true);
    }

    // Check Victory conditions
    if (lvl) {
      if (
        this.bossEnemy &&
        !this.bossEnemy.config.isCeryx &&
        (!this.bossEnemy.alive || this.bossEnemy.hp <= 0)
      ) {
        this.triggerVictory();
        return;
      }
      const rightEdge = (lvl.dimensions.width_tiles - 3) * TILE_SIZE;
      if (
        this.kratos.ge >= rightEdge &&
        (!this.bossEnemy || !this.bossEnemy.active) &&
        !this.pendingLevelComplete &&
        (this.currentLevelResId === 9217 ||
          (this.enemyManager.enemies.length > 0 &&
            this.enemyManager.enemies.every((e) => !e.alive || e.hp <= 0)))
      ) {
        this.triggerVictory();
        return;
      }
    }

    // 3b. Advance Enemy AI, Attacks & Hurtbox collisions
    this.enemyManager.update(
      worldDt,
      this.kratos.ge,
      this.kratos.gf,
      this.kratos.gH,
      (dmg, fromRight) => {
        if (isGrabOrSpecialActive) return;
        if (!this.kratos || this.kratos.hE === 52 || this.kratos.hE === 53 || this.kratos.hn <= 0) return;
        if (this.godMode) {
          this.kratos.hn = this.kratos.hq;
          return;
        }
        this.kratos.applyDamage(dmg, fromRight);
      },
      this.levelRenderer,
      isGrabOrSpecialActive,
      this.kratos.gC
    );

    // Handle enemy deaths, soul barrier triggers, and Red Orb drops
    for (const enemy of this.enemyManager.enemies) {
      if (enemy.alive && enemy.hp > 0) {
        if ((enemy as any)._deathHandled) {
          (enemy as any)._deathHandled = false;
        }
      } else if (enemy.justKilled || !enemy.alive || enemy.hp <= 0) {
        this.handleEnemyDeath(enemy);
      }
    }

    // 3c. Kratos Weapon Hitbox vs Enemy Hurtbox Combat Resolution & Magic Effects
    if (this.kratos.hE === 94) {
      // Medusa's Gaze: petrify nearby enemies in front of Kratos into stone statues (3.5s)
      for (const enemy of this.enemyManager.enemies) {
        if (!enemy.alive || enemy.config.isBoss) continue;
        const dx = enemy.x - this.kratos.ge;
        const dy = Math.abs(enemy.y - this.kratos.gf);
        const inFront = this.kratos.hy ? dx >= -16 && dx <= 160 : dx <= 16 && dx >= -160;
        if (inFront && dy <= 56) {
          enemy.freeze(3500);
        }
      }
    }

    if (this.kratos.hE === 95) {
      // Army of Hades (4th weapon magic): emit homing purple souls to damage nearby enemies
      if (!this.hadesCastTriggered) {
        this.hadesCastTriggered = true;
        const targets: number[] = [];
        for (let idx = 0; idx < this.enemyManager.enemies.length; idx++) {
          const enemy = this.enemyManager.enemies[idx];
          if (!enemy.alive) continue;
          if (
            Math.abs(enemy.x - this.kratos.ge) <= 180 &&
            Math.abs(enemy.y - this.kratos.gf) <= 160
          ) {
            targets.push(idx);
          }
        }
        if (targets.length > 0) {
          this.kratos.hp = Math.max(0, this.kratos.hp - 256);
          if (this.kratos.hp <= 0) {
            this.kratos.fQ = 0;
            this.kratos.hf = false;
            this.kratos.hg = false;
            this.kratos.hh = false;
          }
          const soulDmg = 8 + this.kratos.ha * 4;
          const totalSouls = Math.min(8, Math.max(targets.length, 4));
          for (let sIdx = 0; sIdx < totalSouls; sIdx++) {
            const targetEnemyIdx = targets[sIdx % targets.length];
            const ox = ((sIdx % 3) - 1) * 8;
            const oy = -20 - (sIdx % 2) * 8;
            const orb = this.orbManager.spawnOrb(
              3,
              this.kratos.ge + ox,
              this.kratos.gf + oy,
              soulDmg,
              targetEnemyIdx
            );
            if (orb) {
              orb.vx = ((Math.random() - 0.5) * 2400) | 0;
              orb.vy = -1600 - ((Math.random() * 1200) | 0);
            }
          }
        }
      }
    } else {
      this.hadesCastTriggered = false;
    }

    if (
      !this.kratos.isGrabOrSpecialHold() &&
      (this.kratos.gz || this.kratos.gt) &&
      this.kratos.hE !== 94 &&
      this.kratos.hE !== 95
    ) {
      if (
        this.kratos.hE !== this.lastKratosAttackState ||
        this.kratos.player.animIndex !== this.lastKratosAnimIndex
      ) {
        this.hitEnemiesThisSwing.clear();
        this.lastKratosAttackState = this.kratos.hE;
        this.lastKratosAnimIndex = this.kratos.player.animIndex;
      }

      const boxes = this.kratos.player.getActiveBoxes();
      this.resolveKratosAttackBoxes(boxes);
    } else {
      if (this.hitEnemiesThisSwing.size > 0) {
        this.hitEnemiesThisSwing.clear();
      }
      this.lastKratosAttackState = -1;
      this.lastKratosAnimIndex = -1;
    }

    // 3d. Update QTE & Homing Orbs
    this.qteManager.update(dtMs);
    if (this.qteManager.isActive && this.kratos.hE !== 12) {
      if (!this.kratos.qteHoldActive) {
        if (this.qteTargetEnemy) {
          this.qteTargetEnemy.inQTEHold = false;
          this.qteTargetEnemy.setState(0);
          this.qteTargetEnemy.setContainerDepth(30);
          this.qteTargetEnemy = null;
        }
        this.qteManager.cancel();
      } else {
        if (this.qteManager.resolvedOutcome === "NONE") {
          if (this.qteTargetEnemy) {
            this.qteManager.setPromptPosition(
              this.qteTargetEnemy.x,
              this.qteTargetEnemy.y -
                this.qteTargetEnemy.height -
                (this.qteTargetEnemy.height >> 2)
            );
          }
          if (this.inputManager.s !== 0) {
            this.qteManager.handleInput(this.inputManager.s);
            this.inputManager.s = 0;
          }
        }

        if (this.kratos.player.finished) {
          const outcome = this.qteManager.consumeOutcome();
          this.kratos.qteHoldActive = false;
          const target = this.qteTargetEnemy;
          this.qteTargetEnemy = null;

          if (target) {
            target.inQTEHold = false;
            const orbDrop = target.config.orbDrop || 25;
            const orbY = target.y - (target.height >> 1);

            if (outcome === "SUCCESS") {
              if (target.slotClass === 2) {
                target.hp = 1;
                target.alive = true;
                this.kratos.setState(89);
                this.orbManager.spawnChestOrbs(
                  2,
                  target.x,
                  orbY,
                  Math.max(1, orbDrop >> 1)
                );
                target.setState(10);
                target.setContainerDepth(30);
              } else if (target.config.isMinotaur) {
                target.hp = 1;
                target.alive = true;
                this.kratos.setState(92);
                this.orbManager.spawnChestOrbs(1, target.x, orbY, orbDrop);
                target.setState(11);
                target.setContainerDepth(36);
              } else if (target.config.isArgos) {
                this.kratos.setState(109);
                this.orbManager.spawnChestOrbs(2, target.x, orbY, orbDrop);
                this.orbManager.spawnChestOrbs(1, target.x, orbY, orbDrop);
                target.hp = target.maxHp;
                target.alive = true;
                target.triggerArgosDefeat(this.currentLevelResId === 22528);
                target.setContainerDepth(30);
              } else if (target.config.isCeryx) {
                this.kratos.setState(115);
                target.hp = target.maxHp;
                target.alive = true;
                target.facingRight = this.kratos.hy;
                target.player.setFlip(!target.facingRight, false);
                this.orbManager.spawnChestOrbs(2, target.x, orbY, orbDrop);
                this.orbManager.spawnChestOrbs(1, target.x, orbY, orbDrop);
                target.ceryxQteWins++;
                target.setState(14);
                target.setContainerDepth(36);
              }
            } else {
              if (target.slotClass === 2) {
                this.kratos.setState(90);
                target.setState(0);
                target.setContainerDepth(30);
              } else if (target.config.isMinotaur) {
                this.kratos.setState(93);
                target.setState(0);
                target.setContainerDepth(30);
              } else if (target.config.isArgos) {
                target.hp = target.maxHp;
                target.alive = true;
                target.setState(0);
                target.setContainerDepth(30);
                this.kratos.setState(110);
              } else if (target.config.isCeryx) {
                this.kratos.setState(116);
                target.hp = target.maxHp;
                target.alive = true;
                target.facingRight = this.kratos.hy;
                target.player.setFlip(!target.facingRight, false);
                target.setState(12);
                target.setContainerDepth(36);
              }
            }
          } else {
            this.kratos.setState(0);
          }
        }
      }
    }
    this.updateOrbs(dtMs);

    // Auto-save when stepping onto a checkpoint tile (flag 1024)
    if (this.kratos && !this.isGameOver && !this.isVictory) {
      const cpFlag =
        this.levelRenderer.getTileFlags(this.kratos.gA, this.kratos.gB) |
        this.levelRenderer.getTileFlags(this.kratos.gA, this.kratos.gB - 1);
      if ((cpFlag & 1024) !== 0) {
        const cpKey = `${this.currentLevelResId}:${this.kratos.gA}:${this.kratos.gB}`;
        if (cpKey !== this.lastSavedCheckpointKey) {
          this.lastSavedCheckpointKey = cpKey;
          this.saveGameState();
        }
      }
    }

    // Update dynamic HUD Red Orb counter
    if (this.kratos && this.hudOrbsContainer && this.lastDisplayedOrbs !== this.kratos.hu) {
      this.lastDisplayedOrbs = this.kratos.hu;
      this.hudOrbsContainer.removeAll(true);
      BitmapFontRenderer.renderText(this, 1031, String(this.kratos.hu), 79, 43, "center", this.hudOrbsContainer);
    }

    // 4. Advance 8-bit fixed-point camera tracking (`e.m()`)
    this.cameraController.updateTracking(
      dtMs,
      this.kratos.ge,
      this.kratos.gf,
      this.kratos.gG,
      this.kratos.gH,
      this.kratos.hy,
      this.kratos.gr,
      this.kratos.gx,
      this.kratos.hE === 24 || this.kratos.hE === 25,
      this.levelRenderer
    );

    // 5. Update HUD weapon icon & `@` context prompt
    this.updateHudWeaponIcon(this.kratos.fQ);
    if (this.contextPromptPlayer && !this.overheadPromptActive) {
      const showPrompt = this.kratos.aS && this.kratos.aT === this.kratos.hy;
      this.contextPromptPlayer.container.setVisible(showPrompt);
      if (showPrompt) {
        this.contextPromptPlayer.setPosition(17, NATIVE_HEIGHT - 30);
        this.contextPromptPlayer.container.setScrollFactor(0);
        if (this.lastContextAnimIdx !== this.kratos.aU) {
          this.lastContextAnimIdx = this.kratos.aU;
          this.contextPromptPlayer.setAnimation(this.kratos.aU);
        }
        this.contextPromptPlayer.update(dtMs);
      }
    }

    // 6. Render Hitboxes / Hurtboxes, Collision Body Box, & Origin Crosshair when enabled
    this.debugOverlayGraphics.clear();
    if (this.showHitboxes) {
      // Kratos physical collision bounds (`[ge - (gG >> 1), gf - gH, gG, gH]`)
      this.debugOverlayGraphics.lineStyle(1, 0x00ff88, 0.65);
      this.debugOverlayGraphics.strokeRect(
        this.kratos.ge - (this.kratos.gG >> 1),
        this.kratos.gf - this.kratos.gH,
        this.kratos.gG,
        this.kratos.gH
      );

      // Kratos origin crosshair (`ge, gf`)
      this.debugOverlayGraphics.lineStyle(1, 0xffffff, 0.9);
      this.debugOverlayGraphics.lineBetween(
        this.kratos.ge - 4,
        this.kratos.gf,
        this.kratos.ge + 4,
        this.kratos.gf
      );
      this.debugOverlayGraphics.lineBetween(
        this.kratos.ge,
        this.kratos.gf - 4,
        this.kratos.ge,
        this.kratos.gf + 4
      );

      const boxes = this.kratos.player.getActiveBoxes();
      for (const box of boxes) {
        const isAttackBox = (this.kratos.gz || this.kratos.gt) || (box.flags & 1) !== 0;
        const boxColor = isAttackBox ? 0xff2244 : 0x00ffff;
        this.debugOverlayGraphics.lineStyle(1, boxColor, 0.95);
        this.debugOverlayGraphics.strokeRect(
          this.kratos.ge + box.x1,
          this.kratos.gf + box.y1,
          box.width,
          box.height
        );
      }
    }

    // 7. Update compact on-canvas debug bar & React inspector telemetry
    const kf = this.kratos.player.getCurrentKeyframe();
    const cf = this.kratos.player.getCurrentCompositeFrame();
    if (this.showDebugOverlay && lvl) {
      this.debugHudText.setText(
        `ST:${this.kratos.hE}(${this.kratos.getStateName()}) ANM:${this.kratos.player.animIndex} FLG:${this.kratos.getActiveFlagsSummary()}\n` +
          `POS:${this.kratos.ge},${this.kratos.gf} TIL:${this.kratos.gA},${this.kratos.gB} CAM:${this.cameraController.scrollX},${this.cameraController.scrollY}\n` +
          `RM:${this.kratos.player.stepA},${this.kratos.player.stepB} IN:${this.inputManager.getActiveSummary()} FPS:${Math.round(this.game.loop.actualFps)}`
      );
    }

    if (typeof window !== "undefined") {
      (window as any).__GOW_PERF__ = {
        fps: Math.round(this.game.loop.actualFps),
        frameTimeMs: Math.round(this.game.loop.delta * 10) / 10,
        rendererType: this.game.renderer.type === Phaser.WEBGL ? "WEBGL" : "CANVAS",
        totalStampParts: this.levelRenderer.totalStampPartsCount,
        visibleStampParts: this.levelRenderer.visibleStampPartsCount,
        totalAnimPlayers:
          this.levelRenderer.animatedProps.length +
          1 +
          this.enemyManager.enemies.length +
          (this.contextPromptPlayer ? 1 : 0),
        activeEnemies: this.enemyManager.enemies.filter((e) => e.alive).length,
        jsHeapUsedMB:
          typeof (window.performance as any)?.memory?.usedJSHeapSize === "number"
            ? Math.round(((window.performance as any).memory.usedJSHeapSize / (1024 * 1024)) * 10) / 10
            : null,
      };
    }

    this.telemetryFrameCount++;
    if (this.telemetryFrameCount >= 6) {
      this.emitTelemetry(false);
    }
  }

  private emitTelemetry(force: boolean = false): void {
    const lvl = this.levelRenderer.level;
    if (!lvl) return;
    this.telemetryFrameCount = 0;

    const kf = this.kratos.player.getCurrentKeyframe();
    const cf = this.kratos.player.getCurrentCompositeFrame();
    const reg = AssetRegistry.get();

    const activeEnemies = (this.enemyManager?.enemies ?? [])
      .filter((e) => e.alive || e.config.isArgos || e.config.isCeryx)
      .map(
        (e) =>
          `${e.config.animBankId}@(${Math.round(e.x)},${Math.round(e.y)})[dV:${e.dV},hp:${e.hp},vis:${e.player.container.visible ? 1 : 0}]`
      )
      .join(" | ");
    const doorsSummary = (this.levelRenderer?.doors ?? [])
      .map((d, idx) => {
        const rel = d.cX - (d.cY << 2);
        const st = rel === 0 ? "open" : rel === 3 ? "opening" : rel === 1 ? "closing" : "closed";
        const col = (this.levelRenderer.getTileFlags(d.cO, d.cP) & 1) !== 0 ? 1 : 0;
        return `D${idx}@${d.cQ}:${st}(col:${col})`;
      })
      .join(" ");

    GameEvents.emit(EVENT_TELEMETRY_UPDATE, {
      activeScene: "PlayScene",
      levelResId: lvl.res_id,
      levelTitle: lvl.title,
      chapterIndex: lvl.chapter_index,
      paletteVariant: lvl.palette_variant,
      levelSizePx: { w: lvl.dimensions.width_px, h: lvl.dimensions.height_px },
      levelSizeTiles: { w: lvl.dimensions.width_tiles, h: lvl.dimensions.height_tiles },
      cameraPos: { x: this.cameraController.scrollX, y: this.cameraController.scrollY },
      kratosPos: { x: this.kratos.ge, y: this.kratos.gf },
      kratosTilePos: { tx: this.kratos.gA, ty: this.kratos.gB },
      kratosSubTile: { hl: this.kratos.hl >> 8, hm: this.kratos.hm >> 8 },
      kratosStateId: this.kratos.hE,
      kratosStateName: this.kratos.getStateName(),
      kratosFlags: this.kratos.getActiveFlagsSummary(),
      activeInput: this.inputManager.getActiveSummary(),
      kratosAnimBankId: 28672,
      kratosSliceTableId: 28673,
      kratosPngId: 28674,
      kratosAnimIndex: this.kratos.player.animIndex,
      kratosTotalAnims: this.kratos.player.getBank()?.num_animations ?? 122,
      kratosKeyframeIndex: this.kratos.player.keyframeIndex,
      kratosCompFrameIndex: kf?.comp_frame_index ?? 0,
      kratosPartCount: cf?.part_count ?? 0,
      kratosBoxCount: cf?.box_count ?? 0,
      kratosRootMotion: { dx: this.kratos.player.stepA, dy: this.kratos.player.stepB },
      loadedTexturesCount: reg.loadedTextureKeys.size,
      loadedAnimBanksCount: reg.animBanks.size,
      loadedSliceTablesCount: reg.slices.size,
      loadedFontsCount: reg.fonts.size,
      loadedLevelsCount: reg.levels.size,
      renderedEntitiesCount: this.levelRenderer.renderedEntitiesCount + 1,
      renderedStampsCount: this.levelRenderer.renderedStampsCount,
      fps: Math.round(this.game.loop.actualFps),
      showHitboxes: this.showHitboxes,
      showCollisionGrid: this.showCollisionGrid,
      showHud: this.showHud,
      showDebugOverlay: this.showDebugOverlay,
      enemiesSummary: activeEnemies || "none",
      doorsSummary: doorsSummary || "none",
    });
  }
}
