import { HugeiconsIcon } from '@hugeicons/react';
import { CpuIcon } from '@hugeicons/core-free-icons';
import { resolveBrandLogo, resolveProviderLogo } from '../lib/brandLogos';

interface BrandLogoProps {
  /** Strings inspected for a brand match, most specific first. */
  text: Array<string | undefined | null>;
  /** Icon drawn when the brand has no bundled mark. */
  fallback: typeof CpuIcon;
  size?: number;
  /** Which rule set to read: model vendors, or the machine a compute node brings. */
  scope?: 'model' | 'provider';
}

export function BrandLogo({ text, fallback, size = 20, scope = 'model' }: BrandLogoProps) {
  const slug = scope === 'provider' ? resolveProviderLogo(...text) : resolveBrandLogo(...text);
  if (!slug) return <HugeiconsIcon icon={fallback} size={size} />;
  const src = `/logos/${slug}.svg`;
  return (
    <span
      aria-hidden="true"
      className="block"
      style={{
        width: size,
        height: size,
        backgroundColor: `var(--logo-${slug})`,
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  );
}
