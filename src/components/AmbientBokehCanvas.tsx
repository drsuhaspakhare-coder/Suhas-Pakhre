import { useEffect, useRef } from 'react';

const NAVY_GOLD_PALETTE = {
  accent500Rgb: '214, 173, 85',
  accent300Rgb: '235, 208, 139',
  accent100Rgb: '249, 235, 195',
  baseStops: ['#070E1A', '#0B1424', '#060C17'] as const,
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

interface BokehOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  sprite: HTMLCanvasElement;
}

function createOrbSprite(radius: number, innerColor: string): HTMLCanvasElement {
  const size = Math.ceil(radius * 2);
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (sctx) {
    const grad = sctx.createRadialGradient(radius, radius, 0, radius, radius, radius);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.55, innerColor.replace(/[\d.]+\)$/, (m) => `${parseFloat(m) * 0.35})`));
    grad.addColorStop(1, 'rgba(11, 20, 36, 0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, size, size);
  }
  return sprite;
}

export default function AmbientBokehCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let resizeTimer = 0;
    let lastTime = performance.now();

    const backdropCanvas = document.createElement('canvas');
    let particles: Particle[] = [];
    let orbs: BokehOrb[] = [];

    const buildScene = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Cache base gradient once on offscreen canvas
      backdropCanvas.width = Math.max(1, width);
      backdropCanvas.height = Math.max(1, height);
      const bctx = backdropCanvas.getContext('2d');
      if (bctx) {
        const baseGrad = bctx.createLinearGradient(0, 0, width * 0.35, height);
        baseGrad.addColorStop(0, NAVY_GOLD_PALETTE.baseStops[0]);
        baseGrad.addColorStop(0.5, NAVY_GOLD_PALETTE.baseStops[1]);
        baseGrad.addColorStop(1, NAVY_GOLD_PALETTE.baseStops[2]);
        bctx.fillStyle = baseGrad;
        bctx.fillRect(0, 0, width, height);
      }

      const scaleR = Math.max(160, Math.min(width, height) * 0.34);
      orbs = [
        {
          x: width * 0.18,
          y: height * 0.24,
          vx: 9,
          vy: 6,
          radius: scaleR * 1.1,
          sprite: createOrbSprite(scaleR * 1.1, `rgba(${NAVY_GOLD_PALETTE.accent500Rgb}, 0.08)`),
        },
        {
          x: width * 0.82,
          y: height * 0.2,
          vx: -8,
          vy: 7,
          radius: scaleR * 1.0,
          sprite: createOrbSprite(scaleR * 1.0, 'rgba(38, 72, 122, 0.26)'),
        },
        {
          x: width * 0.72,
          y: height * 0.78,
          vx: -7,
          vy: -8,
          radius: scaleR * 1.15,
          sprite: createOrbSprite(scaleR * 1.15, `rgba(${NAVY_GOLD_PALETTE.accent300Rgb}, 0.065)`),
        },
        {
          x: width * 0.3,
          y: height * 0.8,
          vx: 7,
          vy: -6,
          radius: scaleR * 0.9,
          sprite: createOrbSprite(scaleR * 0.9, 'rgba(29, 50, 82, 0.24)'),
        },
      ];

      const count = width < 640 ? 18 : width < 1280 ? 28 : 36;
      particles = Array.from({ length: count }, (_, i) => {
        const angle = ((i * 137.5) % 360) * (Math.PI / 180);
        const speed = 10 + (i % 5) * 4;
        return {
          x: (((i * 7919) % 1000) / 1000) * width,
          y: (((i * 6271 + 313) % 1000) / 1000) * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i % 5 === 0 ? 1.8 : i % 2 === 0 ? 1.3 : 1.0,
          alpha: 0.22 + (i % 4) * 0.08,
          twinklePhase: i * 0.7,
          twinkleSpeed: 1.1 + (i % 3) * 0.45,
        };
      });
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.drawImage(backdropCanvas, 0, 0, width, height);

      // Update & draw softly drifting ambient bokeh sprites
      for (const orb of orbs) {
        if (!prefersReducedMotion) {
          orb.x += orb.vx * dt;
          orb.y += orb.vy * dt;
          if (orb.x < -orb.radius * 0.35 || orb.x > width + orb.radius * 0.35) orb.vx *= -1;
          if (orb.y < -orb.radius * 0.35 || orb.y > height + orb.radius * 0.35) orb.vy *= -1;
        }
        ctx.drawImage(orb.sprite, orb.x - orb.radius, orb.y - orb.radius);
      }

      // Update particles & subtle constellation links
      const linkDist = width < 640 ? 110 : 145;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.twinklePhase += p.twinkleSpeed * dt;

          if (p.x < -10) p.x = width + 10;
          else if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          else if (p.y > height + 10) p.y = -10;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const strength = 1 - Math.sqrt(dSq) / linkDist;
            ctx.strokeStyle = `rgba(${NAVY_GOLD_PALETTE.accent500Rgb}, ${(strength * 0.14).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        const twinkle = prefersReducedMotion ? 1 : 0.75 + 0.25 * Math.sin(p.twinklePhase);
        ctx.fillStyle = `rgba(${NAVY_GOLD_PALETTE.accent100Rgb}, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      window.cancelAnimationFrame(rafId);
      lastTime = performance.now();
      renderFrame(lastTime);
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        buildScene();
        startLoop();
      }, 150);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        startLoop();
      }
    };

    buildScene();
    startLoop();
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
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
