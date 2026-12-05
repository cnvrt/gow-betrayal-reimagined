import * as Phaser from "phaser";
import { TILE_SIZE } from "../constants";
import { CompositeAnimPlayer } from "./CompositeAnimPlayer";
import { EnemyController, type EnemyConfig } from "./EnemyController";
import { LevelRenderer } from "./LevelRenderer";
import type { LevelData } from "../types/assets";

export interface Group14AmbushWave {
  eI: number;
  eJ: number;
  eK: boolean;
}

export interface Group14AmbushInstance {
  x: number;
  y: number;
  barrier_height_tiles?: number;
  waves: Group14AmbushWave[];
  triggered: boolean;
}

/**
 * Manages all active enemy slots, group spawns (Groups 11, 12, 13),
 * ambush barrier triggers (Group 14), and hit registration.
 */
export class EnemyManager {
  private scene: Phaser.Scene;
  private levelRenderer: LevelRenderer;
  public enemies: EnemyController[] = [];
  public activeBoss: EnemyController | null = null;
  public ambushes: Group14AmbushInstance[] = [];

  // Blood hit splatter VFX pool (Bank 7168, Anim 0, Slice 7169)
  private bloodEffects: { player: CompositeAnimPlayer; active: boolean }[] = [];
  // Ash disintegration VFX pool (Bank 7168, Anim 26, Slice 7169)
  private ashEffects: { player: CompositeAnimPlayer; active: boolean }[] = [];

  constructor(scene: Phaser.Scene, levelRenderer: LevelRenderer) {
    this.scene = scene;
    this.levelRenderer = levelRenderer;
  }

  public populateFromLevel(level: LevelData): void {
    this.clear();
    const palVar = level.palette_variant;

    let enemyIndex = 0;
    for (const group of level.object_groups) {
      const gType = group.group_type;

      // Group 14: Ambush Waves (e.java lines 2961-2989, 4109-4161)
      if (gType === 14) {
        for (const inst of group.instances) {
          this.ambushes.push({
            x: inst.x,
            y: inst.y,
            barrier_height_tiles: inst.barrier_height_tiles,
            waves: (inst.waves || []).map((w: any) => ({
              eI: w.eI ?? 0,
              eJ: w.eJ ?? 0,
              eK: Boolean(w.eK),
            })),
            triggered: false,
          });
        }
        continue;
      }

      if (gType !== 11 && gType !== 12 && gType !== 13) continue;

      for (const inst of group.instances) {
        let bankId = 4096;
        let pal = palVar;
        let archetype = 1;
        let isBoss = false;
        let isArgos = false;
        let isDeadRider = false;
        let isCerberus = false;
        let isMinotaur = false;
        let isCeryx = false;

        if (gType === 11) {
          archetype = 1;
          bankId = level.header.dE_enemy_set_a ? 18432 : 4096;
        } else if (gType === 12) {
          archetype = 2;
          if (level.header.dF_enemy_set_b) {
            bankId = 16384;
            isCerberus = true;
          } else {
            bankId = 17408;
            isDeadRider = true;
          }
        } else if (gType === 13) {
          archetype = 3;
          if (inst.is_argos_boss && !inst.is_dead_rider_boss) {
            bankId = 13312;
            isArgos = true;
            isBoss = true;
          } else if (inst.is_dead_rider_boss) {
            bankId = 14336;
            pal = -1;
            isCeryx = true;
            isBoss = true;
          } else {
            bankId = 15360; // Minotaur
            isMinotaur = true;
            isBoss = false;
          }
        }

        // Pass un-scaled max_hp; EnemyController constructor authentically scales boss HP with `maxHp << 2`
        // and guarantees at least 6 HP for non-boss enemies
        const maxHp = inst.max_hp !== undefined ? inst.max_hp : (isBoss ? 100 : 10);
        const config: EnemyConfig = {
          index: enemyIndex++,
          archetype,
          animBankId: bankId,
          paletteVariant: pal,
          spawnX: inst.x,
          spawnY: inst.y,
          facingRight: inst.facing_right ?? false,
          patrol: Boolean(inst.ez),
          maxHp,
          orbDrop: inst.eq ?? inst.orb_drop_value ?? 25,
          attackDamage: inst.attack_damage || 20,
          waveGroup: inst.ec ?? inst.wave_group_id ?? 0,
          respawnWaves: inst.eg ?? inst.respawn_waves ?? 0,
          respawnDelayMs: inst.spawn_delay_ms ?? ((inst.respawn_delay_sec || 3) * 1000),
          isBoss,
          isArgos,
          isDeadRider,
          isCerberus,
          isMinotaur,
          isCeryx,
        };

        const enemy = new EnemyController(this.scene, config, this.levelRenderer);
        if (inst.ec !== undefined) {
          (enemy as any).ec = inst.ec;
        }
        enemy.onDisintegrate = (x, y) => this.spawnAshVfx(x, y);
        enemy.config.spawnX = inst.x;
        enemy.config.spawnY = inst.y;
        enemy.spawnX = inst.x;
        enemy.spawnY = inst.y;

        // Ensure getters for spawnX and spawnY on enemy
        Object.defineProperty(enemy, "spawnX", {
          get() {
            return this.config.spawnX;
          },
          set(val: number) {
            this.config.spawnX = val;
          },
          configurable: true,
          enumerable: true,
        });
        Object.defineProperty(enemy, "spawnY", {
          get() {
            return this.config.spawnY;
          },
          set(val: number) {
            this.config.spawnY = val;
          },
          configurable: true,
          enumerable: true,
        });

        this.levelRenderer.entitiesLayer.add(enemy.player.container);
        this.levelRenderer.entitiesLayer.add(enemy.weakenArrowPlayer.container);
        this.enemies.push(enemy);

        if (isBoss && !this.activeBoss) {
          this.activeBoss = enemy;
        }
      }
    }
  }

  public spawnAmbushEnemy(
    x: number,
    y: number,
    facingRight: boolean,
    waveSlotIdx?: number,
    kratosX?: number,
    kratosY?: number
  ): EnemyController {
    if (waveSlotIdx !== undefined) {
      const matches = this.enemies.filter(
        (e) => (e.config.waveGroup ?? 0) === waveSlotIdx
      );
      if (matches.length > 0) {
        for (const existing of matches) {
          const isDeadOrOffScreen =
            !existing.alive ||
            kratosX === undefined ||
            kratosY === undefined ||
            Math.abs(existing.x - kratosX) > 350 ||
            Math.abs(existing.y - kratosY) > 350;
          if (isDeadOrOffScreen) {
            existing.x = x;
            existing.y = y;
            existing.spawnX = x;
            existing.spawnY = y;
            existing.config.spawnX = x;
            existing.config.spawnY = y;
            existing.facingRight = facingRight;
            existing.config.facingRight = facingRight;
            existing.remainingWaves = existing.config.respawnWaves;
            (existing as any)._deathHandled = false;
            existing.active = true;
            existing.player.setPosition(x, y);
            existing.player.setFlip(!facingRight, false);
            existing.respawn();
            existing.player.container.setVisible(true);
            existing.player.container.setAlpha(1);
          } else {
            // e.java lines 4135-4140: slot already alive and on-screen updates target spawn & waves without cloning
            existing.spawnX = x;
            existing.spawnY = y;
            existing.config.spawnX = x;
            existing.config.spawnY = y;
            existing.config.facingRight = facingRight;
            existing.remainingWaves = existing.config.respawnWaves;
          }
        }
        return matches[0];
      }
    }

    const level = this.levelRenderer.level;
    const palVar = level?.palette_variant ?? -1;
    const bankId = level?.header.dE_enemy_set_a ? 18432 : 4096;
    const config: EnemyConfig = {
      index: this.enemies.length,
      archetype: 1,
      animBankId: bankId,
      paletteVariant: palVar,
      spawnX: x,
      spawnY: y,
      facingRight,
      patrol: false,
      maxHp: 10,
      orbDrop: 25,
      attackDamage: 20,
      waveGroup: waveSlotIdx ?? 14,
      respawnWaves: 0,
      respawnDelayMs: 3000,
      isBoss: false,
      isArgos: false,
      isDeadRider: false,
      isCerberus: false,
      isMinotaur: false,
      isCeryx: false,
    };

    const enemy = new EnemyController(this.scene, config, this.levelRenderer);
    if (waveSlotIdx !== undefined) {
      (enemy as any).ec = waveSlotIdx;
    }
    (enemy as any)._deathHandled = false;
    enemy.onRespawn = () => {
      (enemy as any)._deathHandled = false;
    };
    enemy.onDisintegrate = (ex, ey) => this.spawnAshVfx(ex, ey);
    this.levelRenderer.entitiesLayer.add(enemy.player.container);
    this.levelRenderer.entitiesLayer.add(enemy.weakenArrowPlayer.container);
    this.enemies.push(enemy);
    return enemy;
  }

  public spawnAshVfx(x: number, y: number): void {
    let fx = this.ashEffects.find((b) => !b.active);
    if (!fx) {
      const player = new CompositeAnimPlayer(this.scene, 7168, -1, 26, 7169);
      player.container.setDepth(48);
      fx = { player, active: true };
      this.ashEffects.push(fx);
    }
    fx.active = true;
    fx.player.setPosition(x, y);
    fx.player.setAnimation(26, true);
    fx.player.container.setVisible(true);
  }

  public spawnBloodVfx(x: number, y: number, flipX: boolean): void {
    let fx = this.bloodEffects.find((b) => !b.active);
    if (!fx) {
      const player = new CompositeAnimPlayer(this.scene, 7168, -1, 0, 7169);
      player.container.setDepth(48);
      fx = { player, active: true };
      this.bloodEffects.push(fx);
    }
    fx.active = true;
    fx.player.setPosition(x, y);
    fx.player.setFlip(flipX, false);
    fx.player.setAnimation(0, true);
    fx.player.container.setVisible(true);
  }

  public getEnemySpawnX(enemy: EnemyController): number {
    return enemy.spawnX ?? enemy.config.spawnX;
  }

  public getEnemySpawnY(enemy: EnemyController): number {
    return enemy.spawnY ?? enemy.config.spawnY;
  }

  public getAliveEnemies(): EnemyController[] {
    return this.enemies.filter((e) => e.alive);
  }

  public checkAmbushTriggers(
    kratosX: number,
    kratosY: number,
    rendererOverride?: LevelRenderer
  ): void {
    const r = rendererOverride ?? this.levelRenderer;
    if (!r) return;

    const tx = Math.floor(kratosX / TILE_SIZE);
    const ty = Math.floor(kratosY / TILE_SIZE);
    const touchesFlag4 =
      (r.getTileFlags(tx, ty) & 4) !== 0 ||
      (r.getTileFlags(tx, ty - 1) & 4) !== 0 ||
      (r.getTileFlags(tx, ty - 2) & 4) !== 0;

    for (const ambush of this.ambushes) {
      if (ambush.triggered) continue;
      const barrierH = (ambush.barrier_height_tiles ?? 5) * TILE_SIZE;
      const inVerticalRange =
        kratosY >= ambush.y - 32 && kratosY <= ambush.y + barrierH + 48;
      const isNear = Math.abs(kratosX - ambush.x) <= 32 && inVerticalRange;
      const ambushTx = Math.floor(ambush.x / TILE_SIZE);
      const isFlag4Near = touchesFlag4 && Math.abs(tx - ambushTx) <= 3;

      if (isFlag4Near || isNear) {
        ambush.triggered = true;
        if (touchesFlag4) {
          for (let dy = 0; (r.getTileFlags(tx, ty - dy) & 4) !== 0; dy++) {
            r.clearTileFlag(tx, ty - dy, 4);
          }
          for (let dy = 1; (r.getTileFlags(tx, ty + dy) & 4) !== 0; dy++) {
            r.clearTileFlag(tx, ty + dy, 4);
          }
        }
        for (let i = 0; i < ambush.waves.length; i++) {
          const w = ambush.waves[i];
          if (w.eI > 0 && w.eJ > 0) {
            this.spawnAmbushEnemy(
              w.eI * TILE_SIZE,
              w.eJ * TILE_SIZE,
              Boolean(w.eK),
              i,
              kratosX,
              kratosY
            );
          }
        }
      }
    }
  }

  public updateVfx(dtMs: number): void {
    // 1. Advance Blood VFX (Bank 7168, Anim 0, Slice 7169)
    for (const fx of this.bloodEffects) {
      if (!fx.active) continue;
      const playing = fx.player.update(dtMs);
      if (!playing) {
        fx.active = false;
        fx.player.container.setVisible(false);
      }
    }

    // Advance Ash VFX (Bank 7168, Anim 26, Slice 7169)
    for (const fx of this.ashEffects) {
      if (!fx.active) continue;
      const playing = fx.player.update(dtMs);
      if (!playing) {
        fx.active = false;
        fx.player.container.setVisible(false);
      }
    }
  }

  public update(
    dtMs: number,
    kratosX: number,
    kratosY: number,
    kratosHOrLevelRenderer?: number | LevelRenderer,
    onAttackKratos?: (damage: number, fromRight: boolean) => void,
    levelRendererOverride?: LevelRenderer,
    isCutscene: boolean = false,
    kratosGrounded: boolean = true
  ): void {
    const renderer =
      (kratosHOrLevelRenderer instanceof LevelRenderer ? kratosHOrLevelRenderer : undefined) ||
      levelRendererOverride ||
      this.levelRenderer;
    const kratosH = typeof kratosHOrLevelRenderer === "number" ? kratosHOrLevelRenderer : 32;

    this.updateVfx(dtMs);

    // 2. Check Group 14 Ambush Waves (e.java lines 4109-4161)
    if (!isCutscene) {
      this.checkAmbushTriggers(kratosX, kratosY, renderer);
    }

    // 3. Advance active enemies
    for (const enemy of this.enemies) {
      enemy.update(dtMs, kratosX, kratosY, kratosH, onAttackKratos, isCutscene, kratosGrounded);
    }
  }

  public clear(): void {
    for (const e of this.enemies) {
      e.destroy();
    }
    this.enemies = [];
    this.activeBoss = null;
    this.ambushes = [];
    for (const fx of this.bloodEffects) {
      fx.player.destroy();
    }
    this.bloodEffects = [];
    for (const fx of this.ashEffects) {
      fx.player.destroy();
    }
    this.ashEffects = [];
  }

  public destroy(): void {
    this.clear();
  }
}
