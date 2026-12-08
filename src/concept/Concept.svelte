<script lang="ts">
  import { onMount, tick } from 'svelte';
  import Connector from './Connector.svelte';
  import PrintPipe, { MARGIN, ROW, rowsOf, heightOf } from './PrintPipe.svelte';
  import { local, profile, stages, ui, type Lang, type Tech } from './data';

  const PRINT_WIDTH = 700;
  const PAGE = (273 * 96) / 25.4;
  const MIN_SPLIT = 60;

  type Piece = { rows: Tech[][]; first: number; top: 'collar' | 'fade'; bottom: 'collar' | 'fade'; height: number; newPage: boolean; rest: Tech[] };

  let printing = false;
  const LANGS: Lang[] = ['en', 'nl'];
  const LOCALES: Record<Lang, string> = { en: 'en-GB', nl: 'nl-NL' };
  let lang: Lang = initialLang();

  function initialLang(): Lang {
    const asked = new URLSearchParams(location.search).get('lang') ?? document.documentElement.dataset.lang;
    if (asked === 'nl' || asked === 'en') return asked;
    return navigator.language.startsWith('nl') ? 'nl' : 'en';
  }

  function setLang(next: Lang) {
    lang = next;
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(null, '', url);
  }

  $: document.documentElement.lang = LOCALES[lang];
  const letter = local?.letters[new URLSearchParams(location.search).get('letter') ?? document.documentElement.dataset.letter ?? ''];
  let reduced = false;
  let header: HTMLElement;
  let cards: HTMLElement[] = [];
  let pieces: Piece[][] = [];

  async function paper(on: boolean) {
    document.documentElement.classList.toggle('paper', on);
    printing = on;
    pieces = [];
    if (!on) return;
    await tick();
    let y = header.offsetHeight;
    pieces = stages.map((stage, j) => {
      const rows = rowsOf(stage.tech, Math.abs(anchor(j) - anchor(j + 1)) * PRINT_WIDTH);
      const m = rows.length;
      const rest = stage.tech.slice(rows.flat().length);
      const whole = heightOf(m, 'both');
      const card = cards[j].offsetHeight;
      const end = (Math.floor(y / PAGE) + 1) * PAGE;
      const left = Math.floor(end - y) - 4;
      if (whole + card <= left || left < MIN_SPLIT) {
        const newPage = whole + card > left;
        y = (newPage ? end : y) + whole + card;
        return [{ rows, first: 0, top: 'collar', bottom: 'collar', height: whole, newPage, rest }];
      }
      const above = Math.max(0, Math.min(m, Math.floor((left - 2 * MARGIN) / ROW) + 1));
      const below = heightOf(m - above, 'one');
      y = end + below + card;
      return [
        { rows: rows.slice(m - above), first: m - above, top: 'collar', bottom: 'fade', height: left, newPage: false, rest },
        { rows: rows.slice(0, m - above), first: 0, top: 'fade', bottom: 'collar', height: below, newPage: true, rest },
      ];
    });
  }

  const anchor = (pos: number) => (pos % 2 === 0 ? 0.78 : 0.22);
  const pad = (n: number) => String(n).padStart(2, '0');

  onMount(() => {
    const print = matchMedia('print');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const onPrint = () => paper(print.matches);
    const before = () => paper(true);
    const after = () => paper(print.matches);
    const onMotion = () => (reduced = motion.matches);
    onMotion();
    print.addEventListener('change', onPrint);
    motion.addEventListener('change', onMotion);
    addEventListener('beforeprint', before);
    addEventListener('afterprint', after);
    return () => {
      print.removeEventListener('change', onPrint);
      motion.removeEventListener('change', onMotion);
      removeEventListener('beforeprint', before);
      removeEventListener('afterprint', after);
    };
  });
</script>

<main>
  {#if local && letter}
    <article class="card letter">
      <div class="head">
        <span>INPUT</span>
        <span>MOTIVATIEBRIEF</span>
      </div>
      <div class="address">
        <p>
          <strong>{profile.name}</strong><br />
          {#each local.contact.address as line}{line}<br />{/each}
          <a href="tel:{local.contact.phone.replaceAll(' ', '')}">{local.contact.phone}</a><br />
          <a href="mailto:{local.contact.email}">{local.contact.email}</a><br />
          <a href="https://www.marino.cv">https://www.marino.cv</a>
        </p>
        <p>
          {#each local.recipient as line, i}{#if i}<br />{/if}{line}{/each}
        </p>
      </div>
      <p class="subject"><span>{local.date}</span><span>Betreft: sollicitatie {letter.role}</span></p>
      <p>{local.salutation}</p>
      {#each letter.paragraphs as paragraph}<p>{paragraph}</p>{/each}
      <p class="sign">Met vriendelijke groet,<br /><br /><strong>{profile.name}</strong></p>
      <div class="strip">
        <span>DWG CV-PLAT-01</span>
        <span>VACATURE {letter.vacancy}</span>
        <span>BIJLAGE: CURRICULUM VITAE</span>
      </div>
    </article>
  {/if}
  <header bind:this={header} class="card title-block">
    <div class="head">
      <span>OUTPUT</span>
      <span>
        CURRICULUM VITAE
        <span class="lang">
          {#each LANGS as code}
            <button class:active={lang === code} aria-pressed={lang === code} on:click={() => setLang(code)}>{LOCALES[code]}</button>
          {/each}
          <button class="print" aria-label={ui.print[lang]} title={ui.print[lang]} on:click={() => print()}>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z" />
            </svg>
          </button>
        </span>
      </span>
    </div>
    <h1>{profile.name}</h1>
    <p class="role">{profile.title[lang]}</p>
    <p class="where">
      {profile.location[lang]}{#if local}{' · '}<a href="mailto:{local.contact.email}">{local.contact.email}</a> · <a href="tel:{local.contact.phone.replaceAll(' ', '')}">{local.contact.phone}</a> · <a href="https://www.marino.cv">https://www.marino.cv</a>{/if}
    </p>
    <p class="summary">{profile.summary[lang]}</p>
    <dl class="toolchain">
      {#each profile.toolchain as row}
        <dt>{row.group[lang]}</dt>
        <dd>{row.items}</dd>
      {/each}
    </dl>
    <div class="strip">
      <span>DWG CV-PLAT-01</span>
      <span>REV 2026.11</span>
      <span>{ui.flow[lang]}</span>
    </div>
  </header>

  {#each stages as stage, j}
    {#if printing}
      {#each pieces[j] ?? [] as piece}
        <div class:next-page={piece.newPage}>
          <PrintPipe
            fromX={anchor(j + 1)}
            toX={anchor(j)}
            width={PRINT_WIDTH}
            rows={piece.rows}
            first={piece.first}
            top={piece.top}
            bottom={piece.bottom}
            height={piece.height}
            rest={piece.rest}
            more={ui.more[lang]}
          />
        </div>
      {/each}
    {:else}
      <Connector fromX={anchor(j + 1)} toX={anchor(j)} items={stage.tech} still={reduced} />
    {/if}
    <article bind:this={cards[j]} class="card" class:left={anchor(j + 1) < 0.5} class:right={anchor(j + 1) > 0.5}>
      <div class="head">
        <span>{ui.stage[lang]} {pad(stages.length - j)}</span>
        <span>{stage.location[lang]}</span>
      </div>
      <h2>{stage.org}</h2>
      {#each stage.roles as role}
        <section class="position">
          <p class="role-line"><span class="title">{role.title[lang]}</span><span class="period">{role.period[lang]}</span></p>
          <ul>
            {#each role.bullets as bullet}<li>{bullet[lang]}</li>{/each}
          </ul>
        </section>
      {/each}
      {#if stage.skills.length}
        <p class="chips">
          {#each stage.skills as skill}<span>{skill[lang]}</span>{/each}
        </p>
      {/if}
    </article>
  {/each}

</main>

<style>
  :global(:root) {
    --paper: #f5f3ec;
    --grid: rgba(29, 53, 87, 0.07);
    --ink: #1d3557;
    --ink-soft: #5d6d82;
    --bore: #dfe8f2;
    --pellet: #ffffff;
    --accent: #d9661f;
  }
  @media (prefers-color-scheme: dark) {
    :global(:root) {
      --paper: #0e1d31;
      --grid: rgba(160, 190, 230, 0.08);
      --ink: #c9dcf2;
      --ink-soft: #8ea3bd;
      --bore: #17314f;
      --pellet: #f4f6fa;
      --accent: #f2a65a;
    }
  }
  :global(body) {
    margin: 0;
    color: var(--ink);
    background-color: var(--paper);
    background-image: linear-gradient(var(--grid) 1px, transparent 1px),
      linear-gradient(90deg, var(--grid) 1px, transparent 1px);
    background-size: 24px 24px;
    font: 400 15px/1.5 'IBM Plex Sans', system-ui, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  main {
    max-width: 820px;
    margin: 0 auto;
    padding: 32px 16px 48px;
  }

  .card {
    position: relative;
    background: var(--paper);
    border: 1.5px solid var(--ink);
    padding: 0 18px 16px;
    break-inside: avoid;
  }
  .card.left {
    margin-right: 12%;
  }
  .card.right {
    margin-left: 12%;
  }

  .head {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin: 0 -18px 12px;
    padding: 5px 18px;
    border-bottom: 1px solid var(--ink);
    font: 500 10.5px/1.4 'IBM Plex Mono', monospace;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }
  .head > span:first-child {
    color: var(--accent);
  }
  .lang {
    margin-left: 10px;
  }
  .lang button {
    padding: 0 5px;
    border: 1px solid var(--ink-soft);
    background: none;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    color: var(--ink-soft);
    cursor: pointer;
  }
  .lang button + button {
    border-left: 0;
  }
  .lang button {
    vertical-align: middle;
    line-height: 18px;
    text-transform: none;
    letter-spacing: 0.04em;
  }
  .lang .print {
    margin-left: 6px;
    border-left: 1px solid var(--ink-soft);
  }
  .lang svg {
    display: block;
    margin: 2px 0;
  }
  .lang button.active {
    background: var(--ink);
    border-color: var(--ink);
    color: var(--paper);
  }
  :global(html.paper) .lang {
    display: none;
  }

  h1,
  h2 {
    margin: 0;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  h1 {
    font-size: 34px;
    line-height: 1.1;
  }
  h2 {
    font-size: 19px;
    margin-bottom: 4px;
  }

  .role {
    margin: 4px 0 0;
    font: 600 14px/1.4 'IBM Plex Mono', monospace;
    color: var(--accent);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .where {
    margin: 2px 0 12px;
    color: var(--ink-soft);
    font-size: 13.5px;
  }
  a {
    color: inherit;
  }
  .summary {
    margin: 0 0 14px;
  }

  .toolchain {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 4px 14px;
    margin: 0 0 14px;
    font-size: 13.5px;
  }
  dt {
    font: 500 11px/1.9 'IBM Plex Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-soft);
  }
  dd {
    margin: 0;
  }

  .strip {
    display: flex;
    flex-wrap: wrap;
    margin: 0 -18px -16px;
    border-top: 1px solid var(--ink);
    font: 500 10px/1 'IBM Plex Mono', monospace;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }
  .strip span {
    flex: 1 1 auto;
    padding: 7px 18px;
    border-right: 1px solid var(--ink);
  }
  .strip span:last-child {
    border-right: 0;
  }

  .role-line {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0 12px;
    margin: 0;
    font-weight: 500;
  }
  .position {
    padding: 10px 0 2px;
  }
  .position + .position {
    margin-top: 4px;
    border-top: 1px dashed var(--ink-soft);
    padding-top: 12px;
  }
  .position .title {
    font-weight: 600;
  }
  .position ul {
    margin: 6px 0 8px;
  }
  .period {
    font: 400 12.5px/1.8 'IBM Plex Mono', monospace;
    color: var(--ink-soft);
  }
  ul {
    margin: 10px 0 12px;
    padding-left: 18px;
  }
  li {
    margin-bottom: 4px;
  }
  li::marker {
    color: var(--accent);
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin: 0;
  }
  .chips span {
    padding: 1px 7px;
    border: 1px solid var(--ink-soft);
    font: 400 11px/1.6 'IBM Plex Mono', monospace;
    color: var(--ink-soft);
  }


  @media (max-width: 640px) {
    .card.left,
    .card.right {
      margin: 0;
    }
    h1 {
      font-size: 28px;
    }
  }

  @page {
    size: A4;
    margin: 12mm 0;
  }
  .next-page {
    break-before: page;
  }
  .letter {
    margin-bottom: 32px;
  }
  .letter p {
    margin: 0 0 10px;
  }
  .address {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 18px;
    font-size: 13.5px;
    color: var(--ink-soft);
  }
  .address p {
    margin: 0;
  }
  .address strong {
    color: var(--ink);
  }
  .subject {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0 12px;
    padding-bottom: 8px;
    border-bottom: 1px dashed var(--ink-soft);
    font: 500 11px/1.6 'IBM Plex Mono', monospace;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-soft);
  }
  .letter .subject {
    margin-bottom: 14px;
  }
  .letter .sign {
    margin: 16px 0;
  }
  :global(html.paper) .letter {
    margin-bottom: 0;
    break-after: page;
  }
  :global(html.paper) {
    --paper: #ffffff;
    --grid: rgba(29, 53, 87, 0.05);
    --ink: #1d3557;
    --ink-soft: #5d6d82;
    --bore: #e6edf5;
    --pellet: #ffffff;
    --accent: #c55a17;
  }
  :global(html.paper body) {
    font-size: 9.5pt;
  }
  :global(html.paper) main {
    width: 700px;
    max-width: none;
    padding: 0;
  }
  :global(html.paper) h1 {
    font-size: 26px;
  }
  :global(html.paper) h2 {
    font-size: 15px;
  }
</style>
