import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { clamp01, easings, useFrame30 } from './motion';
import { bouncy, snappy } from './springs';

export type EntranceProps = {
  spring: 'smooth' | 'snappy' | 'bouncy';
  exit: boolean;
  exitInFrames: number;
  exitAtInFrames: number;
  exitTravel: number;
  exitDirection: 'reverse' | 'continue';
  block: boolean;
};

/** Entrance progress. Smooth keeps the eased value, the springs take its place. */
export const entranceIn = (kind: EntranceProps['spring'], frame: number, delay: number, duration: number, eased: number) =>
  kind === 'smooth' ? eased : (kind === 'snappy' ? snappy : bouncy)(((frame - delay) * 24) / Math.max(1, duration));

/** Exit progress 0 to 1, with the side the element leaves on: 1 back the way it came, -1 onward. */
export const useEntranceExit = (p: EntranceProps, entranceFrames: number) => {
  const frame = useFrame30();
  const { durationInFrames, fps } = useVideoConfig();
  const length = p.exitInFrames > 0 ? p.exitInFrames : Math.max(1, entranceFrames * 0.7);
  const at = p.exitAtInFrames > 0 ? p.exitAtInFrames : (durationInFrames / fps) * 30 - length;
  const out = p.exit ? easings.easeInCubic(clamp01((frame - at) / length)) : 0;
  return { out, travel: out * p.exitTravel, side: p.exitDirection === 'continue' ? -1 : 1 };
};

/** The wrapper of an entrance: the full frame, or a block that sits in a layout. */
export const EntranceBox: React.FC<{ block: boolean; style?: React.CSSProperties; children?: React.ReactNode }> = ({ block, style, children }) =>
  block ? <div style={{ position: 'relative', display: 'block', ...style }}>{children}</div> : <AbsoluteFill style={style}>{children}</AbsoluteFill>;
