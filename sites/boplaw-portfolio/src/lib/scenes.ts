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
  // Responsabilité : constat à l'amiable entre deux voitures.
  accident: {
    t: [
      sol(),
      'M30 330v-34l22-8 24-38h66l30 38 26 8v34h-18M46 330h-16M94 330h46', rond(70, 332, 22), rond(166, 332, 22),
      'M398 330h-18v-34l26-8 30-38h66l24 38 8 8v34h-12M442 330h50', rond(420, 332, 22), rond(516, 332, 22),
      ...debout(232, 360, 180, [[212, 262, 222, 290], [268, 250, 282, 262]]),
      ...debout(340, 360, 172, [[306, 250, 292, 262], [362, 268, 354, 298]]),
    ],
    a: ['M266 250h42v30h-42ZM273 260h26M273 269h18'],
  },
  // Construction : un plan devant le mur qui monte.
  chantier: {
    t: [
      sol(),
      'M300 360V180h60v30h60v-30h60v30h40v150M300 240h220M300 300h220M360 210v30M420 240v60M360 300v60M480 300v60M330 240v60M450 180v60',
      'M276 360V120M540 360V120M276 120h264M276 160l40-40M500 120l40 40',
      'M300 120V60h150M300 80l30-20M420 60v34', boite(400, 94, 40, 22),
      ...debout(96, 360, 178, [[72, 260, 84, 290], [136, 246, 168, 236]]),
      ...debout(232, 360, 170, [[196, 250, 176, 240], [254, 274, 250, 304]]),
    ],
    a: ['M150 214l44 6-4 34-44-6ZM158 228l24 3'],
  },
  // Sociétés : on décide à trois autour d'une table.
  societes: {
    t: [
      sol(),
      'M130 270h300M150 270v90M410 270v90',
      ...assis(92, 300, 360, 1, [178, 262]),
      ...assis(468, 300, 360, -1, [382, 262]),
      ...debout(280, 360, 232, [[244, 230, 240, 266], [332, 202, 350, 168]]),
      boite(340, 70, 140, 100), 'M358 150v-30M386 150v-48M414 150v-38M442 150v-62',
      boite(60, 70, 80, 110), 'M100 70v110M60 125h80',
    ],
    a: ['M188 262l44-6 4 12-44 2ZM324 258l44 2-2 10-44-2Z'],
  },
  // Social : à l'atelier, près de l'établi.
  travail: {
    t: [
      sol(),
      'M190 270h220M210 270v90M390 270v90M210 320h180',
      'M60 80h180v90H60ZM84 100v50M84 112h22M128 96l30 50M158 96l-30 50M192 100h24v20h-24ZM204 120v34',
      'M430 90l40-30 40 30v60h-80ZM460 150v-34h20v34',
      ...debout(150, 360, 182, [[126, 262, 138, 292], [186, 246, 214, 262]]),
      ...debout(454, 360, 176, [[420, 254, 394, 262], [478, 270, 470, 302]]),
    ],
    a: ['M262 270v-28h68v28M280 242v-10h32v10M262 256h68'],
  },
  // Roulage : la voiture passe devant le radar.
  roulage: {
    t: [
      sol(),
      'M20 396H540M80 378h50M200 378h50M320 378h50M440 378h50',
      'M140 330h-22v-40l30-10 36-48h96l46 48 46 12v38h-24M186 330h116M238 232v48M148 280h178', rond(162, 334, 26), rond(326, 334, 26),
      'M460 360V190M476 360V190', boite(438, 120, 60, 72), rond(468, 148, 16),
      'M26 250h60M20 280h50M40 310h44',
      'M60 190q60-40 140-40t140 20',
    ],
    a: ['M424 130l-28-14M420 156h-34M424 182l-28 14'],
  },
  // Bail : on remet la clé sur le pas de la porte.
  bail: {
    t: [
      sol(),
      'M150 360V70h260v290M150 110h260',
      'M236 360V150h88v210M324 150l-50 18v178l50 14',
      boite(176, 150, 40, 60), boite(350, 150, 40, 60),
      ...debout(104, 360, 180, [[80, 262, 90, 292], [146, 252, 178, 248]]),
      ...debout(456, 360, 174, [[412, 252, 382, 248], [480, 270, 474, 302]]),
      'M20 360v-40q14-30 34 0v40',
    ],
    a: [rond(196, 248, 8), 'M204 248h30M224 248v10M232 248v8'],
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
