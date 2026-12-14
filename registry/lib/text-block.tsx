import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from './fonts';
import { useUnit } from './motion';
import { graphemes, textLines, type SplitBy } from './split-text';

type BlockProps = {
  /** Centre of the block, as a percent of the frame height. */
  y: number;
  /** Text size for a 1080 wide frame. */
  fontSize: number;
  fontWeight?: number;
  color?: string;
  /** Width of the block, as a percent of the frame width. */
  width?: number;
  lineHeight?: number;
  letterSpacing?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

/** A centred block of display type over the frame it is given. */
export const TextBlock: React.FC<BlockProps> = ({ y, fontSize, fontWeight = 700, color, width = 88, lineHeight = 1.12, letterSpacing = '-0.03em', style, children }) => {
  const u = useUnit();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: `${(100 - width) / 2}%`,
          width: `${width}%`,
          top: `${y}%`,
          transform: 'translateY(-50%)',
          textAlign: 'center',
          fontFamily: FONT,
          fontSize: fontSize * u,
          fontWeight,
          lineHeight,
          letterSpacing,
          color,
          ...style,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

type PiecesProps = {
  text: string;
  by: SplitBy;
  /** Draws one piece. The index counts across the whole text. */
  render: (content: string, index: number) => React.ReactNode;
};

/** Text laid out as lines of words, split into characters, words or lines that never break inside a word. */
export const Pieces: React.FC<PiecesProps> = ({ text, by, render }) => {
  let index = 0;
  return (
    <>
      {textLines(text).map((line, l) => (
        <span key={l} style={{ display: 'block' }}>
          {by === 'lines'
            ? render(line.join(' '), index++)
            : line.map((word, w) => (
                <React.Fragment key={w}>
                  {w > 0 ? ' ' : null}
                  {by === 'words' ? (
                    render(word, index++)
                  ) : (
                    <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>{graphemes(word).map((char) => render(char, index++))}</span>
                  )}
                </React.Fragment>
              ))}
        </span>
      ))}
    </>
  );
};
