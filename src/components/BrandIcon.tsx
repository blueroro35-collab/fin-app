import { getBrandIcon } from '../utils/iconRegistry';

interface BrandIconProps {
  name: string;
  iconSlug?: string;
  hasLogo: boolean;
  fallbackColor?: string;
  /** pixel size of the square container */
  size?: number;
  className?: string;
}

/**
 * Renders a real brand logo from simple-icons when available, otherwise a
 * colored circular badge with the service's initial. Never a broken icon,
 * never an emoji.
 */
export default function BrandIcon({
  name,
  iconSlug,
  hasLogo,
  fallbackColor,
  size = 44,
  className = '',
}: BrandIconProps) {
  const icon = hasLogo ? getBrandIcon(iconSlug) : undefined;

  if (icon) {
    const bg = `#${icon.hex}`;
    const isLight = isLightColor(icon.hex);
    const glyph = isLight ? '#191F28' : '#FFFFFF';
    return (
      <div
        className={`flex items-center justify-center rounded-full shrink-0 ${className}`}
        style={{ width: size, height: size, backgroundColor: bg }}
        aria-label={name}
      >
        <svg
          role="img"
          viewBox="0 0 24 24"
          width={size * 0.5}
          height={size * 0.5}
          fill={glyph}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d={icon.path} />
        </svg>
      </div>
    );
  }

  const color = fallbackColor || '#8B95A1';
  const initial = getInitial(name);
  return (
    <div
      className={`flex items-center justify-center rounded-full shrink-0 font-bold ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        color: '#FFFFFF',
        fontSize: size * (initial.length > 1 ? 0.34 : 0.42),
      }}
      aria-label={name}
    >
      {initial}
    </div>
  );
}

function getInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  const first = trimmed[0];
  if (/[가-힣]/.test(first)) return first;
  return first.toUpperCase();
}

function isLightColor(hex: string): boolean {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.85;
}
