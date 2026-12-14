import React, { useId, useRef } from 'react';
import { z } from 'zod';
import { usePaint } from '../../lib/font-ready';
import { clamp01, easings, useFrame30, useUnit, zEasing } from '../../lib/motion';
import { graphemes } from '../../lib/split-text';
import { TextBlock } from '../../lib/text-block';

export const outlineDrawSchema = z.object({
  text: z.string(),
  delay: z.number().min(0).max(300),
  drawDuration: z.number().min(1).max(300),
  fillDelay: z.number().min(0).max(120),
  stagger: z.number().min(0).max(30),
  ease: zEasing,
  reverse: z.boolean(),
  loop: z.boolean(),
  fillMode: z.enum(['fade', 'wipe', 'none']),
  wipeFrom: z.enum(['left', 'right', 'top', 'bottom']),
  strokeStyle: z.enum(['solid', 'dashed', 'dotted']),
  dashLength: z.number().min(1).max(80),
  marching: z.boolean(),
  strokeWidth: z.number().min(0.5).max(20),
  letterSpacing: z.number().min(-20).max(40),
  shadow: z.boolean(),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  strokeColor: z.string(),
  fillColor: z.string(),
  shadowColor: z.string(),
  head: z.boolean(),
});

export type OutlineDrawProps = z.infer<typeof outlineDrawSchema>;

export const outlineDrawDefaults: OutlineDrawProps = {
  text: 'Draw\nattention',
  delay: 6,
  drawDuration: 48,
  fillDelay: 6,
  stagger: 1.5,
  ease: 'easeOutCubic',
  reverse: false,
  loop: false,
  fillMode: 'wipe',
  wipeFrom: 'left',
  strokeStyle: 'solid',
  dashLength: 14,
  marching: false,
  strokeWidth: 4,
  letterSpacing: -4,
  shadow: false,
  y: 44,
  fontSize: 176,
  fontWeight: 800,
  strokeColor: '#A78BFA',
  fillColor: '#ffffff',
  shadowColor: '#A78BFA',
  head: false,
};

const FILL = 13.5;
const HOLD = 42;
const easeOut = (t: number) => 1 - (1 - t) ** 2;

export const outlineDrawLength = (p: OutlineDrawProps) => (graphemes(p.text.replace(/\n/g, '')).length - 1) * p.stagger + Math.max(p.drawDuration, p.drawDuration * 0.5 + p.fillDelay + FILL);

export const OutlineDraw: React.FC<OutlineDrawProps> = (p) => {
  const frame = useFrame30();
  const u = useUnit();
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const root = useRef<HTMLSpanElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const lines = p.text.split('\n').map((line) => graphemes(line));
  const chars = lines.flat();
  const size = p.fontSize * u;
  const total = outlineDrawLength(p);
  const local = frame - p.delay;
  const back = 9 + total / 2.2;
  const cycle = total + HOLD + back;
  const at = p.loop ? ((local % cycle) + cycle) % cycle : local;
  const head = local < 0 ? 0 : !p.loop || at < total + HOLD ? Math.min(at, total) : Math.max(0, total - (at - total - HOLD) * 2.2);
  const settled = !p.loop && local >= total;
  const dash = p.strokeStyle === 'dashed' ? `${p.dashLength * u} ${p.dashLength * u * 0.6}` : p.strokeStyle === 'dotted' ? `0.1 ${p.dashLength * u}` : undefined;

  usePaint(() => {
    const box = root.current;
    const art = svg.current;
    if (!box || !art) return;
    const spans = Array.from(box.querySelectorAll<HTMLElement>('[data-char]'));
    const glyphs = Array.from(art.querySelectorAll<SVGGElement>('[data-glyph]'));
    const n = glyphs.length;
    const length = size * 9;
    art.setAttribute('width', String(box.offsetWidth));
    art.setAttribute('height', String(box.offsetHeight));
    art.setAttribute('viewBox', `0 0 ${box.offsetWidth} ${box.offsetHeight}`);
    glyphs.forEach((glyph, i) => {
      const span = spans[i];
      const probe = span?.parentElement?.querySelector<HTMLElement>('[data-base]');
      if (!span || !probe) return;
      const x = span.offsetLeft;
      const top = span.offsetTop;
      const w = span.offsetWidth;
      const h = span.offsetHeight;
      const base = probe.offsetTop;
      const t = head - (p.reverse ? n - 1 - i : i) * p.stagger;
      const drawn = easings[p.ease](clamp01(t / Math.max(p.drawDuration, 0.01)));
      const filled = p.fillMode === 'none' ? 0 : easeOut(clamp01((t - p.drawDuration * 0.5 - p.fillDelay) / FILL));
      const cut = p.fillMode === 'wipe' ? filled : 1;
      const across = p.wipeFrom === 'left' || p.wipeFrom === 'right';
      const set = (name: string, attrs: Record<string, number>, style?: Record<string, string>) => {
        const el = glyph.querySelector<SVGElement>(`[data-${name}]`);
        if (!el) return;
        Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, String(value)));
        if (style) Object.assign(el.style, style);
      };
      set('mask', { x: x - size, y: top - size, width: w + size * 2, height: h + size * 2 });
      set('draw', { x, y: base }, { strokeDasharray: `${length} ${length}`, strokeDashoffset: String(length * (1 - drawn)) });
      set('wipe', { x: p.wipeFrom === 'right' ? x + w * (1 - cut) : x, y: p.wipeFrom === 'bottom' ? top + h * (1 - cut) : top, width: across ? w * cut : w, height: across ? h : h * cut });
      set('fill', { x, y: base }, { opacity: String(p.fillMode === 'fade' ? filled : filled > 0 ? 1 : 0) });
      set('shadow', { x, y: base }, { opacity: String(filled * 0.55), transform: `translate(${0.045 * filled}em, ${0.06 * filled}em)` });
      set('head', { x, y: base }, { opacity: drawn > 0 && drawn < 1 ? '1' : '0', strokeDasharray: `0.1 ${length * 2}`, strokeDashoffset: String(-length * drawn) });
      const keep = p.marching || p.fillMode === 'none';
      set('stroke', { x, y: base }, { opacity: String(drawn <= 0 ? 0 : keep ? 1 : 1 - filled), strokeDashoffset: settled && p.marching && dash ? String(-((local - total) / 30) * 28 * u) : '' });
    });
  }, [frame, JSON.stringify(p), u]);

  let index = 0;
  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight} lineHeight={1.15} letterSpacing={`${p.letterSpacing * u}px`}>
      <span ref={root} style={{ position: 'relative', display: 'inline-block', whiteSpace: 'pre' }}>
        <span style={{ visibility: 'hidden', display: 'inline-block' }}>
          {lines.map((line, l) => (
            <span key={l} style={{ display: 'block' }}>
              <span data-base="" style={{ display: 'inline-block', width: 0, height: 0 }} />
              {line.map((char, c) => (
                <span key={c} data-char="" style={{ display: 'inline-block' }}>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </span>
        <svg ref={svg} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', letterSpacing: 0 }}>
          {chars.map((char) => {
            const i = index++;
            const blank = !char.trim();
            return (
              <g key={i} data-glyph="" display={blank ? 'none' : undefined}>
                <clipPath id={`${id}c${i}`}>
                  <rect data-wipe="" />
                </clipPath>
                <mask data-mask="" id={`${id}m${i}`} maskUnits="userSpaceOnUse">
                  <text data-draw="" fill="none" stroke="#fff" strokeWidth={(p.strokeWidth + 2) * u} strokeLinejoin="round">
                    {char}
                  </text>
                </mask>
                {p.shadow ? (
                  <text data-shadow="" fill={p.shadowColor || p.strokeColor} clipPath={`url(#${id}c${i})`} style={{ opacity: 0 }}>
                    {char}
                  </text>
                ) : null}
                <text data-fill="" fill={p.fillColor} clipPath={`url(#${id}c${i})`} style={{ opacity: 0 }}>
                  {char}
                </text>
                <text
                  data-stroke=""
                  fill="none"
                  stroke={p.strokeColor}
                  strokeWidth={p.strokeWidth * u}
                  strokeLinejoin="round"
                  strokeLinecap={p.strokeStyle === 'dotted' ? 'round' : 'butt'}
                  strokeDasharray={dash}
                  mask={`url(#${id}m${i})`}
                  style={{ opacity: 0 }}
                >
                  {char}
                </text>
                {p.head ? (
                  <text data-head="" fill="none" stroke={p.strokeColor} strokeWidth={p.strokeWidth * 2.6 * u} strokeLinecap="round" style={{ opacity: 0 }}>
                    {char}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
      </span>
    </TextBlock>
  );
};
