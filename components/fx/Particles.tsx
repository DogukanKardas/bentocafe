// Deterministic configs — no Math.random, so SSR and client markup match.
const PARTICLES = [
  { left: "8%", size: 3, duration: 22, delay: 0, drift: 40, opacity: 0.35 },
  { left: "21%", size: 2, duration: 26, delay: 4, drift: -30, opacity: 0.25 },
  { left: "34%", size: 4, duration: 19, delay: 9, drift: 25, opacity: 0.3 },
  { left: "48%", size: 2, duration: 28, delay: 2, drift: -45, opacity: 0.2 },
  { left: "59%", size: 3, duration: 24, delay: 12, drift: 35, opacity: 0.3 },
  { left: "72%", size: 2, duration: 21, delay: 6, drift: -20, opacity: 0.25 },
  { left: "84%", size: 4, duration: 27, delay: 15, drift: 30, opacity: 0.35 },
  { left: "93%", size: 2, duration: 23, delay: 8, drift: -35, opacity: 0.2 },
];

export default function Particles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="particle absolute bottom-0 rounded-full bg-gold-light"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            ["--duration" as string]: `${p.duration}s`,
            ["--delay" as string]: `${p.delay}s`,
            ["--drift" as string]: `${p.drift}px`,
            ["--particle-opacity" as string]: p.opacity,
          }}
        />
      ))}
    </div>
  );
}
