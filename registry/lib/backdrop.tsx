import React from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { FONT } from './fonts';
import { Media } from './media';
import { withAlpha } from './number';
import { themes, type ThemeName } from './theme';

export const STAGE_WIDTH = 1080;
export const STAGE_HEIGHT = 1920;
/** Where the top area ends and the speaker area starts on a split stage. */
export const SEAM = { top: 951, bottom: 996 };

const Guide: React.FC<{ top: number; height: number; color: string }> = ({ top, height, color }) => (
  <div style={{ position: 'absolute', left: 33, right: 33, top, height, borderRadius: 36, border: `3px dashed ${color}` }} />
);

type StageProps = {
  theme: ThemeName;
  /** none, one frame around the stage, or one around each half. */
  guides?: 'none' | 'full' | 'split';
  background?: string;
  children?: React.ReactNode;
};

/** The themed background over the whole frame, with a 1080 by 1920 design box scaled to fit inside it. */
export const Stage: React.FC<StageProps> = ({ theme, guides = 'full', background, children }) => {
  const { width, height } = useVideoConfig();
  const t = themes[theme];
  const scale = Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT);
  const guide = withAlpha(t.ink, 0.2);
  return (
    <AbsoluteFill style={{ background: background ?? t.bg, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          left: (width - STAGE_WIDTH * scale) / 2,
          top: (height - STAGE_HEIGHT * scale) / 2,
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
          color: t.ink,
          fontFamily: FONT,
          lineHeight: 1,
        }}
      >
        {guides === 'full' ? <Guide top={33} height={STAGE_HEIGHT - 66} color={guide} /> : null}
        {guides === 'split' ? (
          <>
            <Guide top={33} height={SEAM.top - 33} color={guide} />
            <Guide top={SEAM.bottom} height={STAGE_HEIGHT - SEAM.bottom - 33} color={guide} />
          </>
        ) : null}
        {children}
      </div>
    </AbsoluteFill>
  );
};

type PanelProps = {
  theme: ThemeName;
  left?: number;
  top: number;
  width?: number;
  height: number;
  radius?: number;
  src?: string;
  fit?: 'cover' | 'contain';
  position?: string;
  background?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

/** A white panel with the theme's outline and glow. Holds a screenshot or any children. */
export const Panel: React.FC<PanelProps> = ({ theme, left = 54, top, width = STAGE_WIDTH - 108, height, radius = 30, src = '', fit = 'cover', position, background, style, children }) => {
  const t = themes[theme];
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        height,
        borderRadius: radius,
        border: `4px solid ${t.line}`,
        background: background ?? t.panel,
        boxShadow: `0 0 30px ${withAlpha(t.line, 0.5)}`,
        overflow: 'hidden',
        ...style,
      }}
    >
      {children ?? <Media src={src} fit={fit} position={position} />}
    </div>
  );
};

/** The speaker cut-in under the seam. Draws nothing when src is empty. */
export const SpeakerPanel: React.FC<{ theme: ThemeName; src: string; top?: number; inset?: number; style?: React.CSSProperties }> = ({ theme, src, top = 1176, inset = 150, style }) =>
  src ? (
    <Panel theme={theme} left={inset} top={top} width={STAGE_WIDTH - inset * 2} height={STAGE_HEIGHT - top + 30} radius={42} src={src} position="48% 30%" background="#cfd6dd" style={style} />
  ) : null;
