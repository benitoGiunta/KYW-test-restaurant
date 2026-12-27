// Direction d05 « Ton sur ton » : teinte de matière, couverture et contenu propre à chaque réalisation.
// Tout est tiré des textes de donnees.json et des sujets d'actifs.json.
import { site } from './site';
import { fr } from '../lib/fr';
import actifsBruts from './client/actifs.json';

export type Teinte = 'pierre' | 'brique' | 'bois';
const p = (n: string) => `photos/${n}.webp`;

export interface FicheD05 {
  teinte: Teinte;
  /** Photo de carte et d'en-tête ; null sur la fiche dont la séquence montre déjà toutes les vues. */
  couverture: string;
  enTete?: boolean;
  /** La matière qui donne sa teinte à la fiche, et où elle se trouve sur le chantier. */
  matiere: string;
  /** Poste et ce que les photos en montrent. */
  travaux: [string, string][];
  sequence?: { titre: string; texte: string; photo: string }[];
  /** Question de fin de fiche, propre au chantier, et ce qu'il est utile d'envoyer pour un projet semblable. */
  question: string;
  suite: string;
  /** Postes des services (inclus de donnees.json, texte exact) que montre le chantier. */
  postes: string[];
}

export const FICHES: Record<string, FicheD05> = {
  'abords-pierre-bleue': { teinte: 'pierre', couverture: p('exterieur-05'),
    matiere: 'La pierre bleue des marches, du palier et du pavage, face aux moellons de la façade.',
    travaux: [
      ['Marches d’entrée et palier', 'Quelques marches en pierre bleue mènent à un palier devant la porte en bois ; la pierre reprend le gris de la façade en moellons.'],
      ['Pavage devant le garage', 'Le pavage part de la porte de garage et rejoint le pied de l’escalier d’entrée, dans la même pierre.'],
      ['Muret et jardinières', 'Côté rue, un muret en blocs noirs tient les plantations et ferme le pavage.'],
    ],
    question: 'Une entrée ou des marches à reprendre ?',
    suite: 'Une photo de l’entrée telle qu’elle est aujourd’hui et la surface à paver aident à préparer le devis.',
    postes: ['Pavage et dallage', 'Murets et murs en gabion'] },
  'maison-brique-baie-cintree': { teinte: 'brique', couverture: p('neuf-01'),
    matiere: 'La brique rouge-brun des façades et de l’arche, avec la pierre bleue autour de la porte.',
    travaux: [
      ['Façades en brique', 'Les pignons montent d’abord en blocs, puis la brique rouge-brun habille les façades, sous échafaudage.'],
      ['Arche coffrée et armée', 'La grande arche est coffrée et armée avant d’être maçonnée en brique : c’est elle qui porte la baie.'],
      ['Grande baie cintrée', 'La baie suit la courbe de l’arche ; à l’arrière, d’autres baies vitrées se placent en retrait sous un porte-à-faux.'],
      ['Entrée et garage', 'La porte d’entrée double est encadrée de pierre bleue ; un pignon reçoit la porte de garage sectionnelle.'],
    ],
    question: 'Une maison neuve en projet ?',
    suite: 'Avec les plans du projet, le gros œuvre fait l’objet d’un devis clair et détaillé, de la maçonnerie aux baies.',
    postes: ['Maçonnerie en blocs, briques, pierre, pierre bleue'] },
  'annexe-bois-terrasse': { teinte: 'bois', couverture: p('recadrages/annexe-05'),
    matiere: 'Le bois clair du bardage et de la sous-face, posé à côté de panneaux gris.',
    travaux: [
      ['Volume à toit plat', 'L’annexe ajoute une pièce basse contre la maison, couverte d’un toit plat.'],
      ['Bardage en bois et panneaux gris', 'Le bardage en bois clair alterne avec des panneaux gris ; à l’angle, la sous-face reprend le même bois.'],
      ['Baies vers la terrasse', 'De larges baies vitrées ouvrent la pièce sur une terrasse en dalles claires.'],
    ],
    question: 'Une pièce en plus, côté jardin ?',
    suite: 'Dites-nous la pièce que vous voulez ajouter et où elle s’ouvrirait sur le jardin : la liste des travaux part de là.',
    postes: ['Annexes', 'Bardage bois ou Eternit', 'Pavage et dallage'] },
  'batiment-en-pierre': { teinte: 'pierre', couverture: p('recadrages/transformation-03'),
    matiere: 'La pierre du parement, posée sur la façade de l’ancienne grange.',
    travaux: [
      ['Isolation de la façade', 'La façade est isolée par l’extérieur avant de recevoir son nouveau parement.'],
      ['Parement en pierre', 'La façade reçoit un parement en pierre ; les abords sont encore en terre.'],
      ['Pignon vitré', 'Le pignon s’ouvre par un grand vitrage ; un oculus et une porte en bois complètent la façade.'],
    ],
    sequence: [
      { titre: 'Avant les travaux', texte: 'Une ancienne grange en pierre et en brique, avant sa transformation.', photo: p('recadrages/transformation-01') },
      { titre: 'L’isolation de la façade', texte: 'La façade est isolée par l’extérieur : l’isolant passe sous le futur parement, les murs anciens restent en place.', photo: p('recadrages/transformation-02') },
      { titre: 'Le parement en pierre', texte: 'Le parement en pierre habille l’isolant ; le pignon s’ouvre sur une grande vitre.', photo: p('recadrages/transformation-03') },
    ],
    question: 'Un bâtiment ancien à transformer ?',
    suite: 'Quelques photos du bâtiment tel qu’il est, même abîmé, aident à en parler dès le premier échange.',
    postes: ['Rénovation de grange ou de bâtiments anciens', 'Isolation'] },
  'salle-de-bain-sous-toiture': { teinte: 'bois', couverture: p('recadrages/sanitaire-05'),
    matiere: 'Le bois du meuble vasque, posé contre le carrelage foncé.',
    travaux: [
      ['Douche carrelée', 'La douche est carrelée de foncé et relevée d’une bande de mosaïque.'],
      ['Baignoire sous la pente', 'La baignoire se glisse sous le rampant du toit, avec un tablier foncé.'],
      ['Meuble vasque suspendu', 'Le meuble vasque en bois est fixé au mur, au-dessus du sol, à côté de la douche.'],
    ],
    question: 'Une salle de bain sous le toit ?',
    suite: 'Une photo de la pièce et la forme de la pente aident à voir ce qui trouve sa place sous le toit.',
    postes: ['Salle de bain, douche italienne, sanitaires et WC', 'Pose et finitions de carrelage'] },
  'garage-et-piscine': { teinte: 'brique', couverture: p('recadrages/garage-piscine-08'),
    matiere: 'Les blocs des murs et le béton de la dalle, jusqu’à la plage claire de la piscine.',
    travaux: [
      ['Terrassement', 'Les fouilles s’ouvrent contre la maison et le terrain est implanté.'],
      ['Fondations', 'Les fondations sont ferraillées et coulées sur place, bétonnière et sable à pied d’œuvre.'],
      ['Dalle et évacuations', 'La dalle de béton est coulée après la pose des évacuations.'],
      ['Murs et plage de piscine', 'Les murs montent en blocs ; la piscine reçoit une plage en grandes dalles claires.'],
    ],
    sequence: [
      { titre: 'Le terrassement', texte: 'Le terrain est ouvert contre la maison et l’implantation piquetée avant les fondations.', photo: p('recadrages/garage-piscine-05') },
      { titre: 'Les fondations', texte: 'Les fondations sont ferraillées et coulées sur place.', photo: p('garage-piscine-04') },
      { titre: 'La dalle', texte: 'Les évacuations sont posées avant la dalle : rien à recasser ensuite pour les raccorder.', photo: p('recadrages/garage-piscine-06') },
      { titre: 'Les murs montent', texte: 'Les murs montent en blocs sur la dalle.', photo: p('recadrages/garage-piscine-07') },
    ],
    question: 'Un garage ou une piscine à construire ?',
    suite: 'Envoyez le plan du terrain et l’emplacement prévu : le terrassement se prépare à partir de là.',
    postes: ['Terrassement de petite envergure, nivellement', 'Dalle en béton', 'Maçonnerie en blocs, briques, pierre, pierre bleue', 'Abords de piscine'] },
  'annexe-brique-foncee': { teinte: 'brique', couverture: p('annexe-03'),
    matiere: 'La brique foncée du parement, posée sur les blocs et l’acier du gros œuvre.',
    travaux: [
      ['Gros œuvre en blocs', 'Les murs de l’annexe s’élèvent en blocs contre la maison, au bord des terres de fouille.'],
      ['Structure métallique', 'Un portique en acier, tenu par des étais pendant le chantier, reprend les charges des grandes ouvertures.'],
      ['Parement en brique foncée', 'La brique foncée couvre le volume d’angle ; les baies attendent leurs menuiseries.'],
    ],
    sequence: [
      { titre: 'Les blocs et l’acier', texte: 'Une structure métallique reprend les charges ; les murs en blocs montent autour.', photo: p('annexe-07') },
      { titre: 'Le portique sur étais', texte: 'Le portique sur étais tient l’ouverture pendant que la baie courbe se construit.', photo: p('annexe-06') },
      { titre: 'Le gros œuvre fermé', texte: 'Le parement en brique foncée ferme le gros œuvre ; les ouvertures donnent sur le jardin.', photo: p('recadrages/annexe-02') },
    ],
    question: 'Une annexe à monter contre la maison ?',
    suite: 'Avec une photo de la façade concernée et vos plans, la structure et le gros œuvre font l’objet d’un devis clair et détaillé.',
    postes: ['Annexes', 'Maçonnerie en blocs, briques, pierre, pierre bleue'] },
  'terrasses-et-allees': { teinte: 'pierre', couverture: p('terrasse-02'),
    matiere: 'La pierre bleue des allées et des marches, à côté des dalles grises et du bois composite.',
    travaux: [
      ['Terrasse en bois composite', 'Une terrasse sur deux niveaux devant la maison, qui descend vers la pelouse.'],
      ['Dalles grises et mur en gabions', 'De grandes dalles grises, un mur en gabions, une claustra et un portail en bois ; ailleurs, une terrasse dallée sous une pergola à lames.'],
      ['Allées et marches en pierre bleue', 'Une allée latérale longe la maison et un escalier descend entre deux bordures.'],
    ],
    question: 'Une terrasse ou une allée à créer ?',
    suite: 'Dites-nous la matière qui vous tente, bois, dalles ou pierre, et la surface à couvrir.',
    postes: ['Terrasse en pierre, klinkers ou bois', 'Murets et murs en gabion', 'Pavage et dallage'] },
  'combles-amenages': { teinte: 'bois', couverture: p('renovation-03'),
    matiere: 'La poutre ancienne laissée en vue, au-dessus du parquet posé.',
    travaux: [
      ['Plaques et enduits', 'Sous la pente, les plaques de plâtre sont posées, puis les murs enduits.'],
      ['Fenêtres de toit', 'Des fenêtres de toit éclairent la pièce, de part et d’autre de la poutre ancienne.'],
      ['Parquet et salle de bain', 'Le parquet est posé ; depuis le palier, une porte ouvre sur une salle de bain à double vasque.'],
    ],
    question: 'Un grenier à rendre habitable ?',
    suite: 'Une photo du grenier et la hauteur sous la poutre aident à préparer le chiffrage.',
    postes: ['Aménagement de grenier', 'Cloisons, faux plafonds et enduit des plaques'] },
};

export const fiche = (slug: string): FicheD05 | null => FICHES[slug] ?? null;
export const teinte = (slug: string): Teinte => FICHES[slug]?.teinte ?? 'pierre';
export const couverture = (slug: string): string | null => FICHES[slug]?.couverture ?? null;
/** Largeur maximale d'affichage d'une photo (actifs.json). */
export const plafond = (src: string): string => `max-width:${site.actifs[src]?.largeur_max ?? 1600}px;margin-inline:auto`;

/** Réalisations passées une à une à l'accueil (cinq services au moins, teintes alternées). */
// Révision 1 : le héros montre l'annexe bardée (extensions) ; la rangée ouvre sur la maison neuve et ne répète pas l'annexe.
export const ACCUEIL = ['maison-brique-baie-cintree', 'batiment-en-pierre', 'salle-de-bain-sous-toiture', 'annexe-brique-foncee', 'abords-pierre-bleue', 'garage-et-piscine'];

/** Une photo et un repère rédigé par service. */
export const SERVICES_D05: Record<string, { photo: string; repere: string }> = {
  'construction-neuve': { photo: p('neuf-04'), repere: fr('Avant l’ouverture d’un chantier, mieux vaut avoir arrêté l’ordre des travaux et les pièces qui doivent rester utilisables. Pour savoir si un permis est nécessaire, interrogez le service urbanisme de votre commune.') },
  renovation: { photo: p('recadrages/transformation-04'), repere: fr('Dans un bâtiment ancien, l’état des murs et ce que cache un doublage pèsent dans le chiffrage. Dites-nous d’abord ce que vous voulez changer : la liste des travaux part de là.') },
  extensions: { photo: p('recadrages/annexe-05'), repere: fr('Une annexe se monte souvent à l’extérieur avant d’ouvrir le mur existant, ce qui limite la gêne si vous habitez sur place. La question se règle en préparant le chantier.') },
  'toiture-facade': { photo: p('recadrages/transformation-08'), repere: fr('Pour chiffrer une toiture ou une façade, quelques photos de l’existant font déjà beaucoup, avec les plans s’il y en a. Précisez aussi ce qui vous gêne aujourd’hui.') },
  interieur: { photo: p('recadrages/sanitaire-04'), repere: fr('À la fin d’un chantier, faites le tour des pièces et des façades et notez par écrit vos remarques avant de considérer les travaux comme terminés.') },
  exterieur: { photo: p('terrasse-03'), repere: fr('Pierre, klinkers ou bois : dites-nous la matière qui vous plaît et la surface à couvrir. Quelques photos de l’existant aident à préparer le devis.') },
};

/** Sous-titre du héros des pages service (retours EG v3-b, d05-07) : tiré des `inclus` du service, jamais son résumé. */
export const SOUS_TITRE: Record<string, string> = {
  'construction-neuve': fr('Une maison, un garage ou un volume monté depuis le terrain : terrassement, égouttage, dalle, puis murs en blocs, en brique ou en pierre.'),
  renovation: fr('Redonner un usage à une grange ou à un bâtiment ancien, ouvrir une baie, revoir l’organisation d’une maison existante.'),
  extensions: fr('Une pièce de plus, une annexe ou un garage contre la maison, du gros œuvre au parement.'),
  'toiture-facade': fr('Une toiture plate sous membrane EPDM, l’isolation, puis un bardage en bois ou en Eternit pour habiller les façades.'),
  interieur: fr('Cloisons, faux plafonds, isolation, carrelage et salle de bain complète, jusqu’au grenier aménagé ou à l’escalier en béton.'),
  exterieur: fr('Allées pavées ou dallées, terrasses en pierre, en klinkers ou en bois, murets, gabions, abords de piscine et carport.'),
};

/** Contexte de fiche : uniquement ce que montrent les photos du chantier. */
export const CONTEXTE: Record<string, string> = {
  'abords-pierre-bleue': 'Côté rue, l’entrée se reprend d’un seul tenant : le perron et ses marches montent vers la porte en bois, le pavage passe devant le garage et un muret borde les jardinières. La pierre bleue répond à la façade en moellons.',
  'maison-brique-baie-cintree': 'La maison neuve se construit autour d’une grande arche, coffrée puis armée avant de recevoir sa baie. La brique rouge-brun habille les pignons, la pierre bleue encadre la porte d’entrée et une porte sectionnelle ferme le garage.',
  'annexe-bois-terrasse': 'L’annexe ajoute un volume bas à la maison, habillé de bois clair et de panneaux gris. De larges baies coulissantes ouvrent la pièce sur la terrasse en dalles, de plain-pied avec le jardin.',
  'batiment-en-pierre': 'Au départ, une ancienne grange en pierre et en brique, au milieu d’un jardin en friche. La façade est isolée, puis elle reçoit un parement en pierre, avec un pignon vitré, un oculus et une porte en bois.',
  'salle-de-bain-sous-toiture': 'La pente du toit commande l’aménagement : la baignoire se glisse sous le rampant, la douche prend un carrelage noir relevé d’une bande de mosaïque, et le meuble vasque en bois reste suspendu au-dessus du sol.',
  'garage-et-piscine': 'Le chantier part d’un terrain ouvert contre la maison : fouilles et implantation, ferraillage des fondations, dalle coulée puis murs en blocs. La piscine enterrée reçoit enfin une plage claire et un muret en pierre.',
  'annexe-brique-foncee': 'L’annexe dessine un volume d’angle face au jardin. Une structure métallique reprend les charges des grandes ouvertures pendant que les murs en blocs s’élèvent, puis la brique foncée vient les couvrir.',
  'terrasses-et-allees': 'Plusieurs façons de sortir de chez soi : une terrasse en bois composite sur deux niveaux, des grandes dalles grises bordées d’un mur en gabions, et des allées en pierre bleue qui longent la brique ou descendent par marches.',
  'combles-amenages': 'Le grenier devient une pièce à vivre, éclairée par des fenêtres de toit, avec la poutre ancienne laissée en vue. Le parquet est posé et une porte mène à une salle de bain à double vasque, de plain-pied avec le palier de l’étage.',
};

/** Questions propres à chaque service, tirées d'exemples.json (méthode, conseils) : jamais celle déjà dite en repère. */
const Q = {
  demande: { q: fr('Que joindre à une demande de devis ?'), r: fr('Les plans s’il y en a, quelques photos de l’existant et vos priorités. Plus la demande est précise, plus le devis peut être clair et détaillé.') },
  fin: { q: fr('Que vérifier à la fin des travaux ?'), r: fr('À la fin d’un chantier, faites le tour des pièces et des façades et notez par écrit vos remarques avant de considérer les travaux comme terminés.') },
  tva: { q: fr('Que noter avant de rénover ?'), r: fr('Avant une rénovation, notez ce que vous voulez garder, ce qui doit changer et ce qui vous gêne aujourd’hui. Quelques photos des pièces concernées aident à cadrer la demande.') },
  rester: { q: fr('Peut-on rester chez soi pendant les travaux ?'), r: fr('Cela dépend du chantier : une partie des travaux peut souvent se faire avant d’ouvrir l’existant, ce qui limite la gêne. La question se règle en préparant le chantier.') },
  ordre: { q: fr('Que régler avant le chantier ?'), r: fr('Avant l’ouverture d’un chantier, mieux vaut avoir arrêté l’ordre des travaux et les pièces qui doivent rester utilisables. Pour savoir si un permis est nécessaire, interrogez le service urbanisme de votre commune.') },
};
export const QUESTIONS_SERVICE: Record<string, { q: string; r: string }[]> = {
  'construction-neuve': [Q.demande, Q.fin],
  renovation: [Q.tva, Q.rester, Q.demande],
  extensions: [Q.ordre, Q.demande],
  'toiture-facade': [Q.tva, Q.fin],
  interieur: [Q.tva, Q.demande],
  exterieur: [Q.ordre, Q.fin],
};

/** Révision 2 : format du fichier (actifs.json brut, le chargeur ne garde pas la hauteur) ; > 1 = paysage. */
const FORMATS = new Map((actifsBruts as { fichier: string; largeur_source?: number; hauteur_source?: number }[])
  .map((a) => [a.fichier, a.largeur_source && a.hauteur_source ? a.largeur_source / a.hauteur_source : 1]));
export const format = (src: string): number => FORMATS.get(src) ?? 1;

/** Révision 2 : textes alternatifs corrigés (sujet d'actifs.json qui dit « rénovée » d'une photo en cours). */
export const ALT: Record<string, string> = {
  [p('recadrages/transformation-08')]: 'Longère en brique : toiture neuve en tuiles noires, fenêtres de toit, menuiseries blanches ; abords en sable',
};

/** Révision 2 : ce que demande chaque projet d'un service, tiré des chantiers du client (FICHES, CONTEXTE). */
export const PROJETS: Record<string, Record<string, { texte: string; voir: string[] }>> = {
  renovation: {
    'Rénovation de grange ou de bâtiments anciens': { texte: 'Une ancienne grange en pierre et en brique : la façade est isolée par l’extérieur, puis reçoit un parement en pierre, avec un pignon vitré, un oculus et une porte en bois.', voir: ['batiment-en-pierre'] },
    'Ouverture de baies': { texte: 'Ouvrir un mur porteur demande de reprendre les charges : des poutres métalliques sont posées sur étais avant l’ouverture.', voir: [] },
    'Transformations et aménagements': { texte: 'Un grenier devenu pièce à vivre sous la poutre ancienne, ou une salle de bain glissée sous la pente du toit.', voir: ['combles-amenages', 'salle-de-bain-sous-toiture'] },
  },
  'toiture-facade': {
    'Toiture plate, couverture EPDM': { texte: 'Le toit plat d’un volume bas ajouté à la maison, comme l’annexe bardée de bois ouverte sur la terrasse.', voir: ['annexe-bois-terrasse'] },
    Isolation: { texte: 'Une façade isolée par l’extérieur avant de recevoir son nouveau parement.', voir: ['batiment-en-pierre'] },
    'Bardage bois ou Eternit': { texte: 'Un bardage en bois clair qui alterne avec des panneaux gris ; à l’angle, la sous-face reprend le même bois.', voir: ['annexe-bois-terrasse'] },
  },
  extensions: {
    Annexes: { texte: 'Une pièce en plus contre la maison : volume bas à toit plat habillé de bois clair et ouvert sur la terrasse, ou volume d’angle en brique foncée. Les murs montent en blocs ; pour de grandes ouvertures, un portique en acier reprend les charges pendant le chantier.', voir: ['annexe-bois-terrasse', 'annexe-brique-foncee'] },
    Garages: { texte: 'Un garage commence par le terrassement et des fondations ferraillées et coulées sur place ; la dalle de béton est coulée après la pose des évacuations, puis les murs montent en blocs.', voir: ['garage-et-piscine'] },
  },
};
