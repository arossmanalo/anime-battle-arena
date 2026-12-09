import type Phaser from 'phaser';
import { RENDER_SCALE } from './layout';

/**
 * Fonts, colours and text styles shared by every scene. The battle is a page of the same weekly issue
 * as the menus: newsprint around the arena, ink-bordered paper plates for the HUD, the arena itself
 * as the panel's artwork. The web fonts are loaded by the page before a match starts.
 */
export const FONT_UI = 'Archivo, "Helvetica Neue", Arial, sans-serif';
export const FONT_IMPACT = '"Dela Gothic One", Impact, "Arial Black", sans-serif';

export const COLORS = {
  /** The newsprint page around the arena. */
  bg: 0xece4d2,
  /** HUD plates. */
  panel: 0xf5efe2,
  panelLight: 0xf4e04d,
  /** Ink: plate borders and the arena frame. */
  border: 0x161412,
  /** Text on paper. */
  text: 0x161412,
  muted: 0x4b453c,
  /** Text over the arena artwork or a dark overlay. */
  paper: 0xece4d2,
  well: 0xe0d6c0,
  hp: 0x2f8f3e,
  hpMid: 0xc99a00,
  hpLow: 0xc81e16,
  /** The trailing chunk of recent damage. */
  hpLag: 0xf4e04d,
  energy: 0x1d4fb8,
  ult: 0xc81e16,
  danger: 0xc81e16,
  subtitle: 0xffe066,
  arenaFloor: 0x221f1b,
  arenaTone: 0x34302a,
};

export const hex = (c: number): string => `#${c.toString(16).padStart(6, '0')}`;

export function hpColor(frac: number): number {
  if (frac > 0.5) return COLORS.hp;
  if (frac > 0.25) return COLORS.hpMid;
  return COLORS.hpLow;
}

/** Mixes `c` toward white (amount > 0) or black (amount < 0). */
export function shade(c: number, amount: number): number {
  const ch = (shift: number) => {
    const v = (c >> shift) & 0xff;
    const t = amount > 0 ? 255 : 0;
    return Math.round(v + (t - v) * Math.abs(amount));
  };
  return (ch(16) << 16) | (ch(8) << 8) | ch(0);
}

export const textStyle = (size: number, color = COLORS.text, extra: Phaser.Types.GameObjects.Text.TextStyle = {}) => ({
  fontFamily: FONT_UI,
  fontSize: `${size}px`,
  color: hex(color),
  // Rasterise text at the render scale so it stays crisp when the camera zooms it up.
  resolution: RENDER_SCALE,
  ...extra,
});

/** Display type set on a paper plate: ink, no outline. */
export const displayStyle = (size: number, color = COLORS.text) => ({
  fontFamily: FONT_IMPACT,
  fontSize: `${size}px`,
  color: hex(color),
  resolution: RENDER_SCALE,
});

/** Display type over the arena: outlined so it reads on any floor or effect. */
export const impactStyle = (size: number, color = 0xffffff, stroke = 0x000000) => ({
  fontFamily: FONT_IMPACT,
  fontSize: `${size}px`,
  color: hex(color),
  stroke: hex(stroke),
  strokeThickness: Math.max(3, Math.round(size / 8)),
  resolution: RENDER_SCALE,
});

/** Colours for marks drawn over the arena floor and effects, where ink would disappear. */
export const ARENA_COLORS = {
  team: [0x5aa9ff, 0xff5a5a] as const,
  role: { tank: 0x6ea8ff, damage: 0xff6a5a, support: 0x6dff9d } as const,
  ult: 0xffc23d,
  energy: 0x39a0ff,
  danger: 0xff4d4d,
  neutral: 0xece4d2,
};
