import { useEffect, useRef } from "react";

type Petal = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  flip: number;
  vFlip: number;
  swayPhase: number;
  swaySpeed: number;
  color: string;
  alpha: number;
  life?: number;
  maxLife?: number;
};

const PETAL_COLORS = [
  "rgba(248, 212, 220, 0.88)", // soft sakura blush
  "rgba(232, 145, 166, 0.82)", // rose petal
  "rgba(255, 241, 238, 0.86)", // warm ivory petal
  "rgba(196, 77, 107, 0.72)",  // deep wine rose
  "rgba(243, 182, 194, 0.85)", // dusty pink
];

function createPetal(width: number, height: number, randomY = false): Petal {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20 - Math.random() * 60,
    vx: (Math.random() - 0.5) * 0.45,
    vy: 0.55 + Math.random() * 0.85,
    size: 7 + Math.random() * 9,
    rotation: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.025,
    flip: Math.random() * Math.PI * 2,
    vFlip: 0.02 + Math.random() * 0.035,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.015 + Math.random() * 0.02,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    alpha: 0.55 + Math.random() * 0.4,
  };
}

function createBurstPetal(x: number, y: number, vx: number, vy: number): Petal {
  const angle = Math.atan2(vy, vx) + (Math.random() - 0.5) * 1.1;
  const speed = Math.min(Math.hypot(vx, vy) * 0.16, 4.5) + 0.8 + Math.random() * 1.6;
  return {
    x: x + (Math.random() - 0.5) * 18,
    y: y + (Math.random() - 0.5) * 18,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 0.4,
    size: 6 + Math.random() * 9,
    rotation: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.08,
    flip: Math.random() * Math.PI * 2,
    vFlip: 0.04 + Math.random() * 0.06,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.025 + Math.random() * 0.025,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    alpha: 0.92,
    life: 0,
    maxLife: 130 + Math.random() * 90,
  };
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Petal) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  const scaleY = 0.45 + 0.55 * Math.abs(Math.cos(p.flip));
  ctx.scale(1, scaleY);

  let opacity = p.alpha;
  if (p.life !== undefined && p.maxLife !== undefined) {
    const progress = p.life / p.maxLife;
    opacity *= progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85;
  }
  ctx.globalAlpha = Math.max(0, Math.min(1, opacity));

  const s = p.size;
  ctx.beginPath();
  // Organic camellia / sakura petal silhouette
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.85, -s * 0.6, s * 0.9, s * 0.45, 0, s);
  ctx.bezierCurveTo(-s * 0.9, s * 0.45, -s * 0.85, -s * 0.6, 0, -s);
  ctx.closePath();

  ctx.fillStyle = p.color;
  ctx.shadowColor = "rgba(187, 82, 105, 0.25)";
  ctx.shadowBlur = 6;
  ctx.fill();

  ctx.restore();
}

export function PetalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const ambientCount = width < 640 ? 22 : 38;
    const petals: Petal[] = Array.from({ length: ambientCount }, () =>
      createPetal(width, height, true),
    );

    let lastPointer: { x: number; y: number; time: number } | null = null;
    let lastScrollY = window.scrollY;
    let scrollWindY = 0;

    const isBelowHero = () => window.scrollY > window.innerHeight * 0.35;

    const handleSwipe = (clientX: number, clientY: number) => {
      const now = performance.now();
      if (!lastPointer) {
        lastPointer = { x: clientX, y: clientY, time: now };
        return;
      }

      const dt = Math.max(8, now - lastPointer.time);
      const dx = clientX - lastPointer.x;
      const dy = clientY - lastPointer.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 3 && isBelowHero()) {
        const vx = (dx / dt) * 16;
        const vy = (dy / dt) * 16;

        // Apply wind impulse to nearby petals
        const radius = 190;
        for (const p of petals) {
          const pdx = p.x - clientX;
          const pdy = p.y - clientY;
          const pDist = Math.hypot(pdx, pdy);
          if (pDist < radius) {
            const force = (1 - pDist / radius) * 0.45;
            p.vx += vx * force * 0.25 + (Math.random() - 0.5) * 0.4;
            p.vy += vy * force * 0.25 - 0.15;
            p.vr += (dx > 0 ? 1 : -1) * force * 0.05;
          }
        }

        // Spawn burst petals along swipe trail
        if (dist > 14 && petals.length < 130) {
          const count = dist > 45 ? 3 : 1;
          for (let i = 0; i < count; i++) {
            petals.push(createBurstPetal(clientX, clientY, vx, vy));
          }
        }
      }

      lastPointer = { x: clientX, y: clientY, time: now };
    };

    const onPointerMove = (e: PointerEvent) => {
      handleSwipe(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        handleSwipe(t.clientX, t.clientY);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      lastPointer = { x: e.clientX, y: e.clientY, time: performance.now() };
      if (isBelowHero() && petals.length < 130) {
        for (let i = 0; i < 4; i++) {
          const angle = (Math.PI * 2 * i) / 4 + Math.random() * 0.5;
          petals.push(
            createBurstPetal(e.clientX, e.clientY, Math.cos(angle) * 14, Math.sin(angle) * 14),
          );
        }
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollWindY = Math.max(-3.5, Math.min(3.5, -delta * 0.05));
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Fade canvas opacity smoothly based on scroll position (active below hero)
      const visibility = Math.max(
        0,
        Math.min(1, (window.scrollY - window.innerHeight * 0.25) / (window.innerHeight * 0.45)),
      );
      canvas.style.opacity = visibility.toFixed(3);

      scrollWindY *= 0.92;

      if (visibility > 0.01) {
        for (let i = petals.length - 1; i >= 0; i--) {
          const p = petals[i];
          p.swayPhase += p.swaySpeed;

          // Natural air resistance + gentle sway + scroll breeze
          p.vx *= 0.985;
          p.vx += Math.sin(p.swayPhase) * 0.028;
          p.vy = p.vy * 0.985 + 0.018; // settle back toward gentle fall
          if (p.vy < 0.35 && p.life === undefined) p.vy += 0.03;

          p.x += p.vx;
          p.y += p.vy + scrollWindY * 0.45;
          p.rotation += p.vr;
          p.vr *= 0.99;
          p.flip += p.vFlip;

          if (p.life !== undefined && p.maxLife !== undefined) {
            p.life += 1;
            if (p.life >= p.maxLife || p.y > height + 40) {
              petals.splice(i, 1);
              continue;
            }
          } else {
            if (p.y > height + 30) {
              Object.assign(p, createPetal(width, height, false));
            }
            if (p.x < -30) p.x = width + 25;
            if (p.x > width + 30) p.x = -25;
          }

          drawPetal(ctx, p);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      aria-hidden="true"
      className="petal-canvas"
      ref={canvasRef}
    />
  );
}
