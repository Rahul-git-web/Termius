"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0.35 (far) -> 1.0 (near) for gentle parallax
  phase: number;
  twinkleSpeed: number;
  tone: "primary" | "cyan" | "purple";
}

interface ThemePalette {
  isDark: boolean;
  grid: string;
  primaryRgb: string;
  cyanRgb: string;
  purpleRgb: string;
  lineRgb: string;
  glowRgb: string;
}

const GRID_SIZE = 48;
const MAX_DPR = 2;
const CURSOR_RADIUS = 155;
const LINK_DISTANCE = 105;

function readThemePalette(): ThemePalette {
  const isDark = document.documentElement.classList.contains("dark");
  if (isDark) {
    return {
      isDark: true,
      grid: "rgba(148, 163, 184, 0.045)",
      primaryRgb: "248, 250, 252",
      cyanRgb: "56, 189, 248",
      purpleRgb: "192, 132, 252",
      lineRgb: "56, 189, 248",
      glowRgb: "99, 102, 241",
    };
  }
  return {
    isDark: false,
    grid: "rgba(79, 70, 229, 0.055)",
    primaryRgb: "79, 70, 229",
    cyanRgb: "2, 132, 199",
    purpleRgb: "147, 51, 234",
    lineRgb: "79, 70, 229",
    glowRgb: "2, 132, 199",
  };
}

function createParticles(width: number, height: number): Particle[] {
  const isMobile = width < 768;
  const densityCount = Math.round((width * height) / (isMobile ? 24000 : 28000));
  const count = isMobile
    ? Math.max(20, Math.min(30, densityCount))
    : Math.max(38, Math.min(64, densityCount));

  const tones: Particle["tone"][] = ["primary", "cyan", "purple"];
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const depth = 0.35 + Math.random() * 0.65;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18 * depth,
      vy: (Math.random() - 0.5) * 0.14 * depth - 0.03 * depth,
      radius: 0.75 + depth * 1.1,
      depth,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.6 + Math.random() * 1.1,
      tone: tones[i % 3],
    });
  }

  return particles;
}

function getToneRgb(tone: Particle["tone"], palette: ThemePalette): string {
  if (tone === "cyan") return palette.cyanRgb;
  if (tone === "purple") return palette.purpleRgb;
  return palette.primaryRgb;
}

export function TermiusCanvasBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = reducedMotionQuery.matches;
    let palette = readThemePalette();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let rafId: number | null = null;
    let resizeTimer: number | null = null;
    let lastTime = performance.now();
    let elapsed = 0;
    let gridOffsetX = 0;
    let gridOffsetY = 0;

    // Pointer tracking (window-level because canvas has pointer-events: none)
    let pointerActive = false;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    function resize() {
      const rect = container!.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

      const sizeChanged = nextWidth !== width || nextHeight !== height;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (sizeChanged || particles.length === 0) {
        particles = createParticles(width, height);
      }

      if (reducedMotion) {
        drawFrame(0);
      }
    }

    function scheduleResize() {
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
      }
      resizeTimer = window.setTimeout(resize, 120);
    }

    function drawFrame(dtSeconds: number) {
      ctx!.clearRect(0, 0, width, height);

      // Smooth pointer parallax lerp
      if (!reducedMotion) {
        parallaxX += (targetParallaxX - parallaxX) * 0.05;
        parallaxY += (targetParallaxY - parallaxY) * 0.05;
        pointerX += (targetPointerX - pointerX) * 0.08;
        pointerY += (targetPointerY - pointerY) * 0.08;
        gridOffsetX = (gridOffsetX + dtSeconds * 4.5) % GRID_SIZE;
        gridOffsetY = (gridOffsetY + dtSeconds * 3.0) % GRID_SIZE;
        elapsed += dtSeconds;
      }

      // 1. Subtle orthogonal terminal grid with gentle parallax
      const shiftX = (gridOffsetX - parallaxX * 10) % GRID_SIZE;
      const shiftY = (gridOffsetY - parallaxY * 10) % GRID_SIZE;

      ctx!.beginPath();
      ctx!.strokeStyle = palette.grid;
      ctx!.lineWidth = 1;

      for (let x = -GRID_SIZE + shiftX; x <= width + GRID_SIZE; x += GRID_SIZE) {
        const px = Math.round(x) + 0.5;
        ctx!.moveTo(px, 0);
        ctx!.lineTo(px, height);
      }
      for (let y = -GRID_SIZE + shiftY; y <= height + GRID_SIZE; y += GRID_SIZE) {
        const py = Math.round(y) + 0.5;
        ctx!.moveTo(0, py);
        ctx!.lineTo(width, py);
      }
      ctx!.stroke();

      // 2. Soft pointer glow highlight
      if (pointerActive && !reducedMotion) {
        const glowRadius = 220;
        const grad = ctx!.createRadialGradient(
          pointerX,
          pointerY,
          0,
          pointerX,
          pointerY,
          glowRadius
        );
        const alpha = palette.isDark ? 0.12 : 0.08;
        grad.addColorStop(0, `rgba(${palette.glowRgb}, ${alpha})`);
        grad.addColorStop(0.55, `rgba(${palette.cyanRgb}, ${alpha * 0.35})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx!.fillStyle = grad;
        ctx!.fillRect(
          pointerX - glowRadius,
          pointerY - glowRadius,
          glowRadius * 2,
          glowRadius * 2
        );
      }

      // 3. Update & compute screen positions of starfield/node particles
      const screenPoints: Array<{ x: number; y: number; p: Particle; nearCursor: boolean; distCursor: number }> = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx * dtSeconds * 60;
          p.y += p.vy * dtSeconds * 60;

          if (p.x < -20) p.x = width + 20;
          else if (p.x > width + 20) p.x = -20;

          if (p.y < -20) p.y = height + 20;
          else if (p.y > height + 20) p.y = -20;
        }

        const sx = p.x - parallaxX * 18 * p.depth;
        const sy = p.y - parallaxY * 18 * p.depth;

        let distCursor = Infinity;
        let nearCursor = false;
        if (pointerActive && !reducedMotion) {
          const dx = sx - pointerX;
          const dy = sy - pointerY;
          distCursor = Math.hypot(dx, dy);
          nearCursor = distCursor < CURSOR_RADIUS;
        }

        screenPoints.push({ x: sx, y: sy, p, nearCursor, distCursor });
      }

      // 4. Subtle connection lines near cursor
      if (pointerActive && !reducedMotion) {
        const lineBaseAlpha = palette.isDark ? 0.22 : 0.16;
        ctx!.lineWidth = 0.8;

        for (let i = 0; i < screenPoints.length; i++) {
          const a = screenPoints[i];
          if (!a.nearCursor) continue;

          // Faint tether from pointer to nearby node
          const cursorFactor = 1 - a.distCursor / CURSOR_RADIUS;
          ctx!.beginPath();
          ctx!.strokeStyle = `rgba(${palette.lineRgb}, ${(cursorFactor * lineBaseAlpha * 0.75).toFixed(3)})`;
          ctx!.moveTo(pointerX, pointerY);
          ctx!.lineTo(a.x, a.y);
          ctx!.stroke();

          // Faint link between neighboring nodes inside cursor radius
          for (let j = i + 1; j < screenPoints.length; j++) {
            const b = screenPoints[j];
            if (!b.nearCursor) continue;
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < LINK_DISTANCE) {
              const pairFactor = 1 - d / LINK_DISTANCE;
              ctx!.beginPath();
              ctx!.strokeStyle = `rgba(${palette.lineRgb}, ${(pairFactor * cursorFactor * lineBaseAlpha).toFixed(3)})`;
              ctx!.moveTo(a.x, a.y);
              ctx!.lineTo(b.x, b.y);
              ctx!.stroke();
            }
          }
        }
      }

      // 5. Render starfield / node points
      const baseAlpha = palette.isDark ? 0.58 : 0.42;
      for (let i = 0; i < screenPoints.length; i++) {
        const { x, y, p, nearCursor, distCursor } = screenPoints[i];
        const twinkle = reducedMotion
          ? 0.85
          : 0.55 + 0.45 * Math.sin(elapsed * p.twinkleSpeed + p.phase);
        const boost = nearCursor ? (1 - distCursor / CURSOR_RADIUS) * 0.35 : 0;
        const alpha = Math.min(0.95, baseAlpha * twinkle + boost);
        const rgb = getToneRgb(p.tone, palette);

        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx!.arc(x, y, p.radius + (nearCursor ? 0.35 : 0), 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function loop(now: number) {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      drawFrame(dt);
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (reducedMotion || document.hidden || rafId !== null) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function handlePointerMove(e: PointerEvent) {
      if (reducedMotion) return;
      pointerActive = true;
      targetPointerX = e.clientX;
      targetPointerY = e.clientY;
      targetParallaxX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetParallaxY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    }

    function handlePointerLeave() {
      pointerActive = false;
      targetParallaxX = 0;
      targetParallaxY = 0;
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stopLoop();
      } else if (reducedMotion) {
        drawFrame(0);
      } else {
        startLoop();
      }
    }

    function handleReducedMotionChange(e: MediaQueryListEvent) {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        pointerActive = false;
        parallaxX = 0;
        parallaxY = 0;
        targetParallaxX = 0;
        targetParallaxY = 0;
        drawFrame(0);
      } else {
        startLoop();
      }
    }

    // Observe light/dark theme changes dynamically
    const themeObserver = new MutationObserver(() => {
      palette = readThemePalette();
      if (reducedMotion) {
        drawFrame(0);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    // Observe viewport/container resizes
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(scheduleResize) : null;
    if (resizeObserver) {
      resizeObserver.observe(container);
    } else {
      window.addEventListener("resize", scheduleResize, { passive: true });
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    resize();
    if (reducedMotion) {
      drawFrame(0);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      themeObserver.disconnect();
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener("resize", scheduleResize);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Subtle static CSS aurora washes for instant paint & depth */}
      <div
        className="absolute -top-[18%] left-[8%] w-[56vmax] h-[56vmax] max-w-[760px] max-h-[760px] rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle, var(--ambient-orb-indigo) 0%, transparent 68%)",
        }}
      />
      <div
        className="absolute top-[28%] -right-[14%] w-[50vmax] h-[50vmax] max-w-[680px] max-h-[680px] rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle, var(--ambient-orb-purple) 0%, transparent 68%)",
        }}
      />
      <div
        className="absolute -bottom-[22%] left-[12%] w-[52vmax] h-[52vmax] max-w-[700px] max-h-[700px] rounded-full opacity-85"
        style={{
          background:
            "radial-gradient(circle, var(--ambient-orb-cyan) 0%, transparent 68%)",
        }}
      />

      {/* Interactive starfield & terminal grid canvas */}
      <canvas ref={canvasRef} className="block w-full h-full relative" />
    </div>
  );
}
