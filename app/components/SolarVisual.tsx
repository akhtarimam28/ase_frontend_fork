import Image from "next/image";
// Illustrated stand-in for photography. Pass `src` (e.g. "/images/hero.jpg") to show a real photo instead.
type Variant = "sky" | "panels" | "field" | "dusk";

const SKIES: Record<Variant, [string, string]> = {
  sky: ["#7aa7d6", "#c9dcef"],
  panels: ["#9fbcd9", "#e6eef6"],
  field: ["#8fb8e0", "#dfeaf3"],
  dusk: ["#2b2f45", "#f0956b"],
};

export default function SolarVisual({
  variant = "sky",
  src,
  alt = "",
  className = "",
}: {
  variant?: Variant;
  src?: string;
  alt?: string;
  className?: string;
}) {
  if (src) {
    // next/image serves AVIF/WebP at quality 90: HD look, far fewer bytes, lazy by default.
    return (
      <span className="relative block h-full w-full">
        <Image src={src} alt={alt} fill quality={90} sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover ${className}`} />
      </span>
    );
  }
  const [top, bottom] = SKIES[variant];
  const id = `sv-${variant}`;
  const ground = variant === "field" ? "#5d7d3e" : variant === "dusk" ? "#1d1f2b" : "#41566e";
  return (
    <svg
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={alt || "Solar panels"}
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
        <linearGradient id={`${id}-cell`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c2f4d" />
          <stop offset="0.55" stopColor="#2f4f7a" />
          <stop offset="1" stopColor="#5d7fae" />
        </linearGradient>
        <pattern id={`${id}-grid`} width="36" height="22" patternUnits="userSpaceOnUse">
          <rect width="36" height="22" fill={`url(#${id}-cell)`} />
          <path d="M0 0H36M0 0V22" stroke="#c7d4e4" strokeWidth="1.4" opacity="0.7" />
        </pattern>
      </defs>
      <rect width="800" height="600" fill={`url(#${id}-sky)`} />
      {variant === "dusk" && <circle cx="600" cy="300" r="60" fill="#ffb27a" opacity="0.8" />}
      {variant === "field" && (
        <path d="M0 330 C150 260 260 300 380 270 S640 240 800 290 V600 H0Z" fill="#6f8a5a" opacity="0.85" />
      )}
      <rect y="380" width="800" height="220" fill={ground} />
      <g transform={variant === "panels" ? "translate(-120 160) skewX(-28) scale(1.25 1)" : "translate(-60 300) skewX(-32)"}>
        {Array.from({ length: variant === "panels" ? 3 : 4 }).map((_, row) => (
          <g key={row} transform={`translate(${row * 40} ${row * 95})`}>
            <rect width="900" height="80" fill={`url(#${id}-grid)`} />
            <rect y="80" width="900" height="6" fill="#8a97a6" />
          </g>
        ))}
      </g>
    </svg>
  );
}
