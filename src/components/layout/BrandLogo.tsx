import { cn } from '@/lib/utils';

type BrandLogoSize = 'xs' | 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  /** Optional custom logo URL (e.g. from SuperAdmin branding settings). Defaults to `/logo.png`. */
  logoUrl?: string | null;
  /** Accessible alt text for the logo image. */
  alt?: string;
  /** Preset container size matching navbar, sidebar, and auth headers. */
  size?: BrandLogoSize;
  /** Render the bare logo mark without the rounded badge container (e.g. for footers). */
  plain?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<BrandLogoSize, string> = {
  xs: 'w-8 h-8 rounded-lg p-1',
  sm: 'w-9 h-9 rounded-xl p-1.5',
  md: 'w-10 h-10 rounded-xl p-1.5',
  lg: 'w-16 h-16 rounded-2xl p-2.5',
};

const PLAIN_SIZE_CLASSES: Record<BrandLogoSize, string> = {
  xs: 'w-5 h-5',
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

/**
 * Renders the Civic Connect brand logo mark with optional SuperAdmin logo override.
 */
export function BrandLogo({
  logoUrl,
  alt = 'Civic Connect Logo',
  size = 'md',
  plain = false,
  className,
}: BrandLogoProps) {
  const src = logoUrl?.trim() || '/logo.png';

  if (plain) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={cn('object-contain flex-shrink-0 select-none', PLAIN_SIZE_CLASSES[size], className)}
      />
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center flex-shrink-0 bg-[var(--surface-container-lowest)]/90 border border-[var(--glass-border)] shadow-[0_4px_16px_rgba(56,89,169,0.16)] overflow-hidden',
        SIZE_CLASSES[size],
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-contain select-none"
      />
    </div>
  );
}
