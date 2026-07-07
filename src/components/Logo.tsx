interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * END. wordmark.
 * Concept: the period is the point — "END" in heading ink, "." as a primary-blue accent.
 */
export default function Logo({ size = 34, className = '' }: LogoProps) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-tight text-heading ${className}`}
      style={{ fontSize: size }}
    >
      END
      <span className="text-primary">.</span>
    </span>
  );
}
