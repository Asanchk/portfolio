import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number; // radius
  phase: number; // where the twinkle starts
  speed: number; // how fast it twinkles
  green: boolean;
}

/** Twinkling stars drawn on a full-screen canvas behind the page, plus a soft green nebula. */
export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frameId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((width * height) / 5200) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.004,
        green: Math.random() < 0.12,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.globalAlpha = Math.max(0.08, 0.35 + 0.45 * Math.sin(s.phase + time * s.speed * 0.06));
        ctx.fillStyle = s.green ? "#a6f7b9" : "#ffffff";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still) frameId = requestAnimationFrame(draw);
    };

    const onResize = () => {
      resize();
      if (still) draw(0);
    };

    resize();
    draw(0);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20"
        style={{
          background: [
            "radial-gradient(60vw 45vw at 85% 10%, rgba(70,220,110,.20), transparent 70%)",
            "radial-gradient(50vw 40vw at 5% 55%, rgba(70,95,120,.22), transparent 70%)",
            "radial-gradient(45vw 35vw at 70% 95%, rgba(40,150,90,.12), transparent 70%)",
            "#05090c",
          ].join(","),
        }}
      />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
    </>
  );
}
