"use client";

import { useEffect, useRef } from "react";
import { signal } from "@/lib/site";

/**
 * Frequency-modulation art for the hero: a slow message wave bends the
 * frequency of a fast carrier, giving the FM signal. Drawn on a canvas behind
 * the hero copy; on wide screens it sits on the red sunburst, on narrow ones
 * across the bottom of the hero. Pointer x anywhere in the hero sets the
 * modulation index (β). Pauses off-screen and under prefers-reduced-motion.
 */

const INK = "#101014";
const PAPER = "#f5f1e8";
const LIME = "#c6ff32";
const PURPLE = "#873cff";

const BETA_MIN = 0.5;
const BETA_MAX = 9;
const BETA_DEFAULT = 4;
// Same query as the `.hero` padding rule in globals.css (viewport width incl.
// scrollbar), so the canvas layout always agrees with the space CSS reserves.
const NARROW_QUERY = "(max-width: 1000px)";

export default function FmWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const hero = canvas?.closest(".hero") as HTMLElement | null;
    if (!canvas || !ctx || !hero) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia(NARROW_QUERY);
    const TAU = Math.PI * 2;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let phase = 0;
    let last = performance.now();
    let beta = BETA_DEFAULT;
    let target = BETA_DEFAULT;

    const tag = (text: string, x: number, y: number, bg: string, fg: string) => {
      ctx.font = "900 10px Arial, Helvetica, sans-serif";
      const pad = 6;
      const tw = ctx.measureText(text).width;
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, tw + pad * 2, 20);
      ctx.fillStyle = fg;
      ctx.textBaseline = "middle";
      ctx.fillText(text, x + pad, y + 10.5);
    };

    const trace = (
      fn: (u: number) => number,
      x0: number,
      x1: number,
      mid: number,
      amp: number,
      color: string,
      width: number,
      d = 0,
    ) => {
      ctx.beginPath();
      for (let x = x0; x <= x1; x += 1) {
        const y = mid - amp * fn((x - x0) / (x1 - x0));
        if (x === x0) ctx.moveTo(x + d, y + d);
        else ctx.lineTo(x + d, y + d);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineJoin = "round";
      ctx.stroke();
    };

    const draw = (): void => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);

      // Region: right half on wide screens (on the sunburst, below the
      // headline's first line), the reserved strip at the bottom otherwise.
      const wide = !narrow.matches;
      const x0 = Math.round(wide ? w * 0.53 : w * 0.06);
      const x1 = Math.round(wide ? w * 0.95 : w * 0.94);
      const y0 = wide ? h * 0.42 : h - 236;
      const y1 = wide ? h * 0.93 : h - 34;
      const row = (y1 - y0) / 3;
      const amp = row * 0.27;
      const span = x1 - x0;

      // Carrier wavelength ~30px; the message runs 9× slower.
      const fc = Math.max(8, span / 30);
      const fm = fc / 9;
      // Message m = cos(·); the FM phase uses its integral β·sin(·), so the
      // carrier bunches tightest exactly where the message peaks.
      const message = (u: number) => Math.cos(TAU * fm * u - phase);
      const carrier = (u: number) => Math.sin(TAU * fc * u - phase * 9);
      const fmSignal = (u: number) =>
        Math.sin(TAU * fc * u - phase * 9 + beta * Math.sin(TAU * fm * u - phase));

      if (!wide) {
        // Narrow screens: the traces cross both ink and red, so give them an
        // ink "scope" panel framed like the cards.
        const px = x0 - 10;
        const py = y0 - 48;
        const pw = span + 20;
        const ph = y1 - py + 12;
        ctx.fillStyle = PURPLE;
        ctx.fillRect(px + 6, py + 6, pw, ph);
        ctx.fillStyle = INK;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = PAPER;
        ctx.lineWidth = 3;
        ctx.strokeRect(px, py, pw, ph);
      }

      const rows = [
        { fn: message, color: wide ? INK : PURPLE, width: 4 },
        { fn: carrier, color: PAPER, width: 2 },
        { fn: fmSignal, color: LIME, width: 4 },
      ];

      rows.forEach((r, i) => {
        const mid = y0 + row * i + row * 0.58;
        if (i === 2) trace(r.fn, x0, x1, mid, amp, wide ? INK : PURPLE, 4, 4); // hard offset shadow
        trace(r.fn, x0, x1, mid, amp, r.color, r.width);
        const { label, meaning } = signal.rows[i];
        tag(`${String(i + 1).padStart(2, "0")} / ${label} — ${meaning.toUpperCase()}`, x0, y0 + row * i, INK, i === 2 ? LIME : PAPER);
      });

      // β readout, top-right of the region.
      const read = `β = ${beta.toFixed(1)}`;
      ctx.font = "1000 22px Arial, Helvetica, sans-serif";
      const rw = ctx.measureText(read).width;
      ctx.fillStyle = LIME;
      const ry = wide ? y0 - 38 : y0 - 40;
      ctx.fillRect(x1 - rw - 16, ry, rw + 16, 30);
      ctx.fillStyle = INK;
      ctx.textBaseline = "middle";
      ctx.fillText(read, x1 - rw - 8, ry + 16);
      ctx.font = "900 9px Arial, Helvetica, sans-serif";
      const hint = signal.hint.toUpperCase();
      const hw = ctx.measureText(hint).width;
      ctx.fillStyle = wide ? INK : PAPER;
      ctx.fillText(hint, x1 - rw - 24 - hw, ry + 16);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      phase = (phase + dt * 0.8) % (TAU * 9);
      beta += (target - beta) * Math.min(1, dt * 6);
      draw();
      if (visible && !reduced.matches) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (visible && !reduced.matches) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else {
        beta = target;
        draw();
      }
    };

    const onPointer = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      target = BETA_MIN + t * (BETA_MAX - BETA_MIN);
      if (reduced.matches || !visible) start();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(hero);
    reduced.addEventListener("change", start);
    narrow.addEventListener("change", resize);
    hero.addEventListener("pointermove", onPointer);
    hero.addEventListener("pointerdown", onPointer);

    resize();
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      reduced.removeEventListener("change", start);
      narrow.removeEventListener("change", resize);
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-signal" role="img" aria-label={signal.alt} />;
}
