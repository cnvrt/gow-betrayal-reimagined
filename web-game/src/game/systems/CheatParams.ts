import { LEVEL_METADATA, TILE_SIZE } from "../constants";

export interface CheatParams {
  hasCheatParam: boolean;
  levelResId?: number;
  tele?: { tx: number; ty: number };
  telepx?: { x: number; y: number };
  orbs?: number;
  god: boolean;
  ohk: boolean;
  cheats: boolean;
}

function parseBoolParam(val: string | null): boolean {
  if (!val) return false;
  const norm = val.trim().toLowerCase();
  return norm === "1" || norm === "true";
}

function parsePairParam(val: string | null): [number, number] | null {
  if (!val) return null;
  const parts = val.split(",");
  if (parts.length !== 2) return null;
  const s0 = parts[0].trim();
  const s1 = parts[1].trim();
  if (!s0 || !s1) return null;
  const a = Number(s0);
  const b = Number(s1);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return [a, b];
}

function parseLevelParam(val: string | null): number | undefined {
  if (!val) return undefined;
  const norm = val.trim().toLowerCase();
  if (!norm) return undefined;
  if (norm === "arena") return 9216;

  const num = Number(norm);
  if (Number.isInteger(num)) {
    if (num >= 1 && num <= 10) {
      return LEVEL_METADATA[num - 1]?.resId;
    }
    if (num > 0) {
      return num;
    }
  }

  const bySlug = LEVEL_METADATA.find((m) => m.slug.toLowerCase() === norm);
  return bySlug?.resId;
}

export function parseCheatParams(search?: string): CheatParams {
  const rawSearch =
    search !== undefined
      ? search
      : typeof window !== "undefined"
        ? window.location.search
        : "";

  if (!rawSearch) {
    return {
      hasCheatParam: false,
      god: false,
      ohk: false,
      cheats: false,
    };
  }

  const params = new URLSearchParams(rawSearch);

  const telePair = parsePairParam(params.get("tele"));
  const tele = telePair ? { tx: telePair[0], ty: telePair[1] } : undefined;

  const telePxPair = parsePairParam(params.get("telepx"));
  const telepx = telePxPair ? { x: telePxPair[0], y: telePxPair[1] } : undefined;

  const levelResId = parseLevelParam(params.get("level"));

  const orbsRaw = params.get("orbs");
  let orbs: number | undefined;
  if (orbsRaw !== null && orbsRaw.trim() !== "") {
    const parsedOrbs = Number(orbsRaw.trim());
    if (Number.isFinite(parsedOrbs) && parsedOrbs >= 0) {
      orbs = Math.floor(parsedOrbs);
    }
  }

  const god = parseBoolParam(params.get("god"));
  const ohk = parseBoolParam(params.get("ohk"));
  const cheats = parseBoolParam(params.get("cheats"));

  const hasCheatParam = Boolean(
    tele ||
      telepx ||
      levelResId !== undefined ||
      orbs !== undefined ||
      god ||
      ohk ||
      cheats
  );

  return {
    hasCheatParam,
    levelResId,
    tele,
    telepx,
    orbs,
    god,
    ohk,
    cheats,
  };
}

export function tileCoordToPixel(tele: { tx: number; ty: number }): { x: number; y: number } {
  return {
    x: tele.tx * TILE_SIZE,
    y: tele.ty * TILE_SIZE,
  };
}
