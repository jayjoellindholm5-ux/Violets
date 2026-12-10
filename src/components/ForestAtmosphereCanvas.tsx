import React, { useEffect, useRef } from 'react';

interface ForestAtmosphereCanvasProps {
  isOpening: boolean;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  speed: number;
  hue: 'gold' | 'violet';
}

interface FloatingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  opacity: number;
}

export const ForestAtmosphereCanvas: React.FC<ForestAtmosphereCanvasProps> = ({ isOpening }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const isOpeningRef = useRef(isOpening);

  useEffect(() => {
    isOpeningRef.current = isOpening;
  }, [isOpening]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const backdropCanvas = document.createElement('canvas');
    const backdropCtx = backdropCanvas.getContext('2d');

    const drawOrganicTreeCanopy = (
      bCtx: CanvasRenderingContext2D,
      cx: number,
      topY: number,
      trunkBottomY: number,
      scale: number,
      fillColor: string,
      trunkColor: string
    ) => {
      // Slightly curved natural tree trunk
      bCtx.fillStyle = trunkColor;
      bCtx.beginPath();
      bCtx.moveTo(cx - 12 * scale, trunkBottomY);
      bCtx.quadraticCurveTo(cx - 6 * scale, (trunkBottomY + topY) * 0.55, cx - 4 * scale, topY + 60 * scale);
      bCtx.lineTo(cx + 4 * scale, topY + 60 * scale);
      bCtx.quadraticCurveTo(cx + 8 * scale, (trunkBottomY + topY) * 0.55, cx + 14 * scale, trunkBottomY);
      bCtx.closePath();
      bCtx.fill();

      // Layered organic foliage clusters (no sharp triangles)
      bCtx.fillStyle = fillColor;
      const puffs = [
        { dx: 0, dy: 28, rx: 56, ry: 44 },
        { dx: -44, dy: 52, rx: 46, ry: 36 },
        { dx: 46, dy: 48, rx: 48, ry: 38 },
        { dx: -24, dy: 14, rx: 38, ry: 32 },
        { dx: 26, dy: 16, rx: 40, ry: 32 },
        { dx: -64, dy: 80, rx: 34, ry: 28 },
        { dx: 64, dy: 78, rx: 36, ry: 28 },
      ];
      puffs.forEach((p) => {
        bCtx.beginPath();
        bCtx.ellipse(
          cx + p.dx * scale,
          topY + p.dy * scale,
          p.rx * scale,
          p.ry * scale,
          0,
          0,
          Math.PI * 2
        );
        bCtx.fill();
      });
    };

    const renderStaticBackdrop = () => {
      if (!backdropCtx) return;
      backdropCanvas.width = Math.floor(width * dpr);
      backdropCanvas.height = Math.floor(height * dpr);
      backdropCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      let seed = 2026;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      // 1. Deep Atmospheric Twilight Violet Sky
      const skyGrad = backdropCtx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#0a0513');
      skyGrad.addColorStop(0.24, '#180e2c');
      skyGrad.addColorStop(0.54, '#2d1b4e');
      skyGrad.addColorStop(0.8, '#462c69');
      skyGrad.addColorStop(1, '#120b1e');
      backdropCtx.fillStyle = skyGrad;
      backdropCtx.fillRect(0, 0, width, height);

      // 2. Soft Moonlit Clearing Glow behind the Gate
      const glowX = width * 0.5;
      const glowY = height * 0.44;
      const glowRadius = Math.max(width, height) * 0.52;
      const moonGlow = backdropCtx.createRadialGradient(glowX, glowY, 12, glowX, glowY, glowRadius);
      moonGlow.addColorStop(0, 'rgba(237, 219, 255, 0.32)');
      moonGlow.addColorStop(0.32, 'rgba(176, 134, 232, 0.2)');
      moonGlow.addColorStop(0.68, 'rgba(84, 48, 130, 0.1)');
      moonGlow.addColorStop(1, 'rgba(15, 9, 24, 0)');
      backdropCtx.fillStyle = moonGlow;
      backdropCtx.fillRect(0, 0, width, height);

      // 3. Soft Twilight Stars
      backdropCtx.fillStyle = 'rgba(246, 238, 255, 0.55)';
      for (let i = 0; i < 42; i++) {
        const sx = ((i * 197.3) % 1) * width;
        const sy = ((i * 89.7) % 0.36) * height;
        backdropCtx.globalAlpha = 0.25 + (i % 4) * 0.14;
        backdropCtx.beginPath();
        backdropCtx.arc(sx, sy, (i % 3) * 0.4 + 0.65, 0, Math.PI * 2);
        backdropCtx.fill();
      }
      backdropCtx.globalAlpha = 1;

      // 4. Distant Misty Ridge & Rolling Woodland Horizon (soft organic waves)
      backdropCtx.fillStyle = '#211438';
      backdropCtx.beginPath();
      backdropCtx.moveTo(0, height * 0.62);
      for (let x = 0; x <= width; x += 60) {
        const wave = Math.sin(x * 0.008) * 18 + Math.cos(x * 0.021) * 10;
        backdropCtx.lineTo(x, height * 0.56 + wave);
      }
      backdropCtx.lineTo(width, height);
      backdropCtx.lineTo(0, height);
      backdropCtx.closePath();
      backdropCtx.fill();

      // 5. Distant Woodland Tree Line (softly blurred silhouettes)
      for (let i = 0; i < 20; i++) {
        const xFrac = i / 19;
        if (xFrac > 0.35 && xFrac < 0.65) continue;
        const tx = xFrac * width + (rand() - 0.5) * 35;
        const topY = height * (0.28 + rand() * 0.16);
        drawOrganicTreeCanopy(
          backdropCtx,
          tx,
          topY,
          height * 0.78,
          0.85 + rand() * 0.4,
          'rgba(29, 18, 51, 0.85)',
          'rgba(22, 13, 38, 0.9)'
        );
      }

      // 6. Volumetric Forest Mist Bank between Far & Near Trees
      const mist1 = backdropCtx.createLinearGradient(0, height * 0.38, 0, height * 0.78);
      mist1.addColorStop(0, 'rgba(182, 152, 238, 0)');
      mist1.addColorStop(0.45, 'rgba(198, 172, 245, 0.16)');
      mist1.addColorStop(1, 'rgba(26, 16, 42, 0)');
      backdropCtx.fillStyle = mist1;
      backdropCtx.fillRect(0, height * 0.38, width, height * 0.4);

      // 7. Foreground Framing Ancient Forest Trees (Left & Right Canopy Wings)
      const framingPositions = [0.03, 0.12, 0.21, 0.79, 0.88, 0.97];
      framingPositions.forEach((frac, idx) => {
        const tx = frac * width;
        const topY = height * (0.08 + (idx % 2) * 0.08);
        drawOrganicTreeCanopy(
          backdropCtx,
          tx,
          topY,
          height * 0.88,
          1.45 + (idx % 2) * 0.28,
          'rgba(18, 11, 31, 0.96)',
          '#110920'
        );
      });

      // 8. Soft Diagonal Twilight Sunbeams / Moonlight Shafts
      for (let b = 0; b < 4; b++) {
        const bx = width * (0.24 + b * 0.17);
        const beamGrad = backdropCtx.createLinearGradient(bx - 40, 0, bx + 150, height * 0.86);
        beamGrad.addColorStop(0, 'rgba(240, 226, 255, 0.08)');
        beamGrad.addColorStop(0.55, 'rgba(216, 189, 255, 0.04)');
        beamGrad.addColorStop(1, 'rgba(216, 189, 255, 0)');
        backdropCtx.fillStyle = beamGrad;
        backdropCtx.beginPath();
        backdropCtx.moveTo(bx - 30, 0);
        backdropCtx.lineTo(bx + 52, 0);
        backdropCtx.lineTo(bx + 220, height * 0.88);
        backdropCtx.lineTo(bx + 65, height * 0.88);
        backdropCtx.closePath();
        backdropCtx.fill();
      }

      // 9. Mossy Forest Clearing Ground & Perspective Garden Path
      const groundGrad = backdropCtx.createLinearGradient(0, height * 0.64, 0, height);
      groundGrad.addColorStop(0, 'rgba(21, 20, 32, 0)');
      groundGrad.addColorStop(0.24, 'rgba(22, 25, 29, 0.92)');
      groundGrad.addColorStop(0.65, '#131618');
      groundGrad.addColorStop(1, '#0c0913');
      backdropCtx.fillStyle = groundGrad;
      backdropCtx.fillRect(0, height * 0.64, width, height * 0.36);

      // Perspective Cobblestone Path leading toward the gate
      const pathGrad = backdropCtx.createLinearGradient(0, height * 0.66, 0, height);
      pathGrad.addColorStop(0, 'rgba(132, 108, 168, 0.34)');
      pathGrad.addColorStop(0.45, 'rgba(68, 54, 90, 0.32)');
      pathGrad.addColorStop(1, 'rgba(22, 16, 32, 0.1)');
      backdropCtx.fillStyle = pathGrad;
      backdropCtx.beginPath();
      backdropCtx.moveTo(width * 0.43, height * 0.66);
      backdropCtx.lineTo(width * 0.57, height * 0.66);
      backdropCtx.lineTo(width * 0.76, height);
      backdropCtx.lineTo(width * 0.24, height);
      backdropCtx.closePath();
      backdropCtx.fill();

      // Subtle Stepping Stones along the path
      for (let s = 0; s < 9; s++) {
        const t = s / 8;
        const sy = height * (0.68 + t * 0.28);
        const sw = 28 + t * 54;
        const sh = 7 + t * 10;
        const sx = width * 0.5 + (s % 2 === 0 ? -12 : 12) * (0.5 + t);
        backdropCtx.fillStyle = `rgba(178, 158, 212, ${0.14 - t * 0.06})`;
        backdropCtx.beginPath();
        backdropCtx.ellipse(sx, sy, sw, sh, 0, 0, Math.PI * 2);
        backdropCtx.fill();
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderStaticBackdrop();
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(height, 1) - 0.5) * 2;
      pointerRef.current.targetX = nx;
      pointerRef.current.targetY = ny;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let pSeed = 4242;
    const pRand = () => {
      pSeed = (pSeed * 16807) % 2147483647;
      return (pSeed - 1) / 2147483646;
    };

    const fireflies: Firefly[] = Array.from({ length: 30 }, (_, i) => ({
      x: pRand() * width,
      y: height * (0.14 + pRand() * 0.78),
      vx: (pRand() - 0.5) * 0.28,
      vy: (pRand() - 0.5) * 0.2,
      radius: 1.5 + pRand() * 2.1,
      phase: pRand() * Math.PI * 2,
      speed: 0.02 + pRand() * 0.03,
      hue: i % 3 === 0 ? 'violet' : 'gold',
    }));

    const petals: FloatingPetal[] = Array.from({ length: 16 }, () => ({
      x: pRand() * width,
      y: pRand() * height,
      vx: 0.2 + pRand() * 0.35,
      vy: 0.28 + pRand() * 0.42,
      size: 3.2 + pRand() * 4,
      rotation: pRand() * Math.PI * 2,
      vRot: (pRand() - 0.5) * 0.025,
      opacity: 0.3 + pRand() * 0.42,
    }));

    let rafId = 0;
    let time = 0;
    let lastDraw = 0;

    const drawFrame = (now: number) => {
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
      if (now - lastDraw < 32 && lastDraw !== 0) {
        return;
      }
      lastDraw = now;
      time += 0.032;

      const ptr = pointerRef.current;
      ptr.x += (ptr.targetX - ptr.x) * 0.08;
      ptr.y += (ptr.targetY - ptr.y) * 0.08;

      const px = ptr.x * 10;
      const py = ptr.y * 6;

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(backdropCanvas, 0, 0, width, height);

      if (isOpeningRef.current) {
        ctx.fillStyle = 'rgba(232, 211, 255, 0.09)';
        ctx.fillRect(0, 0, width, height);
      }

      fireflies.forEach((f) => {
        if (!prefersReducedMotion) {
          f.x += f.vx + Math.sin(time + f.phase) * 0.2;
          f.y += f.vy + Math.cos(time * 0.8 + f.phase) * 0.16;
          f.phase += f.speed;
          if (f.x < -10) f.x = width + 10;
          if (f.x > width + 10) f.x = -10;
          if (f.y < height * 0.1) f.y = height * 0.85;
          if (f.y > height * 0.92) f.y = height * 0.15;
        }
        const alpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(f.phase * 2));
        const fx = f.x + px * 0.8;
        const fy = f.y + py * 0.5;
        ctx.globalAlpha = alpha * 0.24;
        ctx.fillStyle = f.hue === 'gold' ? '#ecc682' : '#a78bfa';
        ctx.beginPath();
        ctx.arc(fx, fy, f.radius * 3.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = alpha;
        ctx.fillStyle = f.hue === 'gold' ? '#fff3d6' : '#e9d5ff';
        ctx.beginPath();
        ctx.arc(fx, fy, f.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      petals.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.vx + Math.sin(time * 0.9 + p.y * 0.01) * 0.25;
          p.y += p.vy;
          p.rotation += p.vRot;
          if (p.y > height + 20) {
            p.y = -15;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -15;
        }
        ctx.save();
        ctx.translate(p.x + px, p.y + py * 0.7);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = '#c4a7e7';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="forest-atmosphere-canvas"
      className="pointer-events-none fixed inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
};
