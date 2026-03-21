/**
 * Mix-O Logo Component
 * 
 * Design: Text-only logo
 * - "Mix-" → Outfit weight 200, color #1a1714 (ink)
 * - "O" → Outfit weight 200, color #b8722e (copper)
 * - On dark backgrounds: "Mix-" → #faf8f4 (warm-white), "O" → #c8854a (copper-mid)
 */

interface LogoProps {
  isDark?: boolean;
  className?: string;
}

export default function Logo({ isDark = false, className = "" }: LogoProps) {
  return (
    <div className={`font-outfit font-extralight text-2xl tracking-tight ${className}`}>
      <span style={{ color: isDark ? 'var(--warm-white)' : 'var(--ink)' }}>Mix-</span>
      <span style={{ color: isDark ? 'var(--copper-mid)' : 'var(--copper)' }}>O</span>
    </div>
  );
}
