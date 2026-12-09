/**
 * Where the duct network goes on the page. Pipes only cross the empty band between two consecutive blocks
 * (the bottom padding of one plus the top padding of the next), so they never touch text.
 */
export type Kind = 'duct' | 'water' | 'fire' | 'power';
/** Main run types, each one drawn differently */
export type Style = 'rect' | 'spiral' | 'insul' | 'pair' | 'fire';
export type Item = {
  /** Center line of the pipe, relative to the page container */
  y: number;
  /** Diameter / height of the main run */
  thick: number;
  /** Free vertical space in that band */
  free: number;
  style: Style;
  /** Thin pipes that run beside the main one and stop partway */
  sec: { kind: Kind; reach: number }[];
  tone: 'light' | 'dark';
};
export type Layout = { w: number; h: number; railX: number; items: Item[]; tops: number[]; bundle: boolean; originY: number };

export const KINDS: Kind[] = ['duct', 'water', 'fire', 'power'];
export const STYLES: Style[] = ['rect', 'spiral', 'insul', 'pair', 'fire'];
export const FILL: Record<Kind, string> = { duct: '#00a8e8', water: '#3b82f6', fire: '#ff6b6b', power: '#f2b705' };
export const BUNDLE = [{ dx: -13, c: FILL.water }, { dx: -19, c: FILL.fire }, { dx: -25, c: FILL.power }];
const SEC_KINDS: Kind[] = ['water', 'power', 'fire'];
const SEC_REACH = [0.58, 0.8, 0.68, 0.9];

export const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
const px = (s: string) => parseFloat(s) || 0;

export function measureDucts(run: HTMLElement): Layout | null {
  const rr = run.getBoundingClientRect();
  const rail = run.querySelector<HTMLElement>('.duct-rail');
  if (!rail || rr.width === 0) return null;
  const railRect = rail.getBoundingClientRect();
  // The rail may be hidden once the 3D version takes over: its position is the same CSS variable either way
  const railX = railRect.width > 0 ? railRect.left + railRect.width / 2 - rr.left : parseFloat(getComputedStyle(run).getPropertyValue('--rail-x')) || 24;

  const blocks = Array.from(run.children)
    .filter((c): c is HTMLElement => c instanceof HTMLElement && !c.matches('.duct-rail, .duct-3d, script, style'))
    .map((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return { el, top: r.top - rr.top, bottom: r.bottom - rr.top, h: r.height, pt: px(cs.paddingTop) + px(cs.borderTopWidth), pb: px(cs.paddingBottom) + px(cs.borderBottomWidth) };
    })
    .filter((b) => b.h > 0);

  const tops = blocks.filter((b) => b.el.matches('section.fit')).map((b) => b.top);
  const small = rr.width < 640;
  const items: Item[] = [];
  for (let i = 1; i < blocks.length; i++) {
    const a = blocks[i - 1];
    const b = blocks[i];
    if (a.h < 40 || b.h < 40) continue;
    const free = a.pb + b.pt;
    if (free < 96) continue; // not enough empty room: no pipe here, so nothing can touch the text
    const k = items.length;
    const thick = small ? clamp(free * 0.26, 22, 32) : clamp(free * 0.3, 26, 46);
    const y = (a.bottom + b.top) / 2 + (b.pt - a.pb) / 2;
    const nSec = small ? 0 : free >= 210 ? 2 : free >= 150 ? 1 : 0;
    const sec = Array.from({ length: nSec }, (_, j) => ({ kind: SEC_KINDS[(k + j) % SEC_KINDS.length], reach: SEC_REACH[(k * 2 + j) % SEC_REACH.length] }));
    items.push({ y, thick, free, style: STYLES[k % STYLES.length], sec, tone: b.el.dataset.tone === 'dark' ? 'dark' : 'light' });
  }
  return { w: rr.width, h: rr.height, railX, items, tops, bundle: rr.width >= 1024, originY: rr.top + window.scrollY };
}
