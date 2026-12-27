// Travaux par réalisation : seulement ce que disent le texte des données et les sujets des photos (actifs.json).
import { fr } from '../lib/fr';
const T: Record<string, string[]> = {
  'annexe-bois-terrasse': ['Volume à toit plat ajouté à la maison', 'Façades en bardage bois et panneaux gris', 'Baies coulissantes vers le jardin', 'Terrasse dallée claire au pied des baies'],
  'annexe-brique-foncee': ['Murs en blocs montés avec une structure métallique', 'Portique en acier pour dégager de grandes ouvertures', 'Parement en brique foncée', 'Volume en U et volume d’angle donnant sur le jardin'],
  'maison-brique-baie-cintree': ['Façades en brique rouge-brun', 'Arche coffrée et armée avant d’être maçonnée', 'Grande baie cintrée et ses menuiseries', 'Porte d’entrée double encadrée de pierre bleue', 'Porte de garage sectionnelle dans le pignon'],
  'batiment-en-pierre': ['Ancienne grange en pierre et en brique reprise', 'Mur porteur ouvert sous des poutres métalliques', 'Façade isolée puis habillée d’un parement en pierre', 'Pignon vitré, oculus et porte en bois', 'Toiture neuve en tuiles noires'],
  'abords-pierre-bleue': ['Pavage en pierre bleue devant le garage', 'Marches d’entrée et palier en pierre bleue', 'Muret en blocs noirs et jardinières', 'Muret en brique le long du pavage'],
  'salle-de-bain-sous-toiture': ['Douche carrelée avec bande de mosaïque', 'Baignoire installée sous la pente du toit', 'Meuble vasque en bois suspendu', 'Sanitaires et carrelage posés ensemble'],
  'garage-et-piscine': ['Terrassement, fouilles et implantation', 'Ferraillage et coulage de la dalle', 'Élévation du garage en blocs et brique', 'Piscine enterrée avec plage en grands carreaux', 'Muret en pierre autour du bassin'],
  'terrasses-et-allees': ['Terrasse en bois composite sur deux niveaux', 'Terrasse en grandes dalles grises et mur en gabions', 'Allées en pierre bleue avec bordure', 'Caniveau à grille et membrane drainante sous les marches', 'Claustra et portail'],
  'combles-amenages': ['Grenier transformé en pièces à vivre', 'Fenêtres de toit et poutre ancienne apparente', 'Plaques de plâtre sous les pentes', 'Parquet posé et accès à une salle de bain'],
};
export const travauxDe = (slug: string) => (T[slug] ?? []).map(fr);

// Conseil propre à chaque fiche pour un projet du même genre (aucun fait sur le chantier montré).
const C: Record<string, string> = {
  'annexe-bois-terrasse': 'Vous imaginez une pièce en plus qui ouvre sur le jardin ? Réfléchissez à l’orientation des baies, au niveau de la terrasse par rapport au sol intérieur et à l’écoulement de l’eau depuis le toit plat. Ces choix se prennent avant la première pierre.',
  'annexe-brique-foncee': 'Une grande ouverture vers le jardin demande de penser la structure dès le départ. Dites-nous la largeur que vous rêvez d’ouvrir, l’usage du volume et la brique qui accompagnerait le mieux votre maison actuelle.',
  'maison-brique-baie-cintree': 'Une baie cintrée se dessine avec la façade, pas après. Si vous construisez, parlez tôt des formes d’ouvertures, de la teinte de la brique et des encadrements en pierre : ils décident du caractère de la maison pour longtemps.',
  'batiment-en-pierre': 'Un bâtiment ancien se transforme en choisissant ce qu’on garde. Listez les murs, les ouvertures et la charpente auxquels vous tenez, puis les pièces qui manquent de lumière. La suite du projet part de ces deux listes.',
  'abords-pierre-bleue': 'Devant une maison, le pavage sert tous les jours : pensez au passage de la voiture, à la pente qui éloigne l’eau de la façade et à la hauteur des marches. Une photo de votre entrée actuelle aide à en parler.',
  'salle-de-bain-sous-toiture': 'Sous un toit, chaque centimètre compte : notez la hauteur au point bas, l’emplacement de la fenêtre et les arrivées d’eau existantes. Ces trois repères disent où placer la douche, la baignoire et le meuble.',
  'garage-et-piscine': 'Garage et bassin touchent au terrain : l’accès des engins, la pente et les évacuations comptent autant que le dessin. Rassemblez ce que vous savez de la parcelle avant de demander un devis, plans compris si vous en avez.',
  'terrasses-et-allees': 'Terrasse et allées se pensent ensemble, avec les niveaux du jardin. Indiquez la surface que vous imaginez, la matière qui vous plaît et les trajets que vous faites le plus souvent, de la voiture à la porte.',
  'combles-amenages': 'Aménager un grenier commence par trois questions : par où monter, où placer la fenêtre et comment isoler sous les tuiles. Envoyez une photo de la charpente, elle montre la place réellement disponible.',
};
// Récit de chaque chantier en deux temps : [ce que montrent les premières vues, ce que montrent les dernières vues].
// Seulement le texte des données et les sujets des photos (actifs.json) : aucune contrainte ni intention (contrainte
// est null partout, jury final 2, F0), ni commune, ni année, ni durée (absentes du dossier, demandées au client).
// Le second temps n'est un « résultat » que si la fiche a une vue `fini` (FINI) ; sinon c'est le dernier état photographié.
const R: Record<string, [string, string]> = {
  'annexe-bois-terrasse': ['Le volume à toit plat s’élève contre la maison, sur de la terre nue : bardage bois et panneaux gris posés, baies encore sans menuiseries.', 'Les baies coulissantes sont posées et une terrasse en grands carreaux clairs s’étend à leur pied.'],
  'annexe-brique-foncee': ['Le gros œuvre monte en blocs contre la maison, avec une structure métallique ; un portique en acier rouge, sous étais, encadre une baie courbe en attente.', 'Le gros œuvre est terminé : un volume en U et un volume d’angle en brique foncée, face au jardin, ouvertures encore sans menuiseries.'],
  'maison-brique-baie-cintree': ['Une maison neuve montée sous échafaudages : pignons en blocs, façade en brique, et une grande arche coffrée et armée avant sa maçonnerie.', 'Les façades en brique rouge-brun ont leurs menuiseries, grande baie cintrée comprise ; la porte d’entrée double est encadrée de pierre bleue et la porte de garage sectionnelle s’ouvre dans le pignon. Les abords sont encore en terre.'],
  'batiment-en-pierre': ['Une ancienne grange en pierre et en brique, le jardin en friche. Sa façade reçoit une isolation, deux ouvriers au travail.', 'La façade est habillée d’un parement en pierre ; le pignon est vitré, avec un oculus et une porte en bois. Les abords sont encore en terre.'],
  'abords-pierre-bleue': ['Devant la maison, le chantier reprend tout le sol entre la rue, le garage et la porte d’entrée.', 'Le pavage devant le garage, les marches et le palier sont en pierre bleue ; côté rue, un muret en blocs noirs porte des jardinières le long d’une allée pavée.'],
  'salle-de-bain-sous-toiture': ['Une salle de bain sous la pente du toit : la baignoire se glisse sous la pente, à côté d’un meuble vasque en chêne suspendu.', 'La douche carrelée de noir a reçu sa bande de mosaïque et son receveur blanc ; sanitaires et carrelage sont posés.'],
  'garage-et-piscine': ['Le chantier commence par le terrassement et les fouilles contre la maison, puis le ferraillage et le coulage de la dalle, attentes d’évacuation comprises ; le garage monte ensuite en blocs et en brique.', 'La piscine enterrée a sa plage en grands carreaux clairs, entourée d’un muret en pierre.'],
  'terrasses-et-allees': ['Autour de la maison, des terrasses, des allées et des marches en pierre bleue.', 'Une terrasse en bois composite sur deux niveaux, une autre en grandes dalles grises contre un mur en gabions, des allées en pierre bleue bordées ; sous les marches, un caniveau à grille et une membrane drainante.'],
  'combles-amenages': ['Un grenier sous les tuiles, traversé par une poutre ancienne.', 'Sous les pentes, des plaques de plâtre et des fenêtres de toit, la poutre restée apparente, un parquet posé et un palier qui ouvre sur une salle de bain.'],
};
export const recitDe = (slug: string) => (R[slug] ?? []).map(fr);

export const conseilDe = (slug: string) => (C[slug] ? fr(C[slug]) : null);

// Retours EG v3-b (d07-02, d07-11) : « Le projet » dit le contexte en une phrase, sans reprendre un poste de la liste ;
// l'état du chantier se dit sans parler des photos. Textes repris de la matière du même client (sujets d'actifs.json,
// texte du dossier), aucun fait ajouté. [contexte, état en fin de reportage]
const P: Record<string, [string, string]> = {
  'annexe-bois-terrasse': ['Un volume à toit plat à ouvrir par de grandes baies sur le jardin.', 'L’annexe terminée s’ouvre par ses baies coulissantes sur sa terrasse dallée.'],
  'annexe-brique-foncee': ['Une annexe en U à monter contre la maison, avec une grande ouverture courbe vers le jardin.', 'Le gros œuvre est terminé et le volume parementé ; les menuiseries restent à poser.'],
  'maison-brique-baie-cintree': ['Une maison neuve en brique, avec une grande baie cintrée en façade.', 'La maison est fermée, menuiseries posées ; les abords sont encore en terre.'],
  'batiment-en-pierre': ['Une ancienne grange en pierre et en brique, au milieu d’un jardin en friche, à rendre habitable.', 'La grange garde sa silhouette et prend un pignon vitré ; les abords restent à faire.'],
  'abords-pierre-bleue': ['Les abords d’une maison : le côté rue, l’entrée et l’accès au garage.', 'De la rue à la porte d’entrée, l’allée, les marches et le pavage se suivent en pierre bleue.'],
  'salle-de-bain-sous-toiture': ['Une salle de bain à loger sous la toiture, entre les pentes et les fenêtres de toit.', 'Sanitaires et carrelage sont posés ; le sol en panneaux bruts attend sa finition.'],
  'garage-et-piscine': ['Un garage à construire contre la maison, et la plage d’une piscine enterrée.', 'Le garage monte sur sa dalle ; la piscine a sa plage finie.'],
  'terrasses-et-allees': ['Des jardins autour de maisons en brique, chacun avec sa terrasse et ses passages.', 'Les terrasses sont finies, dont une sous une pergola à lames, et l’allée latérale en pierre bleue relie la façade au jardin.'],
  'combles-amenages': ['Des combles sous fenêtres de toit et poutres anciennes, à transformer en pièces de vie.', 'Les pièces sous fenêtres de toit gardent leurs poutres apparentes et ouvrent sur une salle de bain.'],
};
export const contexteDe = (slug: string) => (P[slug] ? fr(P[slug][0]) : null);
export const etatDe = (slug: string) => (P[slug] ? fr(P[slug][1]) : null);

// Retours EG v3-b (d07-12) : vue de tête = l'ouvrage le plus abouti ; galerie dans l'ordre du chantier, chaque vue
// légendée par sa phase (sujet d'actifs.json raccourci). Un chantier absent de la table garde l'ordre du dossier.
export const TETE_DE: Record<string, string> = {
  'terrasses-et-allees': 'terrasse-05.webp', 'batiment-en-pierre': 'transformation-03.webp', 'annexe-brique-foncee': 'annexe-02.webp',
  'maison-brique-baie-cintree': 'neuf-01.webp', 'garage-et-piscine': 'garage-piscine-08.webp',
};
export const ORDRE_GALERIE: Record<string, string[]> = {
  'annexe-brique-foncee': ['annexe-07', 'annexe-06', 'annexe-03', 'annexe-04'],
  'maison-brique-baie-cintree': ['neuf-04', 'neuf-02', 'neuf-07', 'neuf-03'],
  'abords-pierre-bleue': ['exterieur-03', 'exterieur-05', 'exterieur-04'],
  'salle-de-bain-sous-toiture': ['sanitaire-08', 'sanitaire-04'],
  'garage-et-piscine': ['garage-piscine-05', 'garage-piscine-04', 'garage-piscine-06', 'garage-piscine-07'],
  'terrasses-et-allees': ['terrasse-07', 'terrasse-02', 'terrasse-03'],
};
const L: Record<string, string> = {
  'annexe-07': 'Élévation en blocs et structure métallique', 'annexe-06': 'Portique en acier sous étais', 'annexe-03': 'Parement en brique foncée, volume d’angle', 'annexe-04': 'Le volume fermé, vu du jardin',
  'neuf-04': 'Arche coffrée et armée', 'neuf-02': 'Pignon et porte de garage', 'neuf-07': 'Façade arrière, baies en retrait', 'neuf-03': 'Entrée encadrée de pierre bleue',
  'exterieur-03': 'Perron et marches en pose', 'exterieur-05': 'Pavage devant le garage', 'exterieur-04': 'Marches et palier terminés',
  'sanitaire-08': 'Meuble vasque et douche', 'sanitaire-04': 'Douche carrelée, mosaïque posée',
  'garage-piscine-05': 'Terrassement et fouilles', 'garage-piscine-04': 'Fondations', 'garage-piscine-06': 'Dalle coulée', 'garage-piscine-07': 'Élévation en blocs',
  'terrasse-07': 'Escalier et allée en pose', 'terrasse-02': 'Terrasse en dalles et gabions', 'terrasse-03': 'Terrasse sous pergola',
};
export const legendeDe = (p: string) => { const k = p.split('/').pop()!.replace(/\.\w+$/, ''); return L[k] ? fr(L[k]) : null; };
export const rangGalerie = (slug: string, p: string) => { const o = ORDRE_GALERIE[slug]; const k = p.split('/').pop()!.replace(/\.\w+$/, ''); const i = o ? o.indexOf(k) : -1; return i < 0 ? 99 : i; };

// Retours EG v3-b (d07-01) : déroulé propre à chaque service (étapes tirées de ses lignes « inclus » et des chantiers
// du dossier, rédigées pour ce client) ; jamais le « Échange · Devis · Chantier » général. Sans entrée : pas de déroulé.
const E: Record<string, [string, string][]> = {
  'construction-neuve': [['Échange', 'Vous décrivez le terrain et le bâtiment voulu ; plans et photos du terrain aident à chiffrer.'], ['Le terrain', 'Terrassement de petite envergure, nivellement et égouttage préparent l’assise.'], ['La dalle', 'La dalle en béton reçoit ensuite les murs.'], ['Les murs', 'Blocs, briques, pierre, pierre bleue ou ossature bois, selon la façade voulue.']],
  renovation: [['Échange', 'Vous décrivez le bâtiment et ce qu’il doit devenir ; quelques photos de l’existant suffisent pour commencer.'], ['La façade', 'Isolée, puis habillée d’un parement en pierre : sur la grange, le bâtiment garde sa silhouette.'], ['Les ouvertures', 'Les baies s’ouvrent dans les murs existants : le pignon de la grange a reçu un grand vitrage.'], ['L’aménagement', 'Sous les combles, sous-pentes fermées en plaques, murs enduits et parquet posé.']],
  extensions: [['Échange', 'Vous décrivez l’annexe ou le garage voulu et sa place contre la maison.'], ['Le gros œuvre', 'Fondations, élévation en blocs et, si le projet le demande, structure métallique.'], ['Le toit et le parement', 'Toit plat, puis bardage bois ou parement de brique.'], ['Les abords', 'Terrasse ou dallage au pied du nouveau volume, quand le projet en prévoit.']],
  'toiture-facade': [['Échange', 'Vous décrivez la toiture ou la façade à reprendre ; une photo de l’état actuel aide à cadrer la demande.'], ['L’isolation', 'Le toit ou les murs sont isolés d’abord : sur la grange, la façade est isolée avant son parement.'], ['La couverture', 'Toiture plate en couverture EPDM.'], ['Le bardage', 'Bardage en bois ou en Eternit pour finir la façade ; sur l’annexe, sous-face et angle en bois clair.']],
  interieur: [['Échange', 'Vous décrivez la pièce, ce qui doit changer et ce qui reste en place.'], ['Le gros du travail', 'Isolation des murs et des sols, cloisons, faux plafonds et enduit des plaques.'], ['Les équipements', 'Douche à l’italienne, sanitaires et WC, escalier en béton, selon le projet.'], ['Les finitions', 'Pose et finitions de carrelage.']],
  exterieur: [['Échange', 'Vous décrivez les abords, les accès et l’usage de la terrasse.'], ['Les murets', 'Murets en blocs ou en pierre, murs en gabion : ils bordent les allées et les terrasses.'], ['Les sols', 'Sur une membrane drainante, pavage, dallage ou pierre bleue ; terrasse en pierre, en klinkers ou en bois.'], ['Les abords', 'Abords de piscine et carport, quand le projet en compte.']],
};
export const etapesDu = (service: string) => (E[service] ? E[service].map(([titre, texte]) => ({ titre: fr(titre), texte: fr(texte), duree: null })) : null);
