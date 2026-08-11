"use client";

export default function BlueprintBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="blueprint"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 160 0 L 0 0 0 160"
              fill="none"
              stroke="rgba(140,170,255,0.03)"
              strokeWidth="0.5"
            />
            <circle
              cx="0"
              cy="0"
              r="2"
              fill="rgba(140,170,255,0.06)"
            />
            <circle
              cx="80"
              cy="80"
              r="1.5"
              fill="rgba(140,170,255,0.04)"
            />
          </pattern>

          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(140,170,255,0.02)"
              strokeWidth="0.5"
            />
          </pattern>

          <radialGradient id="glow1" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="rgba(120,160,255,0.05)" />
            <stop offset="50%" stopColor="rgba(120,160,255,0.02)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          <radialGradient id="glow2" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor="rgba(170,210,255,0.04)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#blueprint)" />
        <rect width="100%" height="100%" fill="url(#grid)" />
        <rect width="100%" height="100%" fill="url(#glow1)" />
        <rect width="100%" height="100%" fill="url(#glow2)" />

        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={`hl-${i}`}
            x1="0%"
            y1={`${(i + 1) * 16.67}%`}
            x2="100%"
            y2={`${(i + 1) * 16.67}%`}
            stroke="rgba(140,170,255,0.04)"
            strokeWidth="0.5"
          />
        ))}

        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={`vl-${i}`}
            x1={`${(i + 1) * 16.67}%`}
            y1="0%"
            x2={`${(i + 1) * 16.67}%`}
            y2="100%"
            stroke="rgba(140,170,255,0.04)"
            strokeWidth="0.5"
          />
        ))}

        {[0, 1, 2, 3, 4, 5].map((i) =>
          [0, 1, 2, 3, 4, 5].map((j) => (
            <g key={`cross-${i}-${j}`}>
              <line
                x1={`calc(${(i + 1) * 16.67}% - 4px)`}
                y1={`${(j + 1) * 16.67}%`}
                x2={`calc(${(i + 1) * 16.67}% + 4px)`}
                y2={`${(j + 1) * 16.67}%`}
                stroke="rgba(140,170,255,0.06)"
                strokeWidth="0.5"
              />
              <line
                x1={`${(i + 1) * 16.67}%`}
                y1={`calc(${(j + 1) * 16.67}% - 4px)`}
                x2={`${(i + 1) * 16.67}%`}
                y2={`calc(${(j + 1) * 16.67}% + 4px)`}
                stroke="rgba(140,170,255,0.06)"
                strokeWidth="0.5"
              />
              <circle
                cx={`${(i + 1) * 16.67}%`}
                cy={`${(j + 1) * 16.67}%`}
                r="1.5"
                fill="rgba(140,170,255,0.08)"
              />
            </g>
          ))
        )}
      </svg>
    </div>
  );
}
