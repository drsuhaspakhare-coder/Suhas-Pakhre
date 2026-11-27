import { useEffect, useRef } from 'react';

const NAVY_GOLD_PALETTE = {
  accent500Rgb: '214, 173, 85',
  accent300Rgb: '235, 208, 139',
  accent100Rgb: '249, 235, 195',
  baseStops: ['#070E1A', '#0B1424', '#060C17'] as const,
};

export default function AmbientBokehCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let resizeTimer = 0;

    const drawBackdrop = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      ctx.save();
      ctx.scale(dpr, dpr);

      const baseGrad = ctx.createLinearGradient(0, 0, width * 0.35, height);
      baseGrad.addColorStop(0, NAVY_GOLD_PALETTE.baseStops[0]);
      baseGrad.addColorStop(0.5, NAVY_GOLD_PALETTE.baseStops[1]);
      baseGrad.addColorStop(1, NAVY_GOLD_PALETTE.baseStops[2]);
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft navy & gold ambient glows
      const glows = [
        { x: width * 0.18, y: height * 0.22, r: Math.max(220, width * 0.28), color: `rgba(${NAVY_GOLD_PALETTE.accent500Rgb}, 0.055)` },
        { x: width * 0.82, y: height * 0.16, r: Math.max(200, width * 0.24), color: `rgba(24, 44, 74, 0.35)` },
        { x: width * 0.72, y: height * 0.78, r: Math.max(240, width * 0.3), color: `rgba(${NAVY_GOLD_PALETTE.accent300Rgb}, 0.04)` },
      ];

      for (const glow of glows) {
        const g = ctx.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, glow.r);
        g.addColorStop(0, glow.color);
        g.addColorStop(1, 'rgba(11, 20, 36, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Deterministic subtle star dots so resize doesn't flicker
      const starCount = width < 640 ? 18 : 34;
      for (let i = 0; i < starCount; i++) {
        const sx = (((i * 7919) % 1000) / 1000) * width;
        const sy = (((i * 6271 + 313) % 1000) / 1000) * height;
        const size = i % 5 === 0 ? 1.6 : 1.0;
        const alpha = 0.16 + ((i % 4) * 0.06);
        ctx.fillStyle = `rgba(${NAVY_GOLD_PALETTE.accent100Rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(drawBackdrop, 150);
    };

    drawBackdrop();
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
