// Makes a phone sized copy of every large picture in public, so phones download less.
// Runs by itself at the start of `dev` and `build`. Swap a picture and its copy is made again.
import { mkdir, readdir, stat } from "node:fs/promises";

export default async function small() {
  const made = {};
  try {
    const { default: sharp } = await import("sharp");
    for (const dir of ["photos", "work", "obj"]) {
      await mkdir(`public/small/${dir}`, { recursive: true });
      for (const f of (await readdir(`public/${dir}`)).filter(f => /\.(webp|jpe?g|png)$/i.test(f))) {
        const from = `public/${dir}/${f}`, to = `public/small/${dir}/${f}`, { width } = await sharp(from).metadata();
        if (width < 900) continue;
        const [a, b] = await Promise.all([stat(from), stat(to).catch(() => null)]);
        if (!b || b.mtimeMs < a.mtimeMs) await sharp(from).resize(720).toFile(to);
        made[`${dir}/${f}`] = width;
      }
    }
  } catch (e) { console.warn("Small pictures skipped, phones will use the full ones.", e?.message); return {}; }
  return made;
}
