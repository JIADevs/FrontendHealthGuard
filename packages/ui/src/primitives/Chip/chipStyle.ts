import type { Tone } from '../../tokens/tones';
import type { ChipColor } from './Chip.types';

export const toneFromColor: Record<ChipColor, Tone> = {
  // A + C: el chip de atributo es gris; el color queda para el estado
  default: 'neutral',
  green: 'success',
  amber: 'medication',
};

/** Alto mínimo de la variante `option` (token `chip.height-option`, MASTER §6). */
export const OPTION_HEIGHT = 44;
