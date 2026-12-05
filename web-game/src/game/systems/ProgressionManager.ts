export interface SaveData {
  version: number;
  levelResId: number;
  chapterIndex: number;
  checkpointX: number;
  checkpointY: number;
  maxHealth: number;
  currentHealth: number;
  maxMagic: number;
  currentMagic: number;
  redOrbs: number;
  careerOrbs: number;
  gorgonEyesCount: number;
  phoenixFeathersCount: number;
  secretChestsBitmask: number;
  bladesLevel: number;
  artemisLevel: number;
  medusaLevel: number;
  hadesLevel: number;
  bladesOrbs: number;
  artemisOrbs: number;
  medusaOrbs: number;
  hadesOrbs: number;
  selectedWeaponIdx: number;
  savedAt: number;
}

export interface WeaponProgressData {
  bladesLevel: number;
  artemisLevel: number;
  medusaLevel: number;
  hadesLevel: number;
  bladesOrbs: number;
  artemisOrbs: number;
  medusaOrbs: number;
  hadesOrbs: number;
}

const SAVE_STORAGE_KEY = "gow_betrayal_save_v1";

export interface ProgressionData {
  chapterIndex: number;
  maxHealth: number;
  currentHealth: number;
  maxMagic: number;
  currentMagic: number;
  redOrbs: number;
  careerOrbs: number;
  gorgonEyesBitmask: number;
  phoenixFeathersBitmask: number;
}

/**
 * Career progression, level advancement, and secret chest stat upgrades (Gorgon Eyes / Phoenix Feathers)
 * matching `e.java` (lines 5837-5851, 1250-1280).
 */
export class ProgressionManager {
  public chapterIndex: number = 0;
  public maxHealth: number = 1024;
  public currentHealth: number = 1024;
  public maxMagic: number = 1024;
  public currentMagic: number = 1024;
  public redOrbs: number = 0;
  public get totalRedOrbs(): number {
    return this.redOrbs;
  }
  public set totalRedOrbs(val: number) {
    this.redOrbs = val;
  }
  public careerOrbs: number = 0;
  public get hu(): number {
    return this.redOrbs;
  }
  public set hu(val: number) {
    this.redOrbs = val;
  }
  public get hv(): number {
    return this.careerOrbs;
  }
  public set hv(val: number) {
    this.careerOrbs = val;
  }
  public gorgonEyesCount: number = 0;
  public phoenixFeathersCount: number = 0;
  public secretChestsBitmask: number = 0; // hi in e.java
  public bladesLevel: number = 0;
  public artemisLevel: number = 0;
  public medusaLevel: number = 0;
  public hadesLevel: number = 0;
  public bladesOrbs: number = 0;
  public artemisOrbs: number = 0;
  public medusaOrbs: number = 0;
  public hadesOrbs: number = 0;

  constructor() {
    this.reset();
  }

  public reset(): void {
    this.chapterIndex = 0;
    this.maxHealth = 1024;
    this.currentHealth = 1024;
    this.maxMagic = 1024;
    this.currentMagic = 1024;
    this.redOrbs = 0;
    this.careerOrbs = 0;
    this.gorgonEyesCount = 0;
    this.phoenixFeathersCount = 0;
    this.secretChestsBitmask = 0;
    this.bladesLevel = 0;
    this.artemisLevel = 0;
    this.medusaLevel = 0;
    this.hadesLevel = 0;
    this.bladesOrbs = 0;
    this.artemisOrbs = 0;
    this.medusaOrbs = 0;
    this.hadesOrbs = 0;
  }

  public setWeaponProgress(progress: Partial<WeaponProgressData>): void {
    this.bladesLevel = progress.bladesLevel ?? 0;
    this.artemisLevel = progress.artemisLevel ?? 0;
    this.medusaLevel = progress.medusaLevel ?? 0;
    this.hadesLevel = progress.hadesLevel ?? 0;
    this.bladesOrbs = progress.bladesOrbs ?? 0;
    this.artemisOrbs = progress.artemisOrbs ?? 0;
    this.medusaOrbs = progress.medusaOrbs ?? 0;
    this.hadesOrbs = progress.hadesOrbs ?? 0;
  }

  public saveState(data: Omit<SaveData, "version" | "savedAt">): void {
    this.chapterIndex = data.chapterIndex;
    this.maxHealth = data.maxHealth;
    this.currentHealth = data.currentHealth;
    this.maxMagic = data.maxMagic;
    this.currentMagic = data.currentMagic;
    this.redOrbs = data.redOrbs;
    this.careerOrbs = data.careerOrbs;
    this.gorgonEyesCount = data.gorgonEyesCount;
    this.phoenixFeathersCount = data.phoenixFeathersCount;
    this.secretChestsBitmask = data.secretChestsBitmask;
    this.setWeaponProgress(data);
    ProgressionManager.saveToStorage(data);
  }

  public loadState(): SaveData | null {
    const saved = ProgressionManager.loadFromStorage();
    if (!saved) return null;
    this.chapterIndex = saved.chapterIndex;
    this.maxHealth = saved.maxHealth;
    this.currentHealth = saved.currentHealth;
    this.maxMagic = saved.maxMagic;
    this.currentMagic = saved.currentMagic;
    this.redOrbs = saved.redOrbs;
    this.careerOrbs = saved.careerOrbs;
    this.gorgonEyesCount = saved.gorgonEyesCount;
    this.phoenixFeathersCount = saved.phoenixFeathersCount;
    this.secretChestsBitmask = saved.secretChestsBitmask;
    this.setWeaponProgress(saved);
    return saved;
  }

  public collectGorgonEye(chapterIdx: number): void {
    const bit = 1 << chapterIdx;
    if ((this.secretChestsBitmask & bit) === 0) {
      this.secretChestsBitmask |= bit;
      this.gorgonEyesCount++;
      this.maxHealth += 192;
      this.currentHealth = this.maxHealth;
    }
  }

  public collectPhoenixFeather(chapterIdx: number): void {
    const bit = 1 << (chapterIdx + 10);
    if ((this.secretChestsBitmask & bit) === 0) {
      this.secretChestsBitmask |= bit;
      this.phoenixFeathersCount++;
      this.maxMagic += 192;
      this.currentMagic = this.maxMagic;
    }
  }

  public addRedOrbs(amount: number, chapterCap: number = 99999): void {
    const val = Math.max(0, amount || 0);
    this.redOrbs += val;
    this.careerOrbs += val;
    if (this.careerOrbs > chapterCap) {
      this.careerOrbs = chapterCap;
    }
  }

  public restoreHealth(amount: number): void {
    this.currentHealth = Math.min(this.maxHealth, this.currentHealth + amount);
  }

  public restoreMagic(amount: number): void {
    this.currentMagic = Math.min(this.maxMagic, this.currentMagic + amount);
  }

  public consumeMagic(amount: number): boolean {
    if (this.currentMagic >= amount) {
      this.currentMagic -= amount;
      return true;
    }
    return false;
  }

  public static saveToStorage(data: Omit<SaveData, "version" | "savedAt">): void {
    if (typeof window === "undefined") return;
    try {
      const payload: SaveData = {
        version: 1,
        ...data,
        savedAt: Date.now(),
      };
      window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private-mode failures
    }
  }

  public static loadFromStorage(): SaveData | null {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<SaveData> | null;
      if (!parsed || parsed.version !== 1) {
        return null;
      }
      const levelResId = Number(parsed.levelResId);
      if (!Number.isFinite(levelResId) || levelResId <= 0) {
        return null;
      }
      const toNonNegInt = (val: unknown, fallback = 0): number => {
        const n = Number(val);
        return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : fallback;
      };
      return {
        version: 1,
        levelResId: Math.floor(levelResId),
        chapterIndex: toNonNegInt(parsed.chapterIndex, 0),
        checkpointX: toNonNegInt(parsed.checkpointX, 0),
        checkpointY: toNonNegInt(parsed.checkpointY, 0),
        maxHealth: Math.max(1024, toNonNegInt(parsed.maxHealth, 1024)),
        currentHealth: toNonNegInt(parsed.currentHealth, 1024),
        maxMagic: Math.max(1024, toNonNegInt(parsed.maxMagic, 1024)),
        currentMagic: toNonNegInt(parsed.currentMagic, 1024),
        redOrbs: toNonNegInt(parsed.redOrbs, 0),
        careerOrbs: toNonNegInt(parsed.careerOrbs, 0),
        gorgonEyesCount: toNonNegInt(parsed.gorgonEyesCount, 0),
        phoenixFeathersCount: toNonNegInt(parsed.phoenixFeathersCount, 0),
        secretChestsBitmask: toNonNegInt(parsed.secretChestsBitmask, 0),
        bladesLevel: toNonNegInt(parsed.bladesLevel, 0),
        artemisLevel: toNonNegInt(parsed.artemisLevel, 0),
        medusaLevel: toNonNegInt(parsed.medusaLevel, 0),
        hadesLevel: toNonNegInt(parsed.hadesLevel, 0),
        bladesOrbs: toNonNegInt(parsed.bladesOrbs, 0),
        artemisOrbs: toNonNegInt(parsed.artemisOrbs, 0),
        medusaOrbs: toNonNegInt(parsed.medusaOrbs, 0),
        hadesOrbs: toNonNegInt(parsed.hadesOrbs, 0),
        selectedWeaponIdx: toNonNegInt(parsed.selectedWeaponIdx, 0) % 4,
        savedAt: toNonNegInt(parsed.savedAt, Date.now()),
      };
    } catch {
      return null;
    }
  }

  public static clearSave(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(SAVE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
}
