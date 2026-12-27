"use client";
import { useEffect, type RefObject } from "react";
import { clamp, lerp, loopWhileVisible, reduced } from "@/lib/util";

const FRAME: Record<string, { rot: [number, number, number]; z: number; y: number }> = {
  letter: { rot: [0.12, -0.4, 0.04], z: 13.4, y: 0.42 }, card: { rot: [0.12, -0.4, 0.06], z: 11.6, y: 0 },
  camera: { rot: [0.12, -0.44, 0.03], z: 13.6, y: 0.05 }, chat: { rot: [0.1, -0.4, 0], z: 12.4, y: 0.25 },
};

/** Brings every canvas[data-toy] inside `root` to life. All toys share one hidden WebGL stage and are copied into their own canvas.
 *  Each wakes when its [data-way] is pointed at or focused. Without a mouse they take turns. The still image stays if WebGL is missing. */
export function useToys(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (reduced()) return;
    const el = root.current!; let clean = () => {}, dead = false;
    const start = async () => {
      try {
        const { TOYS, stage } = await import("@/lib/objects"); if (dead) return;
        const S = Math.round(clamp(innerWidth * 0.24, 200, 420) * Math.min(devicePixelRatio, 1.75)), gl = document.createElement("canvas"), s = stage(gl);
        s.renderer.setSize(S, S, false);
        const touch = !matchMedia("(hover: hover)").matches;
        const toys = [...el.querySelectorAll<HTMLCanvasElement>("canvas[data-toy]")].map(cv => {
          const name = cv.dataset.toy!, way = cv.closest<HTMLElement>("[data-way]")!, toy = TOYS[name](), f = FRAME[name];
          cv.width = cv.height = S; toy.root.visible = false; s.scene.add(toy.root);
          const o = { cv, g: cv.getContext("2d")!, toy, f, p: 0, v: 0, to: 0, mx: 0, my: 0, rx: 0, ry: 0 };
          const on = () => { o.to = 1; }, off = () => { o.to = 0; o.mx = o.my = 0; };
          const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); o.mx = clamp((e.clientX - r.left - r.width / 2) / innerWidth, -0.5, 0.5); o.my = clamp((e.clientY - r.top - r.height / 2) / innerHeight, -0.5, 0.5); };
          if (!touch) { way.addEventListener("pointerenter", on); way.addEventListener("pointerleave", off); way.addEventListener("pointermove", move); }
          way.addEventListener("focusin", on); way.addEventListener("focusout", off);
          return o;
        });
        const stop = loopWhileVisible(el, t => {
          if (touch) { const turn = Math.floor(t / 1900) % (toys.length + 1); toys.forEach((o, i) => { o.to = i === turn ? 1 : 0; }); }
          toys.forEach((o, i) => {
            const b = o.cv.getBoundingClientRect(); if (b.bottom < -40 || b.top > innerHeight + 40) return;
            o.v = (o.v + (o.to - o.p) * 0.055) * 0.79; o.p += o.v; // a soft spring, a touch of overshoot
            o.rx = lerp(o.rx, o.my * 1.1, 0.08); o.ry = lerp(o.ry, o.mx * 1.7, 0.08);
            const r = o.toy.root; r.visible = true; o.toy.pose(clamp(o.p, 0, 1.06), t);
            r.rotation.set(o.f.rot[0] + o.rx + Math.sin(t / 1600 + i) * 0.035, o.f.rot[1] + o.ry + Math.sin(t / 2100 + i * 2) * 0.05, o.f.rot[2] + Math.sin(t / 1300 + i) * 0.03);
            s.camera.position.set(0, o.f.y + 0.3, o.f.z); s.camera.lookAt(0, o.f.y, 0);
            s.renderer.render(s.scene, s.camera); r.visible = false;
            o.g.clearRect(0, 0, S, S); o.g.drawImage(gl, 0, 0);
          });
        });
        el.dataset.live = "";
        clean = () => { stop(); delete el.dataset.live; toys.forEach(o => { o.toy.root.visible = true; }); s.dispose(); };
      } catch { /* the still images stay */ }
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "120% 0px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); clean(); };
  }, [root]);
}
