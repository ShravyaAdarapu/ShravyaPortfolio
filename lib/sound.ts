/** A tiny plucked instrument. Silent until the visitor turns sound on. */
let ctx: AudioContext | null = null, on = false;
const subs = new Set<(v: boolean) => void>();
const hits = new Set<() => void>();
export const NOTES = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25];
export const soundOn = () => on;
export function setSound(v: boolean) {
  on = v;
  if (v) { try { ctx ??= new AudioContext(); void ctx.resume(); } catch { on = false; } }
  subs.forEach(f => f(on));
}
export const onSound = (f: (v: boolean) => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const onHit = (f: () => void) => { hits.add(f); return () => { hits.delete(f); }; };
export function play(i: number, vol = 0.16) {
  hits.forEach(f => f());
  if (!on || !ctx) return;
  const t = ctx.currentTime, f = NOTES[((i % NOTES.length) + NOTES.length) % NOTES.length];
  [[f, "triangle", vol], [f * 2, "sine", vol * 0.35]].forEach(([freq, type, v]) => {
    const o = ctx!.createOscillator(), g = ctx!.createGain();
    o.type = type as OscillatorType; o.frequency.value = freq as number;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v as number, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(g).connect(ctx!.destination); o.start(t); o.stop(t + 0.95);
  });
}
