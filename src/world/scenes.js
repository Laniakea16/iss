// Hemşire modu sahneleri: modül kurucularının ctx.scene() ile kaydettiği gizli gruplar.
// Her sahne varsayılan olarak gizlidir; ilgili görev seçilince görünür (App.showTask).
export function buildScenes(kit, interior) {
  const map = new Map();
  for (const [id, s] of interior.scenes || []) {
    s.group.userData.view = s.view;
    s.group.userData.module = s.module;
    if (s.tick) s.group.userData.tick = s.tick;
    map.set(id, s.group);
  }
  return map;
}
