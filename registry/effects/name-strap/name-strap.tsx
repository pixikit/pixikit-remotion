import React from 'react';
import { AbsoluteFill } from 'remotion';
import { z } from 'zod';
import { FONT } from '../../lib/fonts';
import { progress, useFrame30, useUnit } from '../../lib/motion';

export const nameStrapSchema = z.object({
  name: z.string(),
  role: z.string(),
  badge: z.string(),
  align: z.enum(['left', 'right']),
  durationInFrames: z.number().min(20).max(900),
  holdFrames: z.number().min(0).max(900),
  wipeFrames: z.number().min(2).max(40),
  y: z.number().min(0).max(1920),
  nameColor: z.string(),
  roleColor: z.string(),
  nameTextColor: z.string(),
  roleTextColor: z.string(),
  fontSize: z.number().min(30).max(140),
});

export type NameStrapProps = z.infer<typeof nameStrapSchema>;

export const nameStrapDefaults: NameStrapProps = {
  name: 'FoPost Studio',
  role: 'Weekly planning tips',
  badge: '',
  align: 'left',
  durationInFrames: 120,
  holdFrames: 0,
  wipeFrames: 12,
  y: 1480,
  nameColor: '#1e88ff',
  roleColor: '#0b1220',
  nameTextColor: '#ffffff',
  roleTextColor: '#ffffff',
  fontSize: 72,
};

export const NameStrap: React.FC<NameStrapProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const wipe = Math.max(1, p.wipeFrames);
  const inEnd = wipe + 7;
  const outStart = p.holdFrames > 0 ? inEnd + p.holdFrames : p.durationInFrames - inEnd;
  const bar = (delay: number) => progress(frame, delay, wipe, 'easeOutQuart') * (1 - progress(frame, outStart + (4 - delay), wipe, 'easeInCubic'));
  const text = (delay: number) => progress(frame, delay + 3, wipe * 0.8, 'easeOutCubic') * (1 - progress(frame, outStart - 2, wipe * 0.6, 'easeInCubic'));
  const right = p.align === 'right';
  const size = p.fontSize * u;
  const small = size * 0.58;
  const clip = (v: number) => (right ? `inset(0 0 0 ${(1 - v) * 100}%)` : `inset(0 ${(1 - v) * 100}% 0 0)`);
  const nameBar = bar(0);
  const roleBar = bar(4);
  const nameText = text(0);
  const roleText = text(4);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: right ? undefined : 64 * u, right: right ? 64 * u : undefined, top: p.y * u, display: 'flex', flexDirection: 'column', alignItems: right ? 'flex-end' : 'flex-start', fontFamily: FONT }}>
        <div style={{ clipPath: clip(nameBar), background: p.nameColor, padding: `${size * 0.26}px ${size * 0.5}px`, borderRadius: `${size * 0.18}px ${size * 0.18}px ${right ? 0 : size * 0.18}px ${right ? size * 0.18 : 0}px`, display: 'flex', alignItems: 'center', gap: size * 0.3, overflow: 'hidden', boxShadow: `0 ${10 * u}px ${28 * u}px rgba(0,0,0,0.28)` }}>
          <span style={{ fontSize: size, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.025em', color: p.nameTextColor, whiteSpace: 'pre', opacity: nameText, transform: `translateY(${(1 - nameText) * size * 0.6}px)` }}>{p.name}</span>
          {p.badge ? <span style={{ fontSize: small * 0.72, fontWeight: 700, lineHeight: 1, padding: `${small * 0.2}px ${small * 0.36}px`, borderRadius: small * 0.3, background: 'rgba(255,255,255,0.24)', color: p.nameTextColor, opacity: nameText, whiteSpace: 'pre' }}>{p.badge}</span> : null}
        </div>
        {p.role ? (
          <div style={{ clipPath: clip(roleBar), background: p.roleColor, padding: `${small * 0.34}px ${size * 0.5}px`, borderRadius: `0 0 ${size * 0.18}px ${size * 0.18}px`, overflow: 'hidden' }}>
            <span style={{ display: 'block', fontSize: small, fontWeight: 600, lineHeight: 1, color: p.roleTextColor, whiteSpace: 'pre', opacity: roleText, transform: `translateY(${(1 - roleText) * small * 0.6}px)` }}>{p.role}</span>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
