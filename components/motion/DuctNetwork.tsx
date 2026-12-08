'use client';
import React, { useEffect, useRef, useState } from 'react';

/**
 * Red de ductos de toda la página: desde el ducto lateral salen ramales que cruzan cada sección y bajan hasta su título.
 * Se dibujan solos a medida que se hace scroll. Es decoración: sin JavaScript o con "reducir movimiento" queda todo dibujado o no estorba.
 */
type Kind = 'duct' | 'water' | 'fire' | 'power';
type Drop = { x: number; len: number; kind: Kind | 'port' };
type Item = { top: number; runY: number; x2: number; tone: 'light' | 'dark'; kind: Kind; drops: Drop[] };
type Layout = { w: number; h: number; railX: number; items: Item[]; bundle: boolean };

const KINDS: Kind[] = ['duct', 'water', 'fire', 'power'];
const FILL: Record<Kind, string> = { duct: '#00a8e8', water: '#3b82f6', fire: '#ff6b6b', power: '#f2b705' };
const REACH = [0.52, 0.74, 0.62, 0.86];
const BUNDLE = [{ dx: -13, c: FILL.water }, { dx: -19, c: FILL.fire }, { dx: -25, c: FILL.power }];

const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

/** Pieza que remata un ramal, apuntando hacia abajo desde (x, y) */
const Terminal = ({ kind, x, y, line, paper }: { kind: Kind | 'port'; x: number; y: number; line: string; paper: string }) => {
  const f = kind === 'port' ? FILL.duct : FILL[kind];
  const sw = 1.5;
  switch (kind) {
    case 'duct': // difusor de techo
      return (
        <g>
          <rect x={x - 13} y={y} width={26} height={5} fill={f} stroke={line} strokeWidth={sw} />
          <rect x={x - 8} y={y + 5} width={16} height={4} fill={paper} stroke={line} strokeWidth={sw} />
        </g>
      );
    case 'water': // válvula con volante
      return (
        <g>
          <rect x={x - 7} y={y} width={14} height={14} rx={3} fill={f} stroke={line} strokeWidth={sw} />
          <line x1={x - 12} y1={y + 7} x2={x + 12} y2={y + 7} stroke={line} strokeWidth={sw + 1} strokeLinecap="round" />
        </g>
      );
    case 'fire': // rociador
      return (
        <g>
          <circle cx={x} cy={y + 5} r={5} fill={f} stroke={line} strokeWidth={sw} />
          <line x1={x - 10} y1={y + 12} x2={x + 10} y2={y + 12} stroke={line} strokeWidth={sw + 1} strokeLinecap="round" />
        </g>
      );
    case 'power': // caja de paso
      return (
        <g>
          <rect x={x - 9} y={y} width={18} height={14} fill={f} stroke={line} strokeWidth={sw} />
          <circle cx={x - 5} cy={y + 4} r={1.3} fill={line} />
          <circle cx={x + 5} cy={y + 10} r={1.3} fill={line} />
        </g>
      );
    default: // punto de conexión con el título
      return (
        <g>
          <circle cx={x} cy={y + 4} r={6} fill={paper} stroke={line} strokeWidth={sw} />
          <circle cx={x} cy={y + 4} r={2.2} fill={f} />
        </g>
      );
  }
};

export const DuctNetwork = () => {
  const host = useRef<SVGSVGElement>(null);
  const [lay, setLay] = useState<Layout | null>(null);
  const clips = useRef<(SVGRectElement | null)[]>([]);
  const bundleClip = useRef<SVGRectElement | null>(null);
  const geo = useRef({ originY: 0, items: [] as Item[], h: 0 });

  useEffect(() => {
    const svg = host.current;
    const run = svg?.parentElement;
    if (!svg || !run) return;
    let raf = 0;

    const measure = () => {
      const rr = run.getBoundingClientRect();
      const rail = run.querySelector<HTMLElement>('.duct-rail');
      if (!rail || rr.width === 0) return;
      const railRect = rail.getBoundingClientRect();
      const railX = railRect.left + railRect.width / 2 - rr.left;
      const secs = Array.from(run.querySelectorAll<HTMLElement>(':scope > section.fit')).filter((s) => !s.hasAttribute('data-carousel'));
      const items: Item[] = [];
      secs.forEach((s) => {
        const heading = Array.from(s.querySelectorAll<HTMLElement>('h1, h2')).find((h) => h.getBoundingClientRect().height > 16); // skips screen-reader-only titles
        if (!heading) return;
        const sr = s.getBoundingClientRect();
        const hr = heading.getBoundingClientRect();
        const headTop = hr.top - sr.top;
        if (headTop < 40) return; // no room above the title for a pipe
        const k = items.length;
        const top = sr.top - rr.top;
        const runY = top + clamp(headTop * 0.38, 14, 34);
        const headLeft = hr.left - rr.left;
        const x2 = clamp(railX + (rr.width - railX) * REACH[k % REACH.length], headLeft + 160, rr.width - 28);
        const drops: Drop[] = [];
        const len = clamp(headTop - (runY - top) - 12, 14, 90);
        const kind = KINDS[k % KINDS.length];
        if (headLeft + 18 < x2 - 60) drops.push({ x: headLeft + 18, len, kind: 'port' });
        drops.push({ x: x2, len, kind });
        items.push({ top, runY, x2, tone: s.dataset.tone === 'dark' ? 'dark' : 'light', kind, drops });
      });
      geo.current = { originY: rr.top + window.scrollY, items, h: rr.height };
      setLay({ w: rr.width, h: rr.height, railX, items, bundle: rr.width >= 1024 });
    };
    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };

    measure();
    const ro = new ResizeObserver(schedule);
    ro.observe(run);
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    document.fonts?.ready.then(schedule).catch(() => {});
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('resize', schedule); window.removeEventListener('load', schedule); };
  }, []);

  // Drawing follows the scroll: each branch grows from the side duct as its section rises into view
  useEffect(() => {
    if (!lay) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;
    const paint = () => {
      ticking = false;
      const { originY, items, h } = geo.current;
      const vh = window.innerHeight;
      const y = window.scrollY;
      items.forEach((it, i) => {
        const el = clips.current[i];
        if (!el) return;
        const topView = originY + it.top - y;
        const p = reduced ? 1 : clamp((vh * 0.9 - topView) / (vh * 0.42), 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.setAttribute('width', String(p === 0 ? 0 : lay.railX - 12 + eased * (it.x2 - lay.railX + 40)));
      });
      if (bundleClip.current) {
        const max = document.documentElement.scrollHeight - vh;
        const prog = max > 0 ? clamp(y / max, 0, 1) : 1;
        const front = reduced ? h : vh * 0.65 + prog * Math.max(0, h - vh * 0.65);
        bundleClip.current.setAttribute('height', String(front));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [lay]);

  return (
    <svg ref={host} className="duct-net" aria-hidden="true" focusable="false" width={lay?.w ?? 0} height={lay?.h ?? 0} viewBox={`0 0 ${lay?.w ?? 0} ${lay?.h ?? 0}`}>
      {lay && (
        <>
          <defs>
            <clipPath id="duct-net-bundle"><rect ref={bundleClip} x={0} y={0} width={lay.w} height={0} /></clipPath>
            {lay.items.map((it, i) => (
              <clipPath id={`duct-net-${i}`} key={i}><rect ref={(r) => { clips.current[i] = r; }} x={0} y={it.runY - 40} width={0} height={it.drops[0] ? it.drops[0].len + 100 : 80} /></clipPath>
            ))}
          </defs>

          {lay.bundle && (
            <g clipPath="url(#duct-net-bundle)">
              {BUNDLE.map((b) => (
                <g key={b.dx}>
                  <line x1={lay.railX + b.dx} y1={0} x2={lay.railX + b.dx} y2={lay.h} stroke={b.c} strokeWidth={3} />
                  <line x1={lay.railX + b.dx} y1={0} x2={lay.railX + b.dx} y2={lay.h} stroke={b.c} strokeWidth={7} strokeDasharray="3 157" />
                </g>
              ))}
            </g>
          )}

          {lay.items.map((it, i) => {
            const line = it.tone === 'dark' ? '#cfd9e1' : '#0a3560';
            const paper = it.tone === 'dark' ? '#0a3560' : '#ffffff';
            const f = FILL[it.kind];
            const x1 = lay.railX;
            const ticks: number[] = [];
            for (let x = x1 + 110; x < it.x2 - 40; x += 150) ticks.push(x);
            return (
              <g key={i} clipPath={`url(#duct-net-${i})`}>
                {/* Drops first, so the run overlaps their top */}
                {it.drops.map((d, j) => (
                  <g key={j}>
                    <rect x={d.x - 4} y={it.runY} width={8} height={d.len} fill={f} stroke={line} strokeWidth={1.5} />
                    <rect x={d.x - 8} y={it.runY + d.len - 4} width={16} height={4} fill={paper} stroke={line} strokeWidth={1.5} />
                    <Terminal kind={d.kind} x={d.x} y={it.runY + d.len} line={line} paper={paper} />
                  </g>
                ))}
                {/* Run from the side duct */}
                <rect x={x1} y={it.runY - 5} width={it.x2 - x1 + 5} height={10} fill={f} stroke={line} strokeWidth={1.5} />
                <line x1={x1 + 8} y1={it.runY} x2={it.x2} y2={it.runY} stroke="#fff" strokeOpacity={0.7} strokeWidth={1.5} strokeDasharray="5 19" className="duct-flow" />
                {ticks.map((x) => <rect key={x} x={x - 2} y={it.runY - 8} width={5} height={16} fill={paper} stroke={line} strokeWidth={1.5} />)}
                {/* Collar where the branch taps the side duct */}
                <rect x={x1 - 10} y={it.runY - 10} width={20} height={20} fill={paper} stroke={line} strokeWidth={1.5} />
                <rect x={x1 - 5} y={it.runY - 5} width={10} height={10} fill={f} />
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
};
