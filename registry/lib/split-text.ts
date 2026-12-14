import { random } from 'remotion';

type Segmenter = new (locale?: string, options?: { granularity: 'grapheme' }) => {
  segment: (text: string) => Iterable<{ segment: string }>;
};

/** Text as the characters a reader sees, so an emoji or an accent stays whole. */
export const graphemes = (text: string) => {
  const Seg = (Intl as unknown as { Segmenter?: Segmenter }).Segmenter;
  return Seg ? Array.from(new Seg(undefined, { granularity: 'grapheme' }).segment(text), (s) => s.segment) : Array.from(text);
};

/** Lines of words: "a b\nc" is [["a", "b"], ["c"]]. */
export const textLines = (text: string) => text.split('\n').map((line) => line.split(' ').filter(Boolean));

export type SplitBy = 'chars' | 'words' | 'lines';

/** How many pieces a text splits into. */
export const countPieces = (text: string, by: SplitBy) => {
  const lines = textLines(text);
  if (by === 'lines') return lines.length;
  if (by === 'words') return lines.reduce((n, line) => n + line.length, 0);
  return lines.reduce((n, line) => n + line.reduce((m, word) => m + graphemes(word).length, 0), 0);
};

export type StaggerFrom = 'start' | 'center' | 'end' | 'edges' | 'random';

/** The place of each piece in a stagger, 0 first. */
export const staggerRanks = (count: number, from: StaggerFrom, seed: number | string = 1) => {
  const mid = (count - 1) / 2;
  const list = Array.from({ length: count }, (_, i) => i);
  if (from === 'end') return list.map((i) => count - 1 - i);
  if (from === 'center') return list.map((i) => Math.abs(i - mid));
  if (from === 'edges') return list.map((i) => mid - Math.abs(i - mid));
  if (from === 'random') {
    const order = [...list].sort((a, b) => random(`${seed}-rank-${a}`) - random(`${seed}-rank-${b}`));
    const rank = list.map(() => 0);
    order.forEach((piece, place) => (rank[piece] = place));
    return rank;
  }
  return list;
};
