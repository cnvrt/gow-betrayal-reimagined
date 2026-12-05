import * as Phaser from "phaser";
import { TILE_SIZE } from "../constants";
import { CompositeAnimPlayer } from "./CompositeAnimPlayer";
import { LevelRenderer } from "./LevelRenderer";

export interface EnemyConfig {
  index: number;
  archetype: number; // 1 = Legionnaire/Undead, 2 = Minotaur/Gorgon, 3 = Heavy Beast / Boss
  animBankId: number;
  paletteVariant: number;
  spawnX: number;
  spawnY: number;
  facingRight: boolean;
  patrol: boolean;
  maxHp: number;
  orbDrop: number;
  attackDamage: number;
  waveGroup: number;
  respawnWaves: number;
  respawnDelayMs: number;
  isBoss: boolean;
  isArgos: boolean;
  isDeadRider: boolean;
  isCerberus?: boolean;
  isMinotaur?: boolean;
  isCeryx: boolean;
}

/**
 * Enemy AI & Combat Controller matching `e.V()`, `e.d()`, and `e.e()` in `e.java` (lines 6248-7450):
 * - State machine `dV`:
 *   - `0`: Idle
 *   - `1`: Walk / Patrol
 *   - `2`: Hit Stun / Hurt
 *   - `3`: Windup / Prepare Attack (Bosses)
 *   - `4`: Transition Pose
 *   - `5`: Combo Attack / Normal Melee (Authentic attack state)
 *   - `6`: Heavy Attack / Jump Smash (Double damage)
 *   - `7`: Knockdown / Dead Fall
 *   - `8`: Death Fall / Vanish
 *   - `9`: Grabbed by Kratos
 *   - `10`: Stagger / Pre-Finisher Stun (Grab Arrow displayed)
 *   - `11`: Recovering from ground
 *   - `12`: Stunned in Grab / Boss Special Finisher
 *   - `13`: Being finished / Brutal kill
 *   - `14`: Wall/Ground Slammed
 *   - `22`: Kratos Grabbed Hold (`hE = 12`)
 *   - `26`: Ceiling Drop / Ladder Climb
 *   - `27`: Teleport / Respawn Entrance
 */
export class EnemyController {
  public scene: Phaser.Scene;
  public config: EnemyConfig;
  public player: CompositeAnimPlayer;
  public levelRenderer: LevelRenderer;

  public x: number;
  public y: number;
  public disintegrated: boolean = false;
  public onDisintegrate?: (x: number, y: number) => void;

  public get spawnX(): number {
    return this.config.spawnX;
  }
  public set spawnX(val: number) {
    this.config.spawnX = val;
  }

  public get spawnY(): number {
    return this.config.spawnY;
  }
  public set spawnY(val: number) {
    this.config.spawnY = val;
  }

  public hp: number;
  public maxHp: number;
  public dV: number = 0; // State
  public facingRight: boolean;
  public alive: boolean = true;
  public active: boolean = true;
  public justKilled: boolean = false;
  public isBoss: boolean = false;
  public hasWeakenedOnce: boolean = false;
  public ceryxQteWins: number = 0;
  public inQTEHold: boolean = false;
  public suppressDeathOrbs: boolean = false;
  public onCeryxDefeatComplete?: () => void;
  public ec?: number;

  public get slotClass(): number {
    return this.config.archetype ?? 1;
  }

  // Weakened overhead arrow indicator (Bank 1027, Slice 1040, Anim 10)
  public weakenArrowPlayer: CompositeAnimPlayer;

  public frozenTimerMs: number = 0; // Petrification (Medusa's Gaze)
  public respawnTimerMs: number = 0;
  public remainingWaves: number;
  public onRespawn?: () => void;

  // Hurtbox metrics
  public width: number = 24;
  public height: number = 32;

  // AI & combat tracking
  private aiTickTimerMs: number = 0;
  private attackCooldownMs: number = 0;
  private hasHitThisAttack: boolean = false;
  private hitStunTimerMs: number = 0;
  private blockedTimerMs: number = 0;
  private fallVy: number = 0;
  private fallGravityTimerMs: number = 0;
  private hopCooldownMs: number = 0;
  private arenaBoundsInitialized: boolean = false;
  private arenaMinX: number | null = null;
  private arenaMaxX: number | null = null;

  constructor(scene: Phaser.Scene, config: EnemyConfig, levelRenderer: LevelRenderer) {
    this.scene = scene;
    this.config = config;
    this.levelRenderer = levelRenderer;

    this.x = config.spawnX;
    this.y = config.spawnY;
    this.facingRight = config.facingRight;

    this.isBoss = Boolean(
      config.isBoss ||
      config.isArgos ||
      config.isCeryx ||
      (config as any).isArgosBoss ||
      (config as any).isDeadRiderBoss
    );

    // Authentic boss HP scaling (e.java lines 2930, 2938): config.maxHp << 2
    if (this.isBoss) {
      this.maxHp = config.maxHp << 2;
    } else {
      this.maxHp = config.maxHp > 0 ? config.maxHp : 6;
    }
    this.hp = this.maxHp;
    this.remainingWaves = config.respawnWaves;

    const sliceOverride = (config as any).sliceId;
    this.player = new CompositeAnimPlayer(
      scene,
      config.animBankId,
      config.paletteVariant,
      0,
      sliceOverride
    );
    this.player.setPosition(this.x, this.y);
    this.player.setFlip(!this.facingRight, false);
    this.setContainerDepth(30);

    // Overhead spinning arrow for weakened grab indicator (Bank 1027, Slice 1040, Anim 10)
    this.weakenArrowPlayer = new CompositeAnimPlayer(scene, 1027, -1, 10, 1040);
    this.weakenArrowPlayer.container.setDepth(58);
    this.weakenArrowPlayer.container.setVisible(false);

    const bounds = this.player.getFrameBounds(0, 0, 0);
    this.width = bounds.width || 24;
    this.height = bounds.height || 32;
    if (!this.isBoss && this.height > 80) {
      this.height = 36;
    }

    this.initArenaBounds();
  }

  /** Caches horizontal bounds if the enemy spawned strictly inside a LevelRenderer soul barrier arena. */
  private initArenaBounds(): void {
    this.arenaBoundsInitialized = true;
    this.arenaMinX = null;
    this.arenaMaxX = null;
    const barriers = this.levelRenderer?.soulBarriers;
    if (!barriers || barriers.length === 0) return;

    const spawnTx = Math.floor(this.spawnX / TILE_SIZE);
    const spawnTy = Math.floor(this.spawnY / TILE_SIZE);
    const curTx = Math.floor(this.x / TILE_SIZE);
    const curTy = Math.floor(this.y / TILE_SIZE);
    const halfW = Math.max(8, this.width >> 1);

    const barrier =
      this.levelRenderer.findSoulBarrierAtTile(spawnTx, spawnTy) ??
      this.levelRenderer.findSoulBarrierAtTile(curTx, curTy);
    if (!barrier) return;

    const minX = barrier.tx * TILE_SIZE + halfW;
    const maxX = (barrier.tx + barrier.widthTiles) * TILE_SIZE - halfW;
    if (minX <= maxX) {
      this.arenaMinX = minX;
      this.arenaMaxX = maxX;
    }
  }

  /** Clamps horizontal coordinate against map edges and any cached soul-barrier arena bounds. */
  private clampHorizontalBounds(
    x: number,
    halfW: number,
    mapWidthPx: number
  ): { x: number; blocked: boolean } {
    const minX = this.arenaMinX !== null ? Math.max(halfW, this.arenaMinX) : halfW;
    const maxX =
      this.arenaMaxX !== null
        ? Math.min(mapWidthPx - halfW, this.arenaMaxX)
        : mapWidthPx - halfW;

    if (minX <= maxX) {
      if (x < minX) return { x: minX, blocked: true };
      if (x > maxX) return { x: maxX, blocked: true };
      return { x, blocked: false };
    }

    if (x < halfW) return { x: halfW, blocked: true };
    if (x > mapWidthPx - halfW) return { x: mapWidthPx - halfW, blocked: true };
    return { x, blocked: false };
  }

  /** Sweeps leading-edge tiles in 1-tile steps over the enemy's full height to stop wall tunneling. */
  private sweepHorizontalWalls(
    oldX: number,
    newX: number,
    ty: number,
    halfW: number,
    widthTiles: number,
    movingRight: boolean
  ): { x: number; blocked: boolean } {
    const heightTiles = Math.max(2, Math.ceil(this.height / TILE_SIZE));
    const oldFrontX = oldX + (movingRight ? halfW : -halfW);
    const newFrontX = newX + (movingRight ? halfW : -halfW);
    const startTx = Math.floor(oldFrontX / TILE_SIZE);
    const endTx = Math.floor(newFrontX / TILE_SIZE);

    if (movingRight) {
      const limitTx = Math.min(endTx, widthTiles);
      for (let tx = startTx; tx <= limitTx; tx++) {
        for (let dy = 1; dy <= heightTiles; dy++) {
          if ((this.levelRenderer.getTileFlags(tx, ty - dy) & 1) !== 0) {
            return {
              x: Math.min(newX, tx * TILE_SIZE - halfW - 1),
              blocked: true,
            };
          }
        }
      }
    } else {
      const limitTx = Math.max(endTx, -1);
      for (let tx = startTx; tx >= limitTx; tx--) {
        for (let dy = 1; dy <= heightTiles; dy++) {
          if ((this.levelRenderer.getTileFlags(tx, ty - dy) & 1) !== 0) {
            return {
              x: Math.max(newX, (tx + 1) * TILE_SIZE + halfW + 1),
              blocked: true,
            };
          }
        }
      }
    }

    return { x: newX, blocked: false };
  }

  /** Prevents grounded movement (walk, hurt knockback, attacks, charges) from stepping off solid ledges. */
  private guardLedge(
    oldX: number,
    newX: number,
    ty: number,
    halfW: number,
    movingRight: boolean
  ): { x: number; blocked: boolean } {
    const ledgeHalfW = Math.min(halfW, 6);
    const curTx = Math.floor(oldX / TILE_SIZE);
    const curGround = this.levelRenderer.getTileFlags(curTx, ty);
    if ((curGround & 1) === 0) {
      return { x: newX, blocked: false };
    }

    const oldEdgeX = oldX + (movingRight ? ledgeHalfW : -ledgeHalfW);
    const newEdgeX = newX + (movingRight ? ledgeHalfW : -ledgeHalfW);
    const startEdgeTx = Math.floor(oldEdgeX / TILE_SIZE);
    const endEdgeTx = Math.floor(newEdgeX / TILE_SIZE);

    if (movingRight) {
      for (let tx = startEdgeTx; tx <= endEdgeTx; tx++) {
        if ((this.levelRenderer.getTileFlags(tx, ty) & 1) === 0) {
          const clampedX =
            tx === startEdgeTx
              ? oldX
              : Math.min(newX, Math.max(oldX, tx * TILE_SIZE - ledgeHalfW - 1));
          return { x: clampedX, blocked: clampedX !== newX };
        }
      }
    } else {
      for (let tx = startEdgeTx; tx >= endEdgeTx; tx--) {
        if ((this.levelRenderer.getTileFlags(tx, ty) & 1) === 0) {
          const clampedX =
            tx === startEdgeTx
              ? oldX
              : Math.max(newX, Math.min(oldX, (tx + 1) * TILE_SIZE + ledgeHalfW + 1));
          return { x: clampedX, blocked: clampedX !== newX };
        }
      }
    }

    return { x: newX, blocked: false };
  }

  /** Checks if a Legionnaire can jump across a pit ahead onto a solid tile with clear headroom. */
  public hasLandingAcrossGap(
    levelRenderer: LevelRenderer,
    dir: 1 | -1,
    maxGapTiles: number,
    probeX: number = this.x
  ): boolean {
    const lvl = levelRenderer.level;
    const widthTiles = lvl?.dimensions.width_tiles ?? 100;
    const heightTiles = lvl?.dimensions.height_tiles ?? 50;
    const curTx = Math.floor(probeX / TILE_SIZE);
    const footTy = Math.floor(this.y / TILE_SIZE);
    let gapStartTx = curTx + dir;
    if (gapStartTx < 0 || gapStartTx >= widthTiles || footTy < 0 || footTy >= heightTiles) {
      return false;
    }
    if ((levelRenderer.getTileFlags(gapStartTx, footTy) & 1) !== 0) {
      const leadEdgeTx = Math.floor((probeX + dir * 8) / TILE_SIZE);
      const nextTx = gapStartTx + dir;
      if (
        leadEdgeTx === gapStartTx ||
        (nextTx >= 0 && nextTx < widthTiles && (levelRenderer.getTileFlags(nextTx, footTy) & 1) === 0)
      ) {
        gapStartTx = nextTx;
      } else {
        return false;
      }
    }
    if (gapStartTx < 0 || gapStartTx >= widthTiles) {
      return false;
    }
    if ((levelRenderer.getTileFlags(gapStartTx, footTy) & 1) !== 0) {
      return false;
    }
    if (footTy >= 1 && (levelRenderer.getTileFlags(gapStartTx, footTy - 1) & 1) !== 0) {
      return false;
    }

    const landingOffsets = [0, -1, 1, 2, 3];
    for (let step = 1; step <= maxGapTiles; step++) {
      const tx = gapStartTx + dir * step;
      if (tx < 0 || tx >= widthTiles) break;
      if (this.arenaMinX !== null && (tx + 1) * TILE_SIZE <= this.arenaMinX) continue;
      if (this.arenaMaxX !== null && tx * TILE_SIZE >= this.arenaMaxX) continue;
      for (const dy of landingOffsets) {
        const landingTy = footTy + dy;
        if (landingTy < 1 || landingTy >= heightTiles) continue;
        if (
          (levelRenderer.getTileFlags(tx, landingTy) & 1) !== 0 &&
          (levelRenderer.getTileFlags(tx, landingTy - 1) & 1) === 0 &&
          (landingTy < 2 || (levelRenderer.getTileFlags(tx, landingTy - 2) & 1) === 0)
        ) {
          return true;
        }
      }
      if (
        footTy >= 2 &&
        (levelRenderer.getTileFlags(tx, footTy - 1) & 1) !== 0 &&
        (levelRenderer.getTileFlags(tx, footTy - 2) & 1) !== 0
      ) {
        break;
      }
    }
    return false;
  }

  /** Returns true when a pit gap or waist-high obstacle separates the enemy from Kratos. */
  private hasTerrainObstacleBetween(kratosX: number, kratosGrounded: boolean): boolean {
    const enemyTx = Math.floor(this.x / TILE_SIZE);
    const kratosTx = Math.floor(kratosX / TILE_SIZE);
    if (enemyTx === kratosTx) return false;
    const footTy = Math.floor(this.y / TILE_SIZE);
    const step = kratosTx > enemyTx ? 1 : -1;
    const absDistX = Math.abs(kratosX - this.x);
    for (let tx = enemyTx + step; tx !== kratosTx + step; tx += step) {
      const floorMissing = (this.levelRenderer.getTileFlags(tx, footTy) & 1) === 0;
      if (tx !== kratosTx) {
        if (floorMissing) return true;
        if (footTy >= 1 && (this.levelRenderer.getTileFlags(tx, footTy - 1) & 1) !== 0) {
          return true;
        }
      } else if (floorMissing && (kratosGrounded || absDistX >= 34)) {
        return true;
      }
    }
    return false;
  }

  /** Checks if there is solid non-pit ground within hop-down range (1..4 tiles down) ahead of a ledge. */
  private hasHopDownFloorAhead(dir: 1 | -1, widthTiles: number, heightTiles: number): boolean {
    const curTx = Math.floor(this.x / TILE_SIZE);
    const footTy = Math.floor(this.y / TILE_SIZE);
    for (let step = 1; step <= 3; step++) {
      const tx = curTx + dir * step;
      if (tx < 0 || tx >= widthTiles) break;
      if (this.arenaMinX !== null && (tx + 1) * TILE_SIZE <= this.arenaMinX) continue;
      if (this.arenaMaxX !== null && tx * TILE_SIZE >= this.arenaMaxX) continue;
      for (let dy = 1; dy <= 4; dy++) {
        const landingTy = footTy + dy;
        if (landingTy < 1 || landingTy >= heightTiles) continue;
        if (
          (this.levelRenderer.getTileFlags(tx, landingTy) & 1) !== 0 &&
          (this.levelRenderer.getTileFlags(tx, landingTy - 1) & 1) === 0
        ) {
          return true;
        }
      }
    }
    return false;
  }

  /** Clamps vertical root motion against floor tiles below and ceiling tiles above the enemy. */
  private clampVerticalBounds(oldY: number, newY: number, centerX: number): number {
    const centerTx = Math.floor(centerX / TILE_SIZE);
    if (newY > oldY) {
      const prevFootTy = Math.floor(oldY / TILE_SIZE);
      const newFootTy = Math.floor(newY / TILE_SIZE);
      for (let fty = prevFootTy; fty <= newFootTy; fty++) {
        if ((this.levelRenderer.getTileFlags(centerTx, fty) & 1) !== 0 && newY > fty * TILE_SIZE) {
          return fty * TILE_SIZE;
        }
      }
    } else if (newY < oldY) {
      const prevHeadTy = Math.floor((oldY - this.height) / TILE_SIZE);
      const newHeadTy = Math.floor((newY - this.height) / TILE_SIZE);
      for (let hty = prevHeadTy; hty >= newHeadTy; hty--) {
        if ((this.levelRenderer.getTileFlags(centerTx, hty) & 1) !== 0) {
          return Math.min(oldY, Math.max(newY, (hty + 1) * TILE_SIZE + this.height));
        }
      }
    }
    return newY;
  }

  public get isPhase2Stunned(): boolean {
    return (
      (this.slotClass === 2 && this.dV === 12) ||
      (Boolean(this.config.isMinotaur) && this.dV === 12)
    );
  }

  public get isWeakened(): boolean {
    if (!this.alive || this.inQTEHold) return false;
    if (this.isPhase2Stunned) return true;
    return this.hp > 0 && this.hp < (this.maxHp >> 1);
  }

  public setContainerDepth(depth: number): void {
    this.player.container.setDepth(depth);
    this.levelRenderer?.entitiesLayer?.sort("depth");
  }

  private hasRenderableParts(animIdx: number): boolean {
    const bank = this.player.getBank();
    const anim = bank?.animations?.[animIdx];
    if (!anim || !anim.keyframes || anim.keyframes.length === 0) return false;
    return anim.keyframes.some((kf) => {
      const cf = bank?.composite_frames?.[kf.comp_frame_index];
      return (cf?.part_count ?? 0) > 0;
    });
  }

  private resolveRenderableAnim(desiredAnim: number): number {
    if (this.hasRenderableParts(desiredAnim)) return desiredAnim;
    // Fallbacks for hurt / block / stun / knockback states
    if (desiredAnim === 2 || desiredAnim === 4 || desiredAnim === 10 || desiredAnim === 12 || desiredAnim === 15) {
      for (const fb of [4, 2, 0]) {
        if (this.hasRenderableParts(fb)) return fb;
      }
    }
    // Fallbacks for death / finisher states
    if (desiredAnim === 24) {
      for (const fb of [9, 8, 7, 0]) {
        if (this.hasRenderableParts(fb)) return fb;
      }
    }
    if (desiredAnim === 9) {
      for (const fb of [8, 7, 4, 2, 0]) {
        if (this.hasRenderableParts(fb)) return fb;
      }
    }
    if (desiredAnim === 7 || desiredAnim === 8 || desiredAnim === 11 || desiredAnim === 13 || desiredAnim === 14) {
      for (const fb of [7, 4, 2, 0]) {
        if (this.hasRenderableParts(fb)) return fb;
      }
    }
    // General fallback to walk (1) or idle (0)
    if (desiredAnim === 26 || desiredAnim === 1) {
      for (const fb of [1, 0]) {
        if (this.hasRenderableParts(fb)) return fb;
      }
    }
    return this.hasRenderableParts(0) ? 0 : desiredAnim;
  }

  public setState(state: number): void {
    if ((this.config.isArgos || this.slotClass === 3) && state === 2) {
      state = 4;
    }
    this.dV = state;
    if (state !== 11) {
      this.fallVy = 0;
      this.fallGravityTimerMs = 0;
    } else {
      this.fallVy = 4;
      this.fallGravityTimerMs = 0;
    }
    const targetAnim = this.resolveRenderableAnim(state);
    this.player.setAnimation(targetAnim);
    const isLegionnaire = this.slotClass === 1 && !this.isBoss;
    const isAliveQteOrBossState =
      this.inQTEHold ||
      ((this.config.isArgos || this.config.isCeryx) &&
        (state === 12 || state === 13 || state === 14 || state === 15 || state === 16 || state === 17)) ||
      (this.slotClass === 2 && (state === 10 || state === 11 || state === 12)) ||
      (Boolean(this.config.isMinotaur) &&
        (state === 11 || state === 12 || state === 14 || state === 16));

    if (state === 0 || state === 1 || isAliveQteOrBossState || (isLegionnaire && state === 11)) {
      this.setContainerDepth(30);
    } else if (
      !this.alive ||
      state === 7 ||
      state === 8 ||
      state === 9 ||
      state === 10 ||
      (state === 11 && !isLegionnaire) ||
      state === 13 ||
      state === 20 ||
      state === 21 ||
      state === 24
    ) {
      this.setContainerDepth(18);
    }
    if (state === 3 || state === 5 || state === 6 || state === 12) {
      this.hasHitThisAttack = false;
    }
  }

  public triggerArgosDefeat(isFinalEncounter: boolean): void {
    this.alive = true;
    this.hasHitThisAttack = false;
    this.weakenArrowPlayer.container.setVisible(false);
    this.player.setFlip(!this.facingRight, false);
    if (isFinalEncounter) {
      this.setState(14);
    } else {
      this.setState(15);
    }
  }

  public takeDamage(damage: number, fromRight: boolean): boolean {
    if (
      !this.alive ||
      this.hp <= 0 ||
      this.inQTEHold ||
      this.dV === 7 ||
      this.dV === 8 ||
      this.dV === 9 ||
      this.dV === 10 ||
      (this.dV === 11 && (this.slotClass === 2 || Boolean(this.config.isMinotaur))) ||
      ((this.config.isArgos || this.config.isCeryx) && (this.dV === 13 || this.dV === 17)) ||
      this.dV === 14 ||
      this.dV === 15 ||
      this.dV === 16 ||
      this.dV === 20 ||
      this.dV === 21 ||
      this.dV === 24
    ) {
      return false;
    }

    // Argos & Ceryx clamp to weakened threshold (maxHp >> 1) - 1 and play hurt anim 4 (e.java:6794, 6828)
    if (this.config.isArgos || this.config.isCeryx) {
      if (this.hp - damage <= 0) {
        this.hp = Math.max(1, (this.maxHp >> 1) - 1);
      } else {
        this.hp -= damage;
      }
      this.facingRight = fromRight;
      this.player.setFlip(!this.facingRight, false);
      this.hasHitThisAttack = false;
      if (this.dV !== 10 && this.dV !== 13 && this.dV !== 14 && this.dV !== 15 && this.dV !== 16 && this.dV !== 17) {
        this.hitStunTimerMs = 300;
        this.setState(4);
      }
      return false;
    }

    // Minotaur Phase-2 stunned state (dV === 12): any weapon hit triggers collapse death (e.java:6788, 6825)
    if (this.config.isMinotaur && this.dV === 12) {
      this.hp = 0;
      this.alive = false;
      this.justKilled = true;
      this.hasHitThisAttack = false;
      this.facingRight = fromRight;
      this.player.setFlip(!this.facingRight, false);
      this.weakenArrowPlayer.container.setVisible(false);
      this.setState(13);
      return true;
    }

    this.hp -= damage;
    this.facingRight = fromRight;
    this.player.setFlip(!this.facingRight, false);

    // Abort any active swing
    this.hasHitThisAttack = false;

    if (this.hp <= 0) {
      this.hp = 0;
      this.alive = false;
      this.justKilled = true;
      this.weakenArrowPlayer.container.setVisible(false);
      // Match e.java:6818: slotClass === 1 triggers decapitation death state 9 (fallback 8/7)
      const deathState =
        this.slotClass === 1 && !this.isBoss
          ? this.resolveRenderableAnim(9)
          : 7;
      this.setState(deathState);
      this.setContainerDepth(18);
      return true; // Fatal blow
    } else {
      // Light hit stun
      if (this.dV !== 10 && this.dV !== 12 && this.dV !== 13) {
        this.hitStunTimerMs = 300;
        const hurtAnim = this.slotClass === 3 ? 4 : 2;
        this.setState(hurtAnim);
      }
      return false;
    }
  }

  public killWithFinisher(deathAnim: number = 10): void {
    this.hp = 0;
    this.alive = false;
    this.justKilled = true;
    this.weakenArrowPlayer.container.setVisible(false);

    const bank = this.player.getBank();
    const isFiniteRenderable = (animId: number): boolean => {
      const anim = bank?.animations[animId];
      return Boolean(anim && anim.loop_count >= 0 && this.hasRenderableParts(animId));
    };

    let resolvedAnim = deathAnim;
    if (!isFiniteRenderable(resolvedAnim)) {
      if (deathAnim === 24) {
        const fallback = this.resolveRenderableAnim(deathAnim);
        resolvedAnim = isFiniteRenderable(fallback)
          ? fallback
          : isFiniteRenderable(9)
            ? 9
            : isFiniteRenderable(8)
              ? 8
              : 7;
      } else {
        resolvedAnim = isFiniteRenderable(10)
          ? 10
          : isFiniteRenderable(7)
            ? 7
            : this.resolveRenderableAnim(7);
      }
    }

    this.setState(resolvedAnim);
    this.setContainerDepth(
      resolvedAnim === 10 || resolvedAnim === 24 || deathAnim === 10 || deathAnim === 24
        ? 36
        : 18
    );
  }

  private applyStoneTint(stone: boolean): void {
    const list = this.player.container.list;
    for (const child of list) {
      if (child instanceof Phaser.GameObjects.Image) {
        if (stone) {
          child.setTint(0x7d838a);
        } else {
          child.clearTint();
        }
      }
    }
  }

  public freeze(durationMs: number): void {
    if (!this.alive) return;
    this.frozenTimerMs = Math.max(this.frozenTimerMs, durationMs);
    this.applyStoneTint(true);
  }

  public isStaggeredForGrab(): boolean {
    return this.isWeakened && !this.config.isBoss;
  }

  private finishDeathAnim(): void {
    this.alive = false;
    this.disintegrated = true;
    this.setContainerDepth(18);
    this.player.container.setVisible(false);
    this.weakenArrowPlayer.container.setVisible(false);
    this.onDisintegrate?.(this.x, this.y);
    if (this.remainingWaves <= 0) {
      this.active = false;
    }
  }

  public update(
    dtMs: number,
    kratosX: number,
    kratosY: number,
    kratosH: number,
    onAttackKratos?: (damage: number, fromRight: boolean) => void,
    isCutscene: boolean = false,
    kratosGrounded: boolean = true
  ): void {
    if (!this.active) return;

    if (!this.arenaBoundsInitialized) {
      this.initArenaBounds();
    }

    // 1. Handle Disintegration & Respawn Timer when dead
    if (!this.alive) {
      if (!this.disintegrated) {
        const playing = this.player.update(dtMs);
        if (this.player.stepA !== 0 || this.player.stepB !== 0) {
          if (this.player.stepA !== 0) {
            const stepDir = this.facingRight ? 1 : -1;
            const deltaX = stepDir * this.player.stepA;
            const nextX = this.x + deltaX;
            const lvl = this.levelRenderer.level;
            const widthTiles = lvl?.dimensions.width_tiles ?? 100;
            const mapWidthPx = widthTiles * TILE_SIZE;
            const halfW = Math.max(8, this.width >> 1);
            const ty = Math.floor(this.y / TILE_SIZE);
            const wallRes = this.sweepHorizontalWalls(
              this.x,
              nextX,
              ty,
              halfW,
              widthTiles,
              deltaX > 0
            );
            const boundRes = this.clampHorizontalBounds(wallRes.x, halfW, mapWidthPx);
            this.x = boundRes.x;
          }
          if (this.player.stepB !== 0) {
            this.y = this.clampVerticalBounds(this.y, this.y + this.player.stepB, this.x);
          }
          this.player.setPosition(this.x, this.y);
        }
        if (!playing) {
          if (this.config.isCeryx && this.dV === 16) {
            this.disintegrated = true;
            this.active = false;
            this.player.container.setVisible(false);
            this.weakenArrowPlayer.container.setVisible(false);
            this.onCeryxDefeatComplete?.();
            return;
          } else if (this.config.isMinotaur && this.dV === 16) {
            this.setState(17);
          } else {
            this.finishDeathAnim();
          }
        }
      }
      this.weakenArrowPlayer.container.setVisible(false);
      if (this.disintegrated && this.remainingWaves > 0) {
        this.respawnTimerMs += dtMs;
        if (this.respawnTimerMs >= this.config.respawnDelayMs) {
          this.respawnTimerMs = 0;
          this.remainingWaves--;
          this.respawn();
        }
      }
      return;
    }

    // 2. Handle Grabbed by Kratos (dV === 22): freeze AI movement and just animate grab/death
    if (this.dV === 22) {
      this.player.update(dtMs);
      this.weakenArrowPlayer.container.setVisible(false);
      return;
    }

    // 3. Handle Petrification / Frozen State
    if (this.frozenTimerMs > 0) {
      this.frozenTimerMs -= dtMs;
      if (this.frozenTimerMs <= 0) {
        this.frozenTimerMs = 0;
        this.applyStoneTint(false);
      } else {
        this.applyStoneTint(true);
        return;
      }
    }

    // Weakened state overhead spinning arrow (Bank 1027, Slice 1040, Anim 10)
    if (
      this.isWeakened &&
      !this.inQTEHold &&
      !isCutscene &&
      this.dV !== 22 &&
      this.dV !== 7 &&
      this.dV !== 8 &&
      this.dV !== 9 &&
      this.dV !== 10 &&
      this.dV !== 13 &&
      this.dV !== 14 &&
      this.dV !== 15 &&
      this.dV !== 16 &&
      this.dV !== 17 &&
      this.dV !== 20 &&
      this.dV !== 21 &&
      this.dV !== 24
    ) {
      const arrowY = this.config.isCeryx
        ? this.y - this.height + (this.height >> 3)
        : this.y - this.height - (this.height >> 2);
      this.weakenArrowPlayer.setPosition(this.x, arrowY);
      this.weakenArrowPlayer.container.setDepth(58);
      this.weakenArrowPlayer.container.setVisible(true);
      if (!this.weakenArrowPlayer.update(dtMs)) {
        this.weakenArrowPlayer.setAnimation(10, true);
      }
    } else {
      this.weakenArrowPlayer.container.setVisible(false);
    }

    // 3. Advance Animation & Root Motion
    const isLegionnaire = this.slotClass === 1 && !this.isBoss;
    const animPlaying = this.player.update(dtMs);
    const stepDir = this.facingRight ? 1 : -1;
    const deltaX = stepDir * this.player.stepA;
    let deltaY = this.player.stepB;
    if (isLegionnaire && this.dV === 11) {
      this.fallGravityTimerMs += dtMs;
      while (this.fallGravityTimerMs >= 200) {
        this.fallGravityTimerMs -= 200;
        this.fallVy = Math.min(11, this.fallVy + 4);
      }
      deltaY += this.fallVy * (dtMs / 100);
    }
    let newX = this.x + deltaX;
    let newY = this.y + deltaY;

    // 4. Movement & Tile / Boundary / Ledge Collision (matching e.d() and e.e(), e.java lines 7158-7436)
    const lvl = this.levelRenderer.level;
    const widthTiles = lvl?.dimensions.width_tiles ?? 100;
    const heightTiles = lvl?.dimensions.height_tiles ?? 50;
    const mapWidthPx = widthTiles * TILE_SIZE;
    const mapHeightPx = lvl?.dimensions.height_px ?? heightTiles * TILE_SIZE;
    const halfW = Math.max(8, this.width >> 1);
    const ty = Math.floor(this.y / TILE_SIZE);
    const movingRight = deltaX !== 0 ? deltaX > 0 : this.facingRight;
    let blocked = false;
    let ledgeBlocked = false;
    let boundBlocked = false;

    // 4a. Swept full-height wall collision in actual direction of travel (including hurt, attacks, charges & escape 14/15/16)
    if (deltaX !== 0) {
      const wallCheck = this.sweepHorizontalWalls(
        this.x,
        newX,
        ty,
        halfW,
        widthTiles,
        movingRight
      );
      if (wallCheck.blocked) {
        newX = wallCheck.x;
        blocked = true;
      }
    }

    // 4b. Ledge / missing-floor guard for active ground movement (exempt hopping/falling Legionnaires and QTE/finisher states)
    const isQteOrFinisherState =
      this.inQTEHold ||
      (this.slotClass === 2 && (this.dV === 10 || this.dV === 11 || this.dV === 13)) ||
      (Boolean(this.config.isMinotaur) &&
        (this.dV === 11 ||
          this.dV === 12 ||
          this.dV === 13 ||
          this.dV === 14 ||
          this.dV === 16 ||
          this.dV === 17)) ||
      (this.config.isArgos && (this.dV === 13 || this.dV === 14 || this.dV === 15 || this.dV === 16)) ||
      (this.config.isCeryx &&
        (this.dV === 12 || this.dV === 13 || this.dV === 14 || this.dV === 16 || this.dV === 17));
    const shouldGuardLedge = isLegionnaire
      ? this.dV === 0 || this.dV === 1
      : !isQteOrFinisherState;
    if (shouldGuardLedge && deltaX !== 0) {
      const preGuardX = newX;
      const ledgeCheck = this.guardLedge(this.x, newX, ty, halfW, movingRight);
      if (ledgeCheck.blocked && ledgeCheck.x !== preGuardX) {
        newX = ledgeCheck.x;
        blocked = true;
        ledgeBlocked = true;
      }
    }

    // 4c. Clamp to map bounds & cached soul-barrier arena bounds (e.java L7413)
    const boundCheck = this.clampHorizontalBounds(newX, halfW, mapWidthPx);
    if (boundCheck.blocked) {
      newX = boundCheck.x;
      blocked = true;
      boundBlocked = true;
    }

    // 4d. Vertical root-motion / fall floor & ceiling clamping (prevents +dy floor sink and -dy ceiling clip)
    let landedOnFloor = false;
    let fellOutOfBounds = false;
    if (newY !== this.y) {
      if (newY > this.y) {
        const centerTx = Math.floor(newX / TILE_SIZE);
        const prevFootTy = Math.floor(this.y / TILE_SIZE);
        const newFootTy = Math.floor(newY / TILE_SIZE);
        for (let fty = prevFootTy; fty <= newFootTy; fty++) {
          if (fty >= heightTiles) {
            newY = mapHeightPx;
            fellOutOfBounds = true;
            break;
          }
          if ((this.levelRenderer.getTileFlags(centerTx, fty) & 1) !== 0 && newY >= fty * TILE_SIZE) {
            newY = fty * TILE_SIZE;
            landedOnFloor = true;
            break;
          }
          if (isLegionnaire && this.dV === 3 && deltaY > 0 && newY >= fty * TILE_SIZE) {
            const footEdgeTx = Math.floor((newX + stepDir * 8) / TILE_SIZE);
            if (
              footEdgeTx !== centerTx &&
              footEdgeTx >= 0 &&
              footEdgeTx < widthTiles &&
              (this.levelRenderer.getTileFlags(footEdgeTx, fty) & 1) !== 0 &&
              (fty < 1 || (this.levelRenderer.getTileFlags(footEdgeTx, fty - 1) & 1) === 0) &&
              (fty < 2 || (this.levelRenderer.getTileFlags(footEdgeTx, fty - 2) & 1) === 0)
            ) {
              const candidateX =
                stepDir > 0
                  ? footEdgeTx * TILE_SIZE + 2
                  : (footEdgeTx + 1) * TILE_SIZE - 2;
              const edgeWall = this.sweepHorizontalWalls(
                newX,
                candidateX,
                fty,
                halfW,
                widthTiles,
                stepDir > 0
              );
              const edgeBound = this.clampHorizontalBounds(edgeWall.x, halfW, mapWidthPx);
              if (
                !edgeWall.blocked &&
                !edgeBound.blocked &&
                Math.floor(edgeBound.x / TILE_SIZE) === footEdgeTx
              ) {
                newX = edgeBound.x;
                newY = fty * TILE_SIZE;
                landedOnFloor = true;
                break;
              }
            }
          }
        }
      } else {
        newY = this.clampVerticalBounds(this.y, newY, newX);
        if (newY < TILE_SIZE) {
          newY = TILE_SIZE;
        }
      }
    }

    if (this.attackCooldownMs > 0) {
      this.attackCooldownMs -= dtMs;
    }
    if (this.blockedTimerMs > 0) {
      this.blockedTimerMs -= dtMs;
    }
    if (this.hopCooldownMs > 0) {
      this.hopCooldownMs = Math.max(0, this.hopCooldownMs - dtMs);
    }

    if (isLegionnaire && fellOutOfBounds) {
      this.x = newX;
      this.y = newY;
      this.hp = 0;
      this.alive = false;
      this.justKilled = true;
      this.fallVy = 0;
      this.fallGravityTimerMs = 0;
      this.weakenArrowPlayer.container.setVisible(false);
      this.setState(this.resolveRenderableAnim(8));
      this.setContainerDepth(18);
      this.player.setPosition(this.x, this.y);
      return;
    }

    let handledLanding = false;
    if (isLegionnaire && (this.dV === 11 || (this.dV === 3 && deltaY > 0)) && landedOnFloor) {
      this.fallVy = 0;
      this.fallGravityTimerMs = 0;
      this.hopCooldownMs = 600;
      this.setState(0);
      handledLanding = true;
    }

    // 4e. When blocked while walking -> hop down/across pit at ledge or over 1-tile step, else flip patrol or return to idle (e.java:6670-6681, 7384-7408)
    if (blocked && this.dV === 1) {
      const dx = kratosX - this.x;
      const dy = kratosY - this.y;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);
      const dir: 1 | -1 = movingRight ? 1 : -1;
      const maxGapTiles = this.config.animBankId === 18432 ? 3 : 1;
      const canHopDown =
        dy > 0 &&
        absDy <= 88 &&
        absDx < 88 &&
        (absDx < TILE_SIZE || (dx > 0) === movingRight) &&
        this.hasHopDownFloorAhead(dir, widthTiles, heightTiles);
      const canGapJump =
        dy >= -44 &&
        dy <= 88 &&
        absDx < 220 &&
        (dx > 0) === movingRight &&
        this.hasLandingAcrossGap(this.levelRenderer, dir, maxGapTiles, newX);
      const wallTx = Math.floor((newX + dir * (halfW + 2)) / TILE_SIZE);
      const canStepWall =
        isLegionnaire &&
        !isCutscene &&
        this.hopCooldownMs <= 0 &&
        !ledgeBlocked &&
        !boundBlocked &&
        wallTx >= 0 &&
        wallTx < widthTiles &&
        dy >= -44 &&
        dy <= 88 &&
        absDx < 220 &&
        (dx > 0) === movingRight &&
        (this.levelRenderer.getTileFlags(wallTx, ty - 1) & 1) !== 0 &&
        (ty < 2 || (this.levelRenderer.getTileFlags(wallTx, ty - 2) & 1) === 0);

      if (
        isLegionnaire &&
        !isCutscene &&
        this.hopCooldownMs <= 0 &&
        ledgeBlocked &&
        !boundBlocked &&
        (canHopDown || canGapJump)
      ) {
        this.facingRight = canHopDown
          ? absDx < TILE_SIZE
            ? movingRight
            : dx >= 0
          : movingRight;
        this.player.setFlip(!this.facingRight, false);
        this.setState(3);
      } else if (canStepWall) {
        this.facingRight = movingRight;
        this.player.setFlip(!this.facingRight, false);
        this.setState(3);
      } else if (this.config.patrol && (absDx >= 220 || absDy > 44)) {
        this.facingRight = !this.facingRight;
        this.player.setFlip(!this.facingRight, false);
        this.blockedTimerMs = 300;
      } else {
        this.setState(0);
        this.blockedTimerMs = 500;
      }
    }

    this.x = newX;
    this.y = newY;
    this.player.setPosition(this.x, this.y);

    // 4f. Enemy Pit / Hazard Kill Zone (`flag 64`, e.java lines 6258-6277)
    if (
      this.alive &&
      this.hp > 0 &&
      this.x > 0 &&
      !this.isBoss &&
      !this.inQTEHold &&
      (this.slotClass === 1 || this.slotClass === 2) &&
      this.dV !== 7 &&
      this.dV !== 8 &&
      this.dV !== 9 &&
      this.dV !== 10 &&
      this.dV !== 11 &&
      this.dV !== 12 &&
      this.dV !== 13 &&
      this.dV !== 22 &&
      this.dV !== 24
    ) {
      const pitTileX = Math.floor(this.x / TILE_SIZE);
      const pitTileY = Math.floor((this.y + 1) / TILE_SIZE);
      if ((this.levelRenderer.getTileFlags(pitTileX, pitTileY) & 64) !== 0) {
        this.hp = 0;
        this.alive = false;
        this.justKilled = true;
        this.fallVy = 0;
        this.fallGravityTimerMs = 0;
        this.weakenArrowPlayer.container.setVisible(false);
        const deathState = this.slotClass === 1 ? 8 : 7;
        this.setState(this.resolveRenderableAnim(deathState));
        this.setContainerDepth(18);
        return;
      }
    }

    if ((this.dV === 2 || this.dV === 4) && this.hitStunTimerMs > 0) {
      this.hitStunTimerMs -= dtMs;
      if (this.hitStunTimerMs <= 0) {
        this.setState(0);
      }
    }

    // 5. State Transitions on Animation Finish (hold last frame while inQTEHold is active)
    if (!this.inQTEHold && !animPlaying && !handledLanding) {
      if (this.config.isArgos) {
        if (this.dV === 15) {
          this.setState(16); // Chain stagger (Anim 15) into upward jump escape (Anim 16)
          return;
        }
        if (this.dV === 16) {
          // Argos escaped upward — despawn cleanly with NO ash and unlock arena gate
          this.hp = 0;
          this.alive = false;
          this.active = false;
          this.disintegrated = true;
          this.justKilled = true;
          this.player.container.setVisible(false);
          this.weakenArrowPlayer.container.setVisible(false);
          return;
        }
        if (this.dV === 14) {
          // Chapter 5 final encounter: after knockdown off ledge (Anim 14), play Assassin kill (Anim 7)
          this.setState(7);
          return;
        }
        if (this.dV === 7) {
          this.hp = 0;
          this.alive = false;
          this.disintegrated = true; // Do not turn Argos into black ash
          this.justKilled = true;
          this.weakenArrowPlayer.container.setVisible(false);
          return;
        }
        if (this.dV === 13) {
          if (this.alive) {
            this.player.setAnimation(13, true);
            return;
          }
        }
      }

      if (this.config.isCeryx) {
        if (this.dV === 14) {
          if (this.ceryxQteWins >= 3) {
            this.hp = 0;
            this.alive = false;
            this.justKilled = true;
            this.suppressDeathOrbs = true;
            this.weakenArrowPlayer.container.setVisible(false);
            this.setState(16);
          } else {
            this.facingRight = !this.facingRight;
            this.player.setFlip(!this.facingRight, false);
            this.setState(17);
          }
          return;
        }
        if (this.dV === 17 || this.dV === 12) {
          this.setState(0);
          return;
        }
        if (this.dV === 16) {
          this.disintegrated = true;
          this.active = false;
          this.player.container.setVisible(false);
          this.weakenArrowPlayer.container.setVisible(false);
          this.onCeryxDefeatComplete?.();
          return;
        }
      }

      if (this.slotClass === 2) {
        if (this.dV === 10) {
          this.hp = Math.max(1, this.hp);
          this.alive = true;
          this.setState(12);
          return;
        }
        if (this.dV === 13) {
          this.finishDeathAnim();
          return;
        }
      }

      if (this.config.isMinotaur) {
        if (this.dV === 11) {
          this.setState(12);
          return;
        }
        if (this.dV === 12) {
          this.hp = 0;
          this.alive = false;
          this.justKilled = true;
          this.weakenArrowPlayer.container.setVisible(false);
          this.setState(13);
          return;
        }
        if (this.dV === 16) {
          this.setState(17);
          return;
        }
        if (this.dV === 13 || this.dV === 17) {
          this.finishDeathAnim();
          return;
        }
      }

      if (this.dV === 12) {
        if (this.isPhase2Stunned) {
          // Keep stunned in dV === 12 until QTE / finisher or recovery
          const targetAnim = this.resolveRenderableAnim(12);
          this.player.setAnimation(targetAnim, true);
        } else {
          this.setState(0); // Return to idle
        }
      } else if (isLegionnaire && this.dV === 3) {
        const footTx = Math.floor(this.x / TILE_SIZE);
        const footTy = Math.floor((this.y + 1) / TILE_SIZE);
        const groundedNow = (this.levelRenderer.getTileFlags(footTx, footTy) & 1) !== 0;
        if (!groundedNow) {
          this.setState(11);
        } else {
          if (this.y % TILE_SIZE !== 0) {
            this.y = footTy * TILE_SIZE;
            this.player.setPosition(this.x, this.y);
          }
          this.hopCooldownMs = 600;
          this.setState(0);
        }
      } else if (
        this.dV === 2 ||
        (!isLegionnaire && this.dV === 3) ||
        this.dV === 4 ||
        this.dV === 5 ||
        this.dV === 6
      ) {
        this.setState(0); // Return to idle
      } else if (
        this.dV === 7 ||
        this.dV === 8 ||
        this.dV === 9 ||
        this.dV === 10 ||
        this.dV === 20 ||
        this.dV === 21 ||
        this.dV === 24
      ) {
        this.finishDeathAnim();
      } else if (this.dV === 11 && !isLegionnaire) {
        this.setState(0);
      }
    }

    // 5b. Ungrounded fall check for Archetype 1 Legionnaires (e.java:6657-6661)
    if (
      isLegionnaire &&
      this.alive &&
      this.hp > 0 &&
      this.dV !== 3 &&
      this.dV !== 11 &&
      this.dV !== 22 &&
      this.dV !== 24 &&
      this.dV !== 7 &&
      this.dV !== 8 &&
      this.dV !== 9 &&
      this.dV !== 10
    ) {
      const footTx = Math.floor(this.x / TILE_SIZE);
      const footTy = Math.floor((this.y + 1) / TILE_SIZE);
      const isGroundedNow = (this.levelRenderer.getTileFlags(footTx, footTy) & 1) !== 0;
      const onCeilingHang = (this.levelRenderer.getTileFlags(footTx, Math.floor(this.y / TILE_SIZE)) & 16) !== 0;
      if (!isGroundedNow && !onCeilingHang) {
        this.setState(11);
      }
    }

    // 6. AI Decision Loop (matching e.V() e.java lines 6516-6532, 6550-6570)
    // Skipped during cutscenes (e.java line 6300: J != 105) or active QTE/finisher holds
    this.aiTickTimerMs += dtMs;
    if (
      !isCutscene &&
      !this.inQTEHold &&
      !isQteOrFinisherState &&
      this.aiTickTimerMs >= 100 &&
      (this.dV === 0 || this.dV === 1)
    ) {
      this.aiTickTimerMs = 0;
      const distX = kratosX - this.x;
      const rawDistY = kratosY - this.y; // positive = Kratos below
      const distY = Math.abs(rawDistY);
      const absDistX = Math.abs(distX);
      const meleeRangeX = this.isBoss ? 88 : 66;
      const patrolOutsideAggro = absDistX >= 220 || distY > 44;
      const outsideAggro =
        absDistX >= 220 || (isLegionnaire ? rawDistY < -44 || rawDistY > 88 : distY > 44);
      const kratosTx = Math.floor(kratosX / TILE_SIZE);
      const enemyFootTy = Math.floor(this.y / TILE_SIZE);
      const floorOpenAboveKratos =
        (this.levelRenderer.getTileFlags(kratosTx, enemyFootTy) & 1) === 0;
      const obstacleBetween = isLegionnaire
        ? this.hasTerrainObstacleBetween(kratosX, kratosGrounded)
        : false;

      if (this.dV === 1) {
        if (
          isLegionnaire &&
          this.hopCooldownMs <= 0 &&
          kratosGrounded &&
          floorOpenAboveKratos &&
          rawDistY > 0 &&
          distY <= 44 &&
          absDistX < 66 &&
          this.hasHopDownFloorAhead(distX >= 0 ? 1 : -1, widthTiles, heightTiles)
        ) {
          this.facingRight = distX >= 0;
          this.player.setFlip(!this.facingRight, false);
          this.setState(3);
          return;
        }
        // While walking: evaluate AI every tick
        if (this.config.patrol && patrolOutsideAggro) {
          // Patrol within ±88px (±4 tiles) of spawnX (e.java:6297-6304, 6462-6469)
          const offsetFromSpawn = this.x - this.spawnX;
          if (this.facingRight && offsetFromSpawn >= 88) {
            this.facingRight = false;
            this.player.setFlip(true, false);
          } else if (!this.facingRight && offsetFromSpawn <= -88) {
            this.facingRight = true;
            this.player.setFlip(false, false);
          }
        } else if (outsideAggro) {
          // Return to idle once Kratos leaves aggro range
          this.setState(0);
        } else {
          // Re-face Kratos with TILE_SIZE (22px) hysteresis (e.java L6520-6524)
          if (distX > TILE_SIZE && !this.facingRight) {
            this.facingRight = true;
            this.player.setFlip(false, false);
          } else if (distX < -TILE_SIZE && this.facingRight) {
            this.facingRight = false;
            this.player.setFlip(true, false);
          }

          const withinLeash = Math.abs(this.x - this.spawnX) <= 220;
          const movingAwayFromSpawn =
            (distX > 0 && this.x > this.spawnX + 200) ||
            (distX < 0 && this.x < this.spawnX - 200);
          if (!withinLeash && movingAwayFromSpawn && !this.isBoss) {
            this.setState(0);
            return;
          }

          // In melee attack range: |dx| < meleeRangeX && |dy| < TILE_SIZE (e.java:6490-6533, 6574-6639)
          if (absDistX < meleeRangeX && distY < TILE_SIZE && !obstacleBetween) {
            if (this.attackCooldownMs <= 0) {
              this.facingRight = distX >= 0;
              this.player.setFlip(!this.facingRight, false);
              this.startAttack();
            } else {
              // Attack on cooldown -> stop walking (return to idle)
              this.setState(0);
            }
          }
        }
      } else if (this.dV === 0) {
        // While idle: re-face Kratos (unless patrolling outside aggro)
        if (absDistX > TILE_SIZE && !(this.config.patrol && patrolOutsideAggro)) {
          this.facingRight = distX >= 0;
          this.player.setFlip(!this.facingRight, false);
        }

        const withinLeash = Math.abs(this.x - this.spawnX) <= 220 && Math.abs(kratosX - this.spawnX) <= 240;

        // In melee attack range -> attack (e.java:6490-6533, 6574-6639)
        if (absDistX < meleeRangeX && distY < TILE_SIZE && !obstacleBetween) {
          if (this.attackCooldownMs <= 0) {
            this.facingRight = distX >= 0;
            this.player.setFlip(!this.facingRight, false);
            this.startAttack();
          }
        } else if (
          isLegionnaire &&
          this.hopCooldownMs <= 0 &&
          kratosGrounded &&
          floorOpenAboveKratos &&
          rawDistY > 0 &&
          rawDistY <= 44 &&
          absDistX < 66 &&
          this.hasHopDownFloorAhead(distX >= 0 ? 1 : -1, widthTiles, heightTiles)
        ) {
          this.facingRight = distX >= 0;
          this.player.setFlip(!this.facingRight, false);
          this.setState(3);
        } else if (
          absDistX < 220 &&
          rawDistY >= -44 &&
          rawDistY <= 88 &&
          this.blockedTimerMs <= 0 &&
          (this.isBoss || withinLeash)
        ) {
          // In chase range & path clear -> walk toward Kratos, or jump gap / 1-tile step
          const nextDir: 1 | -1 = distX > 0 ? 1 : -1;
          const ledgeHalfW = Math.min(halfW, 6);
          const wallProbeTx = Math.floor((this.x + nextDir * (halfW + 2)) / TILE_SIZE);
          const ledgeProbeTx = Math.floor((this.x + nextDir * (ledgeHalfW + 2)) / TILE_SIZE);

          const wallOutOfMap = wallProbeTx < 0 || wallProbeTx >= widthTiles;
          const ledgeOutOfMap = ledgeProbeTx < 0 || ledgeProbeTx >= widthTiles;
          const wallWaist = this.levelRenderer.getTileFlags(wallProbeTx, enemyFootTy - 1);
          const wallHead = this.levelRenderer.getTileFlags(wallProbeTx, enemyFootTy - 2);
          const nextGround = this.levelRenderer.getTileFlags(ledgeProbeTx, enemyFootTy);
          const gapWaist = this.levelRenderer.getTileFlags(ledgeProbeTx, enemyFootTy - 1);
          const gapHead = this.levelRenderer.getTileFlags(ledgeProbeTx, enemyFootTy - 2);

          const wallWaistBlocked = (wallWaist & 1) !== 0;
          const wallHeadBlocked = (wallHead & 1) !== 0;
          const waistOrHeadBlocked = wallWaistBlocked || wallHeadBlocked || wallOutOfMap;
          const atLedge = (nextGround & 1) === 0 || ledgeOutOfMap;
          const pathBlocked = waistOrHeadBlocked || atLedge;
          const maxGapTiles = this.config.animBankId === 18432 ? 3 : 1;

          if (!pathBlocked && distY <= 44) {
            this.facingRight = nextDir > 0;
            this.player.setFlip(!this.facingRight, false);
            this.setState(1);
          } else if (
            isLegionnaire &&
            this.hopCooldownMs <= 0 &&
            !atLedge &&
            !wallOutOfMap &&
            wallWaistBlocked &&
            !wallHeadBlocked
          ) {
            this.facingRight = nextDir > 0;
            this.player.setFlip(!this.facingRight, false);
            this.setState(3);
          } else if (
            isLegionnaire &&
            this.hopCooldownMs <= 0 &&
            atLedge &&
            !ledgeOutOfMap &&
            (gapWaist & 1) === 0 &&
            (gapHead & 1) === 0 &&
            this.hasLandingAcrossGap(this.levelRenderer, nextDir, maxGapTiles, this.x)
          ) {
            this.facingRight = nextDir > 0;
            this.player.setFlip(!this.facingRight, false);
            this.setState(3);
          }
        } else if (this.config.patrol && patrolOutsideAggro && this.blockedTimerMs <= 0) {
          // Patrol when outside Kratos aggro range
          this.setState(1);
        }
      }
    }

    // 7. Enemy Attack Hitbox vs Kratos Hurtbox Combat Resolution (e.java lines 7011-7037)
    const isAttacking =
      ((!isLegionnaire && this.dV === 3) ||
      this.dV === 5 ||
      this.dV === 6 ||
      this.dV === 12) &&
      !this.isPhase2Stunned &&
      !this.inQTEHold;

    if (!isCutscene && isAttacking && !this.hasHitThisAttack && onAttackKratos) {
      const boxes = this.player.getActiveBoxes();
      // Attack hitbox has flags === 2 (e.java L7011: eA[10..13] matching box index 2 / flags 2)
      const attackBox = boxes.find((b) => b.flags === 2 && b.width > 0 && b.height > 0);

      const krHalfW = 12;
      const krH = kratosH || 32;
      const krLeft = kratosX - krHalfW;
      const krRight = kratosX + krHalfW;
      const krTop = kratosY - krH;
      const krBottom = kratosY;

      let hit = false;
      if (attackBox) {
        const abLeft = this.x + attackBox.x1;
        const abTop = this.y + attackBox.y1;
        const abRight = abLeft + attackBox.width;
        const abBottom = abTop + attackBox.height;

        if (
          abRight >= krLeft &&
          abLeft <= krRight &&
          abBottom >= krTop &&
          abTop <= krBottom
        ) {
          hit = true;
        }
      } else {
        // Active keyframe + range fallback for banks without flags: 2 box (e.g. Bank 14336 anim 6 / Bank 15360 anim 12)
        const bank = this.player.getBank();
        const anim = bank?.animations[this.player.animIndex];
        const totalFrames = anim?.keyframes.length ?? 1;
        if (
          this.player.keyframeIndex >= Math.floor(totalFrames / 2) &&
          Math.abs(kratosX - this.x) < 48 &&
          Math.abs(kratosY - this.y) < 24
        ) {
          hit = true;
        }
      }

      if (hit) {
        this.hasHitThisAttack = true;
        let dmg = this.config.attackDamage;
        // Heavy attack (state 6) double damage per e.java L7014: var26 <<= 1
        if (this.dV === 6) {
          dmg <<= 1;
        } else if (this.config.isBoss && this.dV === 12) {
          // Boss finisher/special attack per e.java L7022: var26 <<= 2
          dmg <<= 2;
        }
        onAttackKratos(dmg, this.x > kratosX);
      }
    }
  }

  /**
   * Authentic attack state selection matching e.java lines 6308-6312, 6479-6487, 6526-6528, 6611-6615, 6662-6670:
   * - Normal enemies: 75% state 5 (combo attack), 25% state 6 (heavy attack)
   * - Argos Boss (13312): 75% state 3, 25% state 6 or 12
   * - Dead Rider Boss (14336): 75% state 3, 25% state 12
   * - Cerberus Boss (15360): 75% state 3, 25% state 6
   */
  private startAttack(): void {
    this.attackCooldownMs = 1200 + Math.random() * 800;
    this.hasHitThisAttack = false;
    let atkState = 5;

    if (this.slotClass === 3 || this.config.isBoss) {
      if (this.config.isArgos) {
        if (Math.random() < 0.25) {
          atkState = Math.random() < 0.5 ? 12 : 6;
        } else {
          atkState = 3;
        }
      } else if (this.config.isCeryx) {
        atkState = Math.random() < 0.25 ? 12 : 3;
      } else {
        atkState = Math.random() < 0.25 ? 6 : 3;
      }
    } else {
      // Normal enemies: archetype 1 & 2
      atkState = Math.random() < 0.25 ? 6 : 5;
    }

    this.setState(atkState);
  }

  public respawn(): void {
    this.x = this.spawnX;
    this.y = this.spawnY;
    this.hp = this.maxHp;
    this.alive = true;
    this.active = true;
    this.justKilled = false;
    this.hasHitThisAttack = false;
    this.hasWeakenedOnce = false;
    this.ceryxQteWins = 0;
    this.inQTEHold = false;
    this.suppressDeathOrbs = false;
    this.disintegrated = false;
    this.frozenTimerMs = 0;
    this.fallVy = 0;
    this.fallGravityTimerMs = 0;
    this.hopCooldownMs = 0;
    this.arenaBoundsInitialized = false;
    this.arenaMinX = null;
    this.arenaMaxX = null;
    this.applyStoneTint(false);
    this.player.container.setVisible(true);
    this.setContainerDepth(30);
    this.setState(0);
    this.player.setPosition(this.x, this.y);
    this.player.setFlip(!this.facingRight, false);
    this.weakenArrowPlayer.container.setVisible(false);
    this.onDisintegrate?.(this.x, this.y);
    this.onRespawn?.();
  }

  public destroy(): void {
    this.player.destroy();
    this.weakenArrowPlayer.destroy();
  }
}
