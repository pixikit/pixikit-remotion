import { loadFont } from '@remotion/google-fonts/Caveat';

const { fontFamily } = loadFont('normal', { weights: ['600', '700'], subsets: ['latin'] });

/** A handwritten face for notes and photo captions. */
export const HAND = `${fontFamily}, cursive`;
