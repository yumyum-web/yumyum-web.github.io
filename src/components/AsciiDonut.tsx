import { useEffect, useRef } from 'react';

// luminance ramp for the shaded torus, darkest to brightest
const SHADES = '.,-~:;=!*#$@';

export default function AsciiDonut() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let W = 0, H = 0, cols = 0, rows = 0;
    const CELL = 14;

    const cv = canvas;

    function resize() {
      const parent = cv!.parentElement;
      if (!parent) return;
      W = parent.clientWidth;
      H = parent.clientHeight;
      cv!.width = W;
      cv!.height = H;
      cols = Math.ceil(W / CELL);
      rows = Math.ceil(H / CELL);
    }

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let last = 0;
    let angle = 0;

    function frame(t: number) {
      raf = requestAnimationFrame(frame);
      if (t - last < 33) return; // ~30fps, terminal-friendly cadence
      last = t;
      angle += 0.028;

      const A = angle * 1.0;
      const B = angle * 0.62;
      const cosA = Math.cos(A), sinA = Math.sin(A);
      const cosB = Math.cos(B), sinB = Math.sin(B);
      const R1 = 1, R2 = 2, K2 = 5;
      const K1 = (Math.min(cols, rows) * K2 * 3) / (8 * (R1 + R2));

      ctx!.clearRect(0, 0, W, H);
      ctx!.font = `${CELL}px 'JetBrains Mono', monospace`;
      ctx!.textBaseline = 'top';

      const zbuf = new Float32Array(cols * rows);
      const cells: { x: number; y: number; ch: string; bright: number }[] = [];

      for (let th = 0; th < 6.283; th += 0.08) {
        const ct = Math.cos(th), st = Math.sin(th);
        for (let ph = 0; ph < 6.283; ph += 0.04) {
          const cp = Math.cos(ph), sp = Math.sin(ph);
          const circx = R2 + R1 * ct;
          const circy = R1 * st;

          const x = circx * (cosB * cp + sinA * sinB * sp) - circy * cosA * sinB;
          const y = circx * (sinB * cp - sinA * cosB * sp) + circy * cosA * cosB;
          const z = K2 + circx * cosA * sp + circy * sinA;
          const ooz = 1 / z;

          const xp = Math.floor(cols / 2 + K1 * ooz * x);
          const yp = Math.floor(rows / 2 - K1 * ooz * y);
          if (xp < 0 || xp >= cols || yp < 0 || yp >= rows) continue;

          const idx = xp + yp * cols;
          if (ooz <= zbuf[idx]) continue;
          zbuf[idx] = ooz;

          // surface normal after both rotations, dotted with a fixed light
          const ny = ct * (sinB * cp - sinA * cosB * sp) + st * cosA * cosB;
          const nz = sinA * st + cosA * ct * sp;
          const L = ny - 0.7071 * nz; // light from above-front
          const bright = Math.max(0, Math.min(1, (L + 0.9) / 1.8));
          const chIdx = Math.min(SHADES.length - 1, Math.floor(bright * SHADES.length));

          cells.push({ x: xp * CELL, y: yp * CELL, ch: SHADES[chIdx], bright });
        }
      }

      for (const c of cells) {
        const g = Math.round(120 + 135 * c.bright);
        ctx!.fillStyle = `rgba(${Math.round(g * 0.25)}, ${g}, ${Math.round(g * 0.45)}, ${0.3 + 0.7 * c.bright})`;
        ctx!.fillText(c.ch, c.x, c.y);
      }
    }

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black_25%,transparent_78%)]"
    />
  );
}