'use client';
import React, { useEffect, useRef, useState } from 'react';
import { BUNDLE, FILL, clamp, measureDucts, type Item, type Layout, type Style } from './ductLayout';

/**
 * Flat version of the duct network, used while the 3D one loads or when WebGL is missing. Pipes cross the empty band
 * between sections from the side duct to the right edge and draw themselves as you scroll.
 * It is decoration: without JavaScript or with "reduce motion" it is simply fully drawn or absent.
 */
const BODY: Record<Style, string> = { rect: '#c6d1d9', spiral: '#c6d1d9', insul: '#e8eff4', pair: '#3b82f6', fire: '#e0443e' };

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
      const l = measureDucts(run);
      if (!l) return;
      geo.current = { originY: l.originY, items: l.items, h: l.h };
      setLay(l);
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

  // Drawing follows the scroll: each crossing grows from the side duct as its band rises into view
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
        const p = reduced ? 1 : clamp((vh * 0.94 - (originY + it.y - y)) / (vh * 0.5), 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.setAttribute('width', String(p === 0 ? 0 : lay.railX - 14 + eased * (lay.w - lay.railX + 70)));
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
              <clipPath id={`duct-net-${i}`} key={i}><rect ref={(r) => { clips.current[i] = r; }} x={0} y={it.y - it.thick - 40} width={0} height={it.thick * 2 + 80} /></clipPath>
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
            const x1 = lay.railX;
            const w = lay.w - x1;
            const t = it.thick;
            const line = '#0a3560';
            const body = BODY[it.style];
            const ticks: number[] = [];
            for (let x = x1 + 90; x < lay.w; x += it.style === 'rect' ? 150 : 230) ticks.push(x);
            return (
              <g key={i} clipPath={`url(#duct-net-${i})`}>
                {it.sec.map((s, j) => {
                  const sy = it.y + (j === 0 ? -1 : 1) * (t / 2 + 14);
                  return <line key={j} x1={x1} y1={sy} x2={x1 + (lay.w - x1) * s.reach} y2={sy} stroke={FILL[s.kind]} strokeWidth={9} strokeLinecap="round" />;
                })}
                <rect x={x1} y={it.y - t / 2} width={w} height={t} rx={it.style === 'rect' ? 2 : t / 2} fill={body} stroke={line} strokeWidth={1.5} />
                {it.style === 'pair' && <rect x={x1} y={it.y - t / 2 - 0.75} width={w} height={t * 0.34} rx={t * 0.17} fill="#e0443e" stroke={line} strokeWidth={1.5} />}
                <line x1={x1 + 8} y1={it.y} x2={lay.w} y2={it.y} stroke="#fff" strokeOpacity={0.7} strokeWidth={1.5} strokeDasharray="5 19" className="duct-flow" />
                {ticks.map((x) => <rect key={x} x={x - 3} y={it.y - t / 2 - 4} width={6} height={t + 8} fill="#fff" stroke={line} strokeWidth={1.5} />)}
                <rect x={x1 - 11} y={it.y - t / 2 - 5} width={22} height={t + 10} rx={2} fill="#fff" stroke={line} strokeWidth={1.5} />
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
};
