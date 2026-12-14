import React from 'react';
import { Img, OffthreadVideo, staticFile } from 'remotion';

/** A file name from public/ becomes its address; an address is kept. */
export const mediaSrc = (src: string) => (/^(https?:|data:|blob:|\/)/.test(src) ? src : staticFile(src));

export const isVideo = (src: string) => /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(src);

type Props = {
  src: string;
  fit?: 'cover' | 'contain';
  position?: string;
  style?: React.CSSProperties;
};

/** An image or a muted video that fills its parent. Draws nothing when src is empty. */
export const Media: React.FC<Props> = ({ src, fit = 'cover', position = '50% 50%', style }) => {
  if (!src) return null;
  const css: React.CSSProperties = { width: '100%', height: '100%', objectFit: fit, objectPosition: position, display: 'block', ...style };
  return isVideo(src) ? <OffthreadVideo src={mediaSrc(src)} style={css} muted /> : <Img src={mediaSrc(src)} style={css} />;
};
