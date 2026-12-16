import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/themeStore';

/**
 * Ultra-lightweight, zero-hang 3D interactive bending micro-boxes background.
 * - Small, subtle architectural tiles (20px grid) that stay barely visible at rest.
 * - Uses an offscreen cached base layer + localized dirty-region rendering + auto-sleep
 *   so CPU usage drops to 0% when idle and stays locked at 60fps during pointer movement.
 */
export function Interactive3DBoxesBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const rebuildBaseRef = useRef(null);

  useEffect(() => {
    themeRef.current = theme;
    rebuildBaseRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const baseCanvas = document.createElement('canvas');
    const baseCtx = baseCanvas.getContext('2d', { alpha: false });
    if (!baseCtx) return;

    let animId = 0;
    let running = false;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;

    // Fine, small micro-boxes
    const CELL = 20;
    const GAP = 2.5;
    const BOX = CELL - GAP;
    const RADIUS = 135;
    const RADIUS_SQ = RADIUS * RADIUS;
    const MAX_DEPTH = 18;

    let depths = new Float32Array(0);
    let vels = new Float32Array(0);
    let glows = new Float32Array(0);
    // Track active box indices so we never iterate the whole 5,000-cell screen every frame
    let activeMask = new Uint8Array(0);
    let activeIndices = [];

    const mouse = { x: -9999, y: -9999, active: false };

    const drawBaseLayer = () => {
      const isDark = themeRef.current === 'dark';
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.fillStyle = isDark ? '#09090b' : '#f7f7f5';
      baseCtx.fillRect(0, 0, width, height);

      // Subtle resting micro-boxes (very quiet, non-distracting)
      baseCtx.fillStyle = isDark ? '#0d0d11' : '#fbfbfa';
      baseCtx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.032)' : 'rgba(17, 17, 17, 0.036)';
      baseCtx.lineWidth = 0.75;

      const offset = GAP * 0.5;
      for (let r = 0; r < rows; r++) {
        const y = r * CELL + offset;
        for (let c = 0; c < cols; c++) {
          const x = c * CELL + offset;
          baseCtx.fillRect(x, y, BOX, BOX);
          baseCtx.strokeRect(x, y, BOX, BOX);
        }
      }

      // Immediately blit clean static background
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(baseCanvas, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    rebuildBaseRef.current = () => {
      if (width > 0 && height > 0) {
        drawBaseLayer();
        if (activeIndices.length > 0 && !running) startLoop();
      }
    };

    const initGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      baseCanvas.width = canvas.width;
      baseCanvas.height = canvas.height;

      cols = Math.ceil(width / CELL) + 1;
      rows = Math.ceil(height / CELL) + 1;
      const total = cols * rows;

      depths = new Float32Array(total);
      vels = new Float32Array(total);
      glows = new Float32Array(total);
      activeMask = new Uint8Array(total);
      activeIndices = [];

      drawBaseLayer();
    };

    const wakeNearby = (mx, my) => {
      const minC = Math.max(0, Math.floor((mx - RADIUS) / CELL));
      const maxC = Math.min(cols - 1, Math.ceil((mx + RADIUS) / CELL));
      const minR = Math.max(0, Math.floor((my - RADIUS) / CELL));
      const maxR = Math.min(rows - 1, Math.ceil((my + RADIUS) / CELL));

      for (let r = minR; r <= maxR; r++) {
        const rowOffset = r * cols;
        for (let c = minC; c <= maxC; c++) {
          const idx = rowOffset + c;
          if (!activeMask[idx]) {
            activeMask[idx] = 1;
            activeIndices.push(idx);
          }
        }
      }
    };

    const tick = () => {
      const isDark = themeRef.current === 'dark';

      // Blit cached resting grid in one fast GPU copy
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(baseCanvas, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (mouse.active) {
        wakeNearby(mouse.x, mouse.y);
      }

      const focal = 280;
      const springK = 0.16;
      const damping = 0.76;
      const nextActive = [];

      for (let i = 0; i < activeIndices.length; i++) {
        const idx = activeIndices[i];
        const r = Math.floor(idx / cols);
        const c = idx - r * cols;
        const cx = c * CELL + CELL * 0.5;
        const cy = r * CELL + CELL * 0.5;

        let targetDepth = 0;
        let targetGlow = 0;

        if (mouse.active) {
          const dx = cx - mouse.x;
          const dy = cy - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < RADIUS_SQ) {
            const norm = 1 - Math.sqrt(distSq) / RADIUS;
            const bend = norm * norm;
            targetDepth = bend * MAX_DEPTH;
            targetGlow = bend;
          }
        }

        const force = (targetDepth - depths[idx]) * springK;
        vels[idx] = (vels[idx] + force) * damping;
        depths[idx] += vels[idx];
        glows[idx] += (targetGlow - glows[idx]) * 0.2;

        const d = depths[idx];
        const g = glows[idx];

        if (
          Math.abs(d) > 0.08 ||
          Math.abs(vels[idx]) > 0.04 ||
          g > 0.015 ||
          targetDepth > 0
        ) {
          nextActive.push(idx);

          // 3D perspective bend downward into recessed socket
          const scale = focal / (focal + Math.max(0, d) * 2.4);
          let shiftX = 0;
          let shiftY = 0;
          if (mouse.active && g > 0.01) {
            shiftX = (mouse.x - cx) * g * 0.055;
            shiftY = (mouse.y - cy) * g * 0.055;
          }

          const baseX = c * CELL + GAP * 0.5;
          const baseY = r * CELL + GAP * 0.5;

          // Recessed cavity well behind the depressed box
          ctx.fillStyle = isDark
            ? `rgba(0, 0, 0, ${0.35 + g * 0.55})`
            : `rgba(17, 24, 39, ${0.03 + g * 0.14})`;
          ctx.fillRect(baseX, baseY, BOX, BOX);

          const w = BOX * scale;
          const h = BOX * scale;
          const px = cx + shiftX - w * 0.5;
          const py = cy + shiftY - h * 0.5;

          // Depressed 3D box face
          if (isDark) {
            const shade = Math.max(11, Math.round(18 - g * 7));
            ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade + 5})`;
            ctx.fillRect(px, py, w, h);

            ctx.strokeStyle = `rgba(59, 130, 246, ${0.12 + g * 0.62})`;
            ctx.lineWidth = 0.9;
            ctx.strokeRect(px, py, w, h);
          } else {
            const shade = Math.max(226, Math.round(251 - g * 20));
            ctx.fillStyle = `rgb(${shade}, ${shade}, ${Math.min(255, shade + Math.round(g * 9))})`;
            ctx.fillRect(px, py, w, h);

            ctx.strokeStyle = `rgba(37, 99, 235, ${0.1 + g * 0.48})`;
            ctx.lineWidth = 0.9;
            ctx.strokeRect(px, py, w, h);
          }
        } else {
          depths[idx] = 0;
          vels[idx] = 0;
          glows[idx] = 0;
          activeMask[idx] = 0;
        }
      }

      activeIndices = nextActive;

      // Auto-sleep when no boxes are moving so the site NEVER hangs or burns CPU
      if (activeIndices.length > 0 || mouse.active) {
        if (!mouse.active && activeIndices.length === 0) {
          running = false;
          return;
        }
        if (activeIndices.length === 0 && mouse.active) {
          running = false;
          return;
        }
        animId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    function startLoop() {
      if (running) return;
      running = true;
      animId = requestAnimationFrame(tick);
    }

    const onPointerMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      wakeNearby(mouse.x, mouse.y);
      startLoop();
    };

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.active = true;
        wakeNearby(mouse.x, mouse.y);
        startLoop();
      }
    };

    const onPointerLeave = () => {
      mouse.active = false;
      if (activeIndices.length > 0) startLoop();
    };

    initGrid();
    window.addEventListener('resize', initGrid, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', initGrid);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 size-full print:hidden"
    />
  );
}
