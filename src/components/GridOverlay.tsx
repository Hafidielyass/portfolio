"use client";

export default function GridOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="absolute inset-0 blueprint-grid-large" />
      <div className="absolute inset-0 blueprint-grid" />

      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={`h-${i}`}
          className="absolute left-0 right-0 h-[1px]"
          style={{
            top: `${(i + 1) * 12.5}%`,
            background: "linear-gradient(90deg, transparent, rgba(140,170,255,0.06), transparent)",
          }}
        />
      ))}

      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={`v-${i}`}
          className="absolute top-0 bottom-0 w-[1px]"
          style={{
            left: `${(i + 1) * 12.5}%`,
            background: "linear-gradient(180deg, transparent, rgba(140,170,255,0.06), transparent)",
          }}
        />
      ))}

      {[
        { top: "25%", left: "25%" },
        { top: "25%", left: "75%" },
        { top: "50%", left: "50%" },
        { top: "75%", left: "25%" },
        { top: "75%", left: "75%" },
      ].map((pos, i) => (
        <div
          key={`dot-${i}`}
          className="absolute w-[3px] h-[3px] rounded-full"
          style={{
            top: pos.top,
            left: pos.left,
            background: "rgba(140,170,255,0.15)",
            boxShadow: "0 0 6px rgba(140,170,255,0.2)",
          }}
        />
      ))}

      <div className="absolute inset-0 radial-glow" />
    </div>
  );
}
