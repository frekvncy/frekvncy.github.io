/**
 * Frequency-modulation maths for the hero art (components/FmWave.tsx).
 * Pure functions, unit-tested in tests/fm.test.ts.
 *
 * Positions u run 0..1 across the drawing region; frequencies are in cycles
 * per region. The message is m(u) = cos(·) and the FM phase adds its integral
 * β·sin(·), so the instantaneous frequency is fc + β·fm·m(u): the carrier
 * bunches tightest exactly where the message peaks.
 */

export const TAU = Math.PI * 2;

export type WaveParams = {
  /** Carrier frequency (cycles across the region). */
  fc: number;
  /** Message frequency (cycles across the region). */
  fm: number;
  /** Modulation index. */
  beta: number;
  /** Animation phase of the message; the carrier scrolls fc/fm times faster. */
  phase: number;
};

export function waves({ fc, fm, beta, phase }: WaveParams) {
  const carrierPhase = phase * (fc / fm);
  const message = (u: number) => Math.cos(TAU * fm * u - phase);
  const carrier = (u: number) => Math.sin(TAU * fc * u - carrierPhase);
  /** Total phase of the FM signal at u (radians). */
  const fmPhase = (u: number) => TAU * fc * u - carrierPhase + beta * Math.sin(TAU * fm * u - phase);
  const fmSignal = (u: number) => Math.sin(fmPhase(u));
  /** Instantaneous frequency of the FM signal at u (cycles per region) = fmPhase'(u) / 2π. */
  const instantFrequency = (u: number) => fc + beta * fm * message(u);
  return { message, carrier, fmPhase, fmSignal, instantFrequency };
}
