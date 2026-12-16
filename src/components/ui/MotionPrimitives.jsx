import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Smooth editorial reveal matching aayush-vaghela.vercel.app (translateY 10px -> 0).
 */
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Signature hatched diagonal line-shadow text in hero H1.
 */
export function LineShadowText({ text, shadowColor = '#2563EB', className = '' }) {
  return (
    <span
      data-text={text}
      style={{ '--shadow-color': shadowColor }}
      className={`line-shadow-text ${className}`}
    >
      {text}
    </span>
  );
}

/**
 * Animated inline pointer highlight box + cursor icon inside editorial paragraphs.
 */
export function PointerHighlight({ children }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <span ref={ref} className="relative inline-block px-1.5 mx-0.5">
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -inset-y-0.5 inset-x-0 origin-left rounded-md border border-accent bg-accent-wash/50"
      />
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, x: -18, y: -10, scale: 0.6 }}
        animate={isInView ? { opacity: 1, x: 0, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-3 -right-2.5 z-10 text-accent"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256">
          <path d="M248,121.58a15.76,15.76,0,0,1-11.29,15l-.2.06-78,21.84-21.84,78-.06.2a15.77,15.77,0,0,1-15,11.29h-.3a15.77,15.77,0,0,1-15.07-10.67L41,61.41a1,1,0,0,1-.05-.16A16,16,0,0,1,61.25,40.9l.16.05,175.92,65.26A15.78,15.78,0,0,1,248,121.58Z" />
        </svg>
      </motion.span>
      <span className="relative font-medium text-ink">{children}</span>
    </span>
  );
}

/**
 * Subtle animated micro-dot grid canvas behind hero, radially masked cleanly.
 */
export function HeroGridCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    const spacing = 28;
    const mouse = { x: -9999, y: -9999 };
    let dots = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          dots.push({
            x,
            y,
            phase: Math.random() * Math.PI * 2,
            speed: 0.4 + Math.random() * 0.8,
          });
        }
      }
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const pulse = (Math.sin(t * d.speed + d.phase) + 1) * 0.5;

        if (dist < 140) {
          const strength = 1 - dist / 140;
          ctx.fillStyle = `rgba(37, 99, 235, ${0.14 + strength * 0.42})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, 1.3 + strength * 1.1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(17, 17, 17, ${0.06 + pulse * 0.08})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_35%,black,transparent)]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
