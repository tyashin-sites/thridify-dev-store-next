import { getBrandKit } from '@/lib/brand-kit';

/**
 * Brand-kit logo first; the lockup below is the fallback while the kit has none.
 * Header and footer are both light, so the light-background logo is right in both.
 *
 * Thridify brand lockup — the official layered-squares mark + green wordmark.
 *
 * Uses the real brand asset at /brand/thridify-logo.png (green "Thridify"
 * wordmark, visible on the light header/footer). This REPLACED an earlier
 * cream-wordmark asset that was invisible on light chrome, and a stopgap
 * inline-SVG approximation. `className` controls the rendered height.
 */
export async function Logo({ className = 'h-7' }: { className?: string }) {
  const { logo } = await getBrandKit();
  return (
    <img
      src={logo.light || '/brand/thridify-logo.png'}
      alt="Thridify"
      className={`${className} w-auto max-w-[11rem] object-contain`}
    />
  );
}
