<script context="module" lang="ts">
  import type { Tech } from './data';

  export const MARGIN = 40;
  export const ROW = 80;
  export const STUB = 64;
  export const GAP = 104;
  const R = 20;
  const PAD = 10;
  const SPACING = 80;

  export function rowsOf(items: Tech[], span: number): Tech[][] {
    return [items.slice(0, Math.max(1, Math.floor((span - 2 * R - 2 * PAD) / SPACING) + 1))];
  }

  export const heightOf = (rows: number, ends: 'both' | 'one') =>
    rows === 0 ? STUB : ends === 'both' && rows === 1 ? GAP : 2 * MARGIN + (rows - 1) * ROW;

  let instances = 0;
</script>

<script lang="ts">
  export let fromX: number;
  export let toX: number;
  export let width: number;
  export let height: number;
  export let rows: Tech[][];
  export let first = 0;
  export let top: 'collar' | 'fade' = 'collar';
  export let bottom: 'collar' | 'fade' = 'collar';
  export let rest: Tech[] = [];
  export let more: string;

  const DOT_GAP = 9;
  const COLLAR = 14;
  const REST = 36;
  const FADE = 40;
  const id = `print-pipe-${instances++}`;

  type Point = [number, number];
  type Seg = { a: Point; b: Point; len: number } | { c: Point; d1: Point; d2: Point; len: number };

  $: x1 = fromX * width;
  $: x2 = toX * width;
  $: startX = first % 2 ? x2 : x1;
  $: endX = (first + rows.length) % 2 ? x2 : x1;
  $: r = Math.min(R, Math.abs(x2 - x1) / 2, ROW / 2);
  $: lowest =
    top === 'collar' && bottom === 'collar'
      ? height / 2 + ((rows.length - 1) * ROW) / 2
      : bottom === 'fade'
        ? MARGIN + (rows.length - 1) * ROW
        : height - MARGIN;
  $: ys = rows.map((_, i) => lowest - i * ROW);
  $: points = [
    [startX, bottom === 'fade' ? height + 20 : height] as Point,
    ...ys.flatMap((y, i): Point[] => ((first + i) % 2 ? [[x2, y], [x1, y]] : [[x1, y], [x2, y]])),
    [endX, top === 'fade' ? -20 : 0] as Point,
  ];
  $: pipe = build(points, r);
  $: dots = Array.from({ length: Math.floor(pipe.len / DOT_GAP) }, (_, k) => pointAt(pipe.segs, k * DOT_GAP));
  $: pellets = rows.flatMap((list, i) => {
    const [from, to] = (first + i) % 2 ? [x2, x1] : [x1, x2];
    const dir = Math.sign(to - from);
    const run = Math.abs(to - from) - 2 * r;
    const start = r + (run - (list.length - 1) * SPACING) / 2;
    return list.map((tech, k) => ({ tech, k, x: from + dir * (start + k * SPACING), y: ys[i] }));
  });
  $: column = bottom === 'fade' && rows.length ? stack(rest, ys[0] + 48, height - FADE - 20) : [];
  $: count = rest.length - column.length;
  $: all = [...pellets, ...column];
  $: stops = [
    ...(top === 'fade' ? [[4 / height, 0], [Math.min(FADE, height - COLLAR - 12) / height, 1]] : [[0, 1]]),
    ...(bottom === 'fade' ? [[(height - FADE) / height, 1], [(height - 4) / height, 0]] : [[1, 1]]),
  ];

  function stack(list: Tech[], from: number, to: number) {
    const fit = Math.max(0, Math.floor((to - from) / SPACING) + 1);
    return list.slice(0, fit).map((tech, i) => ({ tech, x: startX, y: from + i * SPACING }));
  }

  function build(list: Point[], radius: number) {
    const unit = ([ax, ay]: Point, [bx, by]: Point): Point => {
      const l = Math.hypot(bx - ax, by - ay);
      return [(bx - ax) / l, (by - ay) / l];
    };
    const segs: Seg[] = [];
    let d = `M ${list[0][0]} ${list[0][1]}`;
    let from = list[0];
    for (let i = 1; i < list.length - 1; i++) {
      const p = list[i];
      const d1 = unit(list[i - 1], p);
      const d2 = unit(p, list[i + 1]);
      const s: Point = [p[0] - d1[0] * radius, p[1] - d1[1] * radius];
      const e: Point = [p[0] + d2[0] * radius, p[1] + d2[1] * radius];
      segs.push({ a: from, b: s, len: Math.hypot(s[0] - from[0], s[1] - from[1]) });
      segs.push({ c: [s[0] + d2[0] * radius, s[1] + d2[1] * radius], d1, d2, len: (Math.PI * radius) / 2 });
      d += ` L ${s[0]} ${s[1]} A ${radius} ${radius} 0 0 ${d1[0] * d2[1] - d1[1] * d2[0] > 0 ? 1 : 0} ${e[0]} ${e[1]}`;
      from = e;
    }
    const last = list[list.length - 1];
    segs.push({ a: from, b: last, len: Math.hypot(last[0] - from[0], last[1] - from[1]) });
    d += ` L ${last[0]} ${last[1]}`;
    return { d, segs, len: segs.reduce((sum, s) => sum + s.len, 0) };
  }

  function pointAt(segs: Seg[], at: number) {
    let s = at;
    for (const seg of segs) {
      if (s <= seg.len) {
        if ('a' in seg) {
          const u = seg.len ? s / seg.len : 0;
          return { x: seg.a[0] + (seg.b[0] - seg.a[0]) * u, y: seg.a[1] + (seg.b[1] - seg.a[1]) * u };
        }
        const t = (s / seg.len) * (Math.PI / 2);
        const rad = (seg.len * 2) / Math.PI;
        return {
          x: seg.c[0] - seg.d2[0] * rad * Math.cos(t) + seg.d1[0] * rad * Math.sin(t),
          y: seg.c[1] - seg.d2[1] * rad * Math.cos(t) + seg.d1[1] * rad * Math.sin(t),
        };
      }
      s -= seg.len;
    }
    return { x: endX, y: 0 };
  }
</script>

<div class="pipe" style="height: {height}px">
  <svg {width} {height} viewBox="0 0 {width} {height}" aria-hidden="true">
    <defs>
      <filter id="{id}-goo" filterUnits="userSpaceOnUse" x="0" y="0" {width} {height}>
        <feGaussianBlur stdDeviation="3" />
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 14 -6" />
      </filter>
      <linearGradient id="{id}-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={height}>
        {#each stops as [offset, on]}<stop {offset} stop-color={on ? '#fff' : '#000'} />{/each}
      </linearGradient>
      <mask id="{id}-fade" maskUnits="userSpaceOnUse" x="0" y="0" {width} {height}>
        <rect {width} {height} fill="url(#{id}-fill)" />
      </mask>
    </defs>
    <g mask="url(#{id}-fade)">
      <g class="wall" filter="url(#{id}-goo)">
        <path d={pipe.d} />
        {#each all as pl}<circle cx={pl.x} cy={pl.y} r="16" />{/each}
      </g>
      <g class="bore" filter="url(#{id}-goo)">
        <path d={pipe.d} />
        {#each all as pl}<circle cx={pl.x} cy={pl.y} r="13.5" />{/each}
      </g>
      {#each dots as dot}<circle class="flow" cx={dot.x} cy={dot.y} r="0.8" />{/each}
    </g>
    {#each all as pl}
      <g transform="translate({pl.x} {pl.y})">
        <circle class="pellet" r="10.5" />
        {#if pl.tech.icon}
          <svg color={pl.tech.icon.color} x="-6.5" y="-6.5" width="13" height="13" viewBox={pl.tech.icon.viewBox}>{@html pl.tech.icon.body}</svg>
        {:else}
          <text class="short">{pl.tech.short}</text>
        {/if}
      </g>
    {/each}
    {#if top === 'collar'}
      <rect class="flange" x={endX - REST / 2} y="-2" width={REST} height={COLLAR + 2} rx="1.5" />
    {/if}
    {#if bottom === 'collar'}
      <rect class="flange" x={startX - REST / 2} y={height - COLLAR} width={REST} height={COLLAR + 2} rx="1.5" />
    {/if}
  </svg>
  {#each pellets as pl}
    <div class="tip" class:below={pl.k % 2} style="left: {pl.x}px; top: {pl.k % 2 ? pl.y + 15 : pl.y - 15}px">{pl.tech.name}</div>
  {/each}
  {#each column as pl}
    <div class="tip side" class:left={startX < width / 2} style="left: {pl.x}px; top: {pl.y}px">{pl.tech.name}</div>
  {/each}
  {#if count > 0 && rows.length}
    <div class="more" class:left={startX < width / 2} style="left: {startX}px; top: {Math.min(height - 16, column.length ? column[column.length - 1].y + 40 : ys[0] + 28)}px">+ {count} {more}</div>
  {/if}
</div>

<style>
  .pipe {
    position: relative;
    break-inside: avoid;
  }
  svg {
    display: block;
    overflow: hidden;
  }
  .wall path,
  .bore path {
    fill: none;
    stroke-linejoin: round;
  }
  .wall path {
    stroke: var(--ink);
    stroke-width: 16;
  }
  .wall circle {
    fill: var(--ink);
  }
  .bore path {
    stroke: var(--bore);
    stroke-width: 11;
  }
  .bore circle {
    fill: var(--bore);
  }
  .flow {
    fill: var(--ink);
    opacity: 0.45;
  }
  .flange {
    fill: var(--paper);
    stroke: var(--ink);
    stroke-width: 1.5;
  }
  .pellet {
    fill: var(--pellet);
    stroke: var(--ink);
    stroke-width: 1.25;
  }
  .short {
    font: 600 7px/1 'IBM Plex Mono', monospace;
    fill: #1d3557;
    text-anchor: middle;
    dominant-baseline: central;
  }
  .tip {
    position: absolute;
    transform: translate(-50%, -100%);
    padding: 2px 7px;
    background: var(--ink);
    color: var(--paper);
    font: 500 11px/1.5 'IBM Plex Mono', monospace;
    white-space: nowrap;
    pointer-events: none;
  }
  .tip.below {
    transform: translate(-50%, 0);
  }
  .tip.side {
    transform: translate(19px, -50%);
  }
  .tip.side.left {
    transform: translate(calc(-100% - 19px), -50%);
  }
  .more {
    position: absolute;
    transform: translate(19px, -50%);
    padding: 2px 7px;
    background: var(--ink);
    color: var(--paper);
    font: 500 11px/1.5 'IBM Plex Mono', monospace;
    white-space: nowrap;
  }
  .more::before {
    content: '';
    position: absolute;
    top: 50%;
    right: 100%;
    margin-top: -5px;
    border: 5px solid transparent;
    border-right-color: var(--ink);
  }
  .more.left {
    transform: translate(calc(-100% - 19px), -50%);
  }
  .more.left::before {
    right: auto;
    left: 100%;
    border-right-color: transparent;
    border-left-color: var(--ink);
  }
</style>
