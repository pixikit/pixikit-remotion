import { loadFont } from '@remotion/google-fonts/Geist';

const { fontFamily } = loadFont('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] });

/** The face every scene is set in. */
export const FONT = `${fontFamily}, ui-sans-serif, system-ui, sans-serif`;

export const font = (size: number, weight = 700, lineHeight = 1) => `${weight} ${size}px/${lineHeight} ${FONT}`;
