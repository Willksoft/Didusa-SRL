'use client';
import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type * as THREE from 'three';
import { BUNDLE, clamp, measureDucts, type Item, type Layout } from './ductLayout';

/**
 * Page-wide 3D duct network. One transparent canvas stays fixed over the viewport; its camera is set so that the
 * z = 0 plane matches the page pixel for pixel. Real 3D pipes (rectangular, spiral, insulated, twin, fire) cross the
 * page from the side duct to the right edge in the empty band between sections, so they never touch text.
 * They grow left to right as each band rises into view. Rendering is on demand (only while scrolling or resizing).
 * If WebGL is missing, the flat SVG version stays.
 */
export const DuctNetwork3D = () => {
  const host = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // A new page swaps the sections under the same layout: ask both versions to measure again
  useEffect(() => {
    const id = window.setTimeout(() => window.dispatchEvent(new Event('resize')), 350);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    const el = host.current;
    const run = el?.parentElement;
    if (!el || !run) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    const boot = async () => {
      let T: typeof THREE;
      try { T = await import('three'); } catch { return; }
      if (disposed) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      } catch { return; } // no WebGL: the flat version keeps working
      const small = window.matchMedia('(max-width: 767px)').matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
      renderer.localClippingEnabled = true;
      const canvas = renderer.domElement;
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText = 'display:block;width:100%;height:100%';
      el.appendChild(canvas);

      const scene = new T.Scene();
      // Rounded edges and a studio reflection make the metal read as metal; if those extras fail to load, plain lights still work
      let RB: any = null;
      let envTex: THREE.Texture | null = null;
      let pmrem: THREE.PMREMGenerator | null = null;
      try {
        const [geo, env] = await Promise.all([
          import('three/examples/jsm/geometries/RoundedBoxGeometry.js'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
        ]);
        if (disposed) { renderer.dispose(); canvas.remove(); return; }
        RB = geo.RoundedBoxGeometry;
        pmrem = new T.PMREMGenerator(renderer);
        envTex = pmrem.fromScene(new env.RoomEnvironment(), 0.04).texture;
        scene.environment = envTex;
        scene.environmentIntensity = 1.05;
      } catch { /* flat lighting only */ }
      scene.add(new T.AmbientLight(0xffffff, envTex ? 0.25 : 1.05));
      const key = new T.DirectionalLight(0xffffff, envTex ? 1.5 : 2.1); key.position.set(-0.6, 0.8, 1); scene.add(key);
      const fill = new T.DirectionalLight(0xbfe3ff, envTex ? 0.45 : 0.8); fill.position.set(0.8, -0.3, 0.6); scene.add(fill);
      const FOV = 34;
      const camera = new T.PerspectiveCamera(FOV, 1, 60, 6000);

      // Soft contact shadows: a gradient on a plane just behind the pipes, which separates them from the page
      const gradTex = (vertical: boolean) => {
        const c = document.createElement('canvas');
        c.width = vertical ? 4 : 64; c.height = vertical ? 64 : 4;
        const x = c.getContext('2d')!;
        const gr = vertical ? x.createLinearGradient(0, 0, 0, 64) : x.createLinearGradient(0, 0, 64, 0);
        [[0, 0], [0.3, 0.14], [0.5, 0.32], [0.7, 0.14], [1, 0]].forEach(([o, a]) => gr.addColorStop(o, `rgba(6,22,46,${a})`));
        x.fillStyle = gr; x.fillRect(0, 0, c.width, c.height);
        const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
      };
      const shadowV = gradTex(true), shadowH = gradTex(false);

      class Helix extends T.Curve<THREE.Vector3> {
        constructor(private x0: number, private len: number, private r: number, private yc: number, private zc: number, private turns: number) { super(); }
        getPoint(t: number, target = new T.Vector3()) {
          const a = t * this.turns * Math.PI * 2;
          return target.set(this.x0 + t * this.len, this.yc + Math.cos(a) * this.r, this.zc + Math.sin(a) * this.r);
        }
      }

      let cw = 1, ch = 1;
      let lay: Layout | null = null;
      let built: THREE.Group | null = null;
      let planes: { branch: THREE.Plane[]; trunk: THREE.Plane } | null = null;
      let ready = false;

      const disposeGroup = (g: THREE.Group) => {
        g.traverse((o: any) => { o.geometry?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x: any) => x.dispose()); });
        scene.remove(g);
      };

      const build = (l: Layout) => {
        const g = new T.Group();
        const X = (px: number) => px - cw / 2;
        const Y = (rel: number) => -(l.originY + rel);
        const x1 = X(l.railX), xEnd = cw / 2 + 40;
        const trunkPlane = new T.Plane(new T.Vector3(0, 1, 0), 0);
        const branchPlanes: THREE.Plane[] = [];
        const seg = small ? 20 : 30;
        const Z0 = 18; // branches sit just in front of the side duct

        const put = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z = 0) => {
          const m = new T.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m;
        };
        const rbox = (w: number, h: number, d: number, r: number) => (RB ? new RB(w, h, d, 3, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)) : new T.BoxGeometry(w, h, d)) as THREE.BufferGeometry;
        const alongX = (geo: THREE.BufferGeometry) => { geo.rotateZ(Math.PI / 2); return geo; };
        const tube = (r: number, len: number, mat: THREE.Material, x: number, y: number, z: number) => put(alongX(new T.CylinderGeometry(r, r, len, seg, 1)), mat, x, y, z);

        // ---- Side duct: gradient body that fills down the page, flanges at every section and every so often
        const railW = 17, railD = 30;
        const trunkGeo = rbox(railW, l.h, railD, 4);
        const pos = trunkGeo.getAttribute('position');
        const col = new Float32Array(pos.count * 3);
        const c0 = new T.Color('#12b4f2'), c1 = new T.Color('#0a62ae'), tmp = new T.Color();
        for (let i = 0; i < pos.count; i++) {
          const t = clamp(0.5 - pos.getY(i) / l.h, 0, 1); // 0 at the top, 1 at the bottom
          tmp.copy(c0).lerp(c1, t);
          col.set([tmp.r, tmp.g, tmp.b], i * 3);
        }
        trunkGeo.setAttribute('color', new T.BufferAttribute(col, 3));
        const trunkMat = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.32, clippingPlanes: [trunkPlane] });
        const steel = new T.MeshStandardMaterial({ color: '#e3ebf1', metalness: 0.85, roughness: 0.24, clippingPlanes: [trunkPlane] });
        const shadowM = (map: THREE.Texture, plane: THREE.Plane) => new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, clippingPlanes: [plane] });
        put(new T.PlaneGeometry(52, l.h), shadowM(shadowH, trunkPlane), X(l.railX) + 9, Y(l.h / 2), -8);
        put(trunkGeo, trunkMat, X(l.railX), Y(l.h / 2));
        const frameGeo = rbox(railW + 11, 7, railD + 9, 2);
        const frameAt = (rel: number) => put(frameGeo, steel, X(l.railX), Y(rel) - 3);
        l.tops.forEach(frameAt);
        for (let r = 260; r < l.h; r += 260) if (!l.tops.some((t) => Math.abs(t - r) < 60)) frameAt(r);

        // ---- Three thin pipes beside it (water, fire protection, electrical) on large screens
        if (l.bundle) {
          const couple = new T.TorusGeometry(3.8, 1.2, 8, 18);
          BUNDLE.forEach((b) => {
            const m = new T.MeshStandardMaterial({ color: b.c, metalness: 0.45, roughness: 0.34, clippingPlanes: [trunkPlane] });
            put(new T.CylinderGeometry(2.3, 2.3, l.h, 12, 1), m, X(l.railX + b.dx), Y(l.h / 2));
            const n = Math.floor(l.h / 160);
            const inst = new T.InstancedMesh(couple, steel, n);
            const d = new T.Object3D();
            for (let i = 0; i < n; i++) { d.position.set(X(l.railX + b.dx), Y(100 + i * 160), 0); d.rotation.x = Math.PI / 2; d.updateMatrix(); inst.setMatrixAt(i, d.matrix); }
            g.add(inst);
          });
        }

        // ---- One crossing per band between sections
        const item = (it: Item, idx: number) => {
          const plane = new T.Plane(new T.Vector3(-1, 0, 0), 0);
          branchPlanes.push(plane);
          const mat = (color: string, metalness: number, roughness: number) => new T.MeshStandardMaterial({ color, metalness, roughness, clippingPlanes: [plane] });
          const M = {
            galv: mat('#b9c7d1', 0.92, 0.3), seam: mat('#71879a', 0.9, 0.4), bright: mat('#f1f5f8', 0.85, 0.2), steel: mat('#4d6176', 0.8, 0.4),
            foil: mat('#e8eff4', 0.8, 0.18), blue: mat('#2f78c4', 0.5, 0.3), red: mat('#d8403a', 0.45, 0.32), yellow: mat('#f0b90a', 0.4, 0.35), navy: mat('#16385f', 0.5, 0.4),
          };
          const T_ = it.thick, y = Y(it.y), z0 = Z0;
          const L = xEnd - x1, cx = (x1 + xEnd) / 2;
          const phase = (idx * 53) % 70;
          const at = (start: number, step: number, fn: (x: number) => void) => { for (let x = x1 + start + phase; x < xEnd - 10; x += step) fn(x); };
          const rod = (x: number, topY: number) => {
            put(new T.CylinderGeometry(1.3, 1.3, 16, 6), M.steel, x, topY + 8, z0);
            put(new T.BoxGeometry(5, 3, 5), M.bright, x, topY + 16, z0);
          };

          // shadow on the page under the main run
          put(new T.PlaneGeometry(L, T_ * 2.1), shadowM(shadowV, plane), cx + 6, y - T_ * 0.5, -8);

          switch (it.style) {
            case 'rect': { // galvanized rectangular duct with flanged joints and hangers
              const D = T_ * 1.2;
              put(rbox(L, T_, D, 2.6), M.galv, cx, y, z0);
              [T_ / 2, -T_ / 2].forEach((sy) => put(new T.BoxGeometry(L, 2, 2.4), M.seam, cx, y + sy, z0 + D / 2));
              const frame = rbox(7, T_ + 9, D + 9, 2);
              at(70, 150, (x) => put(frame, M.bright, x, y, z0));
              const strap = rbox(5, T_ + 4, D + 4, 1.5);
              at(145, 300, (x) => { put(strap, M.steel, x, y, z0); rod(x, y + T_ / 2 + 2); });
              break;
            }
            case 'spiral': { // round spiral-wound duct with its helical seam
              const r = T_ / 2;
              tube(r, L, M.galv, cx, y, z0);
              const turns = L / 44;
              put(new T.TubeGeometry(new Helix(x1, L, r + 0.5, y, z0, turns), Math.ceil(turns * 12), 1.1, 5, false), M.seam, 0, 0, 0);
              at(80, 230, (x) => tube(r + 2.2, 9, M.bright, x, y, z0));
              at(190, 300, (x) => { tube(r + 1.6, 6, M.steel, x, y, z0); rod(x, y + r + 2); });
              break;
            }
            case 'insul': { // aluminum-jacketed insulated duct with banding straps
              const r = T_ / 2 + 1;
              tube(r, L, M.foil, cx, y, z0);
              put(new T.BoxGeometry(L, 1.4, 1.4), M.seam, cx, y + r * 0.72, z0 + r * 0.7);
              at(30, 95, (x) => tube(r + 1.1, 4, M.steel, x, y, z0));
              at(160, 285, (x) => { tube(r + 1.8, 12, M.steel, x, y, z0); rod(x, y + r + 2); });
              break;
            }
            case 'pair': { // chilled (blue) and hot (red) water, insulated, with a gate valve
              const r1 = T_ * 0.3, r2 = T_ * 0.2;
              const y1 = y + T_ * 0.2, y2 = y - T_ * 0.3;
              tube(r1, L, M.blue, cx, y1, z0);
              tube(r2, L, M.red, cx, y2, z0);
              at(40, 120, (x) => { tube(r1 + 1.2, 5, M.steel, x, y1, z0); tube(r2 + 1.2, 5, M.steel, x, y2, z0); });
              const strap = rbox(5, T_ + 4, r1 * 2 + 4, 1.5);
              at(150, 280, (x) => { put(strap, M.steel, x, y, z0); rod(x, y1 + r1 + 2); });
              const vx = x1 + Math.min(L * 0.35, 520);
              tube(r1 + 4, 24, M.navy, vx, y1, z0);
              const stem = new T.CylinderGeometry(2, 2, r1 + 16, 8); stem.rotateX(Math.PI / 2);
              put(stem, M.steel, vx, y1, z0 + (r1 + 16) / 2);
              put(new T.TorusGeometry(10, 1.6, 8, 24), M.bright, vx, y1, z0 + r1 + 16);
              put(new T.BoxGeometry(18, 1.4, 1.4), M.bright, vx, y1, z0 + r1 + 16);
              put(new T.BoxGeometry(1.4, 18, 1.4), M.bright, vx, y1, z0 + r1 + 16);
              break;
            }
            default: { // fire protection main: red pipe, grooved couplings, pendant sprinklers
              const r = T_ * 0.34;
              tube(r, L, M.red, cx, y, z0);
              at(60, 130, (x) => { tube(r + 2.4, 12, M.bright, x, y, z0); tube(r + 1.4, 3, M.steel, x - 7, y, z0); tube(r + 1.4, 3, M.steel, x + 7, y, z0); });
              at(210, 390, (x) => {
                put(new T.CylinderGeometry(1.7, 1.7, 8, 8), M.galv, x, y - r - 4, z0);
                put(new T.CylinderGeometry(6.5, 6.5, 1.6, 20), M.bright, x, y - r - 9, z0);
                put(new T.SphereGeometry(2.4, 10, 8), M.red, x, y - r - 12, z0);
              });
              at(290, 260, (x) => { tube(r + 1.7, 6, M.steel, x, y, z0); rod(x, y + r + 2); });
            }
          }

          // collar where the run taps the side duct
          put(rbox(railW + 13, T_ + 12, T_ * 1.2 + 10, 3), M.bright, x1, y, z0);
          for (const [bx, by] of [[-5.5, 0.5], [5.5, 0.5], [-5.5, -0.5], [5.5, -0.5]]) {
            const b = put(new T.CylinderGeometry(1.7, 1.7, 2, 10), M.steel, x1 + bx, y + by * (T_ / 2 + 2), z0 + T_ * 0.6 + 5.2);
            b.rotation.x = Math.PI / 2;
          }

          // thin pipes beside the main run; they stop partway with a fitting
          it.sec.forEach((s, j) => {
            const r = 5;
            const sy = y + (j === 0 ? 1 : -1) * (T_ / 2 + 16);
            const xs = X(l.railX + (l.w - l.railX) * s.reach);
            const sm = s.kind === 'water' ? M.blue : s.kind === 'power' ? M.yellow : M.red;
            const len = xs - x1;
            tube(r, len, sm, x1 + len / 2, sy, z0 - 4);
            for (let x = x1 + 60 + j * 45; x < xs - 20; x += 110) tube(r + 1.3, 6, M.steel, x, sy, z0 - 4);
            tube(r * 1.9, 3.5, M.bright, xs, sy, z0 - 4);
            const cap = put(new T.SphereGeometry(r * 0.9, 12, 8), sm, xs + 3, sy, z0 - 4);
            cap.scale.x = 0.7;
            if (s.kind === 'power') { put(rbox(15, 15, 15, 2), M.yellow, xs - 22, sy, z0 - 4); }
            if (s.kind === 'water') {
              const stem = new T.CylinderGeometry(1.4, 1.4, 14, 8); stem.rotateX(Math.PI / 2);
              put(stem, M.steel, xs - 30, sy, z0 - 4 + 7);
              put(new T.TorusGeometry(7, 1.3, 8, 20), M.bright, xs - 30, sy, z0 - 4 + 14);
            }
          });
        };
        l.items.forEach(item);

        planes = { branch: branchPlanes, trunk: trunkPlane };
        return g;
      };

      const draw = () => {
        raf = 0;
        if (!lay || !planes) return;
        const y = window.scrollY;
        const l = lay;
        const x1 = l.railX - cw / 2;
        const xEnd = cw / 2 + 40;
        // each crossing grows left to right while its band rises through the screen
        l.items.forEach((it, i) => {
          const inView = l.originY + it.y - y;
          const p = reduced ? 1 : clamp((ch * 0.94 - inView) / (ch * 0.5), 0, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          planes!.branch[i].constant = p === 0 ? -1e6 : x1 - 14 + eased * (xEnd - x1 + 70);
        });
        // side duct fills down with the page, as the flat rail did
        const max = document.documentElement.scrollHeight - ch;
        const prog = max > 0 ? clamp(y / max, 0, 1) : 1;
        let front = reduced ? l.h : ch * 0.65 + prog * Math.max(0, l.h - ch * 0.65);
        // a branch is never left floating: the side duct always reaches the tap of every crossing already growing
        l.items.forEach((it, i) => { if (planes!.branch[i].constant > -1e5) front = Math.max(front, it.y + it.thick); });
        planes.trunk.constant = l.originY + front;
        camera.position.set(0, -(y + ch / 2), (ch / 2) / Math.tan((FOV * Math.PI) / 360));
        renderer.render(scene, camera);
      };
      let raf = 0;
      const request = () => { if (!raf) raf = requestAnimationFrame(draw); };

      const resize = () => {
        cw = el.clientWidth; ch = el.clientHeight;
        if (!cw || !ch) return;
        renderer.setSize(cw, ch, false);
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
      };

      let measureRaf = 0;
      const remeasure = () => {
        resize();
        const l = measureDucts(run);
        if (!l || !cw) return;
        lay = l;
        if (built) disposeGroup(built);
        built = build(l);
        scene.add(built);
        if (!ready) { ready = true; run.setAttribute('data-3d', 'on'); }
        request();
      };
      const scheduleMeasure = () => { cancelAnimationFrame(measureRaf); measureRaf = requestAnimationFrame(remeasure); };

      remeasure();
      const ro = new ResizeObserver(scheduleMeasure);
      ro.observe(run);
      window.addEventListener('resize', scheduleMeasure);
      window.addEventListener('load', scheduleMeasure);
      window.addEventListener('scroll', request, { passive: true });
      document.fonts?.ready.then(scheduleMeasure).catch(() => {});

      cleanup = () => {
        cancelAnimationFrame(raf); cancelAnimationFrame(measureRaf);
        ro.disconnect();
        window.removeEventListener('resize', scheduleMeasure);
        window.removeEventListener('load', scheduleMeasure);
        window.removeEventListener('scroll', request);
        run.removeAttribute('data-3d');
        if (built) disposeGroup(built);
        shadowV.dispose(); shadowH.dispose(); envTex?.dispose(); pmrem?.dispose();
        renderer.dispose();
        canvas.remove();
      };
    };

    // Three.js is fetched after the page is interactive: on the first scroll/touch/key or, at most, after 4 s
    const events: Array<keyof WindowEventMap> = ['scroll', 'pointerdown', 'keydown', 'touchstart', 'wheel'];
    let began = false;
    let timer = 0;
    const begin = () => {
      if (began) return;
      began = true;
      events.forEach((e) => window.removeEventListener(e, begin));
      window.clearTimeout(timer);
      boot();
    };
    events.forEach((e) => window.addEventListener(e, begin, { passive: true, once: true }));
    timer = window.setTimeout(begin, 4000);

    return () => {
      disposed = true;
      events.forEach((e) => window.removeEventListener(e, begin));
      window.clearTimeout(timer);
      cleanup?.();
    };
  }, []);

  return <div ref={host} className="duct-3d" aria-hidden="true" />;
};
