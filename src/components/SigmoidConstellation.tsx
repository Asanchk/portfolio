// Hero picture: stars placed along a sigmoid curve (the S-curve of logistic regression) above a green planet.

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

// 11 stars along the curve, slightly shifted up/down so they look hand-placed
const curve: [number, number][] = Array.from({ length: 11 }, (_, i) => {
  const px = 50 + i * 40;
  const py = 300 - sigmoid((i - 5) * 0.9) * 230;
  return [px, py + (i % 2 ? 6 : -5)];
});

// Scattered data points: class 0 (low salary) and class 1 (high salary)
const scatter: [number, number, 0 | 1][] = [
  [70, 282, 0], [110, 292, 0], [150, 270, 0], [95, 250, 0], [190, 262, 0], [230, 215, 0],
  [310, 120, 1], [360, 92, 1], [400, 110, 1], [440, 84, 1], [345, 140, 1], [270, 150, 1],
];

export default function SigmoidConstellation() {
  return (
    <figure
      className="relative mx-auto mb-8 aspect-[1/0.82] min-h-[300px] w-full max-w-[520px] md:mb-0 md:max-w-none"
      aria-label="A constellation of data points traced along a sigmoid curve above a green planet"
    >
      <svg viewBox="0 0 500 410" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="planet" cx="50%" cy="0%" r="80%">
            <stop offset="0" stopColor="#5ef08c" stopOpacity=".55" />
            <stop offset=".35" stopColor="#1d5a3a" />
            <stop offset="1" stopColor="#060d10" />
          </radialGradient>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#5ef08c" stopOpacity=".9" />
            <stop offset="1" stopColor="#5ef08c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="line" x1="0" x2="1">
            <stop offset="0" stopColor="#7fb6c8" />
            <stop offset="1" stopColor="#5ef08c" />
          </linearGradient>
        </defs>

        <ellipse cx="250" cy="560" rx="360" ry="230" fill="url(#planet)" />
        <ellipse cx="250" cy="560" rx="360" ry="230" fill="none" stroke="#5ef08c" strokeOpacity=".45" />
        <ellipse cx="250" cy="352" rx="230" ry="16" fill="none" stroke="#c6ff8f" strokeOpacity=".35" strokeDasharray="3 6" />

        {scatter.map(([x, y, cls]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={cls ? "#c6ff8f" : "#7fb6c8"} opacity=".75" />
        ))}

        <polyline
          points={curve.map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke="url(#line)"
          strokeWidth="1.3"
          strokeOpacity=".8"
        />

        {curve.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i % 3 ? 7 : 11} fill="url(#glow)" />
            <circle cx={x} cy={y} r={i % 3 ? 1.8 : 2.6} fill="#f4fff9" />
          </g>
        ))}

        <text x="300" y="46" fill="#c6ff8f" fontFamily="Sora, sans-serif" fontSize="15">
          P(high salary) ≈ 1
        </text>
        <text x="46" y="226" fill="#7fb6c8" fontFamily="Sora, sans-serif" fontSize="15">
          P(high salary) ≈ 0
        </text>
      </svg>
      <figcaption className="absolute inset-x-0 -bottom-8 text-center text-[13px] text-mute">
        every model starts as scattered points
      </figcaption>
    </figure>
  );
}
