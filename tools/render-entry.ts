import { OBJECTS, stage } from "../lib/objects";
const c = document.createElement("canvas"); document.body.append(c);
(window as any).shot = (name: string, size: number) => {
  const { renderer, scene, camera, dispose } = stage(c, 1);
  renderer.setSize(size, size, false);
  const o = OBJECTS[name]; const m = o.make();
  const outer = m; const r = o.rot;
  outer.rotation.x += r[0]; outer.rotation.y += r[1]; outer.rotation.z += r[2];
  scene.add(outer); camera.position.z = o.z ?? 9; camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
  const u = c.toDataURL("image/png"); dispose(); return u;
};
(window as any).names = Object.keys(OBJECTS);
