import React from 'react';
import { spring } from 'remotion';
import { clamp01, easings } from './motion';
import { withAlpha } from './number';
import { themes, type ThemeName } from './theme';

export const springs = {
  snappy: { damping: 20, stiffness: 200 },
  soft: { damping: 200 },
  bouncy: { damping: 10, stiffness: 160 },
} as const;

/** A spring from 0 to 1 that starts at a frame counted at 30 fps. */
export const spr = (frame: number, at: number, kind: keyof typeof springs = 'snappy') =>
  frame <= at ? 0 : spring({ frame: frame - at, fps: 30, config: springs[kind] });

/** 0 to 1 over the frames after at, cubic ease out. */
export const ease = (frame: number, at: number, frames: number) => easings.easeOutCubic(clamp01((frame - at) / Math.max(1, frames)));

/** 0 to 1 over the frames after at, cubic ease in and out. */
export const easeIO = (frame: number, at: number, frames: number) => easings.easeInOutCubic(clamp01((frame - at) / Math.max(1, frames)));

/** 1 until the last frames of a scene, then down to 0. */
export const exitOf = (frame: number, duration: number, frames = 12) => 1 - easings.easeInCubic(clamp01((frame - (duration - frames)) / Math.max(1, frames)));

export const MINT = '#30a46c';
export const ROSE = '#e5484d';
export const AMBER = '#f5a524';

/** The colours a scene's own surfaces take on a theme. */
export const skinOf = (theme: ThemeName) => {
  const t = themes[theme];
  const card = theme === 'navy' ? '#234369' : t.dark ? '#17181b' : '#ffffff';
  return {
    ...t,
    card,
    text: t.dark ? '#f4f4f5' : '#111111',
    muted: t.dark ? withAlpha('#ffffff', 0.6) : '#6f6f76',
    rule: t.dark ? withAlpha('#ffffff', 0.12) : withAlpha('#000000', 0.09),
    soft: t.dark ? withAlpha('#ffffff', 0.16) : withAlpha('#000000', 0.1),
    well: t.dark ? withAlpha('#ffffff', 0.07) : withAlpha('#000000', 0.045),
  };
};

/** The outlined, softly lit surface every card of a scene uses. */
export const cardStyle = (theme: ThemeName, radius = 36): React.CSSProperties => {
  const s = skinOf(theme);
  return { borderRadius: radius, background: s.card, border: `4px solid ${s.line}`, boxShadow: `0 0 30px ${withAlpha(s.line, 0.45)}, 0 30px 60px ${withAlpha('#000000', s.dark ? 0.35 : 0.1)}` };
};

/** A check mark that draws itself as draw goes from 0 to 1. */
export const Check: React.FC<{ size: number; color: string; draw?: number; weight?: number }> = ({ size, color, draw = 1, weight = 2.6 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
    <path d="M6.5 12.6l3.6 3.6L17.6 8.4" fill="none" stroke={color} strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={draw > 0 ? 1 : 0} />
  </svg>
);

/** A value that enters by rising and fading. Spread into a style. */
export const rise = (p: number, distance = 30): React.CSSProperties => ({ opacity: clamp01(p), transform: `translateY(${(1 - p) * distance}px)` });

/** How many characters of a text are typed at a frame. */
export const typed = (text: string, frame: number, at: number, charsPerSecond: number) => text.slice(0, Math.max(0, Math.floor(((frame - at) * charsPerSecond) / 30)));

/** Frames a text takes to type. */
export const typeFrames = (text: string, charsPerSecond: number) => Math.ceil((text.length * 30) / Math.max(1, charsPerSecond));
