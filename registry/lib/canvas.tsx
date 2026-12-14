import React, { useLayoutEffect, useRef } from 'react';
import { useVideoConfig } from 'remotion';

type Props = {
  /** Draws the whole picture for the current frame. The context is cleared first; sizes are frame pixels. */
  draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
  style?: React.CSSProperties;
};

/** A 2D canvas over the whole frame, redrawn from nothing on every render. */
export const Canvas2D: React.FC<Props> = ({ draw, style }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { width, height } = useVideoConfig();
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);
    draw(ctx, width, height);
  });
  return <canvas ref={ref} width={width} height={height} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', ...style }} />;
};
