import { loadFont } from '@remotion/google-fonts/GeistMono';

const { fontFamily } = loadFont('normal', { weights: ['400', '500', '600'], subsets: ['latin'] });

/** The face of terminals and code. */
export const MONO = `${fontFamily}, ui-monospace, Menlo, monospace`;
