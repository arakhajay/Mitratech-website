/**
 * Stack: how a MitraTech site is built, as three rounded plates over one
 * another. The server plate at the bottom (drive bays, one live status dot),
 * the build plate in the middle (a grid of raised components), the design plate
 * on top (the wireframe of a page). The pointer reaches a layer and the stack
 * opens above it, staggered outwards from the layer reached, so that layer's
 * face shows. The slider is how far the stack opens.
 *
 * The pattern: discrete parts at different heights. Tweens for which layer,
 * a stagger by distance, and a hit test on each plate's resting top.
 */
const {
  Cam, fit, proj, facing, unproj, rings, prism, ringAt, rrect, extremes, poly, seg, clamp,
  tween, tset, tval, tdone, mk, solid, put, place, register, pointer, disposer,
} = HL;

const LAYERS = [
  { hw: 62, hd: 46, t: 14, base: 0, r: 9, b: 1.8, name: "ship" },
  { hw: 56, hd: 42, t: 6, base: 32, r: 8, b: 1.4, name: "build" },
  { hw: 52, hd: 38, t: 3, base: 64, r: 7, b: 1.0, name: "design" },
];
const RISE = 6, MAXOPEN = 40, STEP = 50;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let openBy = clamp(value, 0, MAXOPEN);

  const C = Cam(45, 0.5, 1.52);
  const top = LAYERS[2], low = LAYERS[0];
  fit(C, [
    [-low.hw, -low.hd, 0], [low.hw, low.hd, 0], [low.hw, -low.hd, 0], [-low.hw, low.hd, 0],
    [-top.hw, -top.hd, top.base + top.t + MAXOPEN], [top.hw, top.hd, top.base + top.t + MAXOPEN],
  ], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  LAYERS.forEach((L, i) => {
    [L.ring, L.inner] = rings(-L.hw, -L.hd, L.hw, L.hd, L.r, L.b);
    L.lift = tween(0);
    L.last = null;
    // construction guides from this plate down to the one below, painted behind this plate
    L.drops = i === 0 ? [] : extremes(P, L.ring).map((q) => ({ q, el: mk("path", { class: "nf dash" }, g) }));
    L.grp = mk("g", {}, g);
    L.body = solid(L.grp);
    L.parts = [];
  });

  // ship: three drive bays and the one live status dot
  const ship = LAYERS[0];
  for (let k = 0; k < 3; k++) {
    const bay = rrect(-50 + k * 30, 16, -26 + k * 30, 34, 3, 4);
    const el = mk("path", { class: "nf lo" }, ship.grp);
    ship.parts.push((z) => el.setAttribute("d", poly(ringAt(P, bay, z))));
  }
  const status = mk("circle", { r: 1.9, class: "dot" }, ship.grp);
  ship.parts.push((z) => place(status, P(46, 26, z)));

  // build: six raised components, painted from the far corner to the near one
  const build = LAYERS[1];
  const blocks = [];
  for (const cy of [-17, 15]) for (const cx of [-32, 0, 32]) blocks.push([cx, cy]);
  blocks.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  for (const [cx, cy] of blocks) {
    const [ring, inner] = rings(cx - 11, cy - 11, cx + 11, cy + 11, 3, 1.1);
    const s = solid(build.grp);
    build.parts.push((z) => put(s, prism(P, front, ring, inner, z, z + 4)));
  }

  // design: the wireframe of a page on the top plate
  const design = LAYERS[2];
  const frames = [rrect(-44, -31, 44, -23, 2, 3), rrect(-44, -16, 4, 30, 3, 4), rrect(12, 14, 32, 22, 3, 4)];
  for (const f of frames) {
    const el = mk("path", { class: "nf lo" }, design.grp);
    design.parts.push((z) => el.setAttribute("d", poly(ringAt(P, f, z))));
  }
  const lines = mk("path", { class: "nf lo" }, design.grp);
  design.parts.push((z) => lines.setAttribute("d", [[-14, 44], [-6, 40], [2, 36]].map(([y, x1]) => seg(P(12, y, z), P(x1, y, z))).join("")));

  function draw(now) {
    const zs = LAYERS.map((L) => L.base + tval(L.lift, now));
    if (LAYERS.every((L, i) => L.last === zs[i])) return;
    LAYERS.forEach((L, i) => {
      const z0 = zs[i], z1 = z0 + L.t;
      L.last = z0;
      put(L.body, prism(P, front, L.ring, L.inner, z0, z1));
      L.parts.forEach((f) => f(z1));
      if (i > 0) {
        const below = zs[i - 1] + LAYERS[i - 1].t;
        L.drops.forEach(({ q, el }) => el.setAttribute("d", seg(P(q.u, q.v, below), P(q.u, q.v, z0))));
      }
    });
  }

  const B = register(stage, (_dt, now) => {
    draw(now);
    return LAYERS.some((L) => !tdone(L.lift, now));
  });
  bag.add(B.unregister);

  /** The layer whose resting top puts the pointer nearest its middle; -1 off the stack. */
  function hit([sx, sy]) {
    let best = -1, bd = 1.12;
    LAYERS.forEach((L, i) => {
      const [x, y] = unproj(C, sx, sy, L.base + L.t);
      const d = Math.hypot(x / L.hw, y / L.hd);
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }

  let act = -1;
  function lifts(a, now) {
    const from = a >= 0 ? a : act < 0 ? 0 : act;
    LAYERS.forEach((L, i) => {
      const to = a < 0 ? 0 : i > a ? openBy + RISE : i === a ? RISE : 0;
      tset(L.lift, to, now, Math.abs(i - from) * STEP);
    });
  }
  function setActive(a) {
    if (a === act) return;
    const now = performance.now();
    lifts(a, now);
    act = a;
    LAYERS.forEach((L, i) => L.body.sil.classList.toggle("hi", i === a));
    status.setAttribute("class", a < 0 ? "dot" : "dot m");
    read.textContent = a < 0 ? "rest" : LAYERS[a].name;
    B.wake();
  }

  draw(performance.now());
  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => {
      openBy = clamp(v, 0, MAXOPEN);
      if (act >= 0) { const a = act; act = -2; setActive(a); }
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: "stack",
  means: "A site as three plates, design over build over ship: reach a layer and the stack opens above it.",
  rules: [1, 2, 5, 6],
  range: [14, 26, 40],
  tour: [[208, 240], [200, 182], [200, 128], null],
  mount,
});
