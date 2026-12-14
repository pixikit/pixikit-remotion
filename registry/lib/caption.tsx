import React from 'react';
import { font } from './fonts';
import { clamp01, easings } from './motion';
import { themes, type ThemeName } from './theme';

/** The text cut around the first match of the keyword, case ignored. */
export const splitKeyword = (text: string, keyword: string): [string, string, string] => {
  const key = keyword.trim();
  const at = key ? text.toLowerCase().indexOf(key.toLowerCase()) : -1;
  return at < 0 ? [text, '', ''] : [text.slice(0, at), text.slice(at, at + key.length), text.slice(at + key.length)];
};

type Props = {
  text: string;
  keyword?: string;
  theme: ThemeName;
  accent: string;
  /** Frame at 30 fps, counted from where the caption should start. */
  frame: number;
  top?: number;
  size?: number;
  enterFrames?: number;
};

/** One caption line on the stage. The keyword sits in a pill. Rises in over enterFrames. */
export const SceneCaption: React.FC<Props> = ({ text, keyword = '', theme, accent, frame, top = 1011, size = 78, enterFrames = 8 }) => {
  const t = themes[theme];
  const p = easings.easeOutCubic(clamp01(frame / Math.max(1, enterFrames)));
  const [before, key, after] = splitKeyword(text, keyword);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', whiteSpace: 'pre', font: font(size, 700), letterSpacing: '-0.02em', color: t.ink, opacity: p, transform: `translateY(${(1 - p) * 24}px)` }}>
      {before}
      {key ? (
        <span style={{ display: 'inline-block', background: t.dark ? '#ffffff' : accent, color: t.dark ? accent : '#ffffff', borderRadius: size * 0.22, padding: `${size * 0.12}px ${size * 0.3}px` }}>{key}</span>
      ) : null}
      {after}
    </div>
  );
};

/** The phrase on screen at a frame when phrases hard-cut every framesPerPhrase. */
export const phraseAt = (phrases: string[], frame: number, framesPerPhrase: number) =>
  phrases.length ? phrases[Math.max(0, Math.min(phrases.length - 1, Math.floor(frame / Math.max(1, framesPerPhrase))))] : '';
