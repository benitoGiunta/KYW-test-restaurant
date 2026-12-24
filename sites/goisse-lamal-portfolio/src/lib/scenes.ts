// Scènes au trait (KYW), une par matière : un lieu et une action, jamais un objet seul.
// viewBox 560 x 420, sol vers y = 360. `t` = trait céladon, `a` = l'unique élément ocre de la scène.
// Phase 2 : chaque chemin porte pathLength="1" pour le tracé progressif.

export interface SceneDef { t: string[]; a: string[] }

const n = (v: number) => Math.round(v * 10) / 10;
const rond = (x: number, y: number, r: number) =>
  `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${n(2 * r)} 0a${r} ${r} 0 1 0 ${n(-2 * r)} 0`;
const boite = (x: number, y: number, l: number, h: number) => `M${x} ${y}h${l}v${h}h${-l}Z`;

/** Personne debout. `bras` : [coude, main] gauche et droit, en coordonnées absolues. */
function debout(x: number, sol: number, h: number, bras?: [number, number, number, number][]) {
  const r = n(h * 0.085), tete = sol - h + r, ep = n(tete + r + h * 0.05), hanche = n(sol - h * 0.43), l = n(h * 0.12);
  const chemins = [
    rond(x, tete, r),
    `M${n(x - l)} ${n(ep + h * 0.04)}Q${n(x - l)} ${ep} ${n(x - l * 0.4)} ${ep}H${n(x + l * 0.4)}Q${n(x + l)} ${ep} ${n(x + l)} ${n(ep + h * 0.04)}L${n(x + l * 0.8)} ${hanche}H${n(x - l * 0.8)}Z`,
    `M${n(x - l * 0.7)} ${hanche}L${n(x - l * 0.75)} ${sol}h${n(-l * 0.5)}M${n(x + l * 0.7)} ${hanche}L${n(x + l * 0.75)} ${sol}h${n(l * 0.5)}M${x} ${n(hanche + h * 0.08)}V${hanche}M${n(x - l * 0.15)} ${sol}L${x} ${n(hanche + h * 0.08)}L${n(x + l * 0.15)} ${sol}`,
  ];
  const b = bras ?? [
    [x - l * 1.35, ep + h * 0.2, x - l * 1.2, hanche + h * 0.04],
    [x + l * 1.35, ep + h * 0.2, x + l * 1.2, hanche + h * 0.04],
  ];
  b.forEach(([cx, cy, mx, my], i) => {
    const sx = i === 0 ? x - l : x + l;
    chemins.push(`M${n(sx)} ${n(ep + h * 0.05)}L${n(cx)} ${n(cy)}L${n(mx)} ${n(my)}`);
  });
  return chemins;
}

/** Personne assise, tournée vers `sens` (1 = droite). `assise` = hauteur du siège. */
function assis(x: number, assise: number, sol: number, sens: 1 | -1, main?: [number, number]) {
  const tete = assise - 92, m = main ?? [x + sens * 46, assise - 22];
  return [
    rond(x, tete, 15),
    `M${x - 17} ${assise}Q${x - 20} ${tete + 24} ${x - 5} ${tete + 21}H${x + 5}Q${x + 20} ${tete + 24} ${x + 17} ${assise}Z`,
    `M${x} ${assise}H${x + sens * 42}V${sol}h${sens * 12}M${x - sens * 6} ${assise - 9}H${x + sens * 50}V${sol}`,
    `M${x + sens * 12} ${tete + 30}L${x + sens * 20} ${assise - 22}L${m[0]} ${m[1]}`,
  ];
}

const sol = (y = 360) => `M20 ${y}H540`;

export const scenes: Record<string, SceneDef> = {
  'droit-rural': {
    t: [
      'M20 170q14-22 30-8q10-24 34-12q16-20 34-2q22-14 34 8q18-20 40-4q10-22 34-10q18-18 34 4q20-20 40-2q14-22 36-8q18-18 36 4q22-16 36 6q16-20 34-4q18-18 32 6q20-10 26 12',
      'M20 188H540',
      'M58 152V104l44-34 44 34v42M76 146v-30h20v30M112 116h18v14h-18z',
      'M408 146V112l50-40 50 40v44M428 114h20v18h-20zM466 150v-36h20v38M482 92V74h12v28',
      'M250 188L60 400M290 188L220 400M330 188L378 400M372 188L534 390M214 188L20 320',
      'M186 290q14-16 26-2q10-10 22 4M242 352q16-20 32-4q12-14 28 2M396 362q14-18 30-2q10-10 22 4M156 366q12-14 24 0M468 318q14-14 30 0M210 330l8-6 8 7M356 358l10-8 8 8M284 368l8-9 10 7',
      ...debout(96, 352, 150, [[68, 260, 78, 298], [134, 254, 144, 240]]),
      'M146 204L128 352M136 204q2 18 12 18t14-16M146 204l3 17',
    ],
    a: [
      'M258 326L280 296Q298 268 328 256L334 232L352 250Q384 228 424 240Q462 252 466 288Q468 304 456 316L458 346H444L436 320Q420 324 406 320L404 348H390L386 320Q362 322 346 316L340 342H326L322 312Q302 312 290 322L270 334Q258 336 258 326Z',
      'M308 288h.5M280 314q-6-12 4-18M466 276q18-6 14 16M362 240l6-10M378 238l8-10M396 238l8-9M414 240l9-8M346 262q10 14 0 28',
    ],
  },  // Bail à ferme : on se parle à la barrière du champ.
  'bail-ferme': {
    t: [
      sol(),
      'M40 360V210l70-60 70 60v150M90 360v-70h40v70M62 232h30v28H62zM130 232h30v28h-30z',
      'M180 250q60-20 120 0t120-10q60-16 120 6',
      'M226 360v-80M286 360v-80M346 360v-80M226 298h120M226 328h120M226 328l120-30',
      'M400 360l60-90M440 360l50-90M480 360l40-90M520 360l20-70',
      ...debout(204, 360, 168, [[180, 262, 190, 296], [238, 260, 262, 280]]),
      ...debout(378, 360, 172, [[344, 262, 318, 280], [404, 258, 400, 296]]),
      rond(478, 96, 26),
    ],
    a: ['M262 278l52-6 4 30-52 6ZM272 286l30-3'],
  },
  // Successions : deux générations plantent un arbre.
  succession: {
    t: [
      sol(),
      'M46 360V220l78-66 78 66v140M104 360v-72h40v72M68 244h30v28H68zM150 244h30v28h-30z',
      ...debout(298, 360, 180, [[274, 248, 286, 282], [334, 250, 366, 268]]),
      ...debout(470, 360, 116, [[436, 300, 408, 292], [488, 316, 490, 340]]),
      'M352 360q28-20 58 0',
      'M300 282L388 352',
    ],
    a: ['M382 360V256M382 300q-30-4-34-34q30 0 34 34M382 280q30-4 34-36q-32 2-34 36M382 256q-16-22 0-40q16 18 0 40'],
  },
  // Immobilier : on relève la limite entre deux maisons.
  immobilier: {
    t: [
      sol(),
      'M40 360V180l80-64 80 64v180M94 360v-70h40v70M62 204h34v32H62zM144 204h34v32h-34z',
      'M360 360V160l80-64 80 64v200M420 360v-70h40v70M382 190h34v32h-34zM464 190h34v32h-34z',
      'M280 270l-30 90M280 270l30 90M280 270v90M264 250h34v20h-34zM298 256h14',
      ...debout(232, 360, 170, [[214, 268, 224, 300], [252, 250, 264, 258]]),
    ],
    a: ['M340 360V300M340 302l26 9-26 9M320 368h40'],
  },
  // Droit civil : l'achat du pain, au comptoir.
  civil: {
    t: [
      sol(),
      'M220 268h190v92M220 268v92M210 256h210v12H210z',
      'M250 80h200M250 140h200M262 60v100M438 60v100',
      rond(292, 118, 20), rond(346, 118, 20), rond(400, 118, 20),
      ...debout(136, 360, 180, [[110, 262, 120, 298], [176, 238, 214, 232]]),
      ...debout(470, 360, 174, [[428, 240, 390, 232], [494, 272, 490, 310]]),
    ],
    a: ['M236 238q-4-16 20-18l110-8q28 0 26 14q-2 14-30 16l-102 8q-22 0-24-12ZM270 220l8 24M304 218l8 24M338 215l8 24'],
  },
  famille: {
    t: [
      sol(),
      'M150 266h260M162 266v94M398 266v94M178 280h204',
      'M80 360V262M80 298h40v62M480 360V262M480 298h-40v62',
      ...assis(100, 298, 360, 1, [186, 258]),
      ...assis(460, 298, 360, -1, [374, 258]),
      'M280 40v60M248 126q4-28 32-28t32 28Z',
      boite(206, 148, 70, 58), 'M241 148v58M206 176h70',
      boite(330, 140, 48, 62), 'M340 188l10-18 10 10 8-14M338 154q6-8 12 0',
      'M214 250h18v16h-18zM232 254q10 0 0 10M330 250h18v16h-18z',
    ],
    a: ['M258 260l52-6 6 10-54 8ZM270 263l28-3'],
  },  penal: {
    t: [
      sol(),
      'M140 210h392v30H140zM154 240v120M518 240v120M170 256h336M250 240v120M422 240v120',
      ...[222, 336, 450].flatMap((x) => [
        rond(x, 138, 17),
        `M${x - 34} 210q2-48 26-52h16q24 4 26 52M${x - 8} 158l2 28h12l2-28M${x - 6} 168h12`,
        `M${x - 38} 210V104q38-28 76 0v106`,
      ]),
      ...debout(96, 360, 196, [[72, 250, 84, 276], [136, 228, 154, 188]]),
      'M76 208q-8 80-16 116h72q-8-36-16-116',
      'M20 70h70v70H20zM55 70v70M20 105h70',
    ],
    a: ['M90 200l-4 34h20l-4-34M96 202v30'],
  },  accueil: {
    t: [
      sol(),
      'M90 360V60h380v300M90 110h380',
      boite(130, 140, 70, 90), 'M165 140v90M130 185h70', boite(360, 140, 70, 90), 'M395 140v90M360 185h70',
      'M238 360V170q42-44 84 0v190M250 360V180l44 14v180',
      'M224 360h112v10H224zM130 260h70v60h-70zM360 260h70v60h-70z',
      ...debout(330, 360, 150, [[306, 268, 296, 262], [356, 284, 356, 310]]),
    ],
    a: [boite(336, 190, 18, 26)],
  },  honoraires: {
    t: [
      sol(),
      'M140 262h280M156 262v98M404 262v98',
      'M76 360V256M76 296h44v64M484 360V256M484 296h-44v64',
      ...assis(98, 296, 360, 1, [208, 256]),
      ...assis(462, 296, 360, -1, [360, 254]),
      boite(330, 80, 140, 110), 'M330 116h140M330 152h140M348 92v24M366 92v24M400 128v24M420 128v24M352 164v26',
      'M70 96h96v92H70zM70 126h96M118 96v92',
    ],
    a: ['M232 252l70-4 8 14-72 4ZM250 258l30-2M318 232l-22 22'],
  },  'rendez-vous': {
    t: [
      sol(),
      'M230 262h220M244 262v98M436 262v98',
      'M140 360V256M140 298h46v62',
      ...assis(166, 298, 360, 1, [178, 196]),
      'M250 252l60-10 60 10M310 242v16M250 252v8l60-4 60 4v-8M264 246l30-3M326 243l30 4',
      'M410 262v-44l-26-22M366 184l34-10 8 30-38 2Z',
      boite(300, 70, 120, 100), 'M360 70v100M300 120h120',
    ],
    a: ['M170 186q14-10 20 4l-6 20q-8 4-10-4M196 178q12 12 2 28M208 170q18 20 2 44'],
  },};
