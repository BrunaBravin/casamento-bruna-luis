/**
 * OrnamentDivider — Divisor ornamental SVG com motivo de roseira
 * Cores: dourado (#c9a84c), borgonha (#900020), verde (#0a5c0a)
 */

interface OrnamentDividerProps {
  variant?: "gold" | "silver";
  className?: string;
}

export default function OrnamentDivider({ variant = "gold", className = "" }: OrnamentDividerProps) {
  const mainColor = variant === "gold" ? "#c9a84c" : "#a8b4c0";
  const accentColor = variant === "gold" ? "#900020" : "#6b8fa3";

  return (
    <div className={`flex items-center justify-center py-8 ${className}`}>
      <svg width="400" height="60" viewBox="0 0 400 60" className="w-full max-w-md">
        {/* Left vine */}
        <path
          d="M0,30 Q50,10 100,30 Q120,35 140,28"
          stroke={mainColor}
          strokeWidth="1.5"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M10,30 Q30,20 50,25"
          stroke="#0a5c0a"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        {/* Left leaf */}
        <ellipse cx="60" cy="22" rx="8" ry="4" fill="#0a5c0a" opacity="0.5" transform="rotate(-20 60 22)" />
        <ellipse cx="90" cy="35" rx="7" ry="3.5" fill="#0a5c0a" opacity="0.4" transform="rotate(15 90 35)" />

        {/* Left small rose */}
        <circle cx="120" cy="28" r="5" fill={accentColor} opacity="0.7" />
        <circle cx="120" cy="28" r="3" fill={accentColor} opacity="0.9" />

        {/* Left scroll */}
        <path
          d="M140,28 Q160,15 170,25 Q175,30 170,35 Q165,28 160,30"
          stroke={mainColor}
          strokeWidth="1.5"
          fill="none"
        />

        {/* Center rose */}
        <circle cx="200" cy="30" r="10" fill={accentColor} opacity="0.8" />
        <circle cx="200" cy="30" r="7" fill={accentColor} />
        <circle cx="200" cy="30" r="4" fill={accentColor} opacity="0.6" />
        {/* Petals */}
        <ellipse cx="193" cy="25" rx="5" ry="3" fill={accentColor} opacity="0.7" transform="rotate(-30 193 25)" />
        <ellipse cx="207" cy="25" rx="5" ry="3" fill={accentColor} opacity="0.7" transform="rotate(30 207 25)" />
        <ellipse cx="193" cy="35" rx="5" ry="3" fill={accentColor} opacity="0.6" transform="rotate(30 193 35)" />
        <ellipse cx="207" cy="35" rx="5" ry="3" fill={accentColor} opacity="0.6" transform="rotate(-30 207 35)" />
        {/* Center leaves */}
        <ellipse cx="183" cy="32" rx="8" ry="3" fill="#0a5c0a" opacity="0.6" transform="rotate(-10 183 32)" />
        <ellipse cx="217" cy="32" rx="8" ry="3" fill="#0a5c0a" opacity="0.6" transform="rotate(10 217 32)" />

        {/* Diamond accents */}
        <polygon points="200,14 203,18 200,22 197,18" fill={mainColor} opacity="0.6" />
        <polygon points="200,38 203,42 200,46 197,42" fill={mainColor} opacity="0.6" />

        {/* Right scroll */}
        <path
          d="M260,28 Q240,15 230,25 Q225,30 230,35 Q235,28 240,30"
          stroke={mainColor}
          strokeWidth="1.5"
          fill="none"
        />

        {/* Right small rose */}
        <circle cx="280" cy="28" r="5" fill={accentColor} opacity="0.7" />
        <circle cx="280" cy="28" r="3" fill={accentColor} opacity="0.9" />

        {/* Right vine */}
        <path
          d="M260,28 Q280,35 300,30 Q350,10 400,30"
          stroke={mainColor}
          strokeWidth="1.5"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M350,25 Q370,20 390,30"
          stroke="#0a5c0a"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        {/* Right leaves */}
        <ellipse cx="310" cy="35" rx="7" ry="3.5" fill="#0a5c0a" opacity="0.4" transform="rotate(-15 310 35)" />
        <ellipse cx="340" cy="22" rx="8" ry="4" fill="#0a5c0a" opacity="0.5" transform="rotate(20 340 22)" />
      </svg>
    </div>
  );
}