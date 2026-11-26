// Placeholder artwork: a moody gradient backdrop with a perfume bottle silhouette.
// Replace with <Image /> once you have real product photography.

type Props = {
  hue: number;
  variant?: "bottle" | "vial" | "trio" | "scene";
  dark?: boolean;
  className?: string;
};

export default function Art({ hue, variant = "bottle", dark = false, className = "" }: Props) {
  const bg = dark
    ? `radial-gradient(120% 90% at 50% 20%, hsl(${hue} 35% 26%), hsl(${hue} 30% 8%))`
    : `radial-gradient(120% 90% at 50% 10%, hsl(${hue} 45% 82%), hsl(${hue} 35% 52%))`;
  const glass = `hsl(${hue} 60% ${dark ? 55 : 40}%)`;
  const cap = dark ? "#c9a24a" : "#1d1d1d";

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: bg }}>
      <svg viewBox="0 0 200 240" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden>
        <defs>
          <linearGradient id={`g${hue}${variant}`} x1="0" x2="1">
            <stop offset="0" stopColor={glass} stopOpacity="0.95" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor={glass} stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="226" rx="80" ry="8" fill="#000" opacity="0.18" />
        {variant === "vial" && (
          <g>
            <rect x="88" y="70" width="24" height="150" rx="6" fill={`url(#g${hue}${variant})`} />
            <rect x="86" y="44" width="28" height="30" rx="3" fill={cap} />
          </g>
        )}
        {variant === "bottle" && (
          <g>
            <rect x="60" y="110" width="80" height="112" rx="10" fill={`url(#g${hue}${variant})`} />
            <rect x="88" y="94" width="24" height="18" fill={glass} opacity="0.8" />
            <rect x="80" y="62" width="40" height="34" rx="4" fill={cap} />
            <rect x="74" y="150" width="52" height="30" fill="#fff" opacity="0.75" />
          </g>
        )}
        {variant === "trio" && (
          <g>
            {[40, 100, 160].map((x, i) => (
              <g key={x}>
                <rect x={x - 22} y={128 - i * 8} width="44" height={94 + i * 8} rx="8" fill={`url(#g${hue}${variant})`} />
                <rect x={x - 12} y={104 - i * 8} width="24" height="24" rx="3" fill={cap} />
              </g>
            ))}
          </g>
        )}
        {variant === "scene" && (
          <g opacity="0.85">
            <rect x="20" y="150" width="160" height="80" fill="#000" opacity="0.25" />
            <rect x="70" y="96" width="60" height="96" rx="8" fill={`url(#g${hue}${variant})`} />
            <rect x="88" y="72" width="24" height="26" rx="3" fill={cap} />
          </g>
        )}
      </svg>
    </div>
  );
}
