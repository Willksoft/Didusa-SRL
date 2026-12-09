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
      // Rounded edges, a studio reflection and bolts make the metal read as metal; if those extras fail to load, plain lights still work
      let RB: any = null;
      let mergeG: ((g: THREE.BufferGeometry[]) => THREE.BufferGeometry) | null = null;
      let envTex: THREE.Texture | null = null;
      let pmrem: THREE.PMREMGenerator | null = null;
      try {
        const [geo, env, utils] = await Promise.all([
          import('three/examples/jsm/geometries/RoundedBoxGeometry.js'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
          import('three/examples/jsm/utils/BufferGeometryUtils.js'),
        ]);
        if (disposed) { renderer.dispose(); canvas.remove(); return; }
        RB = geo.RoundedBoxGeometry;
        mergeG = (list) => utils.mergeGeometries(list, false) as THREE.BufferGeometry;
        pmrem = new T.PMREMGenerator(renderer);
        envTex = pmrem.fromScene(new env.RoomEnvironment(), 0.04).texture;
        scene.environment = envTex;
        scene.environmentIntensity = 1.05;
      } catch { /* flat lighting only */ }
      scene.add(new T.AmbientLight(0xffffff, envTex ? 0.25 : 1.05));
      const key = new T.DirectionalLight(0xffffff, envTex ? 1.6 : 2.1);
      scene.add(key, key.target);
      const fill = new T.DirectionalLight(0xbfe3ff, envTex ? 0.45 : 0.8); fill.position.set(0.8, -0.3, 0.6); scene.add(fill);
      const LIGHT_DIR = new T.Vector3(-0.3, 0.46, 1).normalize();
      // Real shadows: the key light casts onto a transparent plane just behind the pipes, which separates them from the page
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.PCFSoftShadowMap;
      key.castShadow = true;
      key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
      key.shadow.bias = -0.0004;
      key.shadow.normalBias = 0.5;
      const FOV = 34;
      const camera = new T.PerspectiveCamera(FOV, 1, 60, 6000);
      const receiver = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShadowMaterial({ color: 0x06162e, opacity: 0.2 }));
      receiver.receiveShadow = true;
      scene.add(receiver);

      // Fine brushed grain for the metal (streaks along the pipe). The two variants match how box and cylinder UVs run
      const grain = (alongU: boolean) => {
        const N = 128;
        const c = document.createElement('canvas'); c.width = c.height = N;
        const x = c.getContext('2d')!;
        const img = x.createImageData(N, N);
        let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        const lines = Array.from({ length: N }, () => rnd());
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
          const line = lines[alongU ? i : j];
          const v = clamp(0.8 + (line - 0.5) * 0.3 + (rnd() - 0.5) * 0.14, 0, 1);
          const o = (j * N + i) * 4; const b = Math.round(v * 255);
          img.data[o] = img.data[o + 1] = img.data[o + 2] = b; img.data[o + 3] = 255;
        }
        x.putImageData(img, 0, 0);
        const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; return t;
      };
      const grainBox = grain(false), grainCyl = grain(true);

      class Helix extends T.Curve<THREE.Vector3> {
        constructor(private x0: number, private len: number, private r: number, private yc: number, private zc: number, private turns: number) { super(); }
        getPoint(t: number, target = new T.Vector3()) {
          const a = t * this.turns * Math.PI * 2;
          return target.set(this.x0 + t * this.len, this.yc + Math.cos(a) * this.r, this.zc + Math.sin(a) * this.r);
        }
      }

      type Mod = { g: THREE.Group; x: number; y: number; len: number; j: number; bolts?: THREE.Object3D; wheel?: THREE.Object3D };
      type Anim = { plane: THREE.Plane; mods: Mod[]; thick: number };
      let cw = 1, ch = 1;
      let lay: Layout | null = null;
      let built: THREE.Group | null = null;
      let anims: Anim[] = [];
      let trunkPlane: THREE.Plane | null = null;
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
        const tPlane = new T.Plane(new T.Vector3(0, 1, 0), 0);
        const seg = small ? 20 : 30;
        const Z0 = 18; // crossings sit just in front of the side duct

        const rbox = (w: number, h: number, d: number, r: number) => (RB ? new RB(w, h, d, 3, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)) : new T.BoxGeometry(w, h, d)) as THREE.BufferGeometry;
        const alongX = (geo: THREE.BufferGeometry) => { geo.rotateZ(Math.PI / 2); return geo; };
        const put = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z = 0, parent: THREE.Object3D = g) => {
          const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m;
        };
        const tube = (r: number, len: number, mat: THREE.Material, x: number, y: number, z: number, parent?: THREE.Object3D) => put(alongX(new T.CylinderGeometry(r, r, len, seg, 1)), mat, x, y, z, parent);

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
        const clipped = (m: THREE.Material & { clippingPlanes: THREE.Plane[] | null; clipShadows: boolean }, plane: THREE.Plane) => { m.clippingPlanes = [plane]; m.clipShadows = true; return m; };
        const trunkMat = clipped(new T.MeshPhysicalMaterial({ vertexColors: true, metalness: 0.5, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2 }) as any, tPlane);
        const steel = clipped(new T.MeshStandardMaterial({ color: '#e3ebf1', metalness: 0.85, roughness: 0.24 }) as any, tPlane);
        put(trunkGeo, trunkMat, X(l.railX), Y(l.h / 2));
        const frameGeo = rbox(railW + 11, 7, railD + 9, 2);
        const frameAt = (rel: number) => put(frameGeo, steel, X(l.railX), Y(rel) - 3);
        l.tops.forEach(frameAt);
        for (let r = 260; r < l.h; r += 260) if (!l.tops.some((t) => Math.abs(t - r) < 60)) frameAt(r);

        // ---- Three thin pipes beside it (water, fire protection, electrical) on large screens
        if (l.bundle) {
          const couple = new T.TorusGeometry(3.8, 1.2, 8, 18);
          BUNDLE.forEach((b) => {
            const m = clipped(new T.MeshPhysicalMaterial({ color: b.c, metalness: 0.25, roughness: 0.4, clearcoat: 0.7, clearcoatRoughness: 0.2 }) as any, tPlane);
            put(new T.CylinderGeometry(2.3, 2.3, l.h, 12, 1), m, X(l.railX + b.dx), Y(l.h / 2));
            const n = Math.floor(l.h / 160);
            const inst = new T.InstancedMesh(couple, steel, n);
            const d = new T.Object3D();
            for (let i = 0; i < n; i++) { d.position.set(X(l.railX + b.dx), Y(100 + i * 160), 0); d.rotation.x = Math.PI / 2; d.updateMatrix(); inst.setMatrixAt(i, d.matrix); }
            g.add(inst);
          });
        }

        // ---- Materials shared by every crossing
        const metal = (color: string, metalness: number, roughness: number, map: THREE.Texture | null) =>
          new T.MeshStandardMaterial({ color, metalness, roughness, roughnessMap: map });
        const paint = (color: string) => new T.MeshPhysicalMaterial({ color, metalness: 0.25, roughness: 0.42, clearcoat: 0.8, clearcoatRoughness: 0.16 });
        const M = {
          galvBox: Object.assign(metal('#56626c', 0.5, 0.5, grainBox), { envMapIntensity: 0.45 }), galvCyl: metal('#b9c7d1', 0.92, 0.38, grainCyl), crease: new T.MeshStandardMaterial({ color: '#5d7285', metalness: 0.3, roughness: 0.6 }),
          foil: metal('#e8eff4', 0.85, 0.3, grainCyl), seam: metal('#71879a', 0.9, 0.4, null), bright: metal('#f1f5f8', 0.85, 0.22, null),
          steel: metal('#4d6176', 0.8, 0.4, null), navy: metal('#16385f', 0.5, 0.4, null), rubber: new T.MeshStandardMaterial({ color: '#1b232c', metalness: 0, roughness: 0.9 }),
          blue: paint('#2f78c4'), red: paint('#d8403a'), yellow: paint('#f0b90a'),
        };
        const boltAt = (list: { p: THREE.Vector3; dir: THREE.Vector3 }[]) => {
          if (!mergeG || !list.length) return null;
          const base = new T.CylinderGeometry(1.8, 1.8, 2.4, 6);
          const o = new T.Object3D();
          const parts = list.map(({ p, dir }) => { o.position.copy(p); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir); o.updateMatrix(); return base.clone().applyMatrix4(o.matrix); });
          base.dispose();
          return mergeG(parts);
        };
        const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z);

        // ---- One crossing per band between sections, built from sections that drop in and bolt together as it grows
        const items: Anim[] = [];
        const item = (it: Item, idx: number) => {
          const plane = new T.Plane(new T.Vector3(-1, 0, 0), 0);
          // thin pipes and the tap collar are wiped in with a clipping plane
          const wipe = (m: THREE.Material) => clipped(m as any, plane);
          const W = { blue: wipe(paint('#2f78c4')), red: wipe(paint('#d8403a')), yellow: wipe(paint('#f0b90a')), steel: wipe(metal('#4d6176', 0.8, 0.4, null)), bright: wipe(metal('#f1f5f8', 0.85, 0.22, null)) };
          const T_ = it.thick, y = Y(it.y), z0 = Z0;
          const len = { rect: 160, spiral: 180, insul: 150, pair: 170, fire: 140 }[it.style];
          const n = Math.ceil((xEnd - x1 - 8) / len) + 1;
          const mods: Mod[] = [];

          for (let j = 0; j < n; j++) {
            const grp = new T.Group();
            const xc = x1 + 8 + len / 2 + j * len;
            grp.position.set(xc, y, 0);
            g.add(grp);
            const half = len / 2;
            const rod = (topY: number) => { put(new T.CylinderGeometry(1.3, 1.3, 16, 6), M.steel, 0, topY + 8, z0, grp); put(new T.BoxGeometry(5, 3, 5), M.bright, 0, topY + 16, z0, grp); };
            const bl: { p: THREE.Vector3; dir: THREE.Vector3 }[] = [];
            const ring = (r: number, count: number, x: number, yc = 0) => {
              for (let b = 0; b < count; b++) { const a = (b / count) * Math.PI * 2 + 0.2; const d = V(0, Math.cos(a), Math.sin(a)); bl.push({ p: V(x, yc + d.y * (r + 0.6), z0 + d.z * (r + 0.6)), dir: d }); }
            };
            const mod: Mod = { g: grp, x: xc, y, len, j };

            switch (it.style) {
              case 'rect': { // galvanized rectangular duct: pressed cross-break, flanged joints, hangers
                const D = T_ * 1.2;
                put(rbox(len - 5, T_, D, 2.6), M.galvBox, 0, 0, z0, grp);
                [T_ / 2, -T_ / 2].forEach((sy) => put(new T.BoxGeometry(len - 5, 2, 2.4), M.crease, 0, sy, z0 + D / 2, grp));
                const ang = Math.atan2(T_ - 8, len - 20);
                [ang, -ang].forEach((a) => { const c = put(new T.BoxGeometry(Math.hypot(len - 20, T_ - 8), 1.1, 1), M.crease, 0, 0, z0 + D / 2 + 0.4, grp); c.rotation.z = a; });
                put(rbox(7, T_ + 9, D + 9, 2), M.bright, half, 0, z0, grp);
                put(new T.BoxGeometry(2.4, T_ + 3, D + 3), M.rubber, half - 4.2, 0, z0, grp);
                bl.push({ p: V(half, T_ / 2 + 1, z0 + (D + 9) / 2 + 0.6), dir: V(0, 0, 1) }, { p: V(half, -T_ / 2 - 1, z0 + (D + 9) / 2 + 0.6), dir: V(0, 0, 1) });
                if (j % 2 === 1) { put(rbox(5, T_ + 4, D + 4, 1.5), M.steel, 0, 0, z0, grp); rod(T_ / 2 + 2); }
                break;
              }
              case 'spiral': { // round spiral-wound duct: helical seam, bolted ring flanges
                const r = T_ / 2;
                tube(r, len - 5, M.galvCyl, 0, 0, z0, grp);
                const turns = len / 44;
                put(new T.TubeGeometry(new Helix(-half + 2, len - 4, r + 0.5, 0, z0, turns), Math.ceil(turns * 12), 1.1, 5, false), M.seam, 0, 0, 0, grp);
                tube(r + 3.4, 6, M.bright, half, 0, z0, grp);
                tube(r + 1.2, 2.6, M.rubber, half - 4, 0, z0, grp);
                ring(r + 3.4, 10, half);
                if (j % 2 === 0) { tube(r + 1.6, 6, M.steel, 0, 0, z0, grp); rod(r + 2); }
                break;
              }
              case 'insul': { // aluminum-jacketed insulated duct: tape seam, banding straps, end sleeves
                const r = T_ / 2 + 1;
                tube(r, len - 4, M.foil, 0, 0, z0, grp);
                put(new T.BoxGeometry(len - 4, 1.5, 1.5), M.seam, 0, r * 0.72, z0 + r * 0.7, grp);
                [-len * 0.28, len * 0.14].forEach((sx) => tube(r + 1.1, 4, M.steel, sx, 0, z0, grp));
                tube(r + 1.7, 9, M.steel, half, 0, z0, grp);
                if (j % 2 === 1) { tube(r + 1.8, 12, M.steel, 0, 0, z0, grp); rod(r + 2); }
                break;
              }
              case 'pair': { // chilled (blue) and hot (red) water, insulated, with a gate valve whose wheel turns as it is fitted
                const r1 = T_ * 0.3, r2 = T_ * 0.2;
                const y1 = T_ * 0.2, y2 = -T_ * 0.3;
                tube(r1, len - 4, M.blue, 0, y1, z0, grp);
                tube(r2, len - 4, M.red, 0, y2, z0, grp);
                tube(r1 + 2, 8, M.steel, half, y1, z0, grp); tube(r2 + 2, 8, M.steel, half, y2, z0, grp);
                tube(r1 + 1.2, 5, M.steel, -half * 0.5, y1, z0, grp); tube(r2 + 1.2, 5, M.steel, -half * 0.5, y2, z0, grp);
                if (j % 2 === 0) { put(rbox(5, T_ + 4, r1 * 2 + 4, 1.5), M.steel, 0, 0, z0, grp); rod(y1 + r1 + 2); }
                if (j === 2) {
                  tube(r1 + 4, 24, M.navy, 0, y1, z0, grp);
                  const stem = new T.CylinderGeometry(2, 2, r1 + 16, 8); stem.rotateX(Math.PI / 2);
                  put(stem, M.steel, 0, y1, z0 + (r1 + 16) / 2, grp);
                  const wheel = new T.Group(); wheel.position.set(0, y1, z0 + r1 + 16); grp.add(wheel);
                  put(new T.TorusGeometry(10, 1.6, 8, 24), M.bright, 0, 0, 0, wheel);
                  put(new T.BoxGeometry(18, 1.4, 1.4), M.bright, 0, 0, 0, wheel); put(new T.BoxGeometry(1.4, 18, 1.4), M.bright, 0, 0, 0, wheel);
                  mod.wheel = wheel;
                }
                break;
              }
              default: { // fire protection main: red pipe, grooved couplings, pendant sprinklers
                const r = T_ * 0.34;
                tube(r, len - 4, M.red, 0, 0, z0, grp);
                tube(r + 2.4, 12, M.bright, half, 0, z0, grp); tube(r + 1.4, 3, M.steel, half - 7, 0, z0, grp); tube(r + 1.4, 3, M.steel, half + 7, 0, z0, grp);
                ring(r + 2.4, 6, half);
                if (j % 2 === 1) {
                  put(new T.CylinderGeometry(1.7, 1.7, 8, 8), M.seam, 0, -r - 4, z0, grp);
                  put(new T.CylinderGeometry(6.5, 6.5, 1.6, 20), M.bright, 0, -r - 9, z0, grp);
                  put(new T.SphereGeometry(2.4, 10, 8), M.red, 0, -r - 12, z0, grp);
                } else { tube(r + 1.7, 6, M.steel, 0, 0, z0, grp); rod(r + 2); }
              }
            }
            const bg = boltAt(bl);
            if (bg) { const b = new T.Mesh(bg, M.steel); b.castShadow = true; grp.add(b); mod.bolts = b; }
            grp.visible = false;
            mods.push(mod);
          }

          // collar where the run taps the side duct
          put(rbox(railW + 13, T_ + 12, T_ * 1.2 + 10, 3), W.bright, x1, y, z0);
          for (const [bx, by] of [[-5.5, 0.5], [5.5, 0.5], [-5.5, -0.5], [5.5, -0.5]]) {
            const b = put(new T.CylinderGeometry(1.7, 1.7, 2, 10), W.steel, x1 + bx, y + by * (T_ / 2 + 2), z0 + T_ * 0.6 + 5.2);
            b.rotation.x = Math.PI / 2;
          }

          // thin pipes beside the main run; they stop partway with a fitting
          it.sec.forEach((s, j) => {
            const r = 5;
            const sy = y + (j === 0 ? 1 : -1) * (T_ / 2 + 16);
            const xs = X(l.railX + (l.w - l.railX) * s.reach);
            const sm = s.kind === 'water' ? W.blue : s.kind === 'power' ? W.yellow : W.red;
            const sl = xs - x1;
            tube(r, sl, sm, x1 + sl / 2, sy, z0 - 4);
            for (let x = x1 + 60 + j * 45; x < xs - 20; x += 110) tube(r + 1.3, 6, W.steel, x, sy, z0 - 4);
            tube(r * 1.9, 3.5, W.bright, xs, sy, z0 - 4);
            const cap = put(new T.SphereGeometry(r * 0.9, 12, 8), sm, xs + 3, sy, z0 - 4);
            cap.scale.x = 0.7;
            if (s.kind === 'power') put(rbox(15, 15, 15, 2), W.yellow, xs - 22, sy, z0 - 4);
            if (s.kind === 'water') {
              const stem = new T.CylinderGeometry(1.4, 1.4, 14, 8); stem.rotateX(Math.PI / 2);
              put(stem, W.steel, xs - 30, sy, z0 - 4 + 7);
              put(new T.TorusGeometry(7, 1.3, 8, 20), W.bright, xs - 30, sy, z0 - 4 + 14);
            }
          });
          items.push({ plane, mods, thick: T_ });
        };
        l.items.forEach(item);

        anims = items;
        trunkPlane = tPlane;
        return g;
      };

      const draw = () => {
        raf = 0;
        if (!lay || !trunkPlane) return;
        const y = window.scrollY;
        const l = lay;
        const x1 = l.railX - cw / 2;
        const xEnd = cw / 2 + 40;
        const camY = -(y + ch / 2);
        // each crossing is assembled left to right while its band rises through the screen: every section drops in, overshoots a little and is bolted
        anims.forEach((a, i) => {
          const it = l.items[i];
          const inView = l.originY + it.y - y;
          const p = reduced ? 1 : clamp((ch * 0.96 - inView) / (ch * 0.62), 0, 1);
          const front = x1 - 14 + p * (xEnd - x1 + 190);
          a.plane.constant = p === 0 ? -1e6 : front;
          a.mods.forEach((m) => {
            const k = reduced ? 1 : clamp((front - (m.x - m.len / 2)) / (m.len * 0.9), 0, 1);
            m.g.visible = k > 0;
            if (k <= 0) return;
            const e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2); // ease-out with a small overshoot
            m.g.position.y = m.y + (1 - e) * (a.thick * 1.7 + 34);
            m.g.rotation.z = (1 - e) * 0.07 * (m.j % 2 ? 1 : -1);
            if (m.bolts) m.bolts.visible = k > 0.92;
            if (m.wheel) m.wheel.rotation.z = (1 - k) * 7;
          });
        });
        // side duct fills down with the page, as the flat rail did
        const max = document.documentElement.scrollHeight - ch;
        const prog = max > 0 ? clamp(y / max, 0, 1) : 1;
        let front = reduced ? l.h : ch * 0.65 + prog * Math.max(0, l.h - ch * 0.65);
        // a crossing is never left floating: the side duct always reaches the tap of every one already growing
        l.items.forEach((it, i) => { if (anims[i].plane.constant > -1e5) front = Math.max(front, it.y + it.thick); });
        trunkPlane.constant = l.originY + front;
        camera.position.set(0, camY, (ch / 2) / Math.tan((FOV * Math.PI) / 360));
        // the key light and its shadow plane follow the camera down the page
        key.target.position.set(0, camY, 0); key.target.updateMatrixWorld();
        key.position.copy(LIGHT_DIR).multiplyScalar(420).add(key.target.position);
        receiver.position.set(0, camY, -10);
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
        const sc = key.shadow.camera;
        sc.left = -cw / 2 - 160; sc.right = cw / 2 + 160; sc.top = ch / 2 + 200; sc.bottom = -ch / 2 - 200; sc.near = 10; sc.far = 900;
        sc.updateProjectionMatrix();
        receiver.scale.set(cw / 2 + 260, ch / 2 + 260, 1);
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
        grainBox.dispose(); grainCyl.dispose(); receiver.geometry.dispose(); (receiver.material as THREE.Material).dispose(); envTex?.dispose(); pmrem?.dispose();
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
