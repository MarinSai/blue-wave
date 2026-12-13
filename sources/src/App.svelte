<script>
  import { onMount } from 'svelte';
  import { T, virgule } from './textes.js';

  /* ------------------------------------------------------------------
     Données : écart démocrates - républicains au vote national pour la Chambre,
     en points (positif = avance démocrate). 1946-2022 : Popular Vote Analytics ;
     2026 : Cook Political Report (non certifié). Président en exercice et son parti.
     ------------------------------------------------------------------ */
  const DONNEES = [
    [1946, -9.2, 'Harry Truman', 'D'], [1950, 0.0, 'Harry Truman', 'D'], [1954, 5.1, 'Dwight Eisenhower', 'R'],
    [1958, 12.1, 'Dwight Eisenhower', 'R'], [1962, 5.0, 'John F. Kennedy', 'D'], [1966, 2.5, 'Lyndon Johnson', 'D'],
    [1970, 8.5, 'Richard Nixon', 'R'], [1974, 16.6, 'Gerald Ford', 'R'], [1978, 8.7, 'Jimmy Carter', 'D'],
    [1982, 11.8, 'Ronald Reagan', 'R'], [1986, 9.9, 'Ronald Reagan', 'R'], [1990, 8.1, 'George H. W. Bush', 'R'],
    [1994, -6.8, 'Bill Clinton', 'D'], [1998, -0.9, 'Bill Clinton', 'D'], [2002, -4.6, 'George W. Bush', 'R'],
    [2006, 7.9, 'George W. Bush', 'R'], [2010, -6.6, 'Barack Obama', 'D'], [2014, -5.3, 'Barack Obama', 'D'],
    [2018, 8.7, 'Donald Trump', 'R'], [2022, -2.8, 'Joe Biden', 'D'], [2026, 14.1, 'Donald Trump', 'R']
  ].map(([an, v, nom, parti], i) => ({ i, an, v, nom, parti, gagnant: v > 0 ? 'D' : v < 0 ? 'R' : 'E' }));
  const N = DONNEES.length, DERNIER = N - 1, REF = DONNEES.find((d) => d.an === 1974);
  const MAX = 17.6;

  /* couleurs : vagues passées en teinte claire, 1974 en teinte moyenne, 2026 en plein */
  const COUL = { D: '#a3bde3', R: '#f2a9b4', E: '#cfcfcf' };
  const COUL_1974 = '#6f95cf', COUL_2026 = '#1f56a6';
  const couleur = (d) => d.an === 2026 ? COUL_2026 : d.an === 1974 ? COUL_1974 : COUL[d.gagnant];

  /* ------------------------------------------------------------------
     Géométrie (en pixels écran : le SVG suit la largeur réelle)
     ------------------------------------------------------------------ */
  let cw = 0, scene;
  $: etroit = cw < 600;
  $: H = etroit ? 320 : 380;
  const BAS = 44;
  $: HAUT = etroit ? 46 : 50;
  $: base = H - BAS;
  $: k = (base - HAUT) / MAX;
  /* Une seule vague dessinée une fois (boîte de 120 × 100, crête en x = 86), agrandie en proportion :
     hauteur = écart en points. La largeur suit la hauteur ; sur un écran étroit, toutes les vagues
     sont resserrées horizontalement du même facteur, pour que la forme reste identique d'une vague à l'autre. */
  const VAGUE = 'M0,100 C18,100 30,92 40,70 C52,42 62,8 86,2 C100,-2 112,6 116,18 C119,28 112,36 104,33 C97,30 98,22 104,20 C96,18 86,26 82,44 C78,64 84,88 104,100 Z';
  const CRETE = 86, AVANT = 120 - CRETE;
  $: besoinG = CRETE / 100 * Math.abs(DONNEES[0].v) * k;            // dos de la première vague
  $: besoinD = AVANT / 100 * Math.abs(DONNEES[DERNIER].v) * k + 6;  // rouleau de la dernière vague
  // sur téléphone, toutes les vagues sont légèrement resserrées (même facteur pour toutes)
  $: f = etroit ? 0.72 : 1;
  $: gauche = besoinG * f + 2;
  $: droite = besoinD * f;
  $: pas = Math.max(1, (cw - gauche - droite) / (N - 1));
  $: X = (i) => gauche + pas * i;
  $: Y = (v) => base - Math.abs(v) * k;
  $: forme = (d) => { const h = Math.max(1.5, Math.abs(d.v) * k), sc = h / 100;
    return `translate(${(X(d.i) - CRETE * sc * f).toFixed(2)},${(base - h).toFixed(2)}) scale(${(sc * f).toFixed(4)},${sc.toFixed(4)})`; };

  /* ------------------------------------------------------------------
     Étiquettes de crête : priorité 2026, 1974, puis par hauteur ; une étiquette
     qui en chevaucherait une autre n'est pas affichée.
     ------------------------------------------------------------------ */
  // chiffres affichés en permanence (les autres apparaissent au survol) : ceux qui ne tombent pas sur une autre vague
  const CLES = [2026, 1974, 1958, 1946, 1994, 2010];
  $: etiquettes = (() => {
    if (!cw) return [];
    const res = [], boites = [];
    const ordre = [...DONNEES].filter((d) => d.v !== 0)
      .sort((a, b) => (b.an === 2026) - (a.an === 2026) || (b.an === 1974) - (a.an === 1974) || Math.abs(b.v) - Math.abs(a.v));
    for (const d of ordre) {
      if (!CLES.includes(d.an)) continue;
      const grand = d.an === 2026;
      const fs = grand ? (etroit ? 20 : 24) : (etroit ? 11.5 : 12.5);
      const txt = '+' + virgule(d.v);
      const w = txt.length * fs * (grand ? 0.6 : 0.56);
      let cx = X(d.i), ancre = 'middle';
      const y = Y(d.v) - (grand ? 10 : 7);
      let x0 = cx - w / 2;
      if (x0 + w > cw - 2) { ancre = 'end'; cx = cw - 2; x0 = cx - w; }
      const b = { x0: x0 - 3, x1: x0 + w + 3, y0: y - fs, y1: y + 3 };
      if (boites.some((o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0)) continue;
      boites.push(b);
      res.push({ d, txt, x: cx, y, fs, ancre, grand });
    }
    return res;
  })();

  // années : toutes si la place le permet, sinon une sur deux ou une sur quatre (1946 et 2026 toujours)
  $: tous = pas >= 34 ? 1 : pas >= 17 ? 2 : 4;

  /* ------------------------------------------------------------------
     Animation : les vagues se lèvent une à une quand le graphique entre à l'écran
     ------------------------------------------------------------------ */
  let vu = false, instant = false;
  const RETARD = (i) => (i === DERNIER ? i * 0.1 + 0.35 : i * 0.1);
  const FIN = RETARD(DERNIER) + 1.2;

  /* infobulle */
  let sel = null;
  $: info = sel === null ? null : DONNEES[sel];
  $: infoX = info ? Math.min(Math.max(X(info.i) - 95, 0), cw - 190) : 0;
  $: infoY = info ? Math.max(0, Y(info.v) - 92) : 0;

  onMount(() => {
    const q = new URLSearchParams(location.search);
    const reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (q.has('fin') || reduit) { instant = true; vu = true; return; }
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => {
        if (es[0].isIntersecting) { vu = true; io.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(scene);
      return () => io.disconnect();
    }
    vu = true;
  });
</script>

<main class="bloc">
  <header class="tete">
    <h1>{T.titre}</h1>
    <p class="chapo">{T.chapo}</p>
  </header>

  <ul class="cle" aria-label="Clé de lecture">
    <li><svg width="18" height="15" viewBox="0 -4 122 104" aria-hidden="true"><path d={VAGUE} fill={COUL_2026} /></svg>{T.cle[0]}</li>
    <li><svg width="18" height="15" viewBox="0 -4 122 104" aria-hidden="true"><path d={VAGUE} fill="#dd203c" /></svg>{T.cle[1]}</li>
  </ul>

  <div class="scene" bind:this={scene} bind:clientWidth={cw} style="height:{H}px" class:vu class:instant
       on:pointerleave={() => (sel = null)}>
    {#if cw > 0}
    <svg width={cw} height={H} viewBox="0 0 {cw} {H}" role="img" aria-label={T.graphique}>
      <!-- repères horizontaux -->
      {#each [5, 10, 15] as g}
        <line class="grille" x1={0} x2={cw} y1={Y(g)} y2={Y(g)} />
        <text class="axe" x={0} y={Y(g) - 5}>+{g}{g === 15 ? ' ' + T.points : ''}</text>
      {/each}

      <!-- niveau de 1974 -->
      <g class="niveau" style="transition-delay:{FIN}s">
        <line x1={X(REF.i)} x2={cw} y1={Y(REF.v)} y2={Y(REF.v)} />
        <text x={cw - 2} y={Y(REF.v) - 6} text-anchor="end">{T.niveau}</text>
      </g>

      <!-- mer -->
      <rect class="mer" x={0} y={base} width={cw} height={9} />

      <!-- vagues -->
      {#each [...DONNEES].sort((a, b) => Math.abs(b.v) - Math.abs(a.v)) as d}
        <g transform={forme(d)}><path class="vague" class:choisi={sel === d.i} d={VAGUE}
              fill={couleur(d)} stroke="#fff" stroke-width="1.2" vector-effect="non-scaling-stroke"
              style="transition-delay:{instant ? 0 : RETARD(d.i)}s;transition-duration:{d.i === DERNIER ? 1.2 : 0.75}s" /></g>
      {/each}
      <line class="ligne-mer" x1={0} x2={cw} y1={base} y2={base} />

      <!-- étiquettes de crête -->
      {#each etiquettes as e}
        <text class="crete" class:grand={e.grand} x={e.x} y={e.y} text-anchor={e.ancre}
              font-size={e.fs} fill={e.d.an === 2026 ? COUL_2026 : e.d.gagnant === 'D' ? '#3f6db0' : '#c4203a'}
              style="transition-delay:{instant ? 0 : RETARD(e.d.i) + (e.grand ? 1.1 : 0.55)}s">{e.txt}</text>
      {/each}

      <!-- années -->
      {#each DONNEES as d}
        {#if d.i % tous === 0 || d.i === DERNIER}
          <text class="annee" class:fort={d.i === DERNIER} x={X(d.i)} y={base + 28} text-anchor="middle">{d.an}</text>
        {/if}
      {/each}

      <!-- zones de survol -->
      {#each DONNEES as d}
        <rect class="zone" x={X(d.i) - pas / 2} y={0} width={pas} height={H}
              on:pointerenter={() => (sel = d.i)} on:click={() => (sel = sel === d.i ? null : d.i)} />
      {/each}
    </svg>

    {#if info}
      <div class="info" style="left:{infoX}px;top:{infoY}px">
        <p class="info-an">{info.an}</p>
        <p class="info-v" style="color:{info.gagnant === 'D' ? COUL_2026 : info.gagnant === 'R' ? '#c4203a' : '#6e6e73'}">
          {T.avance[info.gagnant]}{info.gagnant === 'E' ? '' : ' : ' + T.unite(virgule(info.v))}</p>
        <p class="info-p">{T.president(info.nom, T.partis[info.parti])}</p>
      </div>
    {/if}
    {/if}
  </div>

  <footer class="pied">
    <p>{T.note}</p>
    <p>{T.source}</p>
  </footer>
</main>

<style>
  .bloc{max-width:1040px;margin:0 auto;padding:6px var(--marge) 10px;display:flex;flex-direction:column;gap:14px}
  .tete{display:flex;flex-direction:column;gap:6px}
  h1{font-family:var(--titre);font-weight:700;font-size:clamp(21px,3.3vw,28px);line-height:1.16;text-wrap:balance}
  .chapo{font-size:15px;line-height:1.4;color:var(--gris);max-width:70ch}

  .cle{list-style:none;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12.5px;line-height:1.3;color:#3b3b40}
  .cle li{display:flex;align-items:center;gap:6px;white-space:nowrap}
  .cle svg{flex:none;display:block}

  .scene{position:relative;line-height:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  svg{display:block;overflow:visible}
  text{font-family:var(--texte)}
  .grille{stroke:#ececec;stroke-width:1}
  .axe{font-size:11px;fill:#8a8a8e;font-variant-numeric:lining-nums}
  .mer{fill:#e7f1f0}
  .ligne-mer{stroke:#b9d6d3;stroke-width:1}
  .annee{font-size:11.5px;fill:var(--gris);font-variant-numeric:lining-nums}
  .annee.fort{font-weight:600;fill:var(--encre)}

  /* les vagues se lèvent depuis la mer */
  .vague{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0.02);
         transition-property:transform,opacity;transition-timing-function:cubic-bezier(.2,.75,.25,1);opacity:1}
  .vu .vague{transform:scaleY(1)}
  .vague.choisi{stroke:#141414;stroke-width:2px}

  .crete{font-weight:600;font-variant-numeric:lining-nums;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round;
         opacity:0;transition:opacity .5s ease}
  .crete.grand{font-family:var(--titre);font-weight:700}
  .vu .crete{opacity:1}

  .niveau{opacity:0;transition:opacity .6s ease}
  .vu .niveau{opacity:1}
  .niveau line{stroke:#6f95cf;stroke-width:1;stroke-dasharray:3 3}
  .niveau text{font-size:11.5px;fill:#55555a;paint-order:stroke;stroke:#fff;stroke-width:3px;stroke-linejoin:round}

  .instant .vague,.instant .crete,.instant .niveau{transition:none!important}

  .zone{fill:transparent;cursor:pointer}

  .info{position:absolute;width:190px;padding:8px 10px;background:#fff;border:1px solid var(--filet);box-shadow:0 2px 8px rgba(0,0,0,.08);
        line-height:1.3;pointer-events:none;display:flex;flex-direction:column;gap:2px}
  .info-an{font-family:var(--titre);font-weight:700;font-size:16px}
  .info-v{font-size:13px;font-weight:600}
  .info-p{font-size:12px;color:var(--gris)}

  .pied{border-top:1px solid var(--filet);padding-top:7px;display:flex;flex-direction:column;gap:3px;font-size:11.5px;line-height:1.4;color:var(--gris)}
</style>
