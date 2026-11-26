import { useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { PortfolioTheme } from '../data/themes';

interface BokehOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ix: number;
  iy: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
  kind: 'gold' | 'amber' | 'navy' | 'ivory';
  depth: number;
}

interface PatternNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ix: number;
  iy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  isStar: boolean;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

function buildOrbSprites(theme: PortfolioTheme): Record<BokehOrb['kind'], HTMLCanvasElement> {
  const size = 128;
  const half = size / 2;
  const a500 = theme.colors.accent500Rgb;
  const a300 = theme.colors.accent300Rgb;
  const a100 = theme.colors.accent100Rgb;

  const makeSprite = (stops: Array<[number, string]>) => {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const gctx = c.getContext('2d');
    if (!gctx) return c;
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    for (const [pos, col] of stops) {
      grad.addColorStop(pos, col);
    }
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  };

  return {
    gold: makeSprite([
      [0, `rgba(${a300}, 0.55)`],
      [0.68, `rgba(${a500}, 0.42)`],
      [0.88, `rgba(${a100}, 0.72)`],
      [1, `rgba(${a500}, 0)`],
    ]),
    amber: makeSprite([
      [0, `rgba(${a500}, 0.48)`],
      [0.68, `rgba(${a500}, 0.3)`],
      [0.88, `rgba(${a300}, 0.58)`],
      [1, `rgba(${a500}, 0)`],
    ]),
    ivory: makeSprite([
      [0, `rgba(${a100}, 0.54)`],
      [0.68, `rgba(${a300}, 0.32)`],
      [0.88, `rgba(${a100}, 0.62)`],
      [1, `rgba(${a100}, 0)`],
    ]),
    navy: makeSprite([
      [0, theme.bokeh.deepOrbRgb[0].replace('ALPHA', '1')],
      [0.5, theme.bokeh.deepOrbRgb[1].replace('ALPHA', '0.72')],
      [0.85, theme.bokeh.deepOrbRgb[2].replace('ALPHA', '0.35')],
      [1, theme.bokeh.deepOrbRgb[3]],
    ]),
  };
}

export default function AmbientBokehCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { activeTheme } = usePortfolio();
  const themeRef = useRef(activeTheme);
  const spritesRef = useRef<Record<BokehOrb['kind'], HTMLCanvasElement> | null>(null);

  useEffect(() => {
    themeRef.current = activeTheme;
    if (typeof document !== 'undefined') {
      spritesRef.current = buildOrbSprites(activeTheme);
    }
  }, [activeTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    spritesRef.current = buildOrbSprites(themeRef.current);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;

    const mouse = { x: width * 0.5, y: height * 0.35, normX: 0.5, normY: 0.35, active: false };
    const orbs: BokehOrb[] = [];
    const nodes: PatternNode[] = [];
    const ripples: ClickRipple[] = [];

    const seedScene = () => {
      orbs.length = 0;
      nodes.length = 0;

      const isCompact = width < 640;
      const orbCount = Math.min(isCompact ? 12 : 22, Math.max(10, Math.floor((width * height) / 86000)));
      const kinds: BokehOrb['kind'][] = ['gold', 'amber', 'navy', 'navy', 'ivory'];

      for (let i = 0; i < orbCount; i++) {
        const kind = kinds[i % kinds.length];
        const radius =
          kind === 'navy'
            ? 90 + Math.random() * 140
            : kind === 'ivory'
              ? 24 + Math.random() * 44
              : 32 + Math.random() * 76;

        orbs.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.06 - Math.random() * 0.12,
          ix: 0,
          iy: 0,
          radius,
          alpha:
            kind === 'navy'
              ? 0.14 + Math.random() * 0.1
              : kind === 'ivory'
                ? 0.03 + Math.random() * 0.025
                : 0.035 + Math.random() * 0.04,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.018,
          kind,
          depth: 0.35 + Math.random() * 0.65,
        });
      }

      const nodeCount = Math.min(isCompact ? 20 : 36, Math.max(16, Math.floor((width * height) / 42000)));
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          ix: 0,
          iy: 0,
          size: i % 5 === 0 ? 1.8 : 0.9 + Math.random() * 0.9,
          alpha: 0.14 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
          speed: 0.025 + Math.random() * 0.03,
          isStar: i % 8 === 0,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      seedScene();
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.normX = e.clientX / Math.max(1, width);
      mouse.normY = e.clientY / Math.max(1, height);
      mouse.active = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      const cx = e.clientX;
      const cy = e.clientY;

      ripples.push({
        x: cx,
        y: cy,
        radius: 6,
        maxRadius: 220,
        alpha: 0.45,
      });
      if (ripples.length > 5) ripples.shift();

      for (const n of nodes) {
        const dx = n.x - cx;
        const dy = n.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 240) {
          const force = ((240 - dist) / 240) * 4.4;
          n.ix += (dx / dist) * force;
          n.iy += (dy / dist) * force;
        }
      }

      for (const orb of orbs) {
        const dx = orb.x - cx;
        const dy = orb.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 300) {
          const force = ((300 - dist) / 300) * 1.9 * orb.depth;
          orb.ix += (dx / dist) * force;
          orb.iy += (dy / dist) * force;
        }
      }
    };

    let tick = 0;
    let smoothNormX = 0.5;
    let smoothNormY = 0.35;
    let lastRenderTime = 0;

    const renderFrame = (now = performance.now()) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      if (!prefersReduced && now - lastRenderTime < 30) {
        rafId = window.requestAnimationFrame(renderFrame);
        return;
      }
      lastRenderTime = now;

      const t = themeRef.current;
      const a500 = t.colors.accent500Rgb;
      const a300 = t.colors.accent300Rgb;
      const a100 = t.colors.accent100Rgb;

      tick += 1;
      smoothNormX += (mouse.normX - smoothNormX) * 0.05;
      smoothNormY += (mouse.normY - smoothNormY) * 0.05;

      const pxOffset = (smoothNormX - 0.5) * 32;
      const pyOffset = (smoothNormY - 0.5) * 24;

      ctx.save();
      ctx.scale(dpr, dpr);

      const baseGrad = ctx.createLinearGradient(0, 0, width * 0.35, height);
      baseGrad.addColorStop(0, t.bokeh.baseStops[0]);
      baseGrad.addColorStop(0.5, t.bokeh.baseStops[1]);
      baseGrad.addColorStop(1, t.bokeh.baseStops[2]);
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      const sprites = spritesRef.current;
      for (const orb of orbs) {
        if (!prefersReduced) {
          orb.x += orb.vx + orb.ix;
          orb.y += orb.vy + orb.iy;
          orb.ix *= 0.94;
          orb.iy *= 0.94;
          if (orb.x < -orb.radius * 1.5) orb.x = width + orb.radius * 1.4;
          if (orb.x > width + orb.radius * 1.5) orb.x = -orb.radius * 1.4;
          if (orb.y < -orb.radius * 1.5) orb.y = height + orb.radius * 1.4;
          if (orb.y > height + orb.radius * 1.5) orb.y = -orb.radius * 1.4;
        }

        const pulse = 0.85 + 0.15 * Math.sin(tick * orb.speed + orb.phase);
        const cx = orb.x - pxOffset * orb.depth;
        const cy = orb.y - pyOffset * orb.depth;
        const sprite = sprites?.[orb.kind];
        if (sprite) {
          ctx.globalAlpha = Math.min(1, orb.alpha * pulse);
          ctx.drawImage(sprite, cx - orb.radius, cy - orb.radius, orb.radius * 2, orb.radius * 2);
        }
      }
      ctx.globalAlpha = 1;

      const linkDist = 148;
      const linkDistSq = linkDist * linkDist;

      for (const n of nodes) {
        if (!prefersReduced) {
          if (mouse.active) {
            const mdx = n.x - mouse.x;
            const mdy = n.y - mouse.y;
            const mDist = Math.hypot(mdx, mdy);
            if (mDist > 1 && mDist < 120) {
              const push = ((120 - mDist) / 120) * 0.08;
              n.ix += (mdx / mDist) * push;
              n.iy += (dyOrZero(mdy) / mDist) * push;
            }
          }

          n.x += n.vx + n.ix;
          n.y += n.vy + n.iy;
          n.ix *= 0.94;
          n.iy *= 0.94;

          if (n.x < -12) n.x = width + 12;
          if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          if (n.y > height + 12) n.y = -12;
        }
      }

      ctx.lineWidth = 0.75;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const strength = 1 - Math.sqrt(d2) / linkDist;
            ctx.strokeStyle = `rgba(${a500}, ${strength * 0.19})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const mdx = a.x - mouse.x;
          const mdy = a.y - mouse.y;
          const md = Math.hypot(mdx, mdy);
          if (md < 155) {
            const strength = 1 - md / 155;
            ctx.strokeStyle = `rgba(${a100}, ${strength * 0.28})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const twinkle = 0.55 + 0.45 * Math.sin(tick * n.speed + n.phase);
        const alpha = n.alpha * twinkle;
        ctx.fillStyle = `rgba(${a100}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fill();

        if (n.isStar) {
          ctx.strokeStyle = `rgba(${a100}, ${alpha * 0.55})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(n.x - 4.5, n.y);
          ctx.lineTo(n.x + 4.5, n.y);
          ctx.moveTo(n.x, n.y - 4.5);
          ctx.lineTo(n.x, n.y + 4.5);
          ctx.stroke();
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 6.2;
        r.alpha *= 0.93;
        if (r.radius >= r.maxRadius || r.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(${a300}, ${r.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(${a500}, ${r.alpha * 0.45})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * 0.68, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();

      if (!prefersReduced && !document.hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!prefersReduced && rafId === 0) {
        lastRenderTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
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

function dyOrZero(v: number) {
  return Number.isFinite(v) ? v : 0;
}
