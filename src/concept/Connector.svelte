<script context="module" lang="ts">
  let instances = 0;
</script>

<script lang="ts">
  import { onMount } from 'svelte';
  import type { Tech } from './data';

  export let fromX: number;
  export let toX: number;
  export let items: Tech[] = [];
  export let still = false;

  const H = 104;
  const R = 20;
  const SPACING = 80;
  const SPEED = 26;
  const EDGE = 36;
  const COLLAR = 14;
  const ZONE_P = 84;
  const ZONE_V = 28;
  const PIPE = 16;
  const BUBBLE = 16;
  const REST = 36;
  const MAX = 50;
  const GROW = 1.5;
  const DOT_GAP = 9;
  const DOT_SPEED = 10;
  const goo = `goo-${instances++}`;

  type Geo = { x1: number; x2: number; ym: number; dir: number; r: number; segs: number[] };

  let measured = 0;
  let time = 0;
  let drift = 0;
  let hovered: string | null = null;

  $: W = measured;
  $: geo = geometry(fromX * W, toX * W);
  $: len = geo.segs.reduce((a, b) => a + b, 0);
  $: d = pathOf(geo);
  $: virtual = len + 2 * EDGE - 2 * (ZONE_P - ZONE_V);
  $: loop = Math.ceil(virtual / SPACING) * SPACING;
  $: qIn = qAt(COLLAR / 2, len, virtual);
  $: qOut = qAt(len, len, virtual);
  $: slots = still ? [] : slotsAt(time, items.length, loop, -qOut);
  $: positions = still
    ? fixed(len, items.length)
    : slots.filter(({ q }) => q <= virtual).map(({ key, i, q }) => ({ key, i, p: eased(q, len, virtual) }));
  $: pellets = positions.map(({ key, i, p }) => ({ key, p, tech: items[i], ...pointAt(geo, len, p) }));
  $: tip = pellets.find((pl) => pl.key === hovered);
  $: inflow = collar(slots, qIn, loop, pulse);
  $: outflow = collar(slots, qOut, loop, suck);
  $: inW = width(inflow);
  $: surge = slots.reduce((m, { q }) => (q <= virtual ? Math.max(m, rate(q, virtual) - 1) : m), 0);
  $: dots = flowDots(drift, geo, len);
  $: outW = width(outflow);

  function geometry(x1: number, x2: number): Geo {
    const ym = H / 2;
    const r = Math.min(R, Math.abs(x2 - x1) / 2);
    const arc = (Math.PI * r) / 2;
    return { x1, x2, ym, r, dir: x2 >= x1 ? 1 : -1, segs: [H - ym - r, arc, Math.abs(x2 - x1) - 2 * r, arc, ym - r] };
  }

  function pathOf({ x1, x2, ym, dir, r }: Geo) {
    const s1 = dir > 0 ? 1 : 0;
    const s2 = dir > 0 ? 0 : 1;
    return `M ${x1} ${H} V ${ym + r} A ${r} ${r} 0 0 ${s1} ${x1 + dir * r} ${ym} H ${x2 - dir * r} A ${r} ${r} 0 0 ${s2} ${x2} ${ym - r} V 0`;
  }

  function pointAt({ x1, x2, ym, dir, r, segs }: Geo, total: number, p: number) {
    if (p <= 0) return { x: x1, y: H - p };
    if (p >= total) return { x: x2, y: total - p };
    let s = p;
    if (s <= segs[0]) return { x: x1, y: H - s };
    s -= segs[0];
    if (s <= segs[1]) {
      const a = dir > 0 ? Math.PI + (s / segs[1]) * (Math.PI / 2) : -(s / segs[1]) * (Math.PI / 2);
      return { x: x1 + dir * r + r * Math.cos(a), y: ym + r + r * Math.sin(a) };
    }
    s -= segs[1];
    if (s <= segs[2]) return { x: x1 + dir * (r + s), y: ym };
    s -= segs[2];
    if (s <= segs[3]) {
      const a = dir > 0 ? Math.PI / 2 - (s / segs[3]) * (Math.PI / 2) : Math.PI / 2 + (s / segs[3]) * (Math.PI / 2);
      return { x: x2 - dir * r + r * Math.cos(a), y: ym - r + r * Math.sin(a) };
    }
    return { x: x2, y: ym - r - (s - segs[3]) };
  }

  const smooth = (a: number, b: number, x: number) => {
    const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return u * u * (3 - 2 * u);
  };
  const pulse = (t: number) =>
    t < 0
      ? Math.exp(-((t / 0.05) ** 2)) - smooth(-0.55, -0.07, t) * (1 - smooth(-0.07, -0.02, t))
      : wobble(t);

  const width = (f: number) => REST + (f < 0 ? Math.max(-1, f) * (REST - PIPE) : Math.min(1, f) * (MAX - REST));

  const wobble = (t: number) => Math.cos((2 * Math.PI * t) / 0.2) * Math.exp(-t / 0.12);
  const suck = (t: number) => (t < 0 ? smooth(-0.7, 0, t) ** 2 : wobble(t));

  function collar(at: { q: number }[], qc: number, period: number, shape: (t: number) => number) {
    return at.reduce((sum, { q }) => {
      let ahead = (((qc - q) % period) + period) % period;
      if (ahead > period / 2) ahead -= period;
      return sum + shape(-ahead / SPEED);
    }, 0);
  }

  function qAt(p: number, total: number, span: number) {
    let lo = 0;
    let hi = span;
    for (let n = 0; n < 30; n++) {
      const mid = (lo + hi) / 2;
      if (eased(mid, total, span) < p) lo = mid;
      else hi = mid;
    }
    return lo;
  }

  function fixed(total: number, n: number) {
    const count = Math.min(n, Math.floor(total / SPACING));
    const start = (total - (count - 1) * SPACING) / 2;
    return Array.from({ length: count }, (_, i) => ({ key: String(i), i, p: start + i * SPACING }));
  }

  function eased(q: number, total: number, span: number) {
    const start = -EDGE;
    const end = total + EDGE;
    if (q < ZONE_V) {
      const u = q / ZONE_V;
      return start + ZONE_V * u + (ZONE_P - ZONE_V) * (1 - (1 - u) ** 2);
    }
    if (q > span - ZONE_V) {
      const u = (q - span + ZONE_V) / ZONE_V;
      return end - ZONE_P + ZONE_V * u + (ZONE_P - ZONE_V) * u ** 2;
    }
    return start + ZONE_P + q - ZONE_V;
  }

  function rate(q: number, span: number) {
    const boost = (2 * (ZONE_P - ZONE_V)) / ZONE_V;
    if (q < ZONE_V) return 1 + boost * (1 - q / ZONE_V);
    if (q > span - ZONE_V) return 1 + boost * ((q - span + ZONE_V) / ZONE_V);
    return 1;
  }

  function flowDots(at: number, g: Geo, total: number) {
    const period = Math.ceil(total / DOT_GAP) * DOT_GAP;
    return Array.from({ length: period / DOT_GAP }, (_, k) => (at + k * DOT_GAP) % period)
      .filter((p) => p <= total)
      .map((p) => pointAt(g, total, p));
  }

  function slotsAt(seconds: number, n: number, period: number, offset: number) {
    if (!n) return [];
    const count = period / SPACING;
    return Array.from({ length: count }, (_, k) => {
      const run = seconds * SPEED + k * SPACING + offset;
      const lap = Math.floor(run / period);
      return { key: `${k}-${lap}`, i: (((lap * count - k) % n) + n) % n, q: run - lap * period };
    });
  }

  onMount(() => {
    let raf = 0;
    let last = 0;
    let lag = 0;
    const tick = (now: number) => {
      if (!still && !hovered) {
        const dt = last ? (now - last) / 1000 : 0;
        lag += (surge - lag) * (1 - Math.exp(-dt / 0.35));
        drift += dt * DOT_SPEED * (1 + lag);
        time += dt;
      }
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  });
</script>

<div class="gap" style="height: {H}px" bind:clientWidth={measured}>
  {#if W > 0}
    <svg width={W} height={H} viewBox="0 0 {W} {H}" aria-hidden="true">
      <defs>
        <filter id={goo} x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="3" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 14 -6" />
        </filter>
        <clipPath id="{goo}-clip">
          <rect y={COLLAR} width={W} height={H - 2 * COLLAR} />
          <rect x={geo.x1 - inW / 2} y={H - COLLAR} width={inW} height={COLLAR} />
          <rect x={geo.x2 - outW / 2} width={outW} height={COLLAR} />
        </clipPath>
      </defs>
      <g clip-path="url(#{goo}-clip)">
      <g class="wall" filter="url(#{goo})">
        <path {d} />
        {#each pellets as pl}<circle cx={pl.x} cy={pl.y} r={pl.key === hovered ? BUBBLE * GROW : BUBBLE} />{/each}
      </g>
      <g class="bore" filter="url(#{goo})">
        <path {d} />
        {#each pellets as pl}<circle cx={pl.x} cy={pl.y} r={pl.key === hovered ? 13.5 * GROW : 13.5} />{/each}
      </g>
      {#each dots as dot}<circle class="flow" cx={dot.x} cy={dot.y} r="0.8" />{/each}
      {#each pellets as pl (pl.key)}
        <g
          transform="translate({pl.x} {pl.y})"
          role="img"
          aria-label={pl.tech.name}
          on:mouseenter={() => {
            if (pl.p >= ZONE_P - EDGE && pl.p <= len + EDGE - ZONE_P) hovered = pl.key;
          }}
          on:mouseleave={() => (hovered = null)}
        >
          <g class="grow" class:big={pl.key === hovered}>
            <circle class="pellet" r="10.5" />
            {#if pl.tech.icon}
              <svg color={pl.tech.icon.color} x="-6.5" y="-6.5" width="13" height="13" viewBox={pl.tech.icon.viewBox}>{@html pl.tech.icon.body}</svg>
            {:else}
              <text class="short">{pl.tech.short}</text>
            {/if}
          </g>
        </g>
      {/each}
      </g>
      <rect class="flange" x={geo.x1 - inW / 2} y={H - COLLAR} width={inW} height={COLLAR + 2} rx="1.5" />
      <rect class="flange" x={geo.x2 - outW / 2} y="-2" width={outW} height={COLLAR + 2} rx="1.5" />
    </svg>
  {/if}
  {#if tip}
    <div class="tip" style="left: {tip.x}px; top: {tip.y - 10.5 * GROW - 6}px">{tip.tech.name}</div>
  {/if}
</div>

<style>
  .gap {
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
  .wall circle,
  .bore circle {
    transition: r 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .grow {
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .grow.big {
    transform: scale(1.5);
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
</style>
