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
  // La fissure : un mur en cours de chantier, un expert mesure la lézarde.
  construction: {
    t: [
      sol(),
      'M56 360V96h34V80h40V66h56v14h44V66h38v30h44v264',
      'M56 130h70M160 130h50M262 130h50M80 164h40M268 196h44M56 232h60M120 266h50M56 300h80M236 334h76M56 130M90 96v34M186 80v50M268 80v50M120 164v-34M80 266v34M170 300v34',
      boite(132, 160, 92, 100), 'M124 160h108M178 160v100M132 210h92M126 268h104',
      'M392 360V100M490 360V100M380 200h124M380 280h124M392 200l98 80M392 280l98-80M392 120h98',
      'M506 360l26-168M524 360l26-168M510 334h18M514 308h18M518 282h18M522 256h18M526 230h18',
      ...debout(338, 360, 168, [[306, 248, 282, 262], [362, 266, 356, 298]]),
      'M318 190q20 -14 40 0', 'M318 190h40',
      'M400 336h60l-10 -24h-60ZM460 312l18-12', rond(408, 349, 10),
      'M66 360v-16h34v16M82 344v-16h34v16M100 360v-16h34',
    ],
    a: ['M224 260l16 14-6 16 22 14-4 20 18 12-8 24', 'M284 262L232 246M284 262l8 -10M284 262l10 6'],
  },
  // Le sanglier dans un champ retourné, derrière la haie mitoyenne.
  'bail-voisinage': {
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
  },
  // Dommages corporels : retour à la maison sur des béquilles.
  'dommage-corporel': {
    t: [
      sol(),
      'M330 360v-24h-30v24M330 336v-22h190v46M330 314v-18h190v18',
      boite(378, 120, 92, 176), 'M390 136h68v62h-68zM390 214h68v70h-68zM452 208h.5M364 120h120l-12-22h-96Z',
      'M300 300V230l40-30M300 236h-10M340 200v114',
      'M330 90V60h210v236M500 130h28v60h-28z',
      ...debout(232, 360, 170, [[204, 262, 214, 284], [262, 262, 254, 284]]),
      'M208 238L188 360M200 238h18M258 238L280 360M250 238h18',
      ...debout(96, 360, 162, [[72, 274, 76, 312], [126, 268, 140, 292]]),
      'M126 298h32v30h-32zM132 298v-8h18v8',
    ],
    a: ['M238 300l18 0 4 46h-18ZM240 316h18M242 330h18'],
  },
  // Responsabilité médicale : la radio expliquée dans le cabinet de consultation.
  'responsabilite-medicale': {
    t: [
      sol(),
      boite(206, 70, 150, 180), 'M214 78h134v164H214z',
      'M266 90l4 62q-16 8-10 20q10 8 22 2q12 6 22-2q6-12-10-20l4-62M270 172l10-12 10 12',
      'M262 190q18-8 40 0q2 10-8 14l-4 36M262 190q-2 10 8 14l4 36',
      'M380 270h150M392 270v90M520 270v90M380 270v-14h150v14M500 256q4-22 28-18v18',
      ...assis(428, 256, 340, -1, [386, 236]),
      ...debout(140, 360, 190, [[112, 262, 122, 298], [182, 212, 222, 168]]),
      'M126 208q14 24 28 0M140 224v22', rond(140, 252, 6),
      'M40 360V220h56M40 250h50M40 300h50M52 220v-30h22v30M504 90h30v40h-30zM519 98v24M507 110h24',
    ],
    a: ['M270 206l8 6-6 6 14 6-4 6 14 6'],
  },
  // Assurances : la maison sinistrée, le dossier à la main sur le trottoir.
  assurances: {
    t: [
      sol(),
      'M60 360V180L196 82l136 98v180M42 194L196 82l154 112M250 122V82h30v60',
      boite(96, 196, 62, 60), 'M127 196v60M96 226h62', boite(232, 196, 62, 60),
      'M168 360V286h54v74M210 324h.5',
      'M96 276h62M108 196l-8-14M150 196l8-14M96 256q-8 18 4 30',
      'M352 360q-18-40 10-52t46 8q22 20 46-2',
      'M340 346h24v14h-24z',
      ...debout(420, 360, 172, [[396, 268, 410, 250], [452, 262, 442, 284]]),
      ...debout(496, 360, 158, [[474, 276, 462, 290], [520, 284, 516, 316]]),
      boite(402, 232, 40, 30), 'M408 240h26M408 248h20',
      'M20 372h520',
    ],
    a: ['M250 196q-14-24 6-38t-2-34q-14-18 8-34t4-30q-6-12 6-24M284 196q-6-26 16-38t10-36q0-18 18-24t12-26M236 214q14-16 24 0t20-4q10-8 14 4'],
  },
  // Circulation : le constat rédigé sur le capot, au carrefour du village.
  circulation: {
    t: [
      sol(),
      'M20 388h80M140 388h80M260 388h80M380 388h80M500 388h40',
      'M42 330V300q0-12 14-14l30-6 30-40q6-8 16-8h60q12 0 16 10l14 38 30 6q14 4 14 16v28H240M186 330h-82M60 330H42',
      'M124 280l24-32h28v32zM186 248h14l12 32h-26z', rond(82, 332, 22), rond(82, 332, 8), rond(214, 332, 22), rond(214, 332, 8),
      'M300 330v-32q2-12 16-14l26-4 20-42q4-8 14-8h88q10 0 16 8l26 38 22 8q10 4 10 14v32h-22M458 330h-82M322 330h-22',
      'M352 280l18-34h40v34zM422 246h36l22 34h-58z', rond(350, 332, 22), rond(350, 332, 8), rond(486, 332, 22), rond(486, 332, 8),
      ...debout(280, 360, 178, [[254, 262, 280, 270], [320, 254, 296, 270]]),
      boite(270, 260, 36, 24),
      'M520 280V150M500 150l20-36 20 36Z', 'M34 230V150l22-60 22 60v80M34 150h44M56 90V74M50 80h12',
    ],
    a: ['M262 296l16 6-8 8 18 8M300 292l12-10M308 310h16M250 286l-10-10'],
  },
  // Famille : à la table de la cuisine, les deux côtés relisent le même papier.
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
  },
  // Pénal : à l'audience, l'avocat plaide debout devant les trois juges.
  penal: {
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
  },
  // Entreprises : au comptoir de l'atelier, la facture change de main.
  entreprises: {
    t: [
      sol(),
      'M230 260h200v100M230 260v100M222 248h216v12H222zM258 288h144M258 320h144',
      'M40 80h180M40 140h180M40 200h180M52 60v160M208 60v160',
      boite(62, 100, 46, 40), boite(114, 114, 34, 26), boite(154, 96, 40, 44), boite(66, 166, 60, 34), boite(136, 156, 50, 44),
      ...debout(176, 360, 182, [[150, 262, 160, 290], [222, 236, 262, 226]]),
      ...debout(484, 360, 174, [[442, 250, 402, 230], [510, 272, 506, 310]]),
      boite(372, 68, 88, 84), 'M372 90h88M386 60v16M446 60v16M386 104h10M410 104h10M434 104h10M386 122h10M434 122h10M386 138h10M410 138h10',
      'M300 248v-20h38v20M308 228v-10h22v10',
    ],
    a: ['M262 206l56-6 4 40-56 6ZM272 216l34-4M274 226l34-4', rond(415, 122, 11)],
  },
  // Accueil du cabinet : on pousse la porte, route de Louvain-la-Neuve.
  accueil: {
    t: [
      sol(),
      'M90 360V60h380v300M90 110h380',
      boite(130, 140, 70, 90), 'M165 140v90M130 185h70', boite(360, 140, 70, 90), 'M395 140v90M360 185h70',
      'M238 360V170q42-44 84 0v190M250 360V180l44 14v180',
      'M224 360h112v10H224zM130 260h70v60h-70zM360 260h70v60h-70z',
      ...debout(330, 360, 150, [[306, 268, 296, 262], [356, 284, 356, 310]]),
    ],
    a: [boite(336, 190, 18, 26)],
  },
  // Honoraires : la convention relue et signée à deux.
  honoraires: {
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
  },
  // Rendez-vous : on appelle depuis chez soi, l'agenda ouvert.
  'rendez-vous': {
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
  },
};
