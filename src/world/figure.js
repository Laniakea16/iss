// Mürettebat figürü: kapsüllerden kurulan, eklemleri ayarlanabilen sade bir insan modeli (boy ≈ 1,72 m).
// Figürün yerel çerçevesi: +Y baş yönü, +Z yüzün baktığı yön, +X figürün solu. Orijin = leğen kemiği (pelvis) merkezi.
import * as THREE from 'three';

/**
 * Duruşlar. Açılar radyandır.
 *  spine: gövdenin öne eğilmesi; head: [öne eğme, sağa-sola çevirme]
 *  sh: omuz [öne kaldırma, yana açma, eksen çevresinde dönme] — [sol, sağ]
 *  el: dirsek bükme [sol, sağ]; hip: kalça [öne bükme, yana açma] — [sol, sağ]; kn: diz bükme [sol, sağ]; foot: ayak bileği
 */
export const POSES = {
  // Mikro yer çekiminde kasların gevşek hâli: "nötr vücut duruşu" (NASA NBP)
  neutral: { spine: 0.2, head: [0.22, 0], sh: [[0.75, 0.38, 0], [0.75, 0.38, 0]], el: [1.2, 1.2], hip: [[0.72, 0.16], [0.72, 0.16]], kn: [0.95, 0.95], foot: [0.45, 0.45] },
  stand: { spine: 0, head: [0, 0], sh: [[0.05, 0.1, 0], [0.05, 0.1, 0]], el: [0.15, 0.15], hip: [[0, 0.04], [0, 0.04]], kn: [0, 0], foot: [0, 0] },
  lie: { spine: 0, head: [0, 0], sh: [[0, 0.12, 0], [0, 0.12, 0]], el: [0.1, 0.1], hip: [[0, 0.05], [0, 0.05]], kn: [0.05, 0.05], foot: [0.5, 0.5] },
  sleep: { spine: 0.08, head: [0.3, 0.15], sh: [[0.85, 0.2, 0], [0.7, 0.25, 0]], el: [0.9, 1.1], hip: [[0.25, 0.08], [0.3, 0.08]], kn: [0.4, 0.5], foot: [0.5, 0.5] },
  reach: { spine: 0.15, head: [0.1, 0], sh: [[1.25, 0.15, 0], [1.35, 0.12, 0]], el: [0.55, 0.45], hip: [[0.5, 0.14], [0.35, 0.14]], kn: [0.8, 0.6], foot: [0.4, 0.4] },
  hold: { spine: 0.2, head: [0.4, 0], sh: [[0.6, 0.18, 0], [0.6, 0.18, 0]], el: [1.75, 1.75], hip: [[0.6, 0.15], [0.6, 0.15]], kn: [0.9, 0.9], foot: [0.45, 0.45] },
  squat: { spine: 0.5, head: [-0.3, 0], sh: [[0.2, 1.05, 0], [0.2, 1.05, 0]], el: [2.35, 2.35], hip: [[1.45, 0.3], [1.45, 0.3]], kn: [1.75, 1.75], foot: [-0.35, -0.35] },
  run: { spine: 0.14, head: [0, 0], sh: [[-0.55, 0.12, 0], [0.75, 0.12, 0]], el: [1.5, 1.5], hip: [[0.85, 0.03], [-0.35, 0.03]], kn: [0.75, 1.35], foot: [0.1, 0.6] },
  cycle: { spine: 0.5, head: [-0.35, 0], sh: [[1.0, 0.15, 0], [1.0, 0.15, 0]], el: [0.35, 0.35], hip: [[1.35, 0.1], [0.75, 0.1]], kn: [1.6, 0.7], foot: [0.1, 0.3] },
  overhead: { spine: 0, head: [-0.35, 0], sh: [[2.85, 0.12, 0], [2.85, 0.12, 0]], el: [0.12, 0.12], hip: [[0.1, 0.1], [0.1, 0.1]], kn: [0.25, 0.25], foot: [0.6, 0.6] },
  sit: { spine: 0.1, head: [0.15, 0], sh: [[0.45, 0.15, 0], [0.45, 0.15, 0]], el: [1.4, 1.4], hip: [[1.45, 0.1], [1.45, 0.1]], kn: [1.5, 1.5], foot: [0, 0] },
  look: { spine: 0.3, head: [-0.5, 0], sh: [[1.5, 0.3, 0], [1.5, 0.3, 0]], el: [1.5, 1.5], hip: [[0.3, 0.12], [0.45, 0.12]], kn: [0.5, 0.7], foot: [0.5, 0.5] },
};

/** kit'e figure() ve POSES ekler. */
export function installFigure(kit) {
  const { color, capsule, sphere, cyl, box, place } = kit;
  /**
   * @param {object} opts pose: ad ya da açı nesnesi (eksikler 'neutral'dan tamamlanır); shirt, pants, skin, hair, sock: renkler (hex);
   *   long: uzun kollu; shorts: şort; emblem: 'nurse' (göğüste artı işaretli yama); cap: saç yerine bone/kask rengi; plus place() alanları (x,y,z,rx,ry,rz,s)
   */
  function figure(opts = {}) {
    const base = POSES.neutral;
    const src = typeof opts.pose === 'string' ? POSES[opts.pose] || base : opts.pose || base;
    const P = { ...base, ...src };
    const skin = color(opts.skin ?? 0xd8a27a, 0.72), shirt = color(opts.shirt ?? 0x2f5d9b, 0.92), pants = color(opts.pants ?? 0xb7a47f, 0.95), sock = color(opts.sock ?? 0xefefec, 1.0), hair = color(opts.cap ?? opts.hair ?? 0x2b211b, 0.95);
    const root = new THREE.Group();
    const parts = {};
    const pel = sphere(0.125, pants, { seg: 16, seg2: 12 }); pel.scale.set(1.28, 0.92, 0.92); root.add(pel);
    const torso = new THREE.Group(); torso.position.y = 0.04; torso.rotation.x = P.spine; root.add(torso); parts.torso = torso;
    const abd = capsule(0.112, 0.16, shirt, { y: 0.15, seg: 14 }); abd.scale.set(1.22, 1, 0.84); torso.add(abd);
    const chest = capsule(0.128, 0.13, shirt, { y: 0.37, seg: 14 }); chest.scale.set(1.36, 1, 0.86); torso.add(chest);
    torso.add(cyl(0.043, 0.1, skin, { y: 0.545, seg: 10 }));
    const head = new THREE.Group(); head.position.y = 0.575; head.rotation.set(P.head[0], P.head[1], 0); torso.add(head); parts.head = head;
    const skull = sphere(0.099, skin, { y: 0.1, seg: 18, seg2: 14 }); skull.scale.set(0.9, 1.12, 1.0); head.add(skull);
    const hr = sphere(0.104, hair, { y: 0.122, z: -0.016, seg: 18, seg2: 14 }); hr.scale.set(0.93, 1.02, 1.0); head.add(hr);
    head.add(sphere(0.016, skin, { y: 0.085, z: 0.098, seg: 8, seg2: 6 })); // burun
    const eye = color(0x1c1a1a, 0.4);
    for (const s of [1, -1]) { const e = sphere(0.0125, eye, { x: s * 0.036, y: 0.118, z: 0.086, seg: 8, seg2: 6 }); e.scale.set(1, 1.15, 0.6); head.add(e); }
    if (opts.emblem === 'nurse') {
      const em = kit.decal(0.075, 0.075, (g, W, H) => { g.fillStyle = '#1fa99b'; g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(W * 0.42, H * 0.2, W * 0.16, H * 0.6); g.fillRect(W * 0.2, H * 0.42, W * 0.6, H * 0.16); }, { transparent: true, res: 900 });
      em.position.set(0.085, 0.41, 0.113); em.rotation.x = -0.08; torso.add(em);
    }
    for (const s of [1, -1]) {
      const i = s > 0 ? 0 : 1, a = P.sh[i];
      const sh = new THREE.Group(); sh.position.set(s * 0.205, 0.47, 0); sh.rotation.set(-a[0], s * (a[2] || 0), s * a[1]); torso.add(sh); parts[s > 0 ? 'shL' : 'shR'] = sh;
      sh.add(sphere(0.058, shirt, { seg: 10, seg2: 8 }));
      if (opts.long) sh.add(capsule(0.045, 0.24, shirt, { y: -0.145, seg: 10 }));
      else { sh.add(capsule(0.049, 0.1, shirt, { y: -0.085, seg: 10 })); sh.add(capsule(0.041, 0.15, skin, { y: -0.2, seg: 10 })); }
      const el = new THREE.Group(); el.position.y = -0.295; el.rotation.x = -P.el[i]; sh.add(el); parts[s > 0 ? 'elL' : 'elR'] = el;
      el.add(capsule(0.036, 0.19, opts.long ? shirt : skin, { y: -0.13, seg: 10 }));
      const hand = sphere(0.045, skin, { y: -0.295, seg: 10, seg2: 8 }); hand.scale.set(0.8, 1.25, 0.5); el.add(hand);
    }
    for (const s of [1, -1]) {
      const i = s > 0 ? 0 : 1, a = P.hip[i];
      const hip = new THREE.Group(); hip.position.set(s * 0.092, -0.04, 0); hip.rotation.set(-a[0], 0, s * a[1]); root.add(hip); parts[s > 0 ? 'hipL' : 'hipR'] = hip;
      hip.add(capsule(0.072, 0.27, pants, { y: -0.2, seg: 12 }));
      const kn = new THREE.Group(); kn.position.y = -0.42; kn.rotation.x = P.kn[i]; hip.add(kn); parts[s > 0 ? 'knL' : 'knR'] = kn;
      kn.add(capsule(0.052, 0.27, opts.shorts ? skin : pants, { y: -0.2, seg: 12 }));
      const ft = new THREE.Group(); ft.position.y = -0.41; ft.rotation.x = (P.foot && P.foot[i]) || 0; kn.add(ft);
      const foot = capsule(0.043, 0.13, sock, { axis: 'z', z: 0.07, y: -0.01, seg: 10 }); foot.scale.set(1, 0.8, 1); ft.add(foot);
    }
    root.userData.parts = parts;
    return place(root, opts);
  }
  kit.figure = figure;
  kit.POSES = POSES;
  return kit;
}
