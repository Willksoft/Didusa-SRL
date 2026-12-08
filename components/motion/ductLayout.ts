/** Where the duct network goes on the page: measured from the real sections so branches line up with their titles. */
export type Kind = 'duct' | 'water' | 'fire' | 'power';
export type Drop = { x: number; len: number; kind: Kind | 'port' };
export type Item = { top: number; runY: number; x2: number; tone: 'light' | 'dark'; kind: Kind; drops: Drop[] };
export type Layout = { w: number; h: number; railX: number; items: Item[]; tops: number[]; bundle: boolean; originY: number };

export const KINDS: Kind[] = ['duct', 'water', 'fire', 'power'];
export const FILL: Record<Kind, string> = { duct: '#00a8e8', water: '#3b82f6', fire: '#ff6b6b', power: '#f2b705' };
export const REACH = [0.52, 0.74, 0.62, 0.86];
export const BUNDLE = [{ dx: -13, c: FILL.water }, { dx: -19, c: FILL.fire }, { dx: -25, c: FILL.power }];

export const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

export function measureDucts(run: HTMLElement): Layout | null {
  const rr = run.getBoundingClientRect();
  const rail = run.querySelector<HTMLElement>('.duct-rail');
  if (!rail || rr.width === 0) return null;
  const railRect = rail.getBoundingClientRect();
  // The rail may be hidden once the 3D version takes over: its position is the same CSS variable either way
  const railX = railRect.width > 0 ? railRect.left + railRect.width / 2 - rr.left : parseFloat(getComputedStyle(run).getPropertyValue('--rail-x')) || 24;
  const secs = Array.from(run.querySelectorAll<HTMLElement>(':scope > section.fit'));
  const tops = secs.map((s) => s.getBoundingClientRect().top - rr.top);
  const items: Item[] = [];
  secs.filter((s) => !s.hasAttribute('data-carousel')).forEach((s) => {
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
  return { w: rr.width, h: rr.height, railX, items, tops, bundle: rr.width >= 1024, originY: rr.top + window.scrollY };
}
