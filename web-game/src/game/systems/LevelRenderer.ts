import * as Phaser from "phaser";
import { NATIVE_HEIGHT, NATIVE_WIDTH, TILE_SIZE } from "../constants";
import type { LevelData } from "../types/assets";
import { AssetRegistry } from "./AssetRegistry";
import { CompositeAnimPlayer } from "./CompositeAnimPlayer";
import { SliceLoader } from "./SliceLoader";

export interface CameraTriggerZone {
  x: number;
  y: number;
  aI: boolean;
  aH: boolean;
}

export interface ChestInstance {
  fu: number;
  fv: number;
  fx: number;
  ft: boolean;
  fw: number;
  chestType: number;
  secretBit: number;
  fr: number;
  fs: number;
  player: CompositeAnimPlayer;
}

export interface PlatformInstance {
  fe: number;
  ff: number;
  fg: number;
  fh: number;
  fi: number;
  fj: number;
  fk: number;
  fl: number;
  fm: number;
  fn: boolean;
  fo: boolean;
  player: CompositeAnimPlayer;
}

export interface ContextTriggerInstance {
  cp: number;
  cq: number;
  cr: number;
  cs: number;
  x?: number;
  y?: number;
  flag?: boolean;
}

export interface RopeDoorTriggerInstance {
  dc: number;
  dd: number;
  db: number;
  lengthTiles: number;
}

export interface PushBoxInstance {
  eR: number;
  eS: number;
  eT: number;
  eU: number;
  eV: number;
  eW: number;
  eX: number;
  eY: number;
  eZ: number;
  fa: boolean;
  moveDir?: number;
  player: CompositeAnimPlayer;
}

export interface LeverInstance {
  cC: number;
  cD: number;
  cJ: number;
  cK: number;
  cE: boolean;
  cF: number;
  cG: number;
  cH: boolean;
  cI: number;
  cL: number[];
  player: CompositeAnimPlayer;
}

export interface DoorInstance {
  cQ: number;
  cR: number;
  cO: number;
  cP: number;
  cW: number;
  cY: number;
  cZ: boolean;
  da: boolean;
  cS: number;
  cU: number;
  cT: number;
  cV: number;
  cX: number;
  player: CompositeAnimPlayer;
}

export interface SoulBarrierInstance {
  x: number;
  y: number;
  tx: number;
  ty: number;
  widthTiles: number;
  heightTiles: number;
  doorType: number;      // di in e.java (inst.trigger_type)
  killsRequired: number; // dk in e.java (inst.param)
  currentKills: number;  // dj in e.java
  unlocked: boolean;
}

export interface BreakableInstance {
  x: number;
  y: number;
  animIndex: number;
  width: number;
  height: number;
  broken: boolean;
  rewardGiven: boolean;
  player: CompositeAnimPlayer;
}

export interface RootMotionPropInstance {
  groupType: number;
  animBankId: number;
  animIndex: number;
  x: number;
  y: number;
  originX: number;
  originY: number;
  width: number;
  height: number;
  flag?: boolean;
  dw?: number;
  triggerBox?: { x: number; y: number; w: number; h: number };
  player: CompositeAnimPlayer;
}

const PROP_GROUP_RANK: Record<number, number> = {
  36: 0,
  33: 1,
  21: 2,
  34: 3,
  32: 4,
  35: 5,
  27: 6,
  7: 7,
  4: 8,
};

/**
 * Layered Level Renderer & Collision World implementing the exact pipeline of `b.java` (`iT`)
 * and `e.java` (`a(byte[], boolean)`, `q()`, `h(int, int)`, `b(int, int, int)`, `c(int, int, int)`).
 */
export class LevelRenderer {
  private scene: Phaser.Scene;
  public level!: LevelData;

  public tilemapLayer!: Phaser.GameObjects.Container;
  public bgStampsLayer!: Phaser.GameObjects.Container;
  public ropeLayer!: Phaser.GameObjects.Container;
  public propsLayer!: Phaser.GameObjects.Container;
  public fgPropsLayer!: Phaser.GameObjects.Container;
  public entitiesLayer!: Phaser.GameObjects.Container;
  public fgStampsLayer!: Phaser.GameObjects.Container;
  public topFxLayer!: Phaser.GameObjects.Container;
  public debugGridGraphics!: Phaser.GameObjects.Graphics;

  public animatedProps: CompositeAnimPlayer[] = [];
  private interactiveManagedPlayers: Set<CompositeAnimPlayer> = new Set();
  public collisionGrid: Uint16Array = new Uint16Array(0);
  public renderedStampsCount: number = 0;
  public totalStampPartsCount: number = 0;
  public visibleStampPartsCount: number = 0;
  public renderedEntitiesCount: number = 0;

  private tileItems: { img: Phaser.GameObjects.Image; x: number; y: number; w: number; h: number }[] = [];
  private stampItems: { img: Phaser.GameObjects.Image; x: number; y: number; w: number; h: number }[] = [];

  // Structured runtime level object tables matching e.java
  public cameraTriggers: CameraTriggerZone[] = []; // Group 3 (aF, aG, aI, aH)
  public chests: ChestInstance[] = []; // Group 4 (fu, fv, fx, ft, fw, fr, fs)
  public scriptedAnimsA: number[] = []; // Group 6 (aZ[40])
  public scriptedAnimsB: number[] = []; // Group 6 (ba[40])
  public platforms: PlatformInstance[] = []; // Group 7 (fe..fo)
  public contextTriggers: ContextTriggerInstance[] = []; // Group 8 (cp, cq, cr, cs)
  public ropeDoorTriggers: RopeDoorTriggerInstance[] = []; // Group 9 (dc, dd, db)
  public pushBoxes: PushBoxInstance[] = []; // Group 27 (eR..fa)
  public levers: LeverInstance[] = []; // Group 34 (cC..cL)
  public doors: DoorInstance[] = []; // Group 35 (cQ..da)
  public soulBarriers: SoulBarrierInstance[] = []; // Group 28 (de, df, dg, dh, di, dj, dk)
  public breakables: BreakableInstance[] = []; // Group 21 (dm, dp, dq, ds, dr)
  public rootMotionProps: RootMotionPropInstance[] = []; // Groups 17, 32, 33, 36

  // Lever-triggered door state (`hS`, `hT` in e.java)
  public pendingLeverDoorTriggerIdx: number = -1;
  public pendingLeverAnimIdx: number = -1;

  // Camera focus callback when a lever opens a door with `da == true` (`x(int)` in e.java lines 7681-7697)
  public onDoorCameraFocus?: (focusX: number, focusY: number) => void;

  // Reward callbacks and attack hitboxes for interactive containers and destructible walls
  public onSpawnOrbs?: (type: number, x: number, y: number, amount: number) => void;
  public onSecretChestOpened?: (kind: "gorgon_eye" | "phoenix_feather", x: number, y: number) => void;
  public attackHitboxes?: Array<{ x: number; y: number; w: number; h: number }>;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  public loadLevel(level: LevelData, secretChestsBitmask: number = 0): void {
    this.buildLevel(level, secretChestsBitmask);
  }

  public buildLevel(level: LevelData, secretChestsBitmask: number = 0): void {
    this.clear();
    this.level = level;

    this.tilemapLayer = this.scene.add.container(0, 0).setDepth(10);
    this.bgStampsLayer = this.scene.add.container(0, 0).setDepth(15);
    this.ropeLayer = this.scene.add.container(0, 0).setDepth(34);
    this.propsLayer = this.scene.add.container(0, 0).setDepth(25);
    this.entitiesLayer = this.scene.add.container(0, 0).setDepth(30);
    this.fgPropsLayer = this.scene.add.container(0, 0).setDepth(54);
    this.fgStampsLayer = this.scene.add.container(0, 0).setDepth(55);
    this.topFxLayer = this.scene.add.container(0, 0).setDepth(50);
    this.debugGridGraphics = this.scene.add.graphics().setDepth(56);

    this.buildBaseTilemap();
    this.buildCollisionGridAndObjects(secretChestsBitmask);
  }

  public syncOpenedSecretChests(secretChestsBitmask: number): void {
    for (const chest of this.chests) {
      if (chest.chestType !== 3 || chest.secretBit === 0) continue;
      if ((secretChestsBitmask & chest.secretBit) !== 0) {
        chest.ft = true;
        chest.fw = 0;
        chest.fx = chest.chestType + 8;
        chest.player.setAnimation(chest.fx);
        chest.player.update(2000);
      }
    }
  }

  private buildBaseTilemap(): void {
    const registry = AssetRegistry.get();
    const { width_tiles, height_tiles } = this.level.dimensions;
    const palVar = this.level.palette_variant;
    const tilesetKey = registry.getTextureKey(2058, palVar);

    for (let ty = 0; ty < height_tiles; ty++) {
      const row = this.level.visual_tile_grid[ty];
      if (!row) continue;
      for (let tx = 0; tx < width_tiles; tx++) {
        const tileIdx = row[tx] & 0x7f;
        const frameName = registry.getTileFrameName(tileIdx);
        const img = this.scene.add.image(tx * TILE_SIZE, ty * TILE_SIZE, tilesetKey, frameName);
        img.setOrigin(0, 0);
        this.tilemapLayer.add(img);
        this.tileItems.push({
          img,
          x: tx * TILE_SIZE,
          y: ty * TILE_SIZE,
          w: TILE_SIZE,
          h: TILE_SIZE,
        });
      }
    }
  }

  /**
   * Exact port of `e.h(int var1, int var2)` (`e.java` lines 3668-3672):
   * Returns 16-bit collision flags at tile `(tx, ty)`, or `65` (`1 | 64`, solid + hazard) if out of bounds.
   */
  public getTileFlags(tx: number, ty: number): number {
    if (!this.level) return 65;
    const { width_tiles, height_tiles } = this.level.dimensions;
    if (tx < 0 || ty < 0 || tx >= width_tiles || ty >= height_tiles) {
      return 65;
    }
    return this.collisionGrid[ty * width_tiles + tx];
  }

  /**
   * Exact port of `e.b(int var1, int var2, int var3)` (`e.java` lines 3674-3680).
   */
  public setTileFlag(tx: number, ty: number, flag: number): void {
    const { width_tiles, height_tiles } = this.level.dimensions;
    if (tx < 0 || ty < 0 || tx >= width_tiles || ty >= height_tiles) return;
    this.collisionGrid[ty * width_tiles + tx] |= flag;
  }

  /**
   * Exact port of `e.c(int var1, int var2, int var3)` (`e.java` lines 3682-3688).
   */
  public clearTileFlag(tx: number, ty: number, flag: number): void {
    const { width_tiles, height_tiles } = this.level.dimensions;
    if (tx < 0 || ty < 0 || tx >= width_tiles || ty >= height_tiles) return;
    this.collisionGrid[ty * width_tiles + tx] &= ~flag;
  }

  /**
   * Exact port of `e.e(int var1, int var2)` (`e.java` lines 3700-3707):
   * Clears trigger flag `128` in a 3x3 tile neighborhood around `(tx, ty)`.
   */
  public clearTriggerFlagsAround(tx: number, ty: number): void {
    for (let dx = -1; dx < 2; dx++) {
      for (let dy = -1; dy < 2; dy++) {
        this.clearTileFlag(tx + dx, ty + dy, 128);
      }
    }
  }

  /**
   * Returns matching active Group 8 context trigger at tile coordinate `(gx, gy)`
   * where `(trig.x >> 4) === gx && (trig.y >> 4) === gy` (or `cp === gx && cq === gy`)
   * that is not marked triggered (`!trig.flag`) and has tile flag 128 active.
   */
  public getContextTriggerAtTile(gx: number, gy: number): ContextTriggerInstance | undefined {
    for (let i = this.contextTriggers.length - 1; i >= 0; i--) {
      const trig = this.contextTriggers[i];
      if (trig.flag) continue;
      const tx = trig.cp ?? (trig.x !== undefined ? Math.floor(trig.x / TILE_SIZE) : -1);
      const ty = trig.cq ?? (trig.y !== undefined ? Math.floor(trig.y / TILE_SIZE) : -1);
      if (tx === gx && ty === gy) {
        if ((this.getTileFlags(gx, gy) & 128) !== 0) {
          return trig;
        }
      }
    }
    return undefined;
  }

  /**
   * Clears tile flag 128 on all tiles covered by Group 8 triggers with `trig.cr === cr`
   * and marks matching triggers as triggered (`flag = true`).
   */
  public clearContextTriggerById(cr: number): void {
    for (const trig of this.contextTriggers) {
      if (trig.cr === cr) {
        trig.flag = true;
        const tx = trig.cp ?? (trig.x !== undefined ? Math.floor(trig.x / TILE_SIZE) : 0);
        const ty = trig.cq ?? (trig.y !== undefined ? Math.floor(trig.y / TILE_SIZE) : 0);
        this.clearTileFlag(tx, ty, 128);
      }
    }
  }

  /**
   * Exact port of `e.a(int x1, int y1, int w1, int h1, int x2, int y2, int w2, int h2)` (`e.java` lines 3654-3656).
   */
  public static rectsOverlap(
    x1: number,
    y1: number,
    w1: number,
    h1: number,
    x2: number,
    y2: number,
    w2: number,
    h2: number
  ): boolean {
    return x1 + w1 >= x2 && y1 + h1 >= y2 && x2 + w2 >= x1 && y2 + h2 >= y1;
  }

  /**
   * Reconstructs static stamps (`Group 23` in `q()`), interactive props, enemy spawn previews,
   * and the 16-bit tile collision grid (`jb[]`) from `level.object_groups`.
   */
  private buildCollisionGridAndObjects(secretChestsBitmask: number = 0): void {
    const registry = AssetRegistry.get();
    const { width_tiles, height_tiles } = this.level.dimensions;
    const palVar = this.level.palette_variant;

    this.collisionGrid = new Uint16Array(width_tiles * height_tiles);
    const solidFlags = this.level.unique_tile_solid_flags;
    if (solidFlags) {
      // Note: In e.java lines 2652-2658, unique_tile_solid_flags is per unique visual tile or grid cell.
      // Let's check length: if length == width_tiles * height_tiles, apply directly; otherwise map via visual_tile_grid.
      if (solidFlags.length === width_tiles * height_tiles) {
        for (let i = 0; i < solidFlags.length; i++) {
          if (solidFlags[i]) this.collisionGrid[i] |= 1;
        }
      } else {
        for (let ty = 0; ty < height_tiles; ty++) {
          const row = this.level.visual_tile_grid[ty];
          if (!row) continue;
          for (let tx = 0; tx < width_tiles; tx++) {
            const tileIdx = row[tx] & 0x7f;
            if (solidFlags[tileIdx]) {
              this.collisionGrid[ty * width_tiles + tx] |= 1;
            }
          }
        }
      }
    }

    this.renderedStampsCount = 0;
    this.renderedEntitiesCount = 0;

    for (const group of this.level.object_groups) {
      const gType = group.group_type;

      // Group 3: Camera Pan Trigger Zones (e.java lines 2694-2704)
      if (gType === 3) {
        for (const inst of group.instances) {
          this.cameraTriggers.push({
            x: inst.x,
            y: inst.y,
            aI: Boolean((inst as any).aI ?? inst.flag0),
            aH: Boolean((inst as any).aH ?? inst.flag1),
          });
        }
      }

      // Group 23: Static Background & Foreground Environment Stamps (3073 anim / 3076 slice)
      else if (gType === 23) {
        const stampBank = registry.animBanks.get(3073);
        const stampSliceTable = registry.slices.get(3076);
        if (!stampBank || !stampSliceTable) continue;
        const stampTexKey = registry.getTextureKey(stampSliceTable.image_res_id, palVar);

        const renderStamp = (
          animIndex: number,
          x: number,
          y: number,
          targetContainer: Phaser.GameObjects.Container
        ): void => {
          const seq = stampBank.animations[animIndex];
          if (!seq || seq.keyframes.length === 0) return;
          const cf = stampBank.composite_frames[seq.keyframes[0].comp_frame_index];
          if (!cf) return;

          for (const part of cf.parts) {
            const slice = stampSliceTable.slices[part.slice_index];
            if (!slice || slice.w <= 0 || slice.h <= 0) continue;
            const flipFlags = part.flip_flags & 3;
            const partX = ((flipFlags & 2) === 0 ? 1 : -1) * part.offset_x;
            const partY = ((flipFlags & 1) === 0 ? 1 : -1) * part.offset_y;
            const placement = SliceLoader.computePlacement(
              slice,
              x + partX,
              y + partY,
              flipFlags
            );
            const img = this.scene.add.image(
              placement.drawX,
              placement.drawY,
              stampTexKey,
              registry.getSliceFrameName(3076, part.slice_index)
            );
            img.setOrigin(0, 0);
            img.setFlip(placement.flipX, placement.flipY);
            targetContainer.add(img);
            this.renderedStampsCount++;
            this.stampItems.push({
              img,
              x: placement.drawX,
              y: placement.drawY,
              w: slice.w,
              h: slice.h,
            });
          }
        };

        // Sort by z_layer 0..7 in forward stream order as in e.q() lines 3545-3556 + a.a(short[], ...) lines 1058-1076
        for (let zLayer = 0; zLayer <= 7; zLayer++) {
          for (let i = 0; i < group.instances.length; i++) {
            const inst = group.instances[i];
            if (inst.z_layer !== zLayer) continue;

            const isCeilingRopeStamp =
              inst.stamp_anim_index === 29 ||
              inst.stamp_anim_index === 14 ||
              inst.stamp_anim_index === 39;
            const isChapter2PillarRailing =
              this.level.res_id === 19456 &&
              inst.stamp_anim_index === 23 &&
              inst.y === 264 &&
              (inst.x === 1848 || inst.x === 1892);
            const targetContainer = isCeilingRopeStamp
              ? this.ropeLayer
              : isChapter2PillarRailing
                ? this.fgStampsLayer
                : this.bgStampsLayer;
            renderStamp(inst.stamp_anim_index, inst.x, inst.y, targetContainer);
          }
        }

        // Bridge the 22px gap across the front of Chapter 2 grey pillar (Group 17 [0]) at tx = 85, ty = 12
        if (this.level.res_id === 19456) {
          renderStamp(23, 1870, 264, this.fgStampsLayer);
        }
        this.totalStampPartsCount = this.stampItems.length;
        this.visibleStampPartsCount = this.stampItems.length;
      }

      // Group 4: Chests (5120 anim / 5123 slice, e.java lines 2705-2744)
      else if (gType === 4) {
        const chapterIdx = Math.max(0, this.level.chapter_index ?? 0);
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const chestType = inst.chest_type;
          let fx = chestType;
          let fw = inst.param ?? inst.orb_amount ?? 150;
          if (chestType === 3) {
            fw = fw > 0 ? -1 : -2;
          }
          let ft = false;
          const secretBit =
            chestType === 3
              ? fw === -1
                ? 1 << chapterIdx
                : 1 << (chapterIdx + 10)
              : 0;
          if (secretBit !== 0 && (secretChestsBitmask & secretBit) !== 0) {
            ft = true;
            fw = 0;
            fx = chestType + 8;
          }
          const player = this.spawnPropAnim(5120, fx, inst.x, inst.y, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          if (ft) {
            player.update(2000);
          }
          const bounds = player.getFrameBounds(0, 0, 0);
          this.chests.push({
            fu: inst.x,
            fv: inst.y,
            fx,
            ft,
            fw,
            chestType,
            secretBit,
            fr: bounds.width || 24,
            fs: bounds.height || 24,
            player,
          });
        }
      }

      // Group 6: Scripted Animation & Timer Tables (e.java lines 2766-2775)
      else if (gType === 6) {
        if (group.instances.length > 0) {
          const inst = group.instances[0];
          this.scriptedAnimsA = Array.isArray(inst.aZ) ? [...inst.aZ] : [];
          this.scriptedAnimsB = Array.isArray(inst.ba) ? [...inst.ba] : [];
        }
      }

      // Group 7: Moving / Crumbling Platforms & Balance Beams (2048 anim / 2051 slice, e.java lines 2776-2818)
      else if (gType === 7) {
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const fe = inst.anim_index;
          const fn = Boolean((inst as any).fn ?? inst.flag0);
          const fo = Boolean((inst as any).fo ?? inst.flag1);
          const player = this.spawnPropAnim(2048, fe, inst.x, inst.y, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          const bounds = player.getFrameBounds(0, 0, 0);
          const fj = bounds.width;
          const fk = bounds.height;
          const fl = Math.floor(fj / TILE_SIZE);
          const fm = Math.floor(fk / TILE_SIZE);
          const ff = Math.floor(inst.x / TILE_SIZE);
          const fg = Math.floor(inst.y / TILE_SIZE);

          if (player.update(1)) {
            for (let dx = 0; dx < fl; dx++) {
              for (let dy = 1; dy <= fm; dy++) {
                this.setTileFlag(ff + dx, fg - dy, 1);
              }
            }

            this.platforms.push({
              fe,
              ff,
              fg,
              fh: inst.x,
              fi: inst.y,
              fj,
              fk,
              fl,
              fm,
              fn,
              fo,
              player,
            });
          }
        }
      }

      // Group 17: Interactive / Breakable Props (3072 anim / 3075 slice; drawn in reverse via e.k(Graphics), e.java:2487-2500)
      else if (gType === 17) {
        for (let i = group.instances.length - 1; i >= 0; i--) {
          const inst = group.instances[i];
          const player = this.spawnPropAnim(3072, inst.anim_index, inst.x, inst.y, false, palVar, true);
          this.interactiveManagedPlayers.add(player);
          const bounds = player.getFrameBounds(0, 0, 0);
          this.rootMotionProps.push({
            groupType: 17,
            animBankId: 3072,
            animIndex: inst.anim_index,
            x: inst.x,
            y: inst.y,
            originX: inst.x,
            originY: inst.y,
            width: bounds.width,
            height: bounds.height,
            player,
          });
        }
      }

      // Group 21: Breakable Containers / Pots / Urns (5121 anim / 5124 slice, e.java lines 3017-3031)
      else if (gType === 21) {
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const animIndex = inst.anim_index ?? 0;
          const player = this.spawnPropAnim(5121, animIndex, inst.x, inst.y, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          const bounds = player.getFrameBounds(0, 0, 0);
          this.breakables.push({
            x: inst.x,
            y: inst.y,
            animIndex,
            width: Math.max(16, bounds.width || 20),
            height: Math.max(16, bounds.height || 24),
            broken: false,
            rewardGiven: false,
            player,
          });
        }
      }

      // Group 27: Pushable Boxes / Statues (6144 anim / 6146 slice, e.java lines 3102-3144)
      else if (gType === 27) {
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const eR = inst.anim_index;
          const fa = Boolean(inst.climbable);
          const player = this.spawnPropAnim(6144, eR, inst.x, inst.y, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          const bounds = player.getFrameBounds(0, 0, 0);
          const eW = bounds.width;
          const eX = bounds.height;
          const eY = Math.floor(eW / TILE_SIZE);
          const eZ = Math.floor(eX / TILE_SIZE);
          const eU = Math.floor(inst.x / TILE_SIZE);
          const eV = Math.floor(inst.y / TILE_SIZE);

          for (let dx = 0; dx < eY; dx++) {
            for (let dy = 1; dy <= eZ; dy++) {
              this.setTileFlag(eU + dx, eV - dy, 1 | 512);
              if (fa) {
                this.setTileFlag(eU + dx, eV - dy, 8);
              }
            }
          }
          this.setTileFlag(eU, eV, 1);

          this.pushBoxes.push({
            eR,
            eS: inst.x,
            eT: inst.y,
            eU,
            eV,
            eW,
            eX,
            eY,
            eZ,
            fa,
            player,
          });
        }
      }

      // Group 32: Magic / Environmental FX (5122 anim / 5125 slice, e.java lines 3209-3225)
      else if (gType === 32) {
        const bank5122 = registry.animBanks.get(5122);
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const player = this.spawnPropAnim(5122, inst.anim_index, inst.x, inst.y, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          const bounds = player.getFrameBounds(0, 0, 0);
          let triggerBox: { x: number; y: number; w: number; h: number } | undefined;
          const seq = bank5122?.animations[inst.anim_index];
          const kf0 = seq?.keyframes?.[0];
          const cf = kf0 ? bank5122?.composite_frames?.[kf0.comp_frame_index] : undefined;
          const box = cf?.boxes?.[0];
          if (box && box.width > 0 && box.height > 0) {
            triggerBox = {
              x: inst.x + box.x1,
              y: inst.y + box.y1,
              w: box.width,
              h: box.height,
            };
          }
          this.rootMotionProps.push({
            groupType: 32,
            animBankId: 5122,
            animIndex: inst.anim_index,
            x: inst.x,
            y: inst.y,
            originX: inst.x,
            originY: inst.y,
            width: bounds.width,
            height: bounds.height,
            flag: Boolean((inst as any).bZ ?? inst.flag),
            triggerBox,
            player,
          });
        }
      }

      // Group 33: Pendulums / Traps (6145 anim / 6147 slice, e.java lines 3226-3244)
      else if (gType === 33) {
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const player = this.spawnPropAnim(6145, inst.anim_index, inst.x, inst.y, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          const phaseMs = (inst as any).phase_ms ?? inst.phase_offset_ms ?? 0;
          if (phaseMs > 0) {
            player.update(phaseMs);
            player.consumeRootMotion();
          }
          const bounds = player.getFrameBounds(0, 0, 0);
          this.rootMotionProps.push({
            groupType: 33,
            animBankId: 6145,
            animIndex: inst.anim_index,
            x: inst.x,
            y: inst.y,
            originX: inst.x,
            originY: inst.y,
            width: bounds.width,
            height: bounds.height,
            dw: (inst as any).dw ?? 5,
            player,
          });
        }
      }

      // Group 34: Levers / Switches (2050 anim / 2053 slice, e.java lines 3246-3278)
      else if (gType === 34) {
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const cJ = Math.floor(inst.x / TILE_SIZE);
          const cK = Math.floor(inst.y / TILE_SIZE);
          const cC = cJ * TILE_SIZE;
          const cD = cK * TILE_SIZE;
          const cE = Boolean(inst.cE);
          const cI = cE ? 4 : 0;
          const player = this.spawnPropAnim(2050, cI, cC, cD, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          const bounds = player.getFrameBounds(0, 0, 0);
          this.levers.push({
            cC,
            cD,
            cJ,
            cK,
            cE,
            cF: bounds.width,
            cG: bounds.height,
            cH: false,
            cI,
            cL: Array.isArray(inst.targets) ? [...inst.targets] : [0, 0, 0, 0],
            player,
          });
        }
      }

      // Group 35: Doors / Gates / Bridges (2049 anim / 2052 slice, e.java lines 3280-3325)
      else if (gType === 35) {
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const cO = Math.floor(inst.x / TILE_SIZE);
          const cP = Math.floor(inst.y / TILE_SIZE);
          const cW = inst.door_type;
          const cY = inst.cY;
          const cZ = Boolean(inst.start_open);
          const da = Boolean(inst.da);

          // Measure closed/base bounds from sequence `(cY << 2) + 0` as in e.java line 3304-3310
          const player = this.spawnPropAnim(2049, (cY << 2) + 0, inst.x, inst.y, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          const bounds = player.getFrameBounds(0, 0, 0);
          const cT = bounds.width;
          const cV = bounds.height;
          const cS = Math.max(1, Math.floor(cT / TILE_SIZE));
          const cU = Math.max(1, Math.floor(cV / TILE_SIZE));

          const cX = (cY << 2) + 2 - (cZ ? 2 : 0);
          player.setAnimation(cX);

          for (let dy = 0; dy < cU; dy++) {
            for (let dx = 0; dx < cS; dx++) {
              if (cZ) {
                this.clearTileFlag(cO + dx, cP - dy, 1);
              } else {
                this.setTileFlag(cO + dx, cP - dy, 1);
              }
            }
          }

          this.doors.push({
            cQ: inst.x,
            cR: inst.y,
            cO,
            cP,
            cW,
            cY,
            cZ,
            da,
            cS,
            cU,
            cT,
            cV,
            cX,
            player,
          });
        }
      }

      // Group 36: Animated Torches / Background Props (3074 anim / 3077 slice, e.java lines 3326-3338)
      else if (gType === 36) {
        for (let i = 0; i < group.instances.length; i++) {
          const inst = group.instances[i];
          const propDepth = PROP_GROUP_RANK[gType] * 1000 + (group.instances.length - 1 - i);
          const player = this.spawnPropAnim(3074, inst.anim_index, inst.x, inst.y, false, palVar, false, propDepth);
          this.interactiveManagedPlayers.add(player);
          const bounds = player.getFrameBounds(0, 0, 0);
          this.rootMotionProps.push({
            groupType: 36,
            animBankId: 3074,
            animIndex: inst.anim_index,
            x: inst.x,
            y: inst.y,
            originX: inst.x,
            originY: inst.y,
            width: bounds.width,
            height: bounds.height,
            player,
          });
        }
      }


      // Tile Collision Flag Brushes (Groups 0, 5, 8, 9, 10, 14, 18, 22, 25, 28, 29, 30, 31)
      else if (gType === 0 || gType === 10 || gType === 18 || gType === 29) {
        for (const inst of group.instances) {
          const tx = Math.floor(inst.x / TILE_SIZE);
          const ty = Math.floor(inst.y / TILE_SIZE);
          for (let k = 0; k <= inst.length_tiles; k++) {
            this.setTileFlag(tx + k, ty, inst.flag);
          }
        }
      } else if (gType === 5) {
        for (const inst of group.instances) {
          const tx = Math.floor(inst.x / TILE_SIZE);
          const ty = Math.floor(inst.y / TILE_SIZE);
          for (let k = 0; k <= inst.length_tiles; k++) {
            this.setTileFlag(tx, ty + k, inst.flag);
          }
        }
      } else if (gType === 9) {
        for (const inst of group.instances) {
          const tx = Math.floor(inst.x / TILE_SIZE);
          const ty = Math.floor(inst.y / TILE_SIZE);
          this.ropeDoorTriggers.push({
            dc: tx,
            dd: ty,
            db: (inst as any).db ?? inst.param3 ?? 0,
            lengthTiles: inst.length_tiles,
          });
          for (let k = 0; k <= inst.length_tiles; k++) {
            this.setTileFlag(tx, ty + k, inst.flag);
          }
        }
      } else if (gType === 8) {
        for (const inst of group.instances) {
          const cp = Math.floor(inst.x / TILE_SIZE);
          const cq = Math.floor(inst.y / TILE_SIZE);
          this.setTileFlag(cp, cq, 128);
          this.contextTriggers.push({
            cp,
            cq,
            cr: (inst as any).cr ?? inst.string_id ?? 0,
            cs: (inst as any).cs ?? inst.count ?? 0,
            x: inst.x,
            y: inst.y,
            flag: false,
          });
        }
      } else if (gType === 25 || gType === 30 || gType === 31) {
        for (const inst of group.instances) {
          this.setTileFlag(Math.floor(inst.x / TILE_SIZE), Math.floor(inst.y / TILE_SIZE), inst.flag);
        }
      } else if (gType === 14) {
        for (const inst of group.instances) {
          const tx = Math.floor(inst.x / TILE_SIZE);
          const ty = Math.floor(inst.y / TILE_SIZE);
          for (let k = 0; k < inst.barrier_height_tiles; k++) {
            this.setTileFlag(tx, ty + k, 4);
          }
        }
      } else if (gType === 22) {
        for (const inst of group.instances) {
          const tx = Math.floor(inst.x / TILE_SIZE);
          const ty = Math.floor(inst.y / TILE_SIZE);
          if (!inst.flag) continue;
          for (let k = 0; k <= inst.up_tiles; k++) this.setTileFlag(tx, ty - k, 1);
          for (let k = 0; k <= inst.down_tiles; k++) this.setTileFlag(tx, ty + k, 1);
          for (let k = 0; k <= inst.left_tiles; k++) this.setTileFlag(tx - k, ty, 1);
          for (let k = 0; k <= inst.right_tiles; k++) this.setTileFlag(tx + k, ty, 1);
        }
      } else if (gType === 28) {
        for (const inst of group.instances) {
          const tx = Math.floor(inst.x / TILE_SIZE);
          const ty = Math.floor(inst.y / TILE_SIZE);
          for (let dx = 0; dx <= inst.width_tiles; dx++) {
            for (let dy = 0; dy <= inst.height_tiles; dy++) {
              this.setTileFlag(tx + dx, ty + dy, 32);
            }
          }
          this.soulBarriers.push({
            x: inst.x,
            y: inst.y,
            tx,
            ty,
            widthTiles: inst.width_tiles,
            heightTiles: inst.height_tiles,
            doorType: inst.trigger_type,
            killsRequired: inst.param ?? 1,
            currentKills: 0,
            unlocked: false,
          });
        }
      }
    }

    this.propsLayer.sort("depth");
  }

  private spawnPropAnim(
    animBankId: number,
    animIndex: number,
    x: number,
    y: number,
    flipX: boolean,
    paletteVariant: number,
    foreground: boolean = false,
    propDepth?: number
  ): CompositeAnimPlayer {
    const player = new CompositeAnimPlayer(this.scene, animBankId, paletteVariant, animIndex);
    player.setPosition(x, y);
    player.setFlip(flipX, false);
    if (propDepth !== undefined) {
      player.container.setDepth(propDepth);
    }
    if (foreground) {
      this.fgPropsLayer.add(player.container);
    } else {
      this.propsLayer.add(player.container);
    }
    this.animatedProps.push(player);
    this.renderedEntitiesCount++;
    return player;
  }

  /**
   * Exact port of `e.x(int var1)` (`e.java` lines 7681-7697):
   * Toggles all Group 35 doors whose `cW` (`door_type`) matches any non-zero target in `lever.cL[0..3]`.
   */
  public triggerLeverTargets(leverIdx: number): void {
    const lever = this.levers[leverIdx];
    if (!lever) return;
    for (let i = 0; i < 4; i++) {
      const targetType = lever.cL[i];
      if (!targetType) continue;
      for (const door of this.doors) {
        if (door.cW === targetType) {
          door.cZ = !door.cZ;
          if (door.da && this.onDoorCameraFocus) {
            this.onDoorCameraFocus(door.cQ, door.cR);
          }
        }
      }
    }
  }

  /**
   * Exact port of `e.a(int var0, int var1, int var2, int var3, int var4, int var5)` (`e.java` lines 7758-7760):
   * Strict interior check inside a SoulBarrierInstance rectangle.
   */
  public isTileInsideSoulBarrier(tx: number, ty: number, barrier: SoulBarrierInstance): boolean {
    return (
      tx > barrier.tx &&
      tx < barrier.tx + barrier.widthTiles &&
      ty > barrier.ty &&
      ty < barrier.ty + barrier.heightTiles
    );
  }

  public findSoulBarrierAtTile(tx: number, ty: number): SoulBarrierInstance | null {
    for (const barrier of this.soulBarriers) {
      if (this.isTileInsideSoulBarrier(tx, ty, barrier)) {
        return barrier;
      }
    }
    return null;
  }

  /**
   * Exact port of `e.w(int)` (`e.java` lines 7647-7679):
   * Increments kill counter for the single SoulBarrierInstance strictly encompassing the enemy's coordinates.
   * When required kills are reached, unlocks the barrier, clears flag 32, and opens corresponding Group 35 gates.
   */
  public onEnemyKilled(
    spawnX: number,
    spawnY: number,
    curX?: number,
    curY?: number
  ): SoulBarrierInstance | null {
    const spawnTx = Math.floor(spawnX / TILE_SIZE);
    const spawnTy = Math.floor(spawnY / TILE_SIZE);

    let barrier = this.findSoulBarrierAtTile(spawnTx, spawnTy);
    if (barrier === null && curX !== undefined && curY !== undefined) {
      barrier = this.findSoulBarrierAtTile(
        Math.floor(curX / TILE_SIZE),
        Math.floor(curY / TILE_SIZE)
      );
    }

    if (barrier && !barrier.unlocked) {
      barrier.currentKills++;
      if (barrier.currentKills >= barrier.killsRequired) {
        barrier.unlocked = true;

        for (let dx = 0; dx <= barrier.widthTiles; dx++) {
          for (let dy = 0; dy <= barrier.heightTiles; dy++) {
            this.clearTileFlag(barrier.tx + dx, barrier.ty + dy, 32);
          }
        }

        for (const door of this.doors) {
          if (door.cW === barrier.doorType) {
            door.cZ = !door.cZ;
            door.player.container.setVisible(true);
            if (door.da && this.onDoorCameraFocus) {
              this.onDoorCameraFocus(door.cQ, door.cR);
            }
          }
        }

        return barrier;
      }
    }

    return null;
  }

  /**
   * Updates all interactive level objects (`L()`, `N()`, `O()`, `P()`, `Q()`, `R()`, `S()`, `T()`, `U()`, `k()`)
   * in `e.java` lines 5828-6228.
   */
  public updateInteractiveObjects(
    dtMs: number,
    kratosX: number,
    kratosY: number,
    kratosW: number,
    kratosH: number,
    kratosGrounded: boolean,
    kratosFacingRight: boolean,
    kratosStateId: number,
    onSpawnOrbs?: (type: number, x: number, y: number, amount: number) => void,
    attackHitboxes?: Array<{ x: number; y: number; w: number; h: number }>
  ): void {
    const spawnCb = onSpawnOrbs ?? this.onSpawnOrbs;
    const hitboxes = attackHitboxes ?? this.attackHitboxes;

    // 1. Chests (`L()` lines 5828-5857)
    for (const chest of this.chests) {
      if (chest.fx >= 0) {
        const playing = chest.player.update(dtMs);
        if (!playing && chest.fw !== 0 && chest.fx < 8 && chest.fx >= 4) {
          chest.fx += 4;
          chest.player.setAnimation(chest.fx);
          const orbType = chest.fx - 8;
          const spawnX = chest.fu + (chest.fr >> 1);
          const spawnY = chest.fv - chest.fs - 10;
          if (chest.fw === -1) {
            this.onSecretChestOpened?.("gorgon_eye", spawnX, spawnY);
          } else if (chest.fw === -2) {
            this.onSecretChestOpened?.("phoenix_feather", spawnX, spawnY);
          } else if (chest.fw > 0 && spawnCb) {
            spawnCb(orbType, spawnX, spawnY, chest.fw);
          }
          chest.fw = 0;
        }
      }
    }

    // 2. Root-motion animated props (`N()`, `O()`, `P()`, `k()`)
    for (const prop of this.rootMotionProps) {
      if (prop.groupType === 32) {
        if (prop.animIndex < 0) continue;
        const playing = prop.player.update(dtMs);
        if ((!playing || prop.player.finished) && prop.flag) {
          prop.animIndex = -1;
          prop.player.container.setVisible(false);
          continue;
        }
        if (
          (prop.animIndex & 1) === 0 &&
          prop.triggerBox &&
          LevelRenderer.rectsOverlap(
            prop.triggerBox.x,
            prop.triggerBox.y,
            prop.triggerBox.w,
            prop.triggerBox.h,
            kratosX - (kratosW >> 1),
            kratosY - kratosH,
            kratosW,
            kratosH
          )
        ) {
          prop.animIndex += 1;
          prop.player.setAnimation(prop.animIndex);
        }
        const rm = prop.player.consumeRootMotion();
        if (rm.dx !== 0 || rm.dy !== 0) {
          prop.x += rm.dx;
          prop.y += rm.dy;
          prop.player.setPosition(prop.x, prop.y);
        }
        continue;
      }

      const playing = prop.player.update(dtMs);
      const rm = prop.player.consumeRootMotion();
      if (rm.dx !== 0 || rm.dy !== 0) {
        prop.x += rm.dx;
        prop.y += rm.dy;
        prop.player.setPosition(prop.x, prop.y);
      }
      if (!playing) {
        if (prop.groupType === 33) {
          prop.x = prop.originX;
          prop.y = prop.originY;
          prop.player.setPosition(prop.x, prop.y);
        }
        prop.player.setAnimation(prop.animIndex, true);
      }
    }

    // 3. Levers & Floor Pressure Switches (`Q()` lines 6028-6080)
    for (let i = this.levers.length - 1; i >= 0; i--) {
      const lever = this.levers[i];
      const offset = lever.cE ? 4 : 0;
      const playing = lever.player.update(dtMs);
      const prevAnim = lever.cI;

      // Floor switch (`!cE`) checks Kratos overlap or pushable box on tile (`(h(cJ, cK) & 1) != 0`)
      if (
        !lever.cE &&
        ((kratosGrounded &&
          LevelRenderer.rectsOverlap(
            kratosX - (kratosW >> 1),
            kratosY - kratosH,
            kratosW,
            kratosH,
            lever.cC,
            lever.cD,
            TILE_SIZE,
            TILE_SIZE
          )) ||
          (this.getTileFlags(lever.cJ, lever.cK) & 1) !== 0)
      ) {
        if (!lever.cH) {
          lever.cH = true;
          this.triggerLeverTargets(i);
          this.pendingLeverAnimIdx = i;
        }
      } else if (!lever.cE && lever.cH) {
        lever.cH = false;
        this.triggerLeverTargets(i);
        this.pendingLeverAnimIdx = i;
      }

      if (!playing) {
        let transitioned = false;
        if (!lever.cH) {
          if (prevAnim === 1 + offset) {
            lever.cI = 2 + offset;
            lever.player.setAnimation(lever.cI);
            transitioned = true;
          }
        } else if (prevAnim === 3 + offset) {
          lever.cI = 0 + offset;
          lever.player.setAnimation(lever.cI);
          transitioned = true;
        }

        if (
          (prevAnim === 3 + offset || prevAnim === 1 + offset) &&
          !transitioned &&
          this.pendingLeverDoorTriggerIdx >= 0
        ) {
          this.triggerLeverTargets(this.pendingLeverDoorTriggerIdx);
          this.pendingLeverDoorTriggerIdx = -1;
        }
      }

      if (this.pendingLeverAnimIdx >= 0 && this.pendingLeverAnimIdx === i) {
        this.pendingLeverAnimIdx = -1;
        if (prevAnim !== 0 + offset && prevAnim !== 3 + offset) {
          if (prevAnim === 2 + offset || prevAnim === 1 + offset) {
            lever.cI = 3 + offset;
            lever.player.setAnimation(lever.cI);
          }
        } else {
          lever.cI = 1 + offset;
          lever.player.setAnimation(lever.cI);
        }
      }
    }

    // 4. Doors / Gates / Bridges (`R()` lines 6082-6126)
    // Always updated regardless of camera distance culling so that unlocked gates transition and clear collision
    for (const door of this.doors) {
      const playing = door.player.update(dtMs);
      const relAnim = door.cX - (door.cY << 2);
      if (door.cZ && relAnim === 2) {
        door.cX = (door.cY << 2) + 3;
        door.player.setAnimation(door.cX);
        door.player.container.setVisible(true);
      } else if (!door.cZ && relAnim === 0) {
        door.cX = (door.cY << 2) + 1;
        door.player.setAnimation(door.cX);
        door.player.container.setVisible(true);
      } else if (!playing) {
        if (!door.cZ) {
          if (relAnim === 3) {
            door.cX = (door.cY << 2) + 0;
            door.player.setAnimation(door.cX);
          } else if (relAnim === 1) {
            door.cX = (door.cY << 2) + 2;
            door.player.setAnimation(door.cX);
            for (let dy = 0; dy < door.cU; dy++) {
              for (let dx = 0; dx < door.cS; dx++) {
                this.setTileFlag(door.cO + dx, door.cP - dy, 1);
              }
            }
          }
        } else if (relAnim === 1) {
          door.cX = (door.cY << 2) + 2;
          door.player.setAnimation(door.cX);
        } else if (relAnim === 3) {
          door.cX = (door.cY << 2) + 0;
          door.player.setAnimation(door.cX);
          for (let dy = 0; dy < door.cU; dy++) {
            for (let dx = 0; dx < door.cS; dx++) {
              this.clearTileFlag(door.cO + dx, door.cP - dy, 1);
            }
          }
        }
      } else if (relAnim === 3) {
        door.player.container.setVisible(true);
      }
    }

    // 5. Pushable Boxes (`T()` lines 6164-6178)
    for (const box of this.pushBoxes) {
      if (box.player.update(dtMs)) {
        const dirSign =
          box.moveDir !== undefined
            ? box.moveDir
            : (!kratosFacingRight || kratosStateId !== 22) &&
              (kratosFacingRight || kratosStateId !== 23)
              ? -1
              : 1;
        box.eS += dirSign * box.player.stepA;
        box.eT += box.player.stepB;
        box.player.setPosition(box.eS, box.eT);
      } else {
        // Snap visual sprite to authoritative tile coordinate `box.eU * TILE_SIZE` once push/pull animation ends
        const targetX = box.eU * TILE_SIZE;
        if (box.eS !== targetX) {
          box.eS = targetX;
          box.player.setPosition(box.eS, box.eT);
        }
        box.moveDir = undefined;
        if (box.player.animIndex !== box.eR) {
          box.player.setAnimation(box.eR);
        }
      }
    }

    // 6. Platforms & Destructible Walls (`U()` lines 6180-6212)
    for (const plat of this.platforms) {
      if ((plat.fe & 1) === 0 && hitboxes && hitboxes.length > 0) {
        const platX = plat.fh - 4;
        const platY = plat.fi - plat.fk - 4;
        const platW = plat.fj + 8;
        const platH = plat.fk + 8;
        for (const hb of hitboxes) {
          if (LevelRenderer.rectsOverlap(hb.x, hb.y, hb.w, hb.h, platX, platY, platW, platH)) {
            plat.fe += 1;
            plat.player.setAnimation(plat.fe);
            for (let dy = 1; dy <= plat.fm; dy++) {
              for (let dx = 0; dx < plat.fl; dx++) {
                this.clearTileFlag(plat.ff + dx, plat.fg - dy, 1);
              }
            }
            if (spawnCb) {
              spawnCb(0, plat.fh, plat.fi - (plat.fk >> 1), 50);
            }
            break;
          }
        }
      } else if ((plat.fe & 1) !== 0) {
        plat.player.update(dtMs);
      }
    }

    // 7. Group 21: Breakable Containers / Pots / Urns (`e.S()` lines 6128-6162)
    for (const pot of this.breakables) {
      let brokeThisTick = false;
      if (!pot.broken && hitboxes && hitboxes.length > 0) {
        const potX = pot.x - (pot.width >> 1) - 4;
        const potY = pot.y - pot.height - 4;
        const potW = pot.width + 8;
        const potH = pot.height + 8;
        for (const hb of hitboxes) {
          if (LevelRenderer.rectsOverlap(hb.x, hb.y, hb.w, hb.h, potX, potY, potW, potH)) {
            pot.broken = true;
            pot.rewardGiven = true;
            pot.animIndex = (pot.animIndex & ~1) + 1;
            pot.player.setAnimation(pot.animIndex);
            if (spawnCb) {
              spawnCb(1, pot.x, pot.y - (pot.height >> 1), 25);
            }
            brokeThisTick = true;
            break;
          }
        }
      }
      if (!brokeThisTick) {
        pot.player.update(dtMs);
      }
    }
  }

  /**
   * Exact port of `e.S()` pot destruction (`e.java` lines 6128-6162).
   * Breaks any pots/urns (Group 21) intersecting the given box and spawns Green Health Orbs (type = 1, 25 points).
   */
  public damageBreakablePotsInBox(
    box: { x: number; y: number; w: number; h: number },
    onSpawnOrbs?: (type: number, x: number, y: number, amount: number) => void
  ): boolean {
    const spawnCb = onSpawnOrbs ?? this.onSpawnOrbs;
    let hit = false;
    for (const pot of this.breakables) {
      if (!pot.broken) {
        const potX = pot.x - (pot.width >> 1) - 4;
        const potY = pot.y - pot.height - 4;
        const potW = pot.width + 8;
        const potH = pot.height + 8;
        if (LevelRenderer.rectsOverlap(box.x, box.y, box.w, box.h, potX, potY, potW, potH)) {
          pot.broken = true;
          pot.rewardGiven = true;
          pot.animIndex = (pot.animIndex & ~1) + 1;
          pot.player.setAnimation(pot.animIndex);
          if (spawnCb) {
            spawnCb(1, pot.x, pot.y - (pot.height >> 1), 25);
          }
          hit = true;
        }
      }
    }
    return hit;
  }

  public cullToViewport(camX: number, camY: number, viewW: number = NATIVE_WIDTH, viewH: number = NATIVE_HEIGHT): void {
    const minX = camX - 48;
    const minY = camY - 48;
    const maxX = camX + viewW + 48;
    const maxY = camY + viewH + 48;

    for (let i = 0; i < this.tileItems.length; i++) {
      const item = this.tileItems[i];
      const inBounds =
        item.x + item.w >= minX &&
        item.x <= maxX &&
        item.y + item.h >= minY &&
        item.y <= maxY;
      if (item.img.visible !== inBounds) {
        item.img.setVisible(inBounds);
      }
    }

    let visibleStamps = 0;
    for (let i = 0; i < this.stampItems.length; i++) {
      const item = this.stampItems[i];
      const inBounds =
        item.x + item.w >= minX &&
        item.x <= maxX &&
        item.y + item.h >= minY &&
        item.y <= maxY;
      if (item.img.visible !== inBounds) {
        item.img.setVisible(inBounds);
      }
      if (inBounds) {
        visibleStamps++;
      }
    }
    this.visibleStampPartsCount = visibleStamps;
    this.renderedStampsCount = visibleStamps;
  }

  public update(dtMs: number, camX: number = 0, camY: number = 0): void {
    const minX = camX - 96;
    const minY = camY - 96;
    const maxX = camX + NATIVE_WIDTH + 96;
    const maxY = camY + NATIVE_HEIGHT + 96;

    for (const prop of this.animatedProps) {
      const isFinishedGroup32 = this.rootMotionProps.some(
        (p) => p.groupType === 32 && p.player === prop && p.animIndex < 0
      );
      if (isFinishedGroup32) {
        prop.container.visible = false;
        continue;
      }
      const px = prop.container.x;
      const py = prop.container.y;
      const inBounds = px >= minX && px <= maxX && py >= minY && py <= maxY;
      const isOpeningDoor = this.doors.some(
        (d) => d.player === prop && d.cX === (d.cY << 2) + 3
      );
      if (inBounds || isOpeningDoor) {
        prop.container.visible = true;
        if (!this.interactiveManagedPlayers.has(prop)) {
          prop.update(dtMs);
        }
      } else {
        prop.container.visible = false;
      }
    }
  }

  /**
   * Renders the 16-bit tile collision grid (`jb[]`) as a color-coded wireframe overlay in Debug Mode.
   */
  public renderDebugCollisionGrid(visible: boolean): void {
    this.debugGridGraphics.clear();
    if (!visible || !this.level) return;

    const { width_tiles, height_tiles } = this.level.dimensions;
    for (let ty = 0; ty < height_tiles; ty++) {
      for (let tx = 0; tx < width_tiles; tx++) {
        const flags = this.collisionGrid[ty * width_tiles + tx];
        if (flags === 0) continue;

        let color = 0x00ff66; // Solid floor/wall (flag 1)
        if (flags & (16 | 64)) color = 0xff2222; // Ceiling hang (16) / Enemy Pit/Hazard Kill Zone (64)
        else if (flags & 512) color = 0xffaa00; // Pushable box
        else if (flags & 8) color = 0x00ccff; // Climbable ladder / wall
        else if (flags & 16384) color = 0xff66cc; // Zipline rope
        else if (flags & 8192) color = 0xcc66ff; // Balance beam
        else if (flags & (2048 | 4096)) color = 0x66ffcc; // Stairs (left/right)
        else if (flags & 128) color = 0xffff00; // Context / @ prompt / script trigger
        else if (flags & 256) color = 0xff8800; // Rope door trigger
        else if (flags & 32) color = 0x4488ff; // Combat arena zone
        else if (flags & 1024) color = 0xffffff; // Checkpoint

        this.debugGridGraphics.lineStyle(1, color, 0.7);
        this.debugGridGraphics.strokeRect(tx * TILE_SIZE, ty * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      }
    }
  }

  /**
   * Resets cutscene prop animations and dynamic trigger flags.
   */
  public clearDynamicObjects(): void {}

  public clear(): void {
    this.clearDynamicObjects();
    for (const p of this.animatedProps) {
      p.destroy();
    }
    this.animatedProps = [];
    this.interactiveManagedPlayers.clear();
    this.tileItems = [];
    this.stampItems = [];
    this.totalStampPartsCount = 0;
    this.visibleStampPartsCount = 0;
    this.renderedStampsCount = 0;
    this.renderedEntitiesCount = 0;
    this.cameraTriggers = [];
    this.chests = [];
    this.scriptedAnimsA = [];
    this.scriptedAnimsB = [];
    this.platforms = [];
    this.contextTriggers = [];
    this.ropeDoorTriggers = [];
    this.pushBoxes = [];
    this.levers = [];
    this.doors = [];
    this.soulBarriers = [];
    this.breakables = [];
    this.rootMotionProps = [];
    this.pendingLeverDoorTriggerIdx = -1;
    this.pendingLeverAnimIdx = -1;

    this.tilemapLayer?.destroy(true);
    this.bgStampsLayer?.destroy(true);
    this.ropeLayer?.destroy(true);
    this.propsLayer?.destroy(true);
    this.entitiesLayer?.destroy(true);
    this.fgPropsLayer?.destroy(true);
    this.fgStampsLayer?.destroy(true);
    this.topFxLayer?.destroy(true);
    this.debugGridGraphics?.destroy();
  }

  public reset(): void {
    this.clear();
  }
}
