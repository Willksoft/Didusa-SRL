'use client';
import React, { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { useData } from '../../context/DataContext';
import { useT } from '../../lib/i18n/context';
import { Layers, Pause, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { Fit, H2, Lead, Wrap } from '../ui';

const COPY = {
  es: {
    fallback: ['Conductos de Aire Acondicionado', 'Sistemas de Ventilación', 'Agua Helada y Caliente', 'Sistemas Contra Incendios', 'Ductos Eléctricos'],
    kinds: [
      'Ducto rectangular de lámina galvanizada con bridas, difusores de techo y ducto flexible aislado.',
      'Ducto circular espiral con extractor, para renovar el aire y sacar humos y olores.',
      'Tuberías aisladas de ida y retorno con válvulas y bomba, para los circuitos de agua helada y caliente.',
      'Tubería de acero roja con rociadores automáticos y válvula de control.',
      'Bandeja portacables con conductores, cajas de paso, tubería conduit y tablero.',
    ],
    spots: [
      { name: 'Manejadora de aire', text: 'Enfría el aire y lo impulsa hacia el ducto principal.' },
      { name: 'Ducto rectangular galvanizado', text: 'Lámina galvanizada con bridas y soportes colgantes; reduce su sección a medida que reparte el aire.' },
      { name: 'Ducto flexible aislado', text: 'Conecta el ducto principal con el difusor y absorbe pequeñas desalineaciones.' },
      { name: 'Difusor de techo', text: 'Reparte el aire frío en la habitación sin corrientes molestas.' },
      { name: 'Ducto circular espiral', text: 'Ligero y hermético, con costura helicoidal y un collarín en cada unión.' },
      { name: 'Extractor de aire', text: 'Saca el aire viciado, los humos y los olores hacia el exterior.' },
      { name: 'Bomba de circulación', text: 'Mueve el agua helada por el circuito entre la planta y las unidades.' },
      { name: 'Válvula de compuerta', text: 'Aísla un tramo para dar mantenimiento sin parar todo el sistema.' },
      { name: 'Tubería aislada', text: 'El aislamiento evita que el agua helada gotee por condensación y pierda temperatura.' },
      { name: 'Rociador automático', text: 'Se abre solo con el calor de un incendio y descarga agua sobre el fuego.' },
      { name: 'Válvula de control', text: 'Abre y cierra el suministro de agua de toda la red contra incendios.' },
      { name: 'Bandeja portacables', text: 'Ordena y sostiene los conductores a lo largo de todo el edificio.' },
      { name: 'Tablero eléctrico', text: 'Reparte la energía y protege cada circuito con sus interruptores.' },
    ],
    parts: 'Piezas de este sistema',
    zoomIn: 'Acercar', zoomOut: 'Alejar', reset: 'Vista general',
    explode: 'Separar sistemas', assemble: 'Unir sistemas',
    tour: 'Recorrido guiado', stopTour: 'Detener recorrido',
    hint: 'Arrastre para girar. Ctrl + rueda, o los botones, para acercar. Toque los puntos para ver cada pieza.',
    title: 'Un edificio, cinco sistemas',
    lead: 'Elija un sistema para verlo resaltado en el modelo. Arrastre para girarlo.',
    all: 'Mostrando los cinco sistemas.',
    highlighting: (name: string, kind: string) => `Resaltando: ${name}. ${kind}`,
    model: 'Modelo 3D de una red de ductos con cinco sistemas: aire acondicionado, ventilación, agua helada y caliente, contra incendios y eléctrico',
  },
  en: {
    fallback: ['Air Conditioning Ducts', 'Ventilation Systems', 'Chilled & Hot Water', 'Fire Protection Systems', 'Electrical Ducts'],
    kinds: [
      'Galvanized rectangular sheet-metal duct with flanges, ceiling diffusers and insulated flexible duct.',
      'Round spiral duct with an exhaust fan, for fresh air and for removing fumes and odors.',
      'Insulated supply and return pipes with valves and a pump, for the chilled and hot water loops.',
      'Red steel pipe with automatic sprinklers and a control valve.',
      'Cable tray with conductors, junction boxes, conduit and a distribution panel.',
    ],
    spots: [
      { name: 'Air handling unit', text: 'Cools the air and pushes it into the main duct.' },
      { name: 'Galvanized rectangular duct', text: 'Galvanized sheet metal with flanged joints and hangers; it steps down in size as it delivers air.' },
      { name: 'Insulated flexible duct', text: 'Links the main duct to the diffuser and absorbs small misalignments.' },
      { name: 'Ceiling diffuser', text: 'Spreads the cold air through the room without uncomfortable drafts.' },
      { name: 'Round spiral duct', text: 'Lightweight and airtight, with a helical seam and a collar at every joint.' },
      { name: 'Exhaust fan', text: 'Pulls stale air, fumes and odors out of the building.' },
      { name: 'Circulation pump', text: 'Moves chilled water around the loop between the chiller and the units.' },
      { name: 'Gate valve', text: 'Isolates a section for maintenance without shutting down the whole system.' },
      { name: 'Insulated pipe', text: 'Insulation stops chilled water from sweating and losing its cold.' },
      { name: 'Automatic sprinkler', text: 'Opens on its own in the heat of a fire and sprays water over it.' },
      { name: 'Control valve', text: 'Opens and closes the water supply to the whole fire protection network.' },
      { name: 'Cable tray', text: 'Organizes and supports the conductors along the whole building.' },
      { name: 'Distribution panel', text: 'Distributes power and protects each circuit with breakers.' },
    ],
    parts: 'Parts of this system',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', reset: 'Full view',
    explode: 'Separate systems', assemble: 'Join systems',
    tour: 'Guided tour', stopTour: 'Stop tour',
    hint: 'Drag to rotate. Ctrl + scroll, or the buttons, to zoom. Tap the dots to see each part.',
    title: 'One building, five systems',
    lead: 'Choose a system to see it highlighted in the model. Drag to rotate it.',
    all: 'Showing all five systems.',
    highlighting: (name: string, kind: string) => `Highlighting: ${name}. ${kind}`,
    model: '3D model of a duct network with five systems: air conditioning, ventilation, chilled and hot water, fire protection, and electrical',
  },
};
const COLORS = ['#00a8e8', '#7fd8ff', '#3b82f6', '#ff6b6b', '#ffd166'];
const CEIL = 4.2; // underside of the slab the hangers hang from
const FLOOR = -3;

/** Points of interest: system, anchor in the system's local space, preferred view angle and camera distance */
const HOTSPOTS: { sys: number; pos: number[]; ry: number; dist: number }[] = [
  { sys: 0, pos: [-6.1, 1.6, 0.85], ry: -0.25, dist: 5.5 },
  { sys: 0, pos: [-2.3, 1.95, 0], ry: -0.3, dist: 6.5 },
  { sys: 0, pos: [0.95, 0.45, 0.4], ry: -0.3, dist: 5 },
  { sys: 0, pos: [0.95, -0.24, 0.85], ry: -0.3, dist: 5 },
  { sys: 1, pos: [-3, 0.58, -1.5], ry: -0.3, dist: 6 },
  { sys: 1, pos: [5.56, 0.4, -1.5], ry: -1.15, dist: 5.5 },
  { sys: 2, pos: [-0.6, -1.15, 1.0], ry: -0.3, dist: 5 },
  { sys: 2, pos: [1.8, -0.9, 1.3], ry: -0.3, dist: 5 },
  { sys: 2, pos: [-3.7, -0.35, 1.3], ry: -0.3, dist: 6 },
  { sys: 3, pos: [-1.4, 2.2, 0.75], ry: -0.3, dist: 5 },
  { sys: 3, pos: [-5.6, 0.8, -1.0], ry: -0.3, dist: 5.5 },
  { sys: 4, pos: [1.0, -2.0, 0.6], ry: -0.3, dist: 6 },
  { sys: 4, pos: [-5.85, -0.6, 0.2], ry: -0.1, dist: 5.5 },
];
const EXPLODE_Y = [1.3, 0.1, -1.1, 2.5, -2.4];
const TOUR_MS = 4800;

type SceneApi = {
  select: (i: number | null) => void;
  focus: (i: number | null) => void;
  zoomBy: (f: number) => void;
  reset: () => void;
  explode: (on: boolean) => void;
  dispose: () => void;
};

/** Interactive 3D model of a building's services: five systems, each with its own kind of duct or pipe. Drag to rotate; pick a system to highlight it. */
export const DuctScene = () => {
  const { services } = useData();
  const t = useT(COPY);
  const systems = (services[0]?.subcategories?.length ? services[0].subcategories : t.fallback).slice(0, 5);
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<SceneApi | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [spot, setSpot] = useState<number | null>(null);
  const [exploded, setExploded] = useState(false);
  const [tour, setTour] = useState(false);
  const hotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const userCb = useRef<() => void>(() => {});
  userCb.current = () => setTour(false);
  const latest = useRef({ active, spot, exploded });
  latest.current = { active, spot, exploded };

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
      let baseDist = 16;
      const fit = () => { baseDist = Math.min(30, Math.max(15, (15 * 1.5) / (width() / height()))); };
      fit();
      camera.position.set(0, 1.1, baseDist);
      camera.lookAt(0, 0.45, 0);
      scene.add(new THREE.AmbientLight(0xffffff, 0.8));
      const key = new THREE.DirectionalLight(0xffffff, 2.3); key.position.set(4, 7, 7); scene.add(key);
      const fill = new THREE.DirectionalLight(0x9ccfff, 0.7); fill.position.set(-6, 1, -4); scene.add(fill);
      const rim = new THREE.PointLight(0x00a8e8, 30, 34); rim.position.set(-7, -2, 5); scene.add(rim);

      const group = new THREE.Group();
      scene.add(group);

      // Faint building volume (slab edges) so the networks read as installed inside something
      const shell = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(14.8, CEIL - FLOOR, 6.4)),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.13 }),
      );
      shell.position.set(0.2, (CEIL + FLOOR) / 2, 0);
      group.add(shell);

      const V = (p: number[]) => new THREE.Vector3(p[0], p[1], p[2]);
      const STEEL = new THREE.Color('#c9d6df');
      const DARKC = new THREE.Color('#26364a');
      const dummy = new THREE.Object3D();

      type Sys = {
        g: THREE.Group;
        color: THREE.Color;
        mats: THREE.MeshStandardMaterial[];
        points: THREE.Points[];
        anim: ((dt: number, time: number, boost: number) => void)[];
        dark: THREE.MeshStandardMaterial;
        metal: THREE.MeshStandardMaterial;
      };

      const mat = (s: Sys, c: THREE.ColorRepresentation, o: { metal?: number; rough?: number; glow?: boolean; double?: boolean } = {}) => {
        const m = new THREE.MeshStandardMaterial({
          color: c, metalness: o.metal ?? 0.35, roughness: o.rough ?? 0.45,
          emissive: o.glow ? c : 0x000000, emissiveIntensity: o.glow ? 0.08 : 0,
          side: o.double ? THREE.DoubleSide : THREE.FrontSide,
        });
        m.userData.glow = !!o.glow;
        s.mats.push(m);
        return m;
      };
      const makeSys = (i: number): Sys => {
        const g = new THREE.Group();
        group.add(g);
        const s = { g, color: new THREE.Color(COLORS[i % COLORS.length]), mats: [], points: [], anim: [] } as unknown as Sys;
        s.dark = mat(s, '#6f8aa6', { metal: 0.3, rough: 0.6 });
        s.metal = mat(s, '#dde7ee', { metal: 0.6, rough: 0.3 });
        return s;
      };
      const tint = (s: Sys, k: number) => STEEL.clone().lerp(s.color, k);

      // ---------- generic builders ----------
      const box = (s: Sys, m: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
        mesh.position.set(x, y, z);
        s.g.add(mesh);
        return mesh;
      };
      const pipeBetween = (s: Sys, m: THREE.Material, a: number[], b: number[], r: number) => {
        const A = V(a), B = V(b);
        const dir = B.clone().sub(A);
        const len = dir.length();
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 18, 1), m);
        mesh.position.copy(A).addScaledVector(dir, 0.5);
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        s.g.add(mesh);
        return mesh;
      };
      const pipeRun = (s: Sys, m: THREE.Material, pts: number[][], r: number) => {
        for (let i = 0; i < pts.length - 1; i++) pipeBetween(s, m, pts[i], pts[i + 1], r);
        for (let i = 1; i < pts.length - 1; i++) {
          const j = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), m);
          j.position.copy(V(pts[i]));
          s.g.add(j);
        }
      };
      /** Ring around an axis-x pipe (flange, coupling, collar) */
      const ringX = (s: Sys, m: THREE.Material, x: number, y: number, z: number, r: number, tube: number) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 32), m);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(x, y, z);
        s.g.add(ring);
        return ring;
      };
      /** Hanger: two threaded rods up to the slab and a bar under the load (axis along x) */
      const trapeze = (s: Sys, x: number, yBot: number, z: number, hw: number) => {
        box(s, s.dark, 0.05, 0.05, hw * 2 + 0.1, x, yBot - 0.025, z);
        for (const dz of [-hw, hw]) {
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, CEIL - yBot, 6), s.dark);
          rod.position.set(x, (CEIL + yBot) / 2, z + dz);
          s.g.add(rod);
        }
      };
      const rod = (s: Sys, x: number, yTop: number, z: number) => {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, CEIL - yTop, 6), s.dark);
        m.position.set(x, (CEIL + yTop) / 2, z);
        s.g.add(m);
      };

      /** Round-ish route with rounded elbows from corner points */
      const route = (pts: number[][], r: number) => {
        const v = pts.map(V);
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
      /** First t at/after t0 where the curve runs horizontally */
      const straightAt = (curve: THREE.Curve<THREE.Vector3>, t0: number) => {
        for (let t = t0; t < 1; t += 0.005) if (Math.abs(curve.getTangentAt(t).y) < 0.02) return t;
        return t0;
      };
      /** Thin helix wound around a curve (spiral lock-seam) */
      const helixAround = (curve: THREE.Curve<THREE.Vector3>, r: number, turnsPerUnit: number) => {
        const turns = curve.getLength() * turnsPerUnit;
        const segs = Math.max(240, Math.ceil(turns * 16));
        const fr = curve.computeFrenetFrames(segs, false);
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const a = u * turns * Math.PI * 2;
          pts.push(curve.getPointAt(u).addScaledVector(fr.normals[i], Math.cos(a) * r).addScaledVector(fr.binormals[i], Math.sin(a) * r));
        }
        return new THREE.CatmullRomCurve3(pts);
      };

      /** Axis-aligned rectangular sheet-metal run with flanged joints */
      const rectRun = (s: Sys, pts: number[][], w: number, h: number, body: THREE.Material, flange: THREE.Material) => {
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          const ax = [0, 1, 2].find((k) => a[k] !== b[k]) as number;
          const sign = Math.sign(b[ax] - a[ax]);
          const len0 = Math.abs(b[ax] - a[ax]);
          const e0 = i > 0 ? w / 2 : 0;
          const e1 = i < pts.length - 2 ? w / 2 : 0;
          const dims = (l: number, cw: number, ch: number) => (ax === 0 ? [l, ch, cw] : ax === 2 ? [cw, ch, l] : [cw, l, ch]);
          const c = a.map((v, k) => (k === ax ? v + sign * (e1 - e0) / 2 + (b[ax] - a[ax]) / 2 : v));
          const [bw, bh, bd] = dims(len0 + e0 + e1, w, h);
          box(s, body, bw, bh, bd, c[0], c[1], c[2]);
          const n = Math.floor(len0 / 0.95);
          for (let k = 1; k <= n; k++) {
            const p = a.slice();
            p[ax] = a[ax] + sign * (k / (n + 1)) * len0;
            const [fw, fh, fd] = dims(0.07, w + 0.07, h + 0.07);
            box(s, flange, fw, fh, fd, p[0], p[1], p[2]);
          }
        }
      };

      /** Particles streaming out of openings: o = origin, d = direction, spread widens with distance */
      const emitter = (s: Sys, color: THREE.Color, perEmitter: number, list: { o: number[]; d: number[]; len: number; spread: number }[], speed: number) => {
        const total = perEmitter * list.length;
        const pos = new Float32Array(total * 3);
        const col = new Float32Array(total * 3);
        const ph = new Float32Array(total), sx = new Float32Array(total), sy = new Float32Array(total);
        for (let n = 0; n < total; n++) { ph[n] = Math.random(); sx[n] = Math.random() * 2 - 1; sy[n] = Math.random() * 2 - 1; }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const pm = new THREE.PointsMaterial({ size: 0.065, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending });
        pm.userData.base = 0.9;
        const pts = new THREE.Points(geo, pm);
        pts.frustumCulled = false;
        s.g.add(pts);
        s.points.push(pts);
        const basis = list.map((e) => {
          const d = V(e.d).normalize();
          const u = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize();
          return { o: V(e.o), d, u, v: new THREE.Vector3().crossVectors(d, u), len: e.len, spread: e.spread };
        });
        s.anim.push((_dt, time, boost) => {
          for (let n = 0; n < total; n++) {
            const e = basis[Math.floor(n / perEmitter)];
            const tt = (ph[n] + time * speed * (1 + boost * 1.2)) % 1;
            const k = tt * e.len;
            pos[n * 3] = e.o.x + e.d.x * k + (e.u.x * sx[n] + e.v.x * sy[n]) * e.spread * tt;
            pos[n * 3 + 1] = e.o.y + e.d.y * k + (e.u.y * sx[n] + e.v.y * sy[n]) * e.spread * tt;
            pos[n * 3 + 2] = e.o.z + e.d.z * k + (e.u.z * sx[n] + e.v.z * sy[n]) * e.spread * tt;
            const f = Math.pow(1 - tt, 1.4) * 0.95;
            col[n * 3] = color.r * f; col[n * 3 + 1] = color.g * f; col[n * 3 + 2] = color.b * f;
          }
          geo.attributes.position.needsUpdate = true;
          geo.attributes.color.needsUpdate = true;
        });
      };

      const builders: ((s: Sys) => void)[] = [];

      // ============ 0 · Air conditioning: rectangular galvanized trunk, AHU, flexible duct, diffusers ============
      builders.push((s) => {
        const body = mat(s, tint(s, 0.42), { metal: 0.5, rough: 0.34, glow: true });
        const flange = mat(s, '#eef4f8', { metal: 0.6, rough: 0.28 });
        const foil = mat(s, '#d9e3ea', { metal: 0.55, rough: 0.5 });
        const ahuBody = mat(s, tint(s, 0.3), { metal: 0.3, rough: 0.5 });

        // Air-handling unit feeding the trunk
        box(s, ahuBody, 1.7, 1.4, 1.5, -6.1, 1.6, 0);
        for (let k = 0; k < 7; k++) box(s, s.dark, 1.15, 0.03, 0.05, -6.1, 1.1 + k * 0.1 + 0.2, 0.77);
        box(s, s.dark, 0.3, 0.08, 0.04, -5.55, 2.1, 0.77);
        box(s, flange, 0.14, 0.7, 0.8, -5.2, 1.6, 0); // flexible-connection collar

        // Trunk: big section, tapered transition, small section
        rectRun(s, [[-5.15, 1.6, 0], [-0.4, 1.6, 0]], 0.95, 0.6, body, flange);
        const taper = new THREE.CylinderGeometry(0.7 * Math.SQRT1_2 * 1.0, 0.95 * Math.SQRT1_2, 0.8, 4, 1);
        taper.rotateY(Math.PI / 4);
        taper.rotateZ(Math.PI / 2);
        const reducer = new THREE.Mesh(taper, body);
        reducer.scale.set(1, 0.63, 1);
        reducer.position.set(0, 1.6, 0);
        s.g.add(reducer);
        rectRun(s, [[0.4, 1.6, 0], [4.9, 1.6, 0]], 0.7, 0.44, body, flange);
        box(s, flange, 0.05, 0.5, 0.78, 4.93, 1.6, 0); // end cap
        // Insulated section (duct wrap) on the last leg
        box(s, foil, 1.3, 0.52, 0.78, 4.1, 1.6, 0);

        for (const x of [-4.6, -2.9, -1.2, 1.1, 2.8, 4.5]) trapeze(s, x, x < 0 ? 1.3 - 0.0 : 1.38, 0, 0.62);

        // Take-offs: collar → insulated flexible duct → ceiling diffuser
        const streams: { o: number[]; d: number[]; len: number; spread: number }[] = [];
        for (const [x, bottom] of [[-3.4, 1.3], [0.95, 1.38], [3.5, 1.38]]) {
          box(s, flange, 0.38, 0.14, 0.38, x, bottom - 0.07, 0);
          const yb = bottom - 0.14;
          const curve = new THREE.CatmullRomCurve3([V([x, yb, 0]), V([x + 0.2, yb - 0.42, 0.28]), V([x - 0.14, yb - 0.9, 0.68]), V([x, yb - 1.32, 0.85])]);
          s.g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 0.135, 14, false), foil));
          const rings = new THREE.InstancedMesh(new THREE.TorusGeometry(0.14, 0.024, 8, 20), s.metal, 44);
          for (let k = 0; k < 44; k++) {
            const u = k / 43;
            const p = curve.getPointAt(u);
            dummy.position.copy(p);
            dummy.lookAt(p.clone().add(curve.getTangentAt(u)));
            dummy.updateMatrix();
            rings.setMatrixAt(k, dummy.matrix);
          }
          s.g.add(rings);
          const ey = yb - 1.38;
          box(s, flange, 0.3, 0.1, 0.3, x, ey + 0.08, 0.85);
          box(s, body, 0.68, 0.05, 0.68, x, ey, 0.85);
          box(s, flange, 0.48, 0.05, 0.48, x, ey - 0.05, 0.85);
          box(s, body, 0.28, 0.05, 0.28, x, ey - 0.1, 0.85);
          streams.push({ o: [x, ey - 0.16, 0.85], d: [0, -1, 0], len: 1.5, spread: 0.7 });
        }
        emitter(s, s.color.clone().lerp(new THREE.Color('#ffffff'), 0.35), 22, streams, 0.16);
      });

      // ============ 1 · Ventilation: round spiral duct with lock-seam, collars, exhaust fan ============
      builders.push((s) => {
        const body = mat(s, tint(s, 0.4), { metal: 0.6, rough: 0.28, glow: true });
        const seam = mat(s, '#f4f9fc', { metal: 0.7, rough: 0.25 });
        const r = 0.3;
        const curve = route([[-5.0, 0.25, -1.5], [-1, 0.25, -1.5], [-1, -0.5, -1.9], [3.2, -0.5, -1.9], [3.2, 0.4, -1.5], [5.0, 0.4, -1.5]], r);
        s.g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 300, r, 26, false), body));
        s.g.add(new THREE.Mesh(new THREE.TubeGeometry(helixAround(curve, r + 0.004, 0.85), 700, 0.011, 5, false), seam));
        // Slip-joint collars
        const collar = new THREE.TorusGeometry(r * 1.06, r * 0.1, 10, 32);
        for (const u of [0.04, 0.2, 0.34, 0.6, 0.74, 0.88]) {
          const p = curve.getPointAt(u);
          const c = new THREE.Mesh(collar, s.metal);
          c.position.copy(p);
          c.lookAt(p.clone().add(curve.getTangentAt(u)));
          s.g.add(c);
        }
        // Volume damper with quadrant handle
        const uD = straightAt(curve, 0.1);
        const pD = curve.getPointAt(uD);
        box(s, s.dark, 0.1, 0.1, 0.1, pD.x, pD.y + r + 0.14, pD.z);
        box(s, s.metal, 0.03, 0.3, 0.03, pD.x, pD.y + r + 0.3, pD.z).rotation.z = 0.5;

        // Hangers
        for (const [x, y] of [[-4.3, 0.25], [-2.5, 0.25], [0.2, -0.5], [2.2, -0.5]]) trapeze(s, x, y - r, -1.5 - (y < 0 ? 0.4 : 0), 0.42);

        // Exhaust fan: drum, rotor, guard
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.5, 32, 1, true), mat(s, tint(s, 0.25), { metal: 0.5, rough: 0.4, double: true }));
        drum.rotation.z = Math.PI / 2;
        drum.position.set(5.3, 0.4, -1.5);
        s.g.add(drum);
        const rotor = new THREE.Group();
        rotor.position.set(5.3, 0.4, -1.5);
        const bladeMat = mat(s, '#eaf6ff', { metal: 0.3, rough: 0.4, double: true });
        for (let k = 0; k < 5; k++) {
          const pivot = new THREE.Group();
          pivot.rotation.x = (k / 5) * Math.PI * 2;
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.4, 0.17), bladeMat);
          blade.position.y = 0.28;
          blade.rotation.y = 0.55;
          pivot.add(blade);
          rotor.add(pivot);
        }
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.18, 16), s.dark);
        hub.rotation.z = Math.PI / 2;
        rotor.add(hub);
        s.g.add(rotor);
        for (const rr of [0.18, 0.34, 0.52]) ringX(s, s.metal, 5.56, 0.4, -1.5, rr, 0.012);
        box(s, s.metal, 0.012, 1.08, 0.02, 5.56, 0.4, -1.5);
        box(s, s.metal, 0.012, 0.02, 1.08, 5.56, 0.4, -1.5);
        s.anim.push((dt, _t, boost) => { if (!reduced) rotor.rotation.x += dt * (3 + boost * 9); });
        emitter(s, s.color.clone().lerp(new THREE.Color('#ffffff'), 0.3), 44, [{ o: [5.7, 0.4, -1.5], d: [1, 0, 0], len: 1.8, spread: 0.9 }], 0.2);
      });

      // ============ 2 · Chilled & hot water: insulated supply/return pair, valves, pump, flow arrows ============
      builders.push((s) => {
        const sup = mat(s, tint(s, 0.6), { metal: 0.25, rough: 0.55, glow: true });
        const ret = mat(s, STEEL.clone().lerp(s.color, 0.28), { metal: 0.25, rough: 0.55, glow: true });
        const accent = mat(s, s.color, { metal: 0.4, rough: 0.35, glow: true });
        const bare = mat(s, '#b9c6d0', { metal: 0.8, rough: 0.3 });
        const r = 0.19;
        const mk = (z: number, m: THREE.Material, dir: 1 | -1) => {
          const curve = route([[-5.0, -0.6, z], [-1.6, -0.6, z], [-1.6, -1.5, z], [3.2, -1.5, z], [3.2, -0.6, z], [5.0, -0.6, z]], r);
          s.g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 240, r, 22, false), m));
          // Bare pipe stubs with flanges at both ends
          pipeBetween(s, bare, [-5.45, -0.6, z], [-5.0, -0.6, z], 0.1);
          pipeBetween(s, bare, [5.0, -0.6, z], [5.45, -0.6, z], 0.1);
          for (const x of [-5.0, 5.0]) ringX(s, bare, x, -0.6, z, 0.25, 0.04);
          for (const x of [-5.4, 5.4]) ringX(s, bare, x, -0.6, z, 0.17, 0.035);
          // Flow arrows on the upper runs
          for (const x of [-4.3, -3.4]) {
            const cone = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.17, 10), accent);
            cone.rotation.z = (-Math.PI / 2) * dir;
            cone.position.set(x, -0.6 + r + 0.02, z);
            s.g.add(cone);
          }
          // Gate valve on the lower run: body, stem, handwheel
          const vx = dir === 1 ? 1.8 : 2.4;
          const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.26, 20), accent);
          valve.rotation.z = Math.PI / 2;
          valve.position.set(vx, -1.5, z);
          s.g.add(valve);
          for (const dx of [-0.17, 0.17]) ringX(s, bare, vx + dx, -1.5, z, 0.25, 0.035);
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 8), s.metal);
          stem.position.set(vx, -1.5 + 0.38, z);
          s.g.add(stem);
          const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 22), s.metal);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(vx, -1.5 + 0.64, z);
          s.g.add(wheel);
        };
        mk(1.3, sup, 1);
        mk(1.9, ret, -1);
        // Circulation pump on the supply line
        const pumpMat = mat(s, '#34506e', { metal: 0.5, rough: 0.4 });
        const volute = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.3, 28), accent);
        volute.rotation.x = Math.PI / 2;
        volute.position.set(-0.6, -1.5, 1.3);
        s.g.add(volute);
        const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.72, 22), pumpMat);
        motor.rotation.x = Math.PI / 2;
        motor.position.set(-0.6, -1.5, 0.79);
        s.g.add(motor);
        for (const dz of [0.62, 0.74, 0.86, 0.98]) {
          const fin = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.018, 8, 22), s.metal);
          fin.position.set(-0.6, -1.5, dz);
          s.g.add(fin);
        }
        box(s, s.dark, 0.7, 0.07, 1.25, -0.6, -1.92, 1.0);
        for (const x of [-4.4, 0.0, 4.3]) trapeze(s, x, x === 0 ? -1.5 - r - 0.02 : -0.6 - r - 0.02, 1.6, 0.65);
      });

      // ============ 3 · Fire protection: red steel main, branches, pendant sprinklers, riser with valve ============
      builders.push((s) => {
        const red = mat(s, s.color.clone().lerp(DARKC, 0.12), { metal: 0.35, rough: 0.4, glow: true });
        const bulb = mat(s, '#ff9d9d', { metal: 0.1, rough: 0.2, glow: true });
        const y = 2.85, z0 = -1.0;
        pipeBetween(s, red, [-5.6, y, z0], [4.9, y, z0], 0.11);
        pipeBetween(s, red, [-5.6, y, z0], [-5.6, -2.5, z0], 0.13); // riser
        const j = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), red); j.position.set(-5.6, y, z0); s.g.add(j);
        for (let x = -4.8; x < 4.9; x += 1.2) ringX(s, s.dark, x, y, z0, 0.135, 0.035);
        for (const x of [-3.8, -1.4, 1.0, 3.4]) {
          pipeBetween(s, red, [x, y, z0], [x, y, 0.75], 0.065);
          pipeBetween(s, red, [x, y, 0.75], [x, 2.4, 0.75], 0.05);
          const jb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), red); jb.position.set(x, y, 0.75); s.g.add(jb);
          // Pendant sprinkler: body, glass bulb, frame arms, deflector
          pipeBetween(s, s.metal, [x, 2.4, 0.75], [x, 2.27, 0.75], 0.038);
          const gb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), bulb); gb.position.set(x, 2.2, 0.75); s.g.add(gb);
          for (const dx of [-0.045, 0.045]) pipeBetween(s, s.metal, [x, 2.27, 0.75], [x + dx, 2.14, 0.75], 0.01);
          const defl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.012, 20), s.metal); defl.position.set(x, 2.13, 0.75); s.g.add(defl);
          rod(s, x - 0.5, y + 0.11, z0);
        }
        for (const x of [-4.6, -2.6, -0.2, 2.2, 4.2]) rod(s, x, y + 0.11, z0);
        // Control valve (OS&Y) and gauge on the riser
        box(s, red, 0.32, 0.34, 0.32, -5.6, 0.8, z0);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), s.metal); stem.position.set(-5.6, 1.2, z0); s.g.add(stem);
        const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 22), s.metal); wheel.rotation.x = Math.PI / 2; wheel.position.set(-5.6, 1.5, z0); s.g.add(wheel);
        const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 20), s.metal); gauge.rotation.x = Math.PI / 2; gauge.position.set(-5.6, 0.2, z0 + 0.22); s.g.add(gauge);
        pipeBetween(s, s.metal, [-5.6, 0.2, z0], [-5.6, 0.2, z0 + 0.2], 0.025);
        // Floor flange of the riser
        box(s, s.dark, 0.5, 0.06, 0.5, -5.6, -2.52, z0);
      });

      // ============ 4 · Electrical: panel, ladder cable tray with cables, junction boxes, conduit, pulses ============
      builders.push((s) => {
        const tray = mat(s, tint(s, 0.5), { metal: 0.5, rough: 0.4, glow: true });
        const cable = mat(s, '#3b3320', { metal: 0.2, rough: 0.6 });
        const live = mat(s, s.color, { metal: 0.2, rough: 0.5, glow: true });
        const panel = mat(s, '#aebdca', { metal: 0.4, rough: 0.5 });
        const y = -2.15, z = 0.2, x0 = -5.5, x1 = 5.6, len = x1 - x0, cx = (x0 + x1) / 2;
        // Panel
        box(s, panel, 0.34, 1.5, 0.7, -5.85, -1.4, z);
        box(s, s.dark, 0.02, 1.3, 0.55, -5.67, -1.4, z);
        box(s, live, 0.03, 0.12, 0.05, -5.66, -1.3, z + 0.2);
        // Side rails and rungs
        for (const dz of [-0.4, 0.4]) {
          box(s, tray, len, 0.13, 0.04, cx, y, z + dz);
          box(s, tray, len, 0.03, 0.1, cx, y + 0.07, z + dz); // rail lip
        }
        const rungs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.03, 0.8), tray, Math.floor(len / 0.3));
        for (let k = 0; k < rungs.count; k++) { dummy.position.set(x0 + 0.15 + k * 0.3, y - 0.05, z); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); rungs.setMatrixAt(k, dummy.matrix); }
        s.g.add(rungs);
        // Conductors
        [[-0.26, cable], [-0.1, live], [0.07, cable], [0.24, cable]].forEach(([dz, m]) => {
          const c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len - 0.1, 10), m as THREE.Material);
          c.rotation.z = Math.PI / 2;
          c.position.set(cx, y - 0.0, z + (dz as number));
          s.g.add(c);
        });
        // Floor stanchions
        for (let x = -4.4; x < 5.5; x += 2.2) { box(s, s.dark, 0.06, y - 0.1 - FLOOR, 0.06, x, (y - 0.1 + FLOOR) / 2, z - 0.4); box(s, s.dark, 0.06, y - 0.1 - FLOOR, 0.06, x, (y - 0.1 + FLOOR) / 2, z + 0.4); box(s, s.dark, 0.14, 0.04, 0.95, x, y - 0.1, z); }
        // Junction boxes + conduit stubs
        for (const x of [-2.0, 2.4]) {
          box(s, panel, 0.32, 0.22, 0.28, x, y + 0.03, z + 0.58);
          pipeRun(s, s.metal, [[x, y + 0.14, z + 0.58], [x, -0.95, z + 0.58], [x, -0.95, -0.55]], 0.045);
          box(s, panel, 0.2, 0.2, 0.1, x, -0.95, -0.62);
        }
        // Current pulses running along the tray
        const N = 34;
        const pos = new Float32Array(N * 3);
        const ph = new Float32Array(N), jz = new Float32Array(N);
        for (let n = 0; n < N; n++) { ph[n] = Math.random(); jz[n] = (Math.random() - 0.5) * 0.6; }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const pm = new THREE.PointsMaterial({ color: 0xfff1b8, size: 0.09, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending });
        pm.userData.base = 0.95;
        const pts = new THREE.Points(geo, pm);
        pts.frustumCulled = false;
        s.g.add(pts);
        s.points.push(pts);
        s.anim.push((_dt, time, boost) => {
          for (let n = 0; n < N; n++) {
            const tt = (ph[n] + time * 0.1 * (1 + boost * 1.6)) % 1;
            pos[n * 3] = x0 + tt * len; pos[n * 3 + 1] = y + 0.2; pos[n * 3 + 2] = z + jz[n];
          }
          geo.attributes.position.needsUpdate = true;
        });
      });

      const anchors: (THREE.Object3D | null)[] = HOTSPOTS.map(() => null);
      const sys: Sys[] = builders.slice(0, systems.length).map((build, i) => {
        const s = makeSys(i);
        build(s);
        HOTSPOTS.forEach((h, k) => {
          if (h.sys !== i) return;
          const o = new THREE.Object3D();
          o.position.set(h.pos[0], h.pos[1], h.pos[2]);
          s.g.add(o);
          anchors[k] = o;
        });
        return s;
      });

      let selected: number | null = null;
      const select = (i: number | null) => { selected = i; };

      // Camera: orbit with the pointer, smooth zoom, fly to a point of interest
      let rotY = -0.5, rotX = 0.18, velY = 0, velX = 0, dragging = false, lx = 0, ly = 0;
      let focusIdx: number | null = null, zoomT = 1, spread = false, engaged = false;
      const look = new THREE.Vector3(0, 0.45, 0), lookT = new THREE.Vector3(), hv = new THREE.Vector3();
      let distS = baseDist;
      const clampZoom = (z: number) => Math.max(focusIdx !== null ? 0.6 : 0.35, Math.min(1.6, z));
      const focus = (i: number | null) => {
        focusIdx = i;
        zoomT = 1;
        velY = 0;
        if (i !== null) {
          const target = HOTSPOTS[i].ry;
          rotY = target + Math.round((group.rotation.y - target) / (Math.PI * 2)) * Math.PI * 2;
          rotX = 0.12;
        }
      };
      const dom = renderer.domElement;
      const down = (e: PointerEvent) => { engaged = true; userCb.current(); dragging = true; lx = e.clientX; ly = e.clientY; dom.setPointerCapture(e.pointerId); dom.style.cursor = 'grabbing'; };
      const wheel = (e: WheelEvent) => {
        if (!engaged && !e.ctrlKey && !e.metaKey) return; // plain scrolling keeps scrolling the page until the model is clicked
        e.preventDefault();
        userCb.current();
        zoomT = clampZoom(zoomT * Math.exp(e.deltaY * 0.0014));
      };
      const leave = () => { engaged = false; };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        velY = (e.clientX - lx) * 0.006; velX = (e.clientY - ly) * 0.004;
        rotY += velY; rotX = Math.max(-0.6, Math.min(0.6, rotX + velX)); lx = e.clientX; ly = e.clientY;
      };
      const up = () => { dragging = false; dom.style.cursor = 'grab'; };
      dom.addEventListener('pointerdown', down); dom.addEventListener('pointermove', move);
      dom.addEventListener('pointerup', up); dom.addEventListener('pointercancel', up);
      dom.addEventListener('wheel', wheel, { passive: false }); el.addEventListener('pointerleave', leave);

      const resize = () => { renderer.setSize(width(), height()); camera.aspect = width() / height(); fit(); camera.updateProjectionMatrix(); };
      const ro = new ResizeObserver(resize); ro.observe(el);

      let visible = true, raf = 0, last = performance.now(), time = 0;
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) { last = now; return; }
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        if (!reduced) time += dt;
        if (!dragging) { velY *= 0.94; rotY += velY + (reduced || focusIdx !== null ? 0 : dt * 0.12); }
        group.rotation.y += (rotY - group.rotation.y) * 0.1;
        group.rotation.x += (rotX - group.rotation.x) * 0.1;
        group.position.y = reduced ? 0 : Math.sin(time * 0.6) * 0.08;

        sys.forEach((s, i) => {
          const on = selected === null || selected === i;
          const hot = selected === i;
          for (const m of s.mats) {
            m.opacity += ((on ? 1 : 0.12) - m.opacity) * 0.12;
            const tr = m.opacity < 0.995;
            if (tr !== m.transparent) { m.transparent = tr; m.needsUpdate = true; } // the shader is compiled differently when opaque
            if (m.userData.glow) m.emissiveIntensity += ((hot ? 0.5 : 0.08) - m.emissiveIntensity) * 0.12;
          }
          for (const p of s.points) {
            const pm = p.material as THREE.PointsMaterial;
            pm.opacity += ((on ? pm.userData.base : 0.03) - pm.opacity) * 0.12;
          }
          for (const fn of s.anim) fn(dt, time, hot ? 1 : 0);
          s.g.position.y += ((spread ? EXPLODE_Y[i] : 0) - s.g.position.y) * 0.08;
        });

        // Camera follows the point of interest (or the whole model) and eases to the wanted distance
        group.updateMatrixWorld(true);
        const fa = focusIdx !== null ? anchors[focusIdx] : null;
        if (fa) fa.getWorldPosition(lookT); else lookT.set(0, 0.45, 0);
        look.lerp(lookT, 0.08);
        distS += ((fa ? HOTSPOTS[focusIdx as number].dist : baseDist * (spread ? 1.22 : 1)) * zoomT - distS) * 0.08;
        camera.position.set(look.x, look.y + (fa ? 0.5 : 1.1), look.z + distS);
        camera.lookAt(look);
        camera.updateMatrixWorld();

        // Place the clickable dots over their 3D anchors
        const w = width(), h = height();
        hotRefs.current.forEach((btn, k) => {
          const a = anchors[k];
          if (!btn || !a) return;
          a.getWorldPosition(hv).project(camera);
          const on = selected === null || selected === HOTSPOTS[k].sys;
          const hide = hv.z > 1 || !on;
          btn.style.transform = `translate(${(hv.x * 0.5 + 0.5) * w}px, ${(-hv.y * 0.5 + 0.5) * h}px) translate(-50%, -50%)`;
          btn.style.opacity = hide ? '0' : '1';
          btn.style.pointerEvents = hide ? 'none' : 'auto';
        });
        renderer.render(scene, camera);
      };
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
      io.observe(el);
      raf = requestAnimationFrame(frame);

      api.current = {
        select,
        focus,
        zoomBy: (f) => { zoomT = clampZoom(zoomT * f); },
        reset: () => { focus(null); rotY = -0.5; rotX = 0.18; },
        explode: (on) => { spread = on; },
        dispose: () => {
          cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
          dom.removeEventListener('pointerdown', down); dom.removeEventListener('pointermove', move);
          dom.removeEventListener('pointerup', up); dom.removeEventListener('pointercancel', up);
          dom.removeEventListener('wheel', wheel); el.removeEventListener('pointerleave', leave);
          scene.traverse((o: any) => { o.geometry?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x: any) => x.dispose()); });
          renderer.dispose(); dom.remove();
        },
      };
      // The scene boots lazily: apply whatever the visitor already chose
      const now0 = latest.current;
      api.current.select(now0.active); api.current.explode(now0.exploded); api.current.focus(now0.spot);
    };

    // Three.js is loaded only when the section nears the viewport
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); boot(); } }, { rootMargin: '400px 0px' });
    io.observe(el);

    return () => { disposed = true; io.disconnect(); api.current?.dispose(); api.current = null; };
  }, [systems.length]);

  useEffect(() => { api.current?.select(active); }, [active]);
  useEffect(() => { api.current?.focus(spot); }, [spot]);
  useEffect(() => { api.current?.explode(exploded); }, [exploded]);

  const spots = HOTSPOTS.map((h, i) => ({ ...h, i })).filter((h) => h.sys < systems.length);
  const flyTo = (i: number | null) => {
    setTour(false);
    setSpot(i);
    if (i === null) return;
    setActive(HOTSPOTS[i].sys);
    // On narrow screens the model sits below the list: bring it into view so the fly-to is seen
    const box = host.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) {
      host.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    }
  };

  // Guided tour: fly through every part in turn until the visitor takes over
  useEffect(() => {
    if (!tour) return;
    const order = spots.map((h) => h.i);
    let n = 0;
    const go = () => { const i = order[n % order.length]; setSpot(i); setActive(HOTSPOTS[i].sys); n++; };
    go();
    const id = window.setInterval(go, TOUR_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour, systems.length]);

  const ctl = 'inline-flex min-h-[2.75rem] min-w-[2.75rem] items-center justify-center gap-2 rounded-full border border-white/30 bg-ducto/85 px-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white hover:text-ducto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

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
                    onClick={() => { setTour(false); setSpot(null); setActive(active === i ? null : i); }}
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
            <div className="mt-6 min-h-[7.5rem] max-w-md">
              <p role="status" className="text-base leading-relaxed text-slate-300">
                {spot !== null
                  ? <><strong className="font-bold text-white">{t.spots[spot].name}.</strong> {t.spots[spot].text}</>
                  : active === null ? t.all : t.highlighting(systems[active], t.kinds[active] ?? '')}
              </p>
              {active !== null && (
                <div className="mt-4" role="group" aria-label={t.parts}>
                  <div className="flex flex-wrap gap-2">
                    {spots.filter((h) => h.sys === active).map((h) => (
                      <button
                        key={h.i}
                        type="button"
                        aria-pressed={spot === h.i}
                        onClick={() => flyTo(spot === h.i ? null : h.i)}
                        className={`min-h-[2.75rem] rounded-full border px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${spot === h.i ? 'border-white bg-white text-ducto' : 'border-white/40 text-white hover:border-white hover:bg-white/10'}`}
                      >
                        {t.spots[h.i].name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="relative">
              <div
                ref={host}
                role="img"
                aria-label={t.model}
                className="relative h-[24rem] w-full overflow-hidden md:h-[32rem] [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
              />
              {/* Clickable dots pinned to parts of the model; the same parts are also listed as buttons for keyboard users */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[24rem] overflow-hidden md:h-[32rem]" aria-hidden="true">
                {spots.map((h) => (
                  <button
                    key={h.i}
                    type="button"
                    tabIndex={-1}
                    ref={(b) => { hotRefs.current[h.i] = b; }}
                    onClick={() => flyTo(spot === h.i ? null : h.i)}
                    className="group absolute left-0 top-0 flex h-11 w-11 items-center justify-center opacity-0 transition-opacity duration-300"
                  >
                    <span className={`absolute h-5 w-5 rounded-full motion-safe:animate-ping ${spot === h.i ? 'opacity-0' : 'opacity-50'}`} style={{ background: COLORS[h.sys % COLORS.length] }} />
                    <span className={`relative rounded-full border-2 border-white transition-all ${spot === h.i ? 'h-5 w-5' : 'h-3.5 w-3.5 group-hover:h-5 group-hover:w-5'}`} style={{ background: COLORS[h.sys % COLORS.length] }} />
                    <span className={`absolute left-full top-1/2 ml-1 -translate-y-1/2 whitespace-nowrap rounded bg-white px-2 py-1 text-xs font-bold text-ducto shadow ${spot === h.i ? 'block' : 'hidden group-hover:block'}`}>{t.spots[h.i].name}</span>
                  </button>
                ))}
              </div>
              <div className="absolute inset-x-0 bottom-1 flex flex-wrap items-center justify-center gap-2 px-2">
                <button type="button" className={ctl} aria-label={t.zoomOut} title={t.zoomOut} onClick={() => { setTour(false); api.current?.zoomBy(1.28); }}><ZoomOut size={18} aria-hidden="true" /></button>
                <button type="button" className={ctl} aria-label={t.zoomIn} title={t.zoomIn} onClick={() => { setTour(false); api.current?.zoomBy(0.78); }}><ZoomIn size={18} aria-hidden="true" /></button>
                <button type="button" className={ctl} onClick={() => { setTour(false); setSpot(null); api.current?.reset(); }}><RotateCcw size={18} aria-hidden="true" /><span className="hidden sm:inline">{t.reset}</span><span className="sr-only sm:hidden">{t.reset}</span></button>
                <button type="button" className={ctl} aria-pressed={exploded} onClick={() => setExploded(!exploded)}><Layers size={18} aria-hidden="true" /><span className="hidden sm:inline">{exploded ? t.assemble : t.explode}</span><span className="sr-only sm:hidden">{exploded ? t.assemble : t.explode}</span></button>
                <button type="button" className={`${ctl} ${tour ? '!bg-white !text-ducto' : ''}`} aria-pressed={tour} onClick={() => { if (tour) setTour(false); else { setSpot(null); setTour(true); } }}>
                  {tour ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                  <span>{tour ? t.stopTour : t.tour}</span>
                </button>
              </div>
            </div>
            <p className="mt-3 text-center text-sm text-slate-400">{t.hint}</p>
          </div>
        </div>
      </Wrap>
    </Fit>
  );
};
