import { describe, expect, it } from "vitest";
import { TAU, waves } from "@/lib/fm";

const params = { fc: 18, fm: 2, beta: 4, phase: 0.7 };
const w = waves(params);

/** Count sign changes of f over [a, b]. */
function zeroCrossings(f: (u: number) => number, a: number, b: number, steps = 4000) {
  let count = 0;
  let prev = f(a);
  for (let i = 1; i <= steps; i++) {
    const v = f(a + ((b - a) * i) / steps);
    if (Math.sign(v) !== Math.sign(prev) && v !== 0) count++;
    prev = v;
  }
  return count;
}

describe("waves", () => {
  it("keeps every trace within [-1, 1]", () => {
    for (let i = 0; i <= 1000; i++) {
      const u = i / 1000;
      for (const f of [w.message, w.carrier, w.fmSignal]) {
        expect(Math.abs(f(u))).toBeLessThanOrEqual(1 + 1e-12);
      }
    }
  });

  it("reduces to the plain carrier when beta is 0", () => {
    const flat = waves({ ...params, beta: 0 });
    for (let i = 0; i <= 200; i++) {
      const u = i / 200;
      expect(flat.fmSignal(u)).toBeCloseTo(flat.carrier(u), 12);
    }
  });

  it("instantFrequency is the derivative of the FM phase", () => {
    const h = 1e-6;
    for (const u of [0.05, 0.2, 0.37, 0.5, 0.81]) {
      const numeric = (w.fmPhase(u + h) - w.fmPhase(u - h)) / (2 * h) / TAU;
      expect(numeric).toBeCloseTo(w.instantFrequency(u), 4);
    }
  });

  it("swings frequency between fc ± beta·fm", () => {
    const { fc, fm, beta } = params;
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i <= 5000; i++) {
      const f = w.instantFrequency(i / 5000);
      lo = Math.min(lo, f);
      hi = Math.max(hi, f);
    }
    expect(hi).toBeCloseTo(fc + beta * fm, 3);
    expect(lo).toBeCloseTo(fc - beta * fm, 3);
  });

  it("bunches the carrier tightest where the message peaks (the claim in the docs)", () => {
    // A fast carrier and strong modulation give enough zero crossings per
    // window to compare: about 100 vs 20 cycles per region at peak vs trough.
    const p = { fc: 60, fm: 2, beta: 20, phase: 0.7 };
    const w = waves(p);
    const { fm, phase } = p;
    // Message peaks where TAU·fm·u − phase = 2πk; troughs half a period later.
    const peak = phase / (TAU * fm);
    const trough = peak + 0.5 / fm;
    const half = 0.1 / fm; // window around each point

    expect(w.message(peak)).toBeCloseTo(1, 12);
    expect(w.message(trough)).toBeCloseTo(-1, 12);
    const atPeak = zeroCrossings(w.fmSignal, peak - half, peak + half);
    const atTrough = zeroCrossings(w.fmSignal, trough - half, trough + half);
    expect(atPeak).toBeGreaterThan(atTrough * 3);
    expect(w.instantFrequency(peak)).toBeGreaterThan(w.instantFrequency(trough));
  });

  it("scrolls the carrier fc/fm times faster than the message", () => {
    // Advancing phase by Δ shifts the message by Δ and the carrier by Δ·fc/fm,
    // so after one full message cycle both line up again.
    const a = waves({ ...params, phase: 0 });
    const b = waves({ ...params, phase: TAU });
    for (const u of [0.1, 0.4, 0.9]) {
      expect(b.message(u)).toBeCloseTo(a.message(u), 10);
      expect(b.carrier(u)).toBeCloseTo(a.carrier(u), 10);
      expect(b.fmSignal(u)).toBeCloseTo(a.fmSignal(u), 10);
    }
  });
});
