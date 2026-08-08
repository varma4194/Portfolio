export type TransitionKey = 'personal' | 'portfolio' | 'ladakh' | 'spiti';

export interface TransitionTheme {
  cls: string;
  eye: string;
  name: string;
  tag: string;
}

export const THEMES: Record<TransitionKey, TransitionTheme> = {
  personal: {
    cls: 'theme-personal',
    eye: "entering ravi's world",
    name: 'Beyond the <span class="pp-accent">Screen.</span>',
    tag: 'Buckle up. This is the good stuff.',
  },
  portfolio: {
    cls: 'theme-portfolio',
    eye: 'back to the code',
    name: 'Ravi <span class="pp-accent">Varma.</span>',
    tag: 'Where the shipping happens.',
  },
  ladakh: {
    cls: 'theme-ladakh',
    eye: 'heading north',
    name: 'Into <span class="pp-accent">Ladakh.</span>',
    tag: 'Land of high passes. Route that changed everything.',
  },
  spiti: {
    cls: 'theme-spiti',
    eye: 'into the cold desert',
    name: 'Into <span class="pp-accent">Spiti Valley.</span>',
    tag: 'Middle Land. Last villages on earth.',
  },
};

export const ROUTE_TO_THEME_KEY: Record<string, TransitionKey> = {
  '/': 'portfolio',
  '/personal': 'personal',
  '/spiti': 'spiti',
  '/ladakh': 'ladakh',
};
