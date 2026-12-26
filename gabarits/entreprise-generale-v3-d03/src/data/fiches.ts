// Textes du gabarit (voix éditoriale C2) : reformulent les sujets et les inclus du dossier, sans fait ajouté.
import { fr, frProfond } from '../lib/fr';
import { photo as f } from './photos';
import { site } from './site';
import exemples from './client/exemples.json';

/** Ce que c'est, par service. */
export const SERVICE_TEXTE: Record<string, string[]> = frProfond({
  'construction-neuve': [
    'Une construction neuve commence sous terre : le terrain est nivelé, les égouts sont posés, la dalle est coulée.',
    'Viennent ensuite les murs, montés en blocs, en briques, en pierre ou en pierre bleue, ou une ossature en bois écologique.',
  ],
  renovation: [
    'Rénover, c’est partir de ce qui tient déjà debout : une grange, un bâtiment ancien, une maison qui ne suit plus votre façon de vivre.',
    'On y ouvre une baie, on transforme les pièces, on réorganise les volumes.',
  ],
  extensions: [
    'Quand la maison devient trop petite, une annexe ou un garage lui ajoute un volume.',
    'Le gros œuvre s’élève contre l’existant, puis viennent la toiture, les menuiseries et les abords.',
  ],
  'toiture-facade': [
    'L’enveloppe protège tout le reste : une toiture plate étanche, une isolation continue, un bardage qui habille la façade.',
    'Le bardage termine le travail et donne au bâtiment son aspect extérieur.',
  ],
  interieur: [
    'À l’intérieur, les travaux vont de la salle de bain au grenier : cloisons, faux plafonds, carrelage, isolation.',
    'Un escalier en béton ou un grenier aménagé rendent de nouvelles pièces praticables.',
  ],
  exterieur: [
    'Autour de la maison : des pavages, une terrasse, des murets ou des murs en gabion, les abords d’une piscine, un carport.',
    'La pierre bleue, les klinkers et le bois sont les matières de ces abords.',
  ],
});

/** Contexte et travaux par réalisation (sujets d'actifs.json uniquement). */
export interface Rangee { nom: string; texte: string; photos: string[] }
export const FICHE: Record<string, { contexte: string; travaux: string[] }> = frProfond({
  'annexe-bois-terrasse': {
    contexte: 'La maison gagne une pièce de plain-pied qui s’ouvre sur le jardin. Le volume, à toit plat, mêle le bois et des panneaux gris ; le bardage en bois habille aussi ses angles.',
    travaux: ['Volume à toit plat', 'Bardage bois et panneaux gris', 'Baies coulissantes vers la terrasse', 'Terrasse en grands carreaux clairs'],
  },
  'annexe-brique-foncee': {
    contexte: 'Une annexe en brique foncée qui s’articule en plusieurs volumes contre la maison. Une structure métallique dégage de larges ouvertures vers le jardin.',
    travaux: ['Élévation en blocs', 'Structure métallique pour les grandes ouvertures', 'Parement en brique foncée', 'Toiture plate en plusieurs volumes'],
  },
  'maison-brique-baie-cintree': {
    contexte: 'Une maison neuve en brique, dont la façade s’ouvre sur une grande baie cintrée. L’arche est coffrée et armée avant que la menuiserie ne trouve sa place.',
    travaux: ['Maçonnerie en blocs et parement en brique', 'Coffrage et armature de la grande arche', 'Pose de la baie cintrée', 'Encadrement de porte en pierre bleue'],
  },
  'batiment-en-pierre': {
    contexte: 'Une ancienne grange en pierre et brique est transformée. Sa façade est isolée et le pignon s’ouvre par un grand vitrage.',
    travaux: ['Isolation de la façade', 'Parement en pierre', 'Pignon vitré et oculus', 'Porte en bois'],
  },
  'abords-pierre-bleue': {
    contexte: 'L’entrée de la maison est refaite en pierre bleue, de la rue jusqu’à la porte. Les marches, le palier et les murets se répondent.',
    travaux: ['Pavage en pierre bleue', 'Marches d’entrée et palier', 'Muret en blocs noirs et jardinières', 'Caniveau à grille'],
  },
  'salle-de-bain-sous-toiture': {
    contexte: 'Sous la pente du toit, une salle de bain trouve sa place avec une douche et une baignoire. La poutre et les fenêtres de toit sont conservées à la vue.',
    travaux: ['Douche carrelée et mosaïque', 'Baignoire sous pente', 'Meuble vasque en bois suspendu'],
  },
  'garage-et-piscine': {
    contexte: 'Le chantier part du terrain nu : terrassement, fondations, puis élévation en blocs. La piscine reçoit sa plage en grands carreaux clairs.',
    travaux: ['Terrassement et fondations', 'Dalle en béton', 'Élévation du garage en blocs', 'Plage de piscine et muret en pierre'],
  },
  'terrasses-et-allees': {
    contexte: 'Plusieurs espaces extérieurs prennent forme : terrasses, mur en gabions et allées. Le bois composite et la pierre bleue se partagent les surfaces.',
    travaux: ['Terrasses en bois composite ou dallées', 'Mur en gabions, claustra et portail en bois', 'Allées et marches en pierre bleue'],
  },
  'combles-amenages': {
    contexte: 'Les combles deviennent une pièce à vivre sous les fenêtres de toit. Un accès mène à une salle de bain.',
    travaux: ['Pose du parquet', 'Enduit des murs et des sous-pentes', 'Accès à la salle de bain'],
  },
});


/** Vue d'en-tête et galerie de chaque fiche : rangées nommées d'après ce que montrent les photos (sujets d'actifs.json),
 *  la vue la plus aboutie d'abord ; aucune photo floue écartée par le cahier. Un chantier en cours n'est pas dit fini. */
export const GALERIE: Record<string, { tete: string; rangees: Rangee[] }> = frProfond({
  'annexe-bois-terrasse': { tete: f('annexe-05'), rangees: [] },
  'annexe-brique-foncee': { tete: f('annexe-04'), rangees: [
    { nom: 'Les volumes en brique', texte: 'Le parement foncé habille le volume d’angle et les ouvertures sur le jardin.', photos: [f('annexe-03'), f('annexe-02')] },
    { nom: 'Le gros œuvre', texte: 'Blocs et ossature métallique : la structure qui porte les grandes ouvertures, dont une baie courbe.', photos: [f('annexe-07'), f('annexe-06')] },
  ] },
  'maison-brique-baie-cintree': { tete: f('neuf-01'), rangees: [
    { nom: 'L’arche', texte: 'Avant la menuiserie, le coffrage et l’armature donnent sa courbe à la grande baie.', photos: [f('neuf-04')] },
    { nom: 'Les autres façades', texte: 'Brique et pierre sur une même maison : les murs se montent en blocs, en brique, en pierre ou en pierre bleue, selon la façade voulue.', photos: [f('neuf-03'), f('neuf-07'), f('neuf-02')] },
  ] },
  'batiment-en-pierre': { tete: f('transformation-03'), rangees: [
    { nom: 'Avant les travaux', texte: '', photos: [f('transformation-01')] },
    { nom: 'L’isolation', texte: 'L’isolation des façades se pose avant la finition, sur le bâtiment existant.', photos: [f('transformation-02')] },
  ] },
  'abords-pierre-bleue': { tete: f('exterieur-04'), rangees: [
    { nom: 'Côté rue', texte: 'Le pavage en pierre bleue et le muret mènent de la rue à la façade.', photos: [f('exterieur-05'), f('exterieur-01')] },
    { nom: 'Le perron', texte: 'Les marches et le palier en pierre bleue devant la porte.', photos: [f('exterieur-03')] },
  ] },
  'salle-de-bain-sous-toiture': { tete: f('sanitaire-08'), rangees: [
    { nom: 'Douche et baignoire', texte: '', photos: [f('sanitaire-04'), f('sanitaire-05')] },
  ] },
  'garage-et-piscine': { tete: f('garage-piscine-08'), rangees: [
    { nom: 'Du terrain à la dalle', texte: 'Les fouilles contre la maison, les fondations, puis la dalle coulée avec ses évacuations.', photos: [f('garage-piscine-05'), f('garage-piscine-04'), f('garage-piscine-06')] },
    { nom: 'L’élévation', texte: 'Les murs du garage montent en blocs.', photos: [f('garage-piscine-07')] },
  ] },
  'terrasses-et-allees': { tete: f('terrasse-02'), rangees: [
    { nom: 'La terrasse sous pergola', texte: 'Une deuxième terrasse dallée, couverte d’une pergola.', photos: [f('terrasse-03')] },
    { nom: 'Les allées', texte: 'Un escalier, une allée latérale et leurs bordures, tout en pierre bleue.', photos: [f('terrasse-07'), f('terrasse-05')] },
  ] },
  'combles-amenages': { tete: f('renovation-03'), rangees: [
    { nom: 'Sous la pente', texte: 'L’accès à la salle de bain, une sous-pente éclairée par sa fenêtre de toit, le parquet posé.', photos: [f('renovation-01'), f('renovation-05'), f('renovation-02')] },
  ] },
});

/** Les travaux d'un service, dits autrement qu'à l'accueil (même ordre que services[].inclus, rien d'ajouté). */
export const INCLUS: Record<string, { titre: string; texte: string }[]> = frProfond({
  'construction-neuve': [
    { titre: 'Terrasser et niveler', texte: 'Des fouilles de petite envergure, puis un terrain remis de niveau.' },
    { titre: 'Poser l’égouttage', texte: 'Les évacuations sont en place avant que la dalle ne les recouvre.' },
    { titre: 'Couler la dalle', texte: 'Une dalle en béton sur le terrain préparé.' },
    { titre: 'Monter les murs', texte: 'En blocs, en brique, en pierre ou en pierre bleue, selon la façade voulue.' },
    { titre: 'Construire en bois', texte: 'L’autre manière de monter les murs : une ossature en bois écologique.' },
  ],
  renovation: [
    { titre: 'Reprendre un bâtiment ancien', texte: 'Une grange ou une vieille bâtisse reprise et transformée.' },
    { titre: 'Ouvrir une baie', texte: 'Un mur ou une façade s’ouvre sur une nouvelle baie.' },
    { titre: 'Transformer les pièces', texte: 'Les volumes sont redistribués pour suivre votre façon de vivre.' },
  ],
  extensions: [
    { titre: 'Ajouter une annexe', texte: 'Un volume construit contre la maison, du gros œuvre à la toiture.' },
    { titre: 'Construire un garage', texte: 'Un garage élevé en blocs sur sa dalle.' },
  ],
  'toiture-facade': [
    { titre: 'Couvrir un toit plat', texte: 'Une toiture plate rendue étanche par une couverture EPDM.' },
    { titre: 'Isoler', texte: 'L’isolation du toit ou des façades, posée avant la finition.' },
    { titre: 'Habiller la façade', texte: 'Un bardage en bois ou en Eternit, choisi selon le bâtiment.' },
  ],
  interieur: [
    { titre: 'Carreler', texte: 'La pose du carrelage et ses finitions, au sol comme au mur.' },
    { titre: 'Cloisonner', texte: 'Des cloisons et des faux plafonds, puis les plaques enduites.' },
    { titre: 'Isoler par l’intérieur', texte: 'Les murs et les sols isolés depuis l’intérieur de la maison.' },
    { titre: 'Équiper la salle de bain', texte: 'Une douche à l’italienne, les sanitaires et le WC.' },
    { titre: 'Aménager le grenier', texte: 'Le grenier devient une pièce sous les fenêtres de toit.' },
    { titre: 'Couler un escalier', texte: 'Un escalier en béton pour relier les niveaux.' },
  ],
  exterieur: [
    { titre: 'Paver et daller', texte: 'Des allées et des cours en pavés ou en dalles.' },
    { titre: 'Poser une terrasse', texte: 'En pierre, en klinkers ou en bois.' },
    { titre: 'Monter un muret', texte: 'Un muret maçonné ou un mur en gabions.' },
    { titre: 'Border la piscine', texte: 'La plage autour du bassin, en dalles.' },
    { titre: 'Construire un carport', texte: 'Un abri ouvert pour la voiture.' },
  ],
});

/** Matière d'exemples.json (réécrite pour le métier, jamais complétée). */
const matiere = (id: string) => fr((exemples as { id: string; matiere: string }[]).find((x) => x.id === id)?.matiere ?? '') || null;
export const PREPARATION = matiere('preparation-chantier');
export const FIN_CHANTIER = matiere('fin-de-chantier');
export const PREPARER_DEMANDE = matiere('preparer-sa-demande');

/** Questions propres au service : la FAQ des données (« Qui suit le chantier ? ») et une question d'exemples.json. */
const TVA = { q: 'Que noter avant de rénover ?', r: matiere('tva-renovation') };
const PREPARER = { q: 'Que joindre à la demande de devis ?', r: PREPARER_DEMANDE };
const QUESTION_SERVICE: Record<string, { q: string; r: string | null }> = {
  'construction-neuve': PREPARER,
  renovation: TVA,
  extensions: { q: 'Peut-on rester chez soi pendant les travaux ?', r: matiere('vivre-pendant-les-travaux') },
  'toiture-facade': TVA,
  interieur: TVA,
  exterieur: PREPARER,
};
/** Jury final3 : une seconde question par service (FAQ des données ou exemples.json), jamais la même que la première. */
const VIVRE = { q: 'Peut-on rester chez soi pendant les travaux ?', r: matiere('vivre-pendant-les-travaux') };
const sansFine = (t: string) => t.replace(/[\u00a0\u202f]/g, ' ');
const faqDonnee = (q: string) => { const x = (site.faq ?? []).find((y) => sansFine(y.q) === q); return x ? { q: x.q, r: x.r } : { q, r: null }; };
const SECONDE: Record<string, { q: string; r: string | null }> = {
  'construction-neuve': faqDonnee('Où intervenez-vous ?'),
  renovation: VIVRE,
  extensions: PREPARER,
  'toiture-facade': PREPARER,
  interieur: VIVRE,
  exterieur: faqDonnee('Où intervenez-vous ?'),
};
export const questionsDu = (id: string) => [QUESTION_SERVICE[id], SECONDE[id]]
  .filter((x): x is { q: string; r: string } => !!x?.r).map((x) => ({ q: fr(x.q), r: x.r }));
export const questionDu = (id: string) => {
  const x = QUESTION_SERVICE[id];
  return x?.r ? { q: fr(x.q), r: x.r } : null;
};
/** « Bon à savoir » d'une fiche, selon son service (même source). */
export const BON_A_SAVOIR = (id: string | undefined) => (id && QUESTION_SERVICE[id] !== PREPARER ? questionDu(id) : null);
