import React from 'react';
import { z } from 'zod';
import { Stage } from '../../lib/backdrop';
import { MONO } from '../../lib/font-mono';
import { font } from '../../lib/fonts';
import { useFrame30 } from '../../lib/motion';
import { Check, ease, exitOf, MINT, ROSE, spr, typed, typeFrames } from '../../lib/parts';
import { zTheme } from '../../lib/theme';

export const terminalRunSchema = z.object({
  title: z.string(),
  shell: z.string(),
  prompt: z.string(),
  command: z.string(),
  steps: z.array(z.string()),
  statuses: z.array(z.string()),
  summary: z.string(),
  duration: z.number().int().min(60).max(600),
  charsPerSecond: z.number().min(5).max(120),
  theme: zTheme,
  zoom: z.number().min(0.6).max(1.6),
});

export type TerminalRunProps = z.infer<typeof terminalRunSchema>;

export const terminalRunDefaults: TerminalRunProps = {
  title: 'Terminal',
  shell: 'zsh',
  prompt: '$',
  command: 'fopost posts create --text-file post.md --schedule queue',
  steps: ['Reading post.md', 'Fitting text to each platform', 'Adding to the queue'],
  statuses: ['done', 'done', 'done'],
  summary: 'Scheduled for the next free slot',
  duration: 150,
  charsPerSecond: 30,
  theme: 'paper',
  zoom: 1,
};

const SPIN = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

export const TerminalRun: React.FC<TerminalRunProps> = (p) => {
  const frame = useFrame30();
  const out = exitOf(frame, p.duration);
  const enter = spr(frame, 0, 'soft');
  const typeAt = 12;
  const typeEnd = typeAt + typeFrames(p.command, p.charsPerSecond);
  const shown = typed(p.command, frame, typeAt, p.charsPerSecond);
  const stepAt = (i: number) => typeEnd + 8 + i * 16;
  const doneAt = stepAt(p.steps.length) + 2;
  const text: React.CSSProperties = { fontFamily: MONO, fontSize: 36, lineHeight: '60px', fontWeight: 500 };
  return (
    <Stage theme={p.theme}>
      <div style={{ position: 'absolute', left: 60, top: 480, width: 960, minHeight: 930, borderRadius: 42, background: '#0e1014', border: '3px solid #2a2e37', boxShadow: '0 48px 120px rgba(0,0,0,0.4)', overflow: 'hidden', opacity: Math.min(1, enter * 2) * out, transform: `translateY(${(1 - enter) * 60}px) scale(${p.zoom})` }}>
        <div style={{ height: 96, background: '#181b22', borderBottom: '3px solid #2a2e37', display: 'flex', alignItems: 'center', padding: '0 33px', gap: 15 }}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
            <span key={c} style={{ width: 24, height: 24, borderRadius: 999, background: c }} />
          ))}
          <span style={{ flex: 1, textAlign: 'center', font: font(30, 600), color: '#aab1bf', marginRight: 6 }}>{p.title}</span>
          <span style={{ fontFamily: MONO, fontSize: 27, color: '#6c7484' }}>{p.shell}</span>
        </div>
        <div style={{ padding: '42px 42px 54px' }}>
          <div style={{ ...text, color: '#e7eaf0', wordBreak: 'break-word' }}>
            <span style={{ color: MINT, marginRight: 18 }}>{p.prompt}</span>
            {shown}
            <span style={{ display: 'inline-block', width: 0, height: 42, verticalAlign: '-6px', position: 'relative' }}>
              {frame < typeEnd + 6 ? <span style={{ position: 'absolute', left: 3, top: 0, width: 21, height: 42, background: '#e7eaf0', opacity: frame < typeEnd || Math.floor(frame / 8) % 2 ? 1 : 0 }} /> : null}
            </span>
            <span style={{ opacity: 0 }}>{p.command.slice(shown.length)}</span>
          </div>
          <div style={{ height: 30 }} />
          {p.steps.map((step, i) => {
            const at = stepAt(i);
            if (frame < at) return null;
            const settled = frame >= at + 11;
            const status = (p.statuses[i] ?? 'done').toLowerCase();
            const bad = status === 'fail' || status === 'error';
            return (
              <div key={i} style={{ ...text, display: 'flex', alignItems: 'center', gap: 21, color: settled ? '#c9cfda' : '#8b93a3' }}>
                <span style={{ width: 39, display: 'inline-flex', justifyContent: 'center', color: bad ? ROSE : '#f5a524' }}>{settled ? bad ? '✕' : status === 'skip' ? '–' : <Check size={39} color={MINT} draw={ease(frame, at + 11, 6)} weight={3.2} /> : SPIN[(frame - at) % SPIN.length]}</span>
                <span>{step}</span>
              </div>
            );
          })}
          <div style={{ ...text, color: MINT, fontWeight: 600, marginTop: 30, opacity: ease(frame, doneAt, 12), wordBreak: 'break-word' }}>{p.summary}</div>
        </div>
      </div>
    </Stage>
  );
};
