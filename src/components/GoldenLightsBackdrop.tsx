const FAIRY_BULBS = [
  { x: 6, y: 26, delay: '0s' },
  { x: 14, y: 40, delay: '0.7s' },
  { x: 22, y: 32, delay: '1.3s' },
  { x: 31, y: 20, delay: '0.4s' },
  { x: 40, y: 38, delay: '1.9s' },
  { x: 50, y: 44, delay: '0.2s' },
  { x: 60, y: 38, delay: '1.5s' },
  { x: 69, y: 20, delay: '0.9s' },
  { x: 78, y: 32, delay: '2.1s' },
  { x: 86, y: 40, delay: '0.5s' },
  { x: 94, y: 26, delay: '1.1s' },
];

const AMBIENT_SPARKS = [
  { left: '8%', top: '18%', size: 'w-1.5 h-1.5', delay: '0s' },
  { left: '19%', top: '42%', size: 'w-1 h-1', delay: '1.2s' },
  { left: '28%', top: '72%', size: 'w-1.5 h-1.5', delay: '2.4s' },
  { left: '44%', top: '26%', size: 'w-1 h-1', delay: '0.6s' },
  { left: '63%', top: '58%', size: 'w-1.5 h-1.5', delay: '1.8s' },
  { left: '77%', top: '31%', size: 'w-1 h-1', delay: '0.9s' },
  { left: '88%', top: '67%', size: 'w-1.5 h-1.5', delay: '2.1s' },
  { left: '92%', top: '22%', size: 'w-1 h-1', delay: '1.4s' },
];

export function GoldenLightsBackdrop({ illuminated }: { illuminated: boolean }) {
  if (!illuminated) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle top warm chandelier glow */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(231,200,115,0.42) 0%, rgba(200,155,60,0.12) 48%, transparent 75%)',
        }}
      />

      {/* Top Draped Golden Fairy Lights Strand */}
      <svg
        viewBox="0 0 100 60"
        preserveAspectRatio="none"
        className="absolute top-16 left-0 w-full h-16 opacity-80"
      >
        <path
          d="M 0 10 Q 16 48 31 20 Q 50 56 69 20 Q 84 48 100 10"
          fill="none"
          stroke="rgba(200, 155, 60, 0.38)"
          strokeWidth="0.25"
        />
      </svg>

      <div className="absolute top-16 left-0 w-full h-16">
        {FAIRY_BULBS.map((bulb, idx) => (
          <span
            key={idx}
            className="animate-golden-twinkle absolute -translate-x-1/2 -translate-y-1/2 block w-2 h-2 rounded-full bg-[#F6DE97]"
            style={{
              left: `${bulb.x}%`,
              top: `${bulb.y}%`,
              animationDelay: bulb.delay,
              boxShadow: '0 0 10px 3px rgba(231, 200, 115, 0.55)',
            }}
          />
        ))}
      </div>

      {/* Subtle Floating Ambient Golden Lights */}
      {AMBIENT_SPARKS.map((spark, idx) => (
        <span
          key={idx}
          className={`animate-golden-twinkle absolute rounded-full bg-[#E7C873]/70 ${spark.size}`}
          style={{
            left: spark.left,
            top: spark.top,
            animationDelay: spark.delay,
            boxShadow: '0 0 12px 2px rgba(231, 200, 115, 0.35)',
          }}
        />
      ))}
    </div>
  );
}
