export type BotanicalKind =
  | 'five-petal'
  | 'daisy'
  | 'wildflower'
  | 'abstract'
  | 'petal'
  | 'leaf';

export const BOTANICAL_PALETTE = {
  rose: '#F2B5C4',
  coral: '#FF895A',
  peach: '#FBC4AB',
  lavender: '#C8B6E2',
  butter: '#F6C94B',
  botanicalGreen: '#6B9E78',
  mint: '#83E6C1',
  ivory: '#F7F5F0',
  cobalt: '#3158D9',
};

export const SECTION_PALETTES: Record<string, string[]> = {
  hero: [BOTANICAL_PALETTE.rose, BOTANICAL_PALETTE.coral, BOTANICAL_PALETTE.mint, BOTANICAL_PALETTE.butter, BOTANICAL_PALETTE.cobalt],
  about: [BOTANICAL_PALETTE.peach, BOTANICAL_PALETTE.rose, BOTANICAL_PALETTE.botanicalGreen, BOTANICAL_PALETTE.lavender],
  research: [BOTANICAL_PALETTE.cobalt, BOTANICAL_PALETTE.lavender, BOTANICAL_PALETTE.mint],
  publications: [BOTANICAL_PALETTE.lavender, BOTANICAL_PALETTE.cobalt, BOTANICAL_PALETTE.rose],
  projects: [BOTANICAL_PALETTE.coral, BOTANICAL_PALETTE.butter, BOTANICAL_PALETTE.mint, BOTANICAL_PALETTE.cobalt],
  experience: [BOTANICAL_PALETTE.botanicalGreen, BOTANICAL_PALETTE.peach, BOTANICAL_PALETTE.rose],
  skills: [BOTANICAL_PALETTE.mint, BOTANICAL_PALETTE.butter, BOTANICAL_PALETTE.lavender],
  achievements: [BOTANICAL_PALETTE.butter, BOTANICAL_PALETTE.rose, BOTANICAL_PALETTE.cobalt],
  contact: [BOTANICAL_PALETTE.rose, BOTANICAL_PALETTE.coral, BOTANICAL_PALETTE.mint],
};

// Custom SVG path definitions (centered around 0,0 in a ~24x24 space)
export const BOTANICAL_SVG_PATHS: Record<BotanicalKind, string[]> = {
  'five-petal': [
    'M0,-2 C2,-8 6,-8 4,-2 C9,-4 10,1 4,2 C7,7 2,9 0,4 C-2,9 -7,7 -4,2 C-10,1 -9,-4 -4,-2 C-6,-8 -2,-8 0,-2 Z',
  ],
  daisy: [
    'M0,-10 C1.6,-10 2,-3 0,-1 C2,-3 7,-7 8.5,-5.5 C10,-4 4,0 1,0 C4,0 10,4 8.5,5.5 C7,7 2,3 0,1 C2,3 1.6,10 0,10 C-1.6,10 -2,3 0,1 C-2,3 -7,7 -8.5,5.5 C-10,4 -4,0 -1,0 C-4,0 -10,-4 -8.5,-5.5 C-7,-7 -2,-3 0,-1 C-2,-3 -1.6,-10 0,-10 Z',
  ],
  wildflower: [
    'M0,-9 C3,-5 3,-2 0,0 C2,-3 6,-4 8,-1 C5,2 2,2 0,0 C3,2 4,6 1,8 C-2,5 -2,2 0,0 C-2,2 -6,4 -8,1 C-5,-2 -2,-2 0,0 C-3,-2 -3,-5 0,-9 Z',
  ],
  abstract: [
    'M0,-8 C5,-8 8,-3 5,1 C8,4 4,9 0,6 C-4,9 -8,4 -5,1 C-8,-3 -5,-8 0,-8 Z',
  ],
  petal: [
    'M0,-8 C4,-5 4,3 0,8 C-4,3 -4,-5 0,-8 Z',
  ],
  leaf: [
    'M0,-9 C5,-4 5,4 0,9 C-5,4 -5,-4 0,-9 Z',
  ],
};
