import { loadFont } from '@remotion/google-fonts/Lora';

const { fontFamily } = loadFont('normal', { weights: ['500', '600', '700'], subsets: ['latin'] });

/** A serif face for print and article looks. */
export const SERIF = `${fontFamily}, Georgia, serif`;
