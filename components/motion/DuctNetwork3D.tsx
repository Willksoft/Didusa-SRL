'use client';
import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type * as THREE from 'three';
import { BUNDLE, FILL, clamp, measureDucts, type Kind, type Layout } from './ductLayout';

/**
 * Page-wide 3D duct network. One transparent canvas stays fixed over the viewport; its camera is set so that the
 * z = 0 plane matches the page pixel for pixel, so real 3D ducts sit exactly on the gutters and section tops.
 * The side duct fills as you scroll, and a branch grows out of it for each section, ending in a 3D fitting.
 * Rendering is on demand (only while scrolling or resizing). If WebGL is missing, the flat SVG version stays.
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
      scene.add(new T.AmbientLight(0xffffff, 1.05));
      const key = new T.DirectionalLight(0xffffff, 2.1); key.position.set(-0.5, 0.7, 1); scene.add(key);
      const fill = new T.DirectionalLight(0xbfe3ff, 0.8); fill.position.set(0.8, -0.3, 0.6); scene.add(fill);
      const FOV = 34;
      const camera = new T.PerspectiveCamera(FOV, 1, 60, 6000);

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
        const trunkPlane = new T.Plane(new T.Vector3(0, 1, 0), 0);
        const branchPlanes: THREE.Plane[] = [];

        const std = (color: THREE.ColorRepresentation, plane: THREE.Plane, o: THREE.MeshStandardMaterialParameters = {}) =>
          new T.MeshStandardMaterial({ color, metalness: 0.35, roughness: 0.48, clippingPlanes: [plane], ...o });
        const put = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z = 0) => {
          const m = new T.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m;
        };
        const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z = 0) => put(new T.BoxGeometry(w, h, d), mat, x, y, z);

        // ---- Side duct: gradient body that fills down the page, flanges at every section and every so often
        const railW = 15, railD = 24;
        const segs = Math.max(8, Math.ceil(l.h / 120));
        const trunkGeo = new T.BoxGeometry(railW, l.h, railD, 1, segs, 1);
        const pos = trunkGeo.getAttribute('position');
        const col = new Float32Array(pos.count * 3);
        const c0 = new T.Color('#00a8e8'), c1 = new T.Color('#0069b8'), tmp = new T.Color();
        for (let i = 0; i < pos.count; i++) {
          const t = clamp(0.5 - pos.getY(i) / l.h, 0, 1); // 0 at the top, 1 at the bottom
          tmp.copy(c0).lerp(c1, t);
          col.set([tmp.r, tmp.g, tmp.b], i * 3);
        }
        trunkGeo.setAttribute('color', new T.BufferAttribute(col, 3));
        const trunkMat = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.4, roughness: 0.42, clippingPlanes: [trunkPlane] });
        put(trunkGeo, trunkMat, X(l.railX), Y(l.h / 2));
        const steel = std('#dfe8ee', trunkPlane, { metalness: 0.6, roughness: 0.32 });
        const frameGeo = new T.BoxGeometry(railW + 10, 6, railD + 8);
        const frameAt = (rel: number) => put(frameGeo, steel, X(l.railX), Y(rel) - 3);
        l.tops.forEach(frameAt);
        for (let r = 260; r < l.h; r += 260) if (!l.tops.some((t) => Math.abs(t - r) < 60)) frameAt(r);

        // ---- Three thin pipes beside it (water, fire protection, electrical) on large screens
        if (l.bundle) {
          const couple = new T.TorusGeometry(3.6, 1.1, 8, 18);
          BUNDLE.forEach((b) => {
            const m = std(b.c, trunkPlane, { metalness: 0.3, roughness: 0.4 });
            put(new T.CylinderGeometry(2.1, 2.1, l.h, 10, 1), m, X(l.railX + b.dx), Y(l.h / 2));
            const n = Math.floor(l.h / 160);
            const inst = new T.InstancedMesh(couple, steel, n);
            const d = new T.Object3D();
            for (let i = 0; i < n; i++) { d.position.set(X(l.railX + b.dx), Y(100 + i * 160), 0); d.rotation.x = Math.PI / 2; d.updateMatrix(); inst.setMatrixAt(i, d.matrix); }
            g.add(inst);
          });
        }

        // ---- A branch per section
        const frameBox = new T.BoxGeometry(6, 18, 30);
        l.items.forEach((it) => {
          const plane = new T.Plane(new T.Vector3(-1, 0, 0), 0);
          branchPlanes.push(plane);
          const body = std(FILL[it.kind], plane);
          const white = std('#e9f0f5', plane, { metalness: 0.5, roughness: 0.3 });
          const navy = std('#16385f', plane, { metalness: 0.4, roughness: 0.45 });
          const x1 = X(l.railX), x2 = X(it.x2), y = Y(it.runY);
          // run
          box(x2 - x1 + 6, 10, 20, body, (x1 + x2) / 2 + 3, y);
          for (let x = x1 + 110; x < x2 - 40; x += 150) put(frameBox, white, x, y);
          // collar where it taps the side duct
          box(24, 22, 32, white, x1, y);
          box(10, 10, 34, body, x1, y);
          // drops with their fittings
          it.drops.forEach((d) => {
            const dx = X(d.x);
            box(8, d.len, 16, body, dx, y - d.len / 2);
            box(18, 4, 24, white, dx, y - d.len);
            const ty = y - d.len - 2;
            switch (d.kind) {
              case 'duct': // ceiling diffuser
                box(28, 5, 28, body, dx, ty - 2.5);
                box(18, 4, 18, white, dx, ty - 7.5);
                box(8, 4, 8, navy, dx, ty - 11.5);
                break;
              case 'water': { // valve with hand wheel
                put(new T.CylinderGeometry(7, 7, 13, 18), body, dx, ty - 6.5);
                const wheel = put(new T.TorusGeometry(10, 1.7, 8, 24), white, dx, ty - 4);
                wheel.rotation.x = Math.PI / 2;
                break;
              }
              case 'fire': { // pendant sprinkler
                put(new T.SphereGeometry(5, 14, 10), body, dx, ty - 5);
                put(new T.CylinderGeometry(10, 10, 1.8, 18), white, dx, ty - 12);
                put(new T.CylinderGeometry(1, 1, 7, 6), navy, dx, ty - 8.5);
                break;
              }
              case 'power': { // junction box
                box(19, 15, 17, body, dx, ty - 7.5);
                for (const sx of [-6, 6]) { const s = put(new T.CylinderGeometry(1.4, 1.4, 1.6, 8), navy, dx + sx, ty - 7.5, 8.9); s.rotation.x = Math.PI / 2; }
                break;
              }
              default: { // connection point on the title
                put(new T.TorusGeometry(6.5, 1.9, 10, 22), white, dx, ty - 6);
                put(new T.SphereGeometry(2.6, 10, 8), std(FILL.duct, plane), dx, ty - 6);
              }
            }
          });
        });

        planes = { branch: branchPlanes, trunk: trunkPlane };
        return g;
      };

      const draw = () => {
        raf = 0;
        if (!lay || !planes) return;
        const y = window.scrollY;
        const l = lay;
        // branches grow left to right while their section rises into view
        l.items.forEach((it, i) => {
          const topView = l.originY + it.top - y;
          const p = reduced ? 1 : clamp((ch * 0.9 - topView) / (ch * 0.42), 0, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          planes!.branch[i].constant = p === 0 ? -1e6 : l.railX - cw / 2 - 12 + eased * (it.x2 - l.railX + 40);
        });
        // side duct fills down with the page, as the flat rail did
        const max = document.documentElement.scrollHeight - ch;
        const prog = max > 0 ? clamp(y / max, 0, 1) : 1;
        let front = reduced ? l.h : ch * 0.65 + prog * Math.max(0, l.h - ch * 0.65);
        // a branch is never left floating: the side duct always reaches the tap of every branch already growing
        l.items.forEach((it, i) => { if (planes!.branch[i].constant > -1e5) front = Math.max(front, it.runY + 24); });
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
