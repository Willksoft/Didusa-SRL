'use client';
import React, { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { useData } from '../../context/DataContext';
import { useT } from '../../lib/i18n/context';
import { Fit, H2, Lead, Wrap } from '../ui';

const COPY = {
  es: {
    fallback: ['Conductos de Aire Acondicionado', 'Sistemas de Ventilación', 'Agua Helada y Caliente', 'Sistemas Contra Incendios', 'Ductos Eléctricos'],
    title: 'Un edificio, cinco sistemas',
    lead: 'Elija un sistema para verlo resaltado en el modelo. Arrastre para girarlo.',
    all: 'Mostrando los cinco sistemas.',
    highlighting: (name: string) => `Resaltando: ${name}.`,
    model: 'Modelo 3D de una red de ductos con cinco sistemas: aire acondicionado, ventilación, agua helada y caliente, contra incendios y eléctrico',
  },
  en: {
    fallback: ['Air Conditioning Ducts', 'Ventilation Systems', 'Chilled & Hot Water', 'Fire Protection Systems', 'Electrical Ducts'],
    title: 'One building, five systems',
    lead: 'Choose a system to see it highlighted in the model. Drag to rotate it.',
    all: 'Showing all five systems.',
    highlighting: (name: string) => `Highlighting: ${name}.`,
    model: '3D model of a duct network with five systems: air conditioning, ventilation, chilled and hot water, fire protection, and electrical',
  },
};
const COLORS = ['#00a8e8', '#7fd8ff', '#3b82f6', '#ff6b6b', '#ffd166'];

type SceneApi = { select: (i: number | null) => void; dispose: () => void };

/** Modelo 3D interactivo de una red de ductos: cada sistema es una línea que se puede resaltar y el modelo gira al arrastrar. */
export const DuctScene = () => {
  const { services } = useData();
  const t = useT(COPY);
  const systems = (services[0]?.subcategories?.length ? services[0].subcategories : t.fallback).slice(0, 5);
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<SceneApi | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let started = false;

    const boot = async () => {
      if (started) return;
      started = true;
      const THREE = await import('three');
      if (disposed || !host.current) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const width = () => el.clientWidth;
      const height = () => el.clientHeight;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width(), height());
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.style.touchAction = 'pan-y';
      renderer.domElement.style.cursor = 'grab';
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width() / height(), 0.1, 100);
      camera.position.set(0, 1.2, 13);
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 6); scene.add(key);
      const rim = new THREE.PointLight(0x00a8e8, 30, 30); rim.position.set(-6, -2, 4); scene.add(rim);

      const group = new THREE.Group();
      scene.add(group);

      /** Ducto con codos redondeados a partir de puntos de esquina */
      const route = (pts: number[][], r: number) => {
        const v = pts.map((p) => new THREE.Vector3(...p));
        const path = new THREE.CurvePath<THREE.Vector3>();
        let cur = v[0].clone();
        for (let i = 1; i < v.length - 1; i++) {
          const dirIn = v[i].clone().sub(v[i - 1]).normalize();
          const dirOut = v[i + 1].clone().sub(v[i]).normalize();
          const bend = Math.min(r * 3.2, v[i].distanceTo(v[i - 1]) * 0.45, v[i].distanceTo(v[i + 1]) * 0.45);
          const a = v[i].clone().addScaledVector(dirIn, -bend);
          const b = v[i].clone().addScaledVector(dirOut, bend);
          path.add(new THREE.LineCurve3(cur, a));
          path.add(new THREE.QuadraticBezierCurve3(a, v[i].clone(), b));
          cur = b;
        }
        path.add(new THREE.LineCurve3(cur, v[v.length - 1].clone()));
        return path;
      };

      const defs: { pts: number[][]; r: number }[] = [
        { pts: [[-6, 1.4, 0], [-1.5, 1.4, 0], [-1.5, 0.2, 0.8], [3, 0.2, 0.8], [3, 1.6, -0.4], [6, 1.6, -0.4]], r: 0.42 },
        { pts: [[-6, -0.2, -0.9], [-3, -0.2, -0.9], [-3, -1.2, 0.2], [1.2, -1.2, 0.2], [1.2, -0.3, -1.1], [6, -0.3, -1.1]], r: 0.26 },
        { pts: [[-6, -1.7, 1.0], [-2.2, -1.7, 1.0], [-2.2, -0.7, 1.7], [4.2, -0.7, 1.7], [4.2, -1.9, 0.8], [6, -1.9, 0.8]], r: 0.2 },
        { pts: [[-6, 2.5, -1.2], [0, 2.5, -1.2], [0, 1.7, -1.9], [4.6, 1.7, -1.9], [4.6, 2.7, -1.2], [6, 2.7, -1.2]], r: 0.15 },
        { pts: [[-6, 0.5, 2.1], [-4.4, 0.5, 2.1], [-4.4, -0.4, 2.7], [2, -0.4, 2.7], [2, 0.7, 2.1], [6, 0.7, 2.1]], r: 0.11 },
      ];

      type Sys = { curve: THREE.CurvePath<THREE.Vector3>; mat: THREE.MeshStandardMaterial; flange: THREE.MeshStandardMaterial; pts: THREE.Points; offs: Float32Array; color: THREE.Color };
      const systemsData: Sys[] = defs.slice(0, systems.length).map((d, i) => {
        const curve = route(d.pts, d.r);
        const color = new THREE.Color(COLORS[i % COLORS.length]);
        const mat = new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.38, transparent: true, emissive: color, emissiveIntensity: 0.08 });
        const geo = new THREE.TubeGeometry(curve, 240, d.r, 20, false);
        const tube = new THREE.Mesh(geo, mat);
        group.add(tube);

        // Bridas cada cierto tramo
        const flange = new THREE.MeshStandardMaterial({ color: 0xcfd9e1, metalness: 0.8, roughness: 0.3, transparent: true });
        const ringGeo = new THREE.TorusGeometry(d.r * 1.12, d.r * 0.12, 10, 28);
        for (let k = 1; k < 9; k++) {
          const t = k / 9;
          const p = curve.getPointAt(t);
          const tan = curve.getTangentAt(t);
          const ring = new THREE.Mesh(ringGeo, flange);
          ring.position.copy(p);
          ring.lookAt(p.clone().add(tan));
          group.add(ring);
        }

        // Aire que recorre el ducto
        const N = 70;
        const pos = new Float32Array(N * 3);
        const offs = new Float32Array(N);
        for (let n = 0; n < N; n++) offs[n] = Math.random();
        const pg = new THREE.BufferGeometry();
        pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const pm = new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
        const pts = new THREE.Points(pg, pm);
        group.add(pts);
        return { curve, mat, flange, pts, offs, color };
      });

      let selected: number | null = null;
      const select = (i: number | null) => { selected = i; };

      // Giro con el puntero e inercia
      let rotY = -0.5, rotX = 0.18, velY = 0, velX = 0, dragging = false, lx = 0, ly = 0;
      const dom = renderer.domElement;
      const down = (e: PointerEvent) => { dragging = true; lx = e.clientX; ly = e.clientY; dom.setPointerCapture(e.pointerId); dom.style.cursor = 'grabbing'; };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        velY = (e.clientX - lx) * 0.006; velX = (e.clientY - ly) * 0.004;
        rotY += velY; rotX = Math.max(-0.6, Math.min(0.6, rotX + velX)); lx = e.clientX; ly = e.clientY;
      };
      const up = () => { dragging = false; dom.style.cursor = 'grab'; };
      dom.addEventListener('pointerdown', down); dom.addEventListener('pointermove', move);
      dom.addEventListener('pointerup', up); dom.addEventListener('pointercancel', up);

      const resize = () => { renderer.setSize(width(), height()); camera.aspect = width() / height(); camera.updateProjectionMatrix(); };
      const ro = new ResizeObserver(resize); ro.observe(el);

      let visible = true, raf = 0, last = performance.now(), time = 0;
      const tmp = new THREE.Vector3();
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) { last = now; return; }
        const dt = Math.min((now - last) / 1000, 0.05); last = now; time += dt;
        if (!dragging) { velY *= 0.94; rotY += velY + (reduced ? 0 : dt * 0.12); }
        group.rotation.y += (rotY - group.rotation.y) * 0.1;
        group.rotation.x += (rotX - group.rotation.x) * 0.1;
        group.position.y = reduced ? 0 : Math.sin(time * 0.6) * 0.08;

        systemsData.forEach((s, i) => {
          const on = selected === null || selected === i;
          const targetOpacity = on ? 1 : 0.14;
          s.mat.opacity += (targetOpacity - s.mat.opacity) * 0.12;
          s.flange.opacity = Math.max(s.flange.opacity, 0.2);
          s.mat.emissiveIntensity += ((selected === i ? 0.55 : 0.08) - s.mat.emissiveIntensity) * 0.12;
          (s.pts.material as THREE.PointsMaterial).opacity += ((on ? 0.9 : 0.05) - (s.pts.material as THREE.PointsMaterial).opacity) * 0.12;
          const arr = (s.pts.geometry.getAttribute('position') as THREE.BufferAttribute);
          const speed = selected === i ? 0.22 : 0.1;
          for (let n = 0; n < s.offs.length; n++) {
            const t = (s.offs[n] + time * speed) % 1;
            s.curve.getPointAt(t, tmp);
            arr.setXYZ(n, tmp.x + Math.sin(n * 12.9 + time) * 0.04, tmp.y + Math.cos(n * 7.3 + time) * 0.04, tmp.z);
          }
          arr.needsUpdate = true;
        });
        renderer.render(scene, camera);
      };
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
      io.observe(el);
      raf = requestAnimationFrame(frame);

      api.current = {
        select,
        dispose: () => {
          cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
          dom.removeEventListener('pointerdown', down); dom.removeEventListener('pointermove', move);
          dom.removeEventListener('pointerup', up); dom.removeEventListener('pointercancel', up);
          scene.traverse((o: any) => { o.geometry?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x: any) => x.dispose()); });
          renderer.dispose(); dom.remove();
        },
      };
    };

    // Se carga Three.js solo cuando la sección se acerca a la pantalla
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); boot(); } }, { rootMargin: '400px 0px' });
    io.observe(el);

    return () => { disposed = true; io.disconnect(); api.current?.dispose(); api.current = null; };
  }, [systems.length]);

  useEffect(() => { api.current?.select(active); }, [active]);

  return (
    <Fit tone="dark" labelledBy="duct3d-title">
      <Wrap>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2 id="duct3d-title" invert small>{t.title}</H2>
            <Lead invert className="mt-6">{t.lead}</Lead>
            <ul className="mt-8 border-t-2 border-white/30">
              {systems.map((name, i) => (
                <li key={name} className="border-b border-white/15">
                  <button
                    type="button"
                    aria-pressed={active === i}
                    onClick={() => setActive(active === i ? null : i)}
                    onMouseEnter={() => api.current?.select(i)}
                    onMouseLeave={() => api.current?.select(active)}
                    onFocus={() => api.current?.select(i)}
                    onBlur={() => api.current?.select(active)}
                    className={`flex w-full items-center gap-4 py-4 text-left text-lg font-bold transition ${active === i ? 'text-white' : 'text-slate-300 hover:text-white'}`}
                  >
                    <span aria-hidden="true" className="h-3 w-3 flex-none rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                    {name}
                  </button>
                </li>
              ))}
            </ul>
            <p role="status" className="sr-only">{active === null ? t.all : t.highlighting(systems[active])}</p>
          </div>
          <div className="lg:col-span-7">
            <div
              ref={host}
              role="img"
              aria-label={t.model}
              className="relative h-[22rem] w-full overflow-hidden md:h-[30rem] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
            />
          </div>
        </div>
      </Wrap>
    </Fit>
  );
};
