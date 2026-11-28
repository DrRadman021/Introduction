import type { PlateVariant } from "@/data/projects";
import { toFa } from "@/lib/utils";

interface PlateProps {
  variant: PlateVariant;
  latin: string;
  index: string;
  className?: string;
}

/**
 * Project visuals are drawn, not photographed: geometric plates that stay in
 * the palette. No fake screenshots, no stock images.
 */
export function Plate({ variant, latin, index, className = "" }: PlateProps) {
  return (
    <div className={`plate ${className}`}>
      <div className="relative h-full w-full">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #EDEAE4 1px, transparent 1px), linear-gradient(to bottom, #EDEAE4 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full text-text"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.22"
            vectorEffect="non-scaling-stroke"
          >
            {variant === "map" && (
              <>
                <path d="M40 250 L120 190 L170 210 L250 120 L320 90" />
                <path d="M120 190 L140 110 L250 120" strokeDasharray="2 4" />
                <circle cx="40" cy="250" r="3" />
                <circle cx="120" cy="190" r="3" />
                <circle cx="250" cy="120" r="3" />
                <circle cx="320" cy="90" r="3" />
                <path d="M300 250 H360 M330 220 V250" />
              </>
            )}
            {variant === "orbit" && (
              <>
                <circle cx="200" cy="150" r="96" />
                <circle cx="200" cy="150" r="64" strokeDasharray="2 5" />
                <circle cx="200" cy="150" r="32" />
                <path d="M104 150 H296" strokeDasharray="1 6" />
                <circle cx="296" cy="150" r="2.5" />
                <path d="M60 260 H110 M60 272 H96" />
              </>
            )}
            {variant === "bars" && (
              <>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                  <rect
                    key={i}
                    x={40 + i * 30}
                    y={220 - ((i * 37) % 130)}
                    width="14"
                    height={30 + ((i * 37) % 130)}
                  />
                ))}
                <path d="M36 220 H364" />
                <path d="M36 60 H364" strokeDasharray="1 5" opacity="0.6" />
              </>
            )}
            {variant === "terminal" && (
              <>
                <rect x="56" y="60" width="288" height="180" />
                <path d="M56 88 H344" />
                <path d="M76 112 H180 M76 132 H240 M76 152 H150 M76 172 H210" />
                <path d="M76 200 H104" />
              </>
            )}
            {variant === "grid" && (
              <>
                <path d="M60 40 V260 H340" />
                <path d="M140 40 V260 M220 40 V260 M300 40 V260" opacity="0.4" />
                <path d="M60 100 H340 M60 180 H340" opacity="0.4" />
                <path d="M220 180 L340 40" />
                <circle cx="220" cy="180" r="3" />
              </>
            )}
            {variant === "chat" && (
              <>
                <rect x="56" y="70" width="180" height="58" />
                <rect x="164" y="148" width="180" height="58" />
                <path d="M76 92 H196 M76 108 H160" />
                <path d="M184 170 H308 M184 186 H270" />
                <path d="M56 250 H340" strokeDasharray="1 5" />
              </>
            )}
            {variant === "stack" && (
              <>
                <rect x="80" y="60" width="200" height="130" />
                <rect x="112" y="88" width="200" height="130" />
                <rect x="144" y="116" width="200" height="130" />
                <path d="M164 140 H300 M164 160 H280 M164 180 H250" />
              </>
            )}
          </g>
          <g fill="#C8102E">
            {variant === "map" && <circle cx="250" cy="120" r="3.5" />}
            {variant === "orbit" && <circle cx="200" cy="54" r="3" />}
            {variant === "bars" && <rect x="274" y="56" width="14" height="24" />}
            {variant === "terminal" && <path d="M300 92 h16 v10 h-16 z" />}
            {variant === "grid" && <circle cx="300" cy="100" r="3" />}
            {variant === "chat" && <rect x="308" y="170" width="20" height="6" />}
            {variant === "stack" && <path d="M144 116 h200" stroke="#C8102E" />}
          </g>
        </svg>

        <span className="mono absolute end-4 top-3 text-[11px] text-muted">
          {toFa(index)}
        </span>
        <span
          dir="ltr"
          className="mono absolute bottom-3 start-4 text-[11px] tracking-[0.12em] text-muted/80 uppercase"
        >
          {latin}
        </span>
      </div>
    </div>
  );
}
