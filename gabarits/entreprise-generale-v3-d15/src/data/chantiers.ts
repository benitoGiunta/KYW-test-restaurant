// Choix d'images et textes propres au gabarit d15. Photos désignées par leur nom de fichier (retrouvé dans
// actifs.json, recadrages compris) ; toutes vérifiées à l'œil. Aucun fait hors de donnees.json et d'actifs.json.
import { site } from './site';
import { fr } from '../lib/fr';
import type { Realisation, Service } from './types';

export const photo = (nom: string): string | null =>
  Object.keys(site.actifs).find((k) => k.endsWith(`/${nom}.webp`)) ?? null;
const photos = (noms: string[]) => noms.map(photo).filter((p): p is string => !!p);

// Jury final 2 (F1) : annexe-02 est `en_cours` ; son sujet disait « gros œuvre terminé » (repris en alt). La consigne
// du cahier (aucune photo de gros œuvre ne se dit terminée) l'emporte : la mention est retirée de l'alt partout.
{ const a = photo('annexe-02'); if (a && site.actifs[a]?.sujet) site.actifs[a].sujet = site.actifs[a].sujet!.replace(/,\s*gros œuvre terminé/i, ''); }

/** Services dans l'ordre des catégories (ordre du panneau). */
export const ORDRE = ['construction-neuve', 'extensions', 'renovation', 'toiture-facade', 'interieur', 'exterieur'];
export const servicesEnOrdre = (): Service[] =>
  ORDRE.map((id) => site.services?.find((s) => s.id === id)).filter((s): s is Service => !!s);

/** Panneau de l'accueil : deux photos par service. `plein` = toute la colonne, `demi` = moitié. Retours EG v3 (d15-02) :
 *  chaque photo porte une étiquette d'étape ; pour les finitions (intérieur, toiture), la photo de pendant-travaux vient
 *  en premier. d15-08 : la séquence de garage-et-piscine passe sur l'accueil, le panneau prend donc d'autres photos pour
 *  la construction neuve (l'arche coffrée puis la même maison, baie posée). Étiquettes tirées des sujets d'actifs.json. */
export interface Vue { src: string; forme: 'plein' | 'demi'; etiquette: string }
const vues = (liste: [string, Vue['forme'], string][]): Vue[] =>
  liste.map(([n, forme, etiquette]) => ({ src: photo(n)!, forme, etiquette: fr(etiquette) })).filter((v) => v.src);
export const PANNEAU: Record<string, Vue[]> = {
  'construction-neuve': vues([['neuf-04', 'demi', 'Coffrage et armature de l’arche'], ['neuf-08', 'demi', 'La même maison, menuiseries posées']]),
  extensions: vues([['annexe-07', 'demi', 'Blocs et structure métallique contre la maison'], ['annexe-03', 'demi', 'Parement en brique foncée']]),
  renovation: vues([['transformation-04', 'demi', 'Mur porteur ouvert, poutres sur étais'], ['transformation-03', 'demi', 'Grange rénovée : pierre et pignon vitré']]),
  'toiture-facade': vues([['transformation-02', 'demi', 'Façade en cours d’isolation'], ['transformation-08', 'demi', 'Toiture neuve en tuiles']]),
  interieur: vues([['sanitaire-08', 'demi', 'Meuble posé, sol encore brut'], ['sanitaire-04', 'demi', 'Douche carrelée et mosaïque']]),
  exterieur: vues([['exterieur-05', 'demi', 'Pavage en pierre bleue'], ['exterieur-01', 'demi', 'Caniveau à grille au pied du muret']]),
};
/** d15-02 : légende de chaque groupe du panneau, en deux niveaux : ce qui disparaît, puis ce que le client y gagne. */
export const CACHES: Record<string, { titre: string; gain: string }> = Object.fromEntries(Object.entries({
  'construction-neuve': ['Dans l’arche : le coffrage et l’armature', 'Une fois la brique posée, plus personne ne les voit. Ce sont eux qui tiennent la baie.'],
  extensions: ['Derrière la brique : les blocs et l’acier', 'Le parement referme l’annexe ; la structure qui porte les grandes ouvertures reste dedans.'],
  renovation: ['Dans le mur : les poutres qui reprennent la charge', 'Le mur refermé, l’ouverture paraît simple. Tout se joue avant, sur les étais.'],
  'toiture-facade': ['Sous la façade et le toit : l’isolant', 'Bardage, parement ou tuiles le recouvrent. Il protège tout ce qui se trouve derrière.'],
  interieur: ['Derrière le carrelage : canalisations et câbles', 'Ils passent avant le carrelage et l’enduit, dans l’ordre fixé au départ.'],
  exterieur: ['Sous les pavés : les niveaux et la pente', 'Une allée qui ne garde pas l’eau, cela se règle avant la première dalle.'],
}).map(([k, [titre, gain]]) => [k, { titre: fr(titre), gain: fr(gain) }]));

/** Pages service : deux photos, autres que celles du panneau quand le dossier le permet. */
export const PHOTOS_SERVICE: Record<string, string[]> = {
  'construction-neuve': photos(['neuf-01', 'garage-piscine-07']),
  extensions: photos(['annexe-02', 'annexe-06']),
  renovation: photos(['transformation-04', 'transformation-03']),
  'toiture-facade': photos(['transformation-02', 'transformation-08']),
  interieur: photos(['direct-2592', 'sanitaire-05']),
  exterieur: photos(['exterieur-04', 'terrasse-02']),
};

/** Jury final 2 (R11) : légende des photos des pages service = type de chantier et étape, pas la description de
 *  l'image (gardée en alt). Étape lue dans `phase` et le sujet d'actifs.json, jamais « terminé » sur un `en_cours`. */
export const LEGENDES_SERVICE: Record<string, string> = Object.fromEntries(Object.entries({
  'neuf-01': 'Maison neuve en brique, au stade des menuiseries posées.',
  'garage-piscine-07': 'Garage neuf, pendant l’élévation des murs en blocs.',
  'annexe-02': 'Annexe en brique, avant la pose des menuiseries.',
  'annexe-06': 'Annexe, pendant le gros œuvre : portique et murs en blocs.',
  'transformation-04': 'Transformation intérieure : ouverture d’un mur porteur.',
  'transformation-03': 'Grange en rénovation : parement en pierre et pignon vitré.',
  'transformation-02': 'Grange, pendant l’isolation de la façade.',
  'transformation-08': 'Longère rénovée, toiture neuve en tuiles.',
  'direct-2592': 'Salle de bain terminée, douche et meuble vasque.',
  'sanitaire-05': 'Salle de bain sous pente, au stade des finitions.',
  'exterieur-04': 'Abords d’une maison : entrée en pierre bleue terminée.',
  'terrasse-02': 'Terrasse terminée : dalles, gabions et claustra.',
}).map(([k, v]) => [k, fr(v)]));
export const legendeService = (src: string): string | null => {
  const nom = src.split('/').pop()?.replace(/\.webp$/, '') ?? '';
  return LEGENDES_SERVICE[nom] ?? null;
};

/** Pour quels projets : une ou deux phrases par service, à partir de la seule liste des travaux compris. */
export const REPERES: Record<string, string> = Object.fromEntries(Object.entries({
  'construction-neuve': 'Vous partez d’un terrain à préparer ou d’une maison à élever : le terrassement, les égouts, la dalle puis les murs en blocs, en briques ou en pierre se suivent dans le même chantier. L’ossature en bois écologique est aussi possible.',
  renovation: 'Une grange à transformer, un mur à ouvrir pour agrandir une pièce, un bâtiment ancien à remettre en usage : nous reprenons la structure avant de toucher aux finitions.',
  extensions: 'Il vous manque une pièce, un bureau ou un abri pour la voiture. Une annexe ou un garage prolonge la maison, avec son propre volume et ses ouvertures. Avant de dessiner, nous regardons ensemble l’usage de la pièce, la lumière du jardin et le passage depuis la maison. Nous parlons aussi de la toiture de l’annexe.',
  'toiture-facade': 'Une toiture plate à étancher, des murs à isoler ou une façade à habiller de bois ou d’Eternit : ces travaux protègent tout ce qui se trouve derrière. Une façade neuve change aussi l’allure de la maison : la teinte et le sens du bois se choisissent avec vous.',
  interieur: 'Du carrelage d’une pièce à la salle de bain complète, des cloisons au grenier à aménager : les travaux à l’intérieur se font avec le même soin que le gros œuvre.',
  exterieur: 'Autour de la maison : une terrasse, un pavage, des marches, des murets, un carport ou les abords d’une piscine, en pierre, en klinkers ou en bois. La matière se choisit selon le passage, l’entretien et la couleur de la façade.',
}).map(([k, v]) => [k, fr(v)]));

/** Couverture d'une réalisation (vue nette la plus aboutie) ; à défaut, la première photo des données. */
const COUVERTURES: Record<string, string> = {
  'annexe-bois-terrasse': 'annexe-05',
  'annexe-brique-foncee': 'annexe-03',
  'maison-brique-baie-cintree': 'neuf-01',
  'batiment-en-pierre': 'transformation-03',
  'abords-pierre-bleue': 'exterieur-04',
  'salle-de-bain-sous-toiture': 'sanitaire-08',
  'garage-et-piscine': 'garage-piscine-08',
  'terrasses-et-allees': 'terrasse-02',
  // Jury p2 : renovation-01 sombre et floue en tête de fiche ; renovation-03 (finie, nette) la remplace.
  'combles-amenages': 'renovation-03',
};
for (const r of site.realisations ?? []) {
  const c = COUVERTURES[r.slug] ? photo(COUVERTURES[r.slug]) : null;
  if (!r.photos) continue;
  if (c && r.photos.includes(c)) r.photos = [c, ...r.photos.filter((p) => p !== c)];
  // Jury final 2 (F3) : la photo des ouvriers (garage-piscine-04, 600 px) ne dit rien du chantier.
  if (r.slug === 'garage-et-piscine') r.photos = r.photos.filter((p) => !p.endsWith('/garage-piscine-04.webp'));
  // Une photo floue ne reste que si le chantier n'en a aucune nette.
  const nettes = r.photos.filter((p) => !site.actifs[p]?.floue);
  if (nettes.length) r.photos = nettes;
  // Les vignettes de 200 px ne s'agrandissent pas : écartées tant qu'il reste mieux.
  const grandes = r.photos.filter((p) => (site.actifs[p]?.largeur_max ?? 1600) > 300);
  if (grandes.length) r.photos = grandes;
}

/** Six réalisations de l'accueil (R7, R10). */
export const SIX = ['annexe-bois-terrasse', 'maison-brique-baie-cintree', 'abords-pierre-bleue', 'batiment-en-pierre', 'salle-de-bain-sous-toiture', 'terrasses-et-allees'];

/** Travaux réalisés : seulement ce que disent le texte de la réalisation et les sujets de ses photos. */
export const TRAVAUX: Record<string, string[]> = Object.fromEntries(Object.entries({
  'annexe-bois-terrasse': ['Un volume à toit plat ajouté à la maison', 'Un bardage en bois et en panneaux gris', 'Des baies coulissantes ouvertes sur la terrasse', 'Une terrasse en grandes dalles'],
  'annexe-brique-foncee': ['Une élévation en blocs contre la maison', 'Une structure métallique pour les grandes portées', 'Un parement en brique foncée', 'Une baie courbe et des ouvertures prêtes à recevoir les menuiseries'],
  'maison-brique-baie-cintree': ['Des façades en brique rouge-brun', 'Une grande arche coffrée et armée', 'Une baie cintrée et des menuiseries posées', 'Une porte d’entrée encadrée de pierre bleue', 'Une porte de garage sectionnelle'],
  'batiment-en-pierre': ['L’isolation de la façade d’un bâtiment ancien', 'Un parement en pierre', 'Un pignon vitré et un oculus', 'Une porte en bois'],
  'abords-pierre-bleue': ['Un pavage en pierre bleue', 'Un perron, des marches et un palier', 'Des murets en blocs et des jardinières', 'Un caniveau à grille pour évacuer l’eau'],
  'salle-de-bain-sous-toiture': ['Une douche carrelée avec une bande de mosaïque', 'Une baignoire logée sous la pente du toit', 'Un meuble vasque en chêne suspendu'],
  'garage-et-piscine': ['Le terrassement et les fouilles contre la maison', 'La dalle en béton avec ses attentes d’évacuation', 'L’élévation du garage en blocs', 'La plage de la piscine en grands carreaux et son muret en pierre'],
  'terrasses-et-allees': ['Une terrasse en bois composite sur deux niveaux', 'Des grandes dalles et un mur en gabions', 'Un claustra et un portail en bois', 'Des allées et des marches en pierre bleue'],
  'combles-amenages': ['Des combles aménagés sous les fenêtres de toit', 'Un parquet posé', 'Un accès à une salle de bain'],
}).map(([k, v]) => [k, v.map(fr)]));

/** Progressions vérifiées à l'œil (mêmes chantiers) : galerie en Sequence.astro sur la fiche. */
export interface Temps { titre: string; texte: string; photo: string | null; fin?: boolean }
// d15-07 : la dernière étape (`fin`) montre l'état le plus avancé du chantier et relie ce qu'on voit à ce qui est dessous ;
// sa photo peut aussi être la photo de tête de la fiche. « Aujourd'hui » seulement pour une photo `fini`.
const temps = (liste: [string, string, string, boolean?][]): Temps[] =>
  liste.map(([titre, texte, n, fin]) => ({ titre: fr(titre), texte: fr(texte), photo: photo(n), fin: !!fin })).filter((t) => t.photo);
export const SEQUENCES: Record<string, Temps[]> = {
  'garage-et-piscine': temps([
    ['Fouilles et implantation', 'Le terrain est creusé contre la maison et les piquets fixent la place des murs.', 'garage-piscine-05'],
    ['Dalle en béton', 'Les évacuations restent en attente dans la dalle : plus rien ne se déplace ensuite.', 'garage-piscine-06'],
    ['Murs en blocs', 'Les murs montent rang après rang, sur une base que la maison ne montrera plus.', 'garage-piscine-07'],
    ['Aujourd’hui', 'Fouilles, dalle et blocs sont sous la plage et le muret. Rien n’a bougé.', 'garage-piscine-08', true],
  ]),
  'annexe-brique-foncee': temps([
    ['Gros œuvre et portique', 'Le portique métallique et les blocs portent l’annexe avant tout habillage.', 'annexe-06'],
    ['Élévation contre la maison', 'La nouvelle structure se raccorde à la maison existante.', 'annexe-07'],
    ['Parement en brique', 'La brique foncée referme l’ouvrage ; les menuiseries trouvent leurs ouvertures.', 'annexe-03'],
    ['Le volume fermé', 'Le portique et les blocs sont derrière la brique. Restent les menuiseries et l’aménagement du terrain.', 'annexe-02', true],
  ]),
  // Jury final 2 : la séquence de l'annexe bois reposait sur deux photos floues (annexe-01, annexe-08) ; retirée.
  'maison-brique-baie-cintree': temps([
    ['L’arche coffrée', 'Le coffrage et l’armature de la grande arche tiennent la forme avant la brique.', 'neuf-04'],
    ['Le pignon et le garage', 'Le pignon reçoit sa brique rouge-brun et la porte de garage sectionnelle ; les abords restent en terre.', 'neuf-02'],
    ['La baie cintrée', 'Le coffrage est parti, l’armature est dans l’arche : la brique la porte sans la montrer. Les menuiseries sont en place.', 'neuf-01', true],
  ]),
};

/** Révision finale (revue de collection) : photo de tête d'une fiche dont la vue la plus aboutie était rangée dans la
 *  séquence (ou absente). Vérifiées à l'œil : l'annexe finie sur sa terrasse, la baie cintrée posée, l'annexe en U avant
 *  ses menuiseries. Une photo de tête tirée de la séquence en sort et garde son texte en légende. */
export const TETES: Record<string, string> = {
  'annexe-bois-terrasse': 'annexe-05',
  'maison-brique-baie-cintree': 'neuf-01',
  'annexe-brique-foncee': 'annexe-02',
};

/** Jury final 3 (F2) : photos du même chantier absentes de la fiche (actifs.json, même `chantier`), ajoutées à la
 *  galerie. Annexe bois : la vue verticale nette (direct-2593) et la vue avant menuiseries (annexe-01, floue : boîte ≤ 480 px). */
export const EXTRAS: Record<string, string[]> = {
  'annexe-bois-terrasse': ['direct-2593', 'annexe-01'],
};

/** d15-08 : la séquence de garage-et-piscine sur l'accueil (mêmes étapes que la fiche ; les murs en blocs par une autre
 *  vue du même chantier, garage-piscine-07 ouvrant déjà l'accueil). */
export const SEQUENCE_ACCUEIL: Temps[] = temps([
  ['Fouilles et implantation', 'Contre la maison, la terre est ouverte ; des piquets marquent où passeront les murs.', 'garage-piscine-05'],
  ['Dalle en béton', 'Les attentes d’évacuation sortent du béton frais. La dalle coulée, elles ne bougent plus.', 'garage-piscine-06'],
  ['Murs en blocs', 'Le garage monte en blocs, sur une base que la maison ne montrera plus.', 'garage-piscine-03'],
  ['Aujourd’hui', 'La plage claire et le muret en pierre recouvrent tout ce travail. Dessous, rien n’a bougé.', 'garage-piscine-08', true],
]);

export const travauxDe = (r: Realisation) => TRAVAUX[r.slug] ?? [];

/** Déroulé : deux rédactions pour ne pas recopier les mêmes phrases d'une page à l'autre. */
export const ETAPES_ACCUEIL = [
  { titre: 'Échange', texte: fr('Vous nous parlez de votre projet, nous vous conseillons.'), duree: null },
  { titre: 'Devis', texte: fr('Vous recevez un devis clair et détaillé.'), duree: null },
  { titre: 'Chantier', texte: fr('Eric Depasse est présent chaque jour sur place et valide le travail étape après étape.'), duree: null },
];
export const ETAPES_PAGES = [
  { titre: 'Échange', texte: fr('Racontez les travaux prévus et les lieux concernés.'), duree: null },
  { titre: 'Devis', texte: fr('Le détail des postes, noir sur blanc.'), duree: null },
  { titre: 'Chantier', texte: fr('Le fondateur suit chaque journée aux côtés de son équipe.'), duree: null },
];

/** Jury final 2 (F1, R6) : déroulé propre à chaque page service (mêmes trois étapes que l'accueil, rédigées pour le
 *  service à partir des conseils ci-dessous et de methode ; aucun délai ni prix). */
const e3 = (a: string, b: string, c: string) => [
  { titre: 'Échange', texte: fr(a), duree: null }, { titre: 'Devis', texte: fr(b), duree: null }, { titre: 'Chantier', texte: fr(c), duree: null },
];
export const ETAPES_SERVICE: Record<string, ReturnType<typeof e3>> = {
  'construction-neuve': e3('Le terrain, les plans et le matériau des murs se regardent ensemble.', 'Terrassement, égouts, dalle et murs sont chiffrés poste par poste.', 'Le fondateur suit le gros œuvre sur place, des fouilles à la toiture.'),
  extensions: e3('L’usage de la pièce, la place au sol et le raccord à la maison d’abord.', 'Le volume, la toiture et les ouvertures sont détaillés ligne par ligne.', 'L’annexe se monte dehors ; le mur existant s’ouvre au moment convenu.'),
  renovation: e3('Ce que vous gardez, ce que vous ouvrez et l’usage futur des pièces.', 'Démolitions, poutres et reprises chiffrées dans l’ordre du chantier.', 'La structure est reprise avant les finitions, pièce par pièce.'),
  'toiture-facade': e3('L’état de la toiture ou des façades, photos à l’appui.', 'Support, isolant et couverture ou bardage, chacun sur sa ligne.', 'Le support est vérifié avant de poser l’isolant puis la finition.'),
  interieur: e3('La pièce, ses dimensions et le matériel déjà choisi ou non.', 'Canalisations, cloisons et finitions détaillées poste par poste.', 'Les réseaux passent avant le carrelage, dans l’ordre fixé au départ.'),
  exterieur: e3('La surface, la matière souhaitée et l’accès au jardin.', 'Préparation du sol, pentes, murets et revêtement chiffrés à part.', 'Niveaux et évacuations se règlent avant la première dalle.'),
};


/** Retours EG v3 (d15-06) : « Pour quels projets » en une phrase (tirée de REPERES). */
export const PROJETS: Record<string, string> = Object.fromEntries(Object.entries({
  'construction-neuve': 'Un terrain à préparer ou une maison à élever : terrassement, égouts, dalle et murs dans le même chantier.',
  renovation: 'Une grange à transformer, un mur à ouvrir, un bâtiment ancien à remettre en usage.',
  extensions: 'Une pièce, un bureau ou un abri pour la voiture, qui prolonge la maison avec son propre volume.',
  'toiture-facade': 'Une toiture plate à étancher, des murs à isoler ou une façade à habiller de bois ou d’Eternit.',
  interieur: 'Du carrelage d’une pièce à la salle de bain complète, des cloisons au grenier à aménager.',
  exterieur: 'Une terrasse, un pavage, des marches, des murets, un carport ou les abords d’une piscine.',
}).map(([k, v]) => [k, fr(v)]));

/** d15-06 : un encadré d'une phrase (tirée du premier conseil du service), en écho au concept. */
export const AVANT: Record<string, { titre: string; phrase: string }> = Object.fromEntries(Object.entries({
  'construction-neuve': ['Avant le premier coup de pelle', 'Une évacuation oubliée sous la dalle coûte cher à rattraper : tout se fixe avant d’ouvrir le chantier.'],
  renovation: ['Avant d’ouvrir un mur', 'Ce que porte le mur, l’ordre des démolitions et la pose des poutres se décident avant de toucher à la première brique.'],
  extensions: ['Avant de construire', 'Niveau du sol, toiture, évacuations et passage vers la maison se décident avant de couler.'],
  'toiture-facade': ['Avant d’isoler', 'L’état du support commande le reste : il se vérifie avant de poser l’isolant, puis la finition.'],
  interieur: ['Avant les finitions', 'Canalisations, câbles et cloisons passent avant le carrelage : l’ordre se fixe avant de commencer.'],
  exterieur: ['Avant de poser', 'Sous une terrasse ou une allée, niveaux, pente et évacuations se règlent avant la première dalle.'],
}).map(([k, [titre, phrase]]) => [k, { titre: fr(titre), phrase: fr(phrase) }]));

/** d15-05 : bloc d'appel de la page service. Titre propre au service ; `ordre` = les étapes réelles d'un chantier de ce
 *  service (tirées de ses conseils et de ses travaux compris, jamais « Échange · Devis · Chantier », commentaire 1). */
export const APPELS: Record<string, { titre: string; ordre: string[] }> = Object.fromEntries(Object.entries({
  'construction-neuve': ['Un terrain, un projet de maison ?', ['Implantation', 'fouilles et égouts', 'dalle', 'murs']],
  renovation: ['Un bâtiment à transformer ?', ['Protection des pièces voisines', 'démolitions', 'pose des poutres', 'finitions']],
  extensions: ['Une pièce en plus, un garage ?', ['Niveaux et évacuations', 'annexe montée dehors', 'ouverture du mur existant']],
  'toiture-facade': ['Une toiture ou une façade à reprendre ?', ['Vérification du support', 'isolant', 'couverture ou bardage']],
  interieur: ['Une salle de bain, une pièce à refaire ?', ['Canalisations et câbles', 'cloisons', 'carrelage et enduit']],
  exterieur: ['Une terrasse, une allée, des abords ?', ['Niveaux et pente', 'murets et évacuations', 'revêtement']],
}).map(([k, [titre, ordre]]) => [k, { titre: fr(titre as string), ordre: (ordre as string[]).map(fr) }]));

type Blocs = { titre: string; texte: string }[];
const blocs = (o: Record<string, [string, string][]>): Record<string, Blocs> =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.map(([titre, texte]) => ({ titre: fr(titre), texte: fr(texte) }))]));

/** Page service : préparation, fin de chantier et demande, rédigées pour chaque service (matière d'exemples.json). */
export const CONSEILS = blocs({
  'construction-neuve': [
    ['Avant le premier coup de pelle', 'L’ordre des travaux se fixe avant l’ouverture du chantier : implantation, fouilles, égouts, dalle, puis les murs. Pour le permis, interrogez le service urbanisme de votre commune. Une évacuation oubliée sous la dalle coûte cher à rattraper.'],
    ['En fin de gros œuvre', 'Faites le tour de l’ouvrage, façade par façade, et notez par écrit vos remarques avant de considérer le travail comme terminé.'],
    ['Pour votre demande', 'Joignez les plans s’il y en a, quelques photos du terrain, l’accès possible pour les engins et la surface envisagée. Précisez aussi le matériau souhaité : blocs, briques, pierre ou ossature bois.'],
  ],
  renovation: [
    ['Avant d’ouvrir un mur', 'Une ouverture de baie ou une transformation se prépare : ce que porte le mur, l’ordre des démolitions, la pose des poutres et la protection des pièces voisines.'],
    ['Habiter pendant les travaux', 'Rester chez soi dépend du chantier. Quand les murs porteurs sont touchés, la question des pièces disponibles, de l’eau et du courant se règle au moment de préparer le planning.'],
    ['Pour votre demande', 'Des photos de l’existant, l’âge approximatif du bâtiment et les pièces que vous voulez changer suffisent pour commencer. Indiquez vos priorités : elles guident le chiffrage poste par poste.'],
  ],
  extensions: [
    ['Avant de construire', 'Une annexe se raccorde à la maison : niveau du sol, toiture, évacuations et passage vers l’intérieur se décident avant de couler. Pour le permis, interrogez le service urbanisme de votre commune.'],
    ['Pendant le chantier', 'Une annexe se monte souvent dehors avant d’ouvrir le mur existant, ce qui limite la gêne à l’intérieur. Le moment de percer se choisit ensemble.'],
    ['Pour votre demande', 'Dites à quoi servira la pièce ou le garage, la place disponible au sol, et envoyez quelques photos de la façade concernée. Les plans existants aident à chiffrer au plus juste.'],
  ],
  'toiture-facade': [
    ['Avant d’isoler', 'L’état du support commande le reste : charpente, maçonnerie, évacuation des eaux et raccords autour des fenêtres. Il se vérifie avant de poser l’isolant, puis la couverture ou le bardage.'],
    ['Le choix des matériaux', 'La membrane EPDM s’emploie sur les toitures plates. En façade, le bardage se fait en bois ou en Eternit : deux rendus différents, à choisir selon la maison et l’entretien que vous acceptez.'],
    ['Pour votre demande', 'Une photo de chaque façade ou de la toiture, sa surface approximative et les traces d’humidité visibles nous permettent de comprendre le problème avant d’en parler.'],
  ],
  interieur: [
    ['Avant les finitions', 'Les canalisations, les câbles et les cloisons passent avant le carrelage et l’enduit. L’ordre des postes se fixe avant de commencer, pour ne pas défaire ce qui vient d’être posé.'],
    ['En fin de chantier', 'Faites le tour pièce par pièce : joints, alignements, portes et appareils. Notez vos remarques par écrit avant de considérer le travail comme terminé.'],
    ['Pour votre demande', 'Indiquez la pièce concernée, ses dimensions approximatives et le matériel que vous avez déjà choisi ou non. Quelques photos de l’état actuel aident beaucoup.'],
  ],
  exterieur: [
    ['Avant de poser', 'Sous une terrasse ou une allée, tout se joue dans la préparation : niveaux, pente pour l’eau, fondation des murets et évacuations. Ces choix se font avant la première dalle.'],
    ['En fin de chantier', 'Vérifiez les pentes, les bords et les raccords avec la maison, et notez vos remarques avant de clore le travail.'],
    ['Pour votre demande', 'La surface approximative, la matière souhaitée (pierre, klinkers, bois), l’accès au jardin et des photos des lieux permettent de préparer un devis détaillé.'],
  ],
});

/** Fiche réalisation : contexte (complète le texte des données) et conseil pour un projet du même genre. */
export const CONTEXTES: Record<string, string> = Object.fromEntries(Object.entries({
  'annexe-bois-terrasse': 'Le nouveau volume s’appuie sur la maison et s’ouvre sur le jardin. Le bois chaud du bardage répond aux panneaux gris, et la terrasse prolonge le sol de plain-pied devant les baies.',
  'annexe-brique-foncee': 'L’annexe a d’abord été montée en blocs autour d’un portique métallique, puis habillée de brique foncée. La pose des menuiseries et l’aménagement du terrain viennent après cette étape.',
  'maison-brique-baie-cintree': 'La pièce maîtresse de la façade est une grande baie cintrée. Il a fallu coffrer et armer l’arche avant de la charger de brique, puis poser les menuiseries, les portes et le garage.',
  'batiment-en-pierre': 'Au départ, une ancienne grange en pierre et brique dans un jardin en friche. La façade a reçu son isolation, puis son parement, avec un pignon vitré et un oculus qui font entrer la lumière.',
  'abords-pierre-bleue': 'La pierre bleue relie la rue, l’entrée et le garage : allée pavée, perron, marches et murets en blocs. Un caniveau à grille recueille l’eau avant qu’elle ne stagne devant la porte. L’ensemble reste dans une même gamme de gris, du seuil au trottoir.',
  'salle-de-bain-sous-toiture': 'La pièce tient sous la pente du toit, avec des fenêtres de toit et des poutres. La douche à carrelage noir et mosaïque prend la partie haute, la baignoire se glisse sous la pente. Le meuble vasque en bois clair réchauffe l’ensemble.',
  'garage-et-piscine': 'Contre la maison, un garage neuf et une piscine dans le jardin. Fouilles, dalle et murs en blocs viennent d’abord : la plage claire et le muret en pierre recouvrent ensuite tout ce travail.',
  'terrasses-et-allees': 'Plusieurs sols à vivre autour d’une maison : une terrasse en bois composite, des dalles grises bordées de gabions, des allées et des marches en pierre bleue jusqu’à l’entrée. Chaque matière tient sa place : le bois pour la terrasse de séjour, la pierre bleue pour les passages.',
  'combles-amenages': 'Sous la toiture, des combles deviennent des pièces à vivre : fenêtres de toit, poutre apparente, parquet et palier qui mène à une salle de bain à double vasque. Le résultat ajoute de la surface habitable sans toucher au volume de la maison.',
}).map(([k, v]) => [k, fr(v)]));

export const COMPARABLE: Record<string, string> = Object.fromEntries(Object.entries({
  'annexe-bois-terrasse': 'Pour une annexe semblable, dites-nous comment la pièce servira, de quel côté elle peut s’étendre et si vous voulez une terrasse au même niveau. Des photos de la façade arrière et les plans, s’ils existent, rendent le premier échange concret. Dites aussi ce que vous comptez faire vous-même.',
  'annexe-brique-foncee': 'Une annexe en brique se prépare avec la maison : teinte et format de la brique, emplacement des baies, portée à franchir sans pilier. Envoyez des photos de la façade existante et la surface que vous imaginez.',
  'maison-brique-baie-cintree': 'Une façade avec arche se dessine avant de se construire. Apportez les plans de votre architecte si vous en avez, des images de façades qui vous plaisent et l’emplacement des ouvertures : la suite du chiffrage en dépend. Précisez enfin le type de menuiserie envisagé et la teinte de brique souhaitée.',
  'batiment-en-pierre': 'Devant un bâtiment ancien, la première question porte sur l’état des murs et de la toiture. Décrivez ce que vous gardez, ce que vous ouvrez et l’usage futur ; quelques photos de chaque façade suffisent pour débuter. Indiquez si la maison sera occupée pendant les travaux et quelles pièces doivent rester utilisables.',
  'abords-pierre-bleue': 'Pour vos abords, notez la longueur de l’allée, la différence de niveau avec la porte et l’endroit où l’eau reste après la pluie. Ces trois indications changent beaucoup la préparation du sol. Une photo prise après une averse montre souvent mieux le problème qu’une longue description.',
  'salle-de-bain-sous-toiture': 'Une salle de bain sous pente demande de mesurer la hauteur disponible à l’endroit de la douche. Indiquez aussi l’arrivée d’eau la plus proche et ce que vous voulez garder : meuble, baignoire ou carrelage. Quelques photos des murs et du plafond actuels, poutres comprises, complètent utilement la demande.',
  'garage-et-piscine': 'Un garage et une piscine posent d’abord la question du terrain : accès pour les engins, pente, évacuations et distance à la maison. Envoyez des photos du jardin et les dimensions envisagées.',
  'terrasses-et-allees': 'Choisissez la matière selon l’usage : bois composite, grandes dalles ou pierre bleue. Précisez la surface, l’ensoleillement et les passages fréquents, et joignez des photos du jardin tel qu’il est aujourd’hui. Signalez les marches, les murets et les clôtures à conserver.',
  'combles-amenages': 'Avant d’aménager des combles, on vérifie la hauteur sous faîte, l’accès par l’escalier et l’isolation de la toiture. Une photo de la charpente et les dimensions au sol aident à cadrer le projet. Dites à quoi servira la pièce, combien de personnes l’occuperont et si une salle d’eau doit s’y ajouter. Ces réponses orientent le choix de l’escalier, des fenêtres et du sol.',
}).map(([k, v]) => [k, fr(v)]));

/** Fiche réalisation : ce qu'il faut regarder sur un ouvrage de ce type (conseil général, propre à chaque chantier). */
export const DETAILS: Record<string, string> = Object.fromEntries(Object.entries({
  'annexe-bois-terrasse': 'Un toit plat se juge à sa pente et à ses relevés d’étanchéité, que le bardage cache ensuite. Le bois et les panneaux gris se calepinent avec les baies coulissantes pour que les lignes tombent juste. La terrasse se pose au niveau du sol intérieur : l’eau doit donc s’écouler loin des baies, ce qui se prévoit avant les dalles. Un seuil bas et un appui bien drainé gardent les baies coulissantes faciles à franchir, été comme hiver.',
  'annexe-brique-foncee': 'Le portique métallique permet de grandes ouvertures là où un mur porteur gênerait. La brique foncée se pose après les blocs : joints, linteaux et appuis de fenêtre décident du rendu final. La baie courbe, elle, se prépare dès le gros œuvre, avant que le parement ne la referme.',
  'maison-brique-baie-cintree': 'Une arche repose sur un coffrage en bois tant que la maçonnerie n’a pas pris. La forme de la courbe, la largeur de la baie et la profondeur des menuiseries se décident donc avant de monter le premier rang. L’encadrement de pierre bleue de la porte s’accorde avec la brique dès cette étape. Les pignons et la porte de garage suivent la même brique, ce qui donne à la maison une seule tenue de la rue au jardin.',
  'batiment-en-pierre': 'Isoler un bâtiment ancien demande de garder les murs au sec et de traiter les liaisons avec la toiture et les ouvertures. Une ouverture nouvelle dans un pignon se prépare avec un linteau dimensionné pour la charge. La pierre reprend ensuite sa place dehors, et l’intérieur gagne en confort. L’oculus, petite ouverture ronde, éclaire le haut du volume sans ouvrir toute la façade, et la porte en bois garde le caractère de l’ancienne grange.',
  'abords-pierre-bleue': 'La pierre bleue supporte bien le passage et vieillit avec une teinte plus douce. Le soin se joue sous les pavés : fondation stable, pente régulière et évacuation près de la porte. Les marches se calent sur la hauteur du seuil pour que la montée reste confortable. Un muret bas avec ses jardinières sépare l’allée de la rue sans la fermer, et les bords restent nets quand les pavés sont bien calés.',
  'salle-de-bain-sous-toiture': 'Placer la douche là où la hauteur est la plus grande évite de se baisser pour y entrer. Sous un toit, la ventilation et l’étanchéité derrière les carreaux comptent autant que le choix des matériaux. La mosaïque de la douche se prolonge jusqu’à la baignoire et lie les deux coins de la pièce. Le bois suspendu dégage le sol, qui reste facile à entretenir. Le miroir et le meuble suspendu se posent après les carreaux, à une hauteur choisie avec vous, en tenant compte des poutres et de la fenêtre.',
  'garage-et-piscine': 'Autour d’une piscine, les niveaux de la plage et l’évacuation de l’eau de pluie se règlent avant de poser les carreaux. Les murs du garage, eux, restent visibles : leur alignement se vérifie à chaque rang.',
  'terrasses-et-allees': 'Une terrasse en bois composite sur deux niveaux suit la pente du terrain sans grand remblai. Des gabions tiennent une terre en place et laissent passer l’eau, tandis que le claustra coupe la vue sans fermer le jardin. Les marches en pierre bleue relient ces niveaux sans rupture. Un portail en bois ferme le fond de la terrasse et laisse passer les outils de jardin comme les poubelles.',
  'combles-amenages': 'Autour de l’escalier, un garde-corps à bonne hauteur sécurise le palier dès que la pièce sert. Les fenêtres de toit donnent la lumière, mais la hauteur sous pente décide de l’usage : lit, bureau ou rangements bas. Le parquet se pose une fois l’isolation et les câbles en place. La poutre apparente reste comme repère dans la pièce. Les prises, les points lumineux et le chauffage se placent avant de refermer les rampants, sans quoi il faut rouvrir les plaques.',
}).map(([k, v]) => [k, fr(v)]));
