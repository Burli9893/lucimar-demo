import { useEffect, useRef } from 'react';

export default function GridTopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let phase = 0;

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural coordinate grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Utility corridor telemetry paths (Electric 20kV, Water, Gas)
      const routes = [
        { y: h * 0.24, color: 'rgba(96, 165, 250, 0.34)', speed: 0.7 },
        { y: h * 0.52, color: 'rgba(56, 189, 248, 0.28)', speed: 0.5 },
        { y: h * 0.78, color: 'rgba(245, 158, 11, 0.28)', speed: 0.6 },
      ];

      routes.forEach((route, idx) => {
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, route.y);
        ctx.lineTo(w * 0.38, route.y);
        ctx.lineTo(w * 0.44, route.y + (idx % 2 === 0 ? -18 : 18));
        ctx.lineTo(w, route.y + (idx % 2 === 0 ? -18 : 18));
        ctx.stroke();

        // Moving signal pulse along line
        const t = ((phase * route.speed + idx * 0.33) % 1);
        const px = t * w;
        const py =
          px < w * 0.38
            ? route.y
            : px < w * 0.44
              ? route.y + ((px - w * 0.38) / (w * 0.06)) * (idx % 2 === 0 ? -18 : 18)
              : route.y + (idx % 2 === 0 ? -18 : 18);

        ctx.fillStyle = route.color;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduceMotion) {
        phase += 0.0022;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
