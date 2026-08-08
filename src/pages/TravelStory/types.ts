export interface Chapter {
  num: string;
  day: string;
  icon: string;
  location: string;
  subtitle: string;
  coords: [number, number];
  zoom: number;
  alt: string;
  tmp: string;
  routeEndIdx: number;
  story: string;
  pull: string;
  photos: string[];
  stats: string[];
  /** Spiti-only fields (trip meter + ambient effects) */
  cond?: string;
  condIcon?: string;
  km?: number;
  mood?: 'warm' | 'cool';
  /** Ambient effect triggers for this chapter (Spiti only) */
  water?: boolean;
  snow?: boolean;
  /** Darken atmosphere overlay for this chapter (Spiti only, e.g. night arrival) */
  darken?: boolean;
}

export interface Track {
  src: string;
  name: string;
}

export interface TravelStoryData {
  themeKey: 'spiti' | 'ladakh';
  navEyebrow: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    eyebrow: string;
    titleHtml: string;
    sub: string;
    quote?: string;
    stats: { val: string; lab: string }[];
    /** Spiti-only prayer-flags SVG in the hero */
    flags?: boolean;
    mountainFill: string;
  };
  outro: {
    eyebrow: string;
    headingHtml: string;
    quote?: string;
    sub: string;
    stats: { val: string; lab: string }[];
    nextTrip: { to: string; themeKey: 'spiti' | 'ladakh'; label: string };
  };
  chapters: Chapter[];
  routeDense: [number, number][];
  tracks: Track[];
  /** Route indices that should render an "icy" pin variant (Spiti only) */
  pinOverrides?: Record<number, boolean>;
  /** Whether to show the trip distance meter overlay (Spiti only) */
  tripMeter?: boolean;
  /** Whether chapters can trigger mood-tinted atmosphere + water/snow ambient effects (Spiti only) */
  ambientEffects?: boolean;
  glowColor: string;
  ghostRouteColor: string;
}
