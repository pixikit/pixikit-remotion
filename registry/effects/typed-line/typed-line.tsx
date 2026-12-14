import React, { useMemo } from 'react';
import { Easing, random } from 'remotion';
import { z } from 'zod';
import { clamp01, useFrame30 } from '../../lib/motion';
import { graphemes } from '../../lib/split-text';
import { TextBlock } from '../../lib/text-block';

export const typedLineSchema = z.object({
  sentences: z.array(z.string()),
  prefix: z.string(),
  typingFrames: z.number().min(0.25).max(30),
  initialDelay: z.number().min(0).max(300),
  pauseFrames: z.number().min(0).max(600),
  deletingFrames: z.number().min(0.25).max(30),
  deleteMode: z.enum(['backspace', 'select']),
  typeEffect: z.enum(['none', 'fade', 'blur', 'rise']),
  mistakes: z.number().min(0).max(5),
  variableSpeed: z.boolean(),
  variableSpeedMin: z.number().min(0.25).max(30),
  variableSpeedMax: z.number().min(0.25).max(30),
  loop: z.boolean(),
  reverseMode: z.boolean(),
  showCursor: z.boolean(),
  cursorStyle: z.enum(['character', 'bar', 'block', 'underscore']),
  cursorCharacter: z.string(),
  cursorBlinkFrames: z.number().min(2).max(120),
  hideCursorWhileTyping: z.boolean(),
  align: z.enum(['left', 'center']),
  y: z.number().min(0).max(100),
  fontSize: z.number().min(20).max(400),
  fontWeight: z.number().min(100).max(900),
  color: z.string(),
  textColors: z.array(z.string()),
  prefixColor: z.string(),
  cursorColor: z.string(),
  seed: z.number().min(0).max(9999),
  respectPunctuation: z.boolean(),
});

export type TypedLineProps = z.infer<typeof typedLineSchema>;

export const typedLineDefaults: TypedLineProps = {
  sentences: ['Plan the week.', 'Post everywhere.'],
  prefix: '',
  typingFrames: 2,
  initialDelay: 6,
  pauseFrames: 30,
  deletingFrames: 1,
  deleteMode: 'backspace',
  typeEffect: 'none',
  mistakes: 0,
  variableSpeed: false,
  variableSpeedMin: 2,
  variableSpeedMax: 4,
  loop: true,
  reverseMode: false,
  showCursor: true,
  cursorStyle: 'bar',
  cursorCharacter: '|',
  cursorBlinkFrames: 15,
  hideCursorWhileTyping: false,
  align: 'center',
  y: 44,
  fontSize: 100,
  fontWeight: 800,
  color: '#ffffff',
  textColors: [],
  prefixColor: '#4da3ff',
  cursorColor: '#4da3ff',
  seed: 1,
  respectPunctuation: false,
};

const KEYS = 'abcdefghijklmnopqrstuvwxyz';
const ENTER = 10;
const EASE_OUT = Easing.bezier(0, 0, 0.58, 1);
const EASE_IN_OUT = Easing.bezier(0.42, 0, 0.58, 1);

type Glyph = { char: string; born: number; id: number };
type Step = { at: number; chars: Glyph[]; picked: number; index: number; busy: boolean };

const timeline = (p: TypedLineProps) => {
  const steps: Step[] = [];
  let at = 0;
  let draws = 0;
  let id = 0;
  const r = () => random(`${p.seed}-${draws++}`);
  const pace = () => (p.variableSpeed ? p.variableSpeedMin + r() * Math.max(0, p.variableSpeedMax - p.variableSpeedMin) : p.typingFrames);
  p.sentences.forEach((text, index) => {
    let chars: Glyph[] = [];
    const draw = (busy: boolean, picked = 0) => steps.push({ at, chars: [...chars], picked, index, busy });
    const put = (char: string) => {
      const glyph = { char, born: at, id: id++ };
      if (p.reverseMode) chars.unshift(glyph);
      else chars.push(glyph);
    };
    const take = () => (p.reverseMode ? chars.shift() : chars.pop());
    const sentence = graphemes(text);
    draw(false);
    at += p.initialDelay;
    for (const char of p.reverseMode ? [...sentence].reverse() : sentence) {
      if (p.mistakes > 0 && /[a-z]/i.test(char) && r() < p.mistakes * 0.2) {
        const wrong = KEYS[Math.floor(r() * KEYS.length)];
        put(char === char.toUpperCase() ? wrong.toUpperCase() : wrong);
        draw(true);
        at += pace() + 8;
        take();
        draw(true);
        at += Math.max(2, p.deletingFrames * 2);
      }
      put(char);
      draw(true);
      at += pace();
      if (p.respectPunctuation && /[.!?,;:]/.test(char)) at += p.typingFrames * (/[.!?]/.test(char) ? 6 : 3);
    }
    draw(false);
    if (!p.loop && index === p.sentences.length - 1) return;
    at += p.pauseFrames;
    if (p.deleteMode === 'select') {
      for (let n = 1; n <= chars.length; n++) {
        draw(true, n);
        at += p.deletingFrames;
      }
      at += 7;
      chars = [];
      draw(true);
    } else {
      while (chars.length) {
        take();
        draw(true);
        at += p.deletingFrames;
      }
    }
  });
  return { steps, length: Math.max(1, at) };
};

export const typedLineLength = (p: TypedLineProps) => Math.ceil(timeline(p).length);

const enter = (effect: TypedLineProps['typeEffect'], age: number): React.CSSProperties => {
  if (effect === 'none' || age >= ENTER) return {};
  const e = EASE_OUT(clamp01(age / ENTER));
  if (effect === 'blur') return { opacity: e, filter: `blur(${0.06 * (1 - e)}em)` };
  if (effect === 'rise') return { opacity: e, transform: `translateY(${0.45 * (1 - e)}em)` };
  return { opacity: e };
};

const SHAPES: Record<Exclude<TypedLineProps['cursorStyle'], 'character'>, React.CSSProperties> = {
  bar: { top: '-0.1em', bottom: '-0.12em', width: '0.08em', background: 'currentColor' },
  block: { top: '-0.1em', bottom: '-0.12em', width: '0.55em', background: 'currentColor', opacity: 0.85 },
  underscore: { bottom: '-0.08em', width: '0.6em', height: '0.09em', background: 'currentColor' },
};

export const TypedLine: React.FC<TypedLineProps> = (p) => {
  const frame = useFrame30();
  const key = JSON.stringify(p);
  const { steps, length } = useMemo(() => timeline(JSON.parse(key) as TypedLineProps), [key]);
  const at = p.loop ? frame % length : frame;
  let now = steps[0];
  for (const step of steps) {
    if (step.at > at) break;
    now = step;
  }
  if (!now) return null;

  const from = now.chars.length - now.picked;
  const words: { glyph: Glyph; i: number }[][] = [];
  now.chars.forEach((glyph, i) => {
    const space = /\s/.test(glyph.char);
    const last = words[words.length - 1];
    if (!last || space || /\s/.test(last[0].glyph.char)) words.push([{ glyph, i }]);
    else last.push({ glyph, i });
  });

  const span = Math.max(2, p.cursorBlinkFrames);
  const beat = (at - now.at) / span;
  const turn = Math.floor(beat);
  const swing = EASE_IN_OUT(turn % 2 === 1 ? 1 - (beat - turn) : beat - turn);
  const blink = now.busy ? 1 : swing < 0.35 ? 1 : 1 - (swing - 0.35) / 0.65;
  const cursorOpacity = p.hideCursorWhileTyping && now.busy ? 0 : blink;
  const color = p.textColors.length ? p.textColors[now.index % p.textColors.length] : undefined;

  return (
    <TextBlock y={p.y} fontSize={p.fontSize} fontWeight={p.fontWeight} color={p.color} style={{ transform: 'translateY(-0.56em)', textAlign: p.align, whiteSpace: 'pre-wrap', overflowWrap: 'break-word' }}>
      {p.prefix ? <span style={{ color: p.prefixColor }}>{p.prefix}</span> : null}
      <span style={{ color }}>
        {words.map((word, w) => (
          <span key={w} style={{ display: 'inline-block', whiteSpace: 'pre' }}>
            {word.map(({ glyph, i }) => (
              <span key={glyph.id} style={{ display: 'inline-block', whiteSpace: 'pre', background: i >= from ? '#2f6fed' : undefined, color: i >= from ? '#ffffff' : undefined, ...enter(p.typeEffect, at - glyph.born) }}>
                {glyph.char}
              </span>
            ))}
          </span>
        ))}
      </span>
      <span style={{ position: 'relative', display: 'inline-block', width: 0, height: '1em', verticalAlign: 'baseline' }}>
        {p.showCursor ? (
          <span style={{ position: 'absolute', inset: 0, color: p.cursorColor, opacity: cursorOpacity }}>
            {p.cursorStyle === 'character' ? (
              <span style={{ position: 'absolute', left: '0.08em', bottom: '-0.22em', lineHeight: 1.2, whiteSpace: 'pre' }}>{p.cursorCharacter}</span>
            ) : (
              <span style={{ position: 'absolute', left: '0.08em', display: 'block', ...SHAPES[p.cursorStyle] }} />
            )}
          </span>
        ) : null}
      </span>
    </TextBlock>
  );
};
