/**
 * This site's Tyashin brand kit, read at RUNTIME (server only): a logo or colour
 * changed in the Tyashin admin reaches every page within about 5 minutes, with
 * no rebuild. Brand kit first, the site's own design as fallback
 * (tyashin-platform CLAUDE.md §15h). Never throws.
 */
import { cache } from 'react';
import { parseBrandKit, type BrandKit, type SitePalette } from './brand-kit-css';

/** This site's Tyashin project (a public id). */
const TYASHIN_PROJECT_ID = '6a8eb17da22ad461bb5634bd';
const EMPTY: BrandKit = { logo: {}, colors: {} };

export const getBrandKit = cache(async (): Promise<BrandKit> => {
  const origin = (process.env.TYASHIN_API_URL || 'https://website-api.tyashin.com').replace(/\/+$/, '');
  try {
    const res = await fetch(`${origin}/api/v1/public/brand-kit.json?projectId=${TYASHIN_PROJECT_ID}`, {
      next: { revalidate: 300 },
      // A cold API answers in about 5 s. This runs at build or in background
      // revalidation, so wait: a short timeout bakes the fallback into the page.
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? parseBrandKit(await res.json()) : EMPTY;
  } catch {
    return EMPTY;
  }
});

/** Which of this site's tokens each brand-kit colour drives. */
export const SITE_PALETTE: SitePalette = {
  designed: {
    primary: '#007050',
    accent: '#FEBFCC',
    surface: '#F0F5FA',
    text: '#021F17',
    textMuted: '#5B7A6E',
    border: '#D9E4E0',
  },
  tokens: {
    primary: ['--primary|hsl', '--ring|hsl'],
    primaryContrast: ['--primary-foreground|hsl'],
    accent: ['--accent|hsl'],
    background: ['--background|hsl'],
    surface: ['--surface|hsl'],
    text: ['--foreground|hsl', '--card-foreground|hsl'],
    textMuted: ['--muted|hsl', '--muted-foreground|hsl'],
    border: ['--border|hsl', '--input|hsl'],
  },
};
