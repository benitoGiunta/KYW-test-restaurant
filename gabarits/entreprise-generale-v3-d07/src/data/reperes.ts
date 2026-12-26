// Un repère par service : matière générique d'exemples.json, réécrite dans la voix de la direction, sans fait.
import { fr } from '../lib/fr';
const bloc = (titre: string, ...texte: string[]) => ({ titre: fr(titre), texte: texte.map(fr) });
export const REPERES: Record<string, { titre: string; texte: string[] }> = {
  renovation: bloc('Avant d’ouvrir un mur',
    'Une transformation se prépare en regardant la maison telle qu’elle est : l’état des murs, l’accès au chantier, ce qui se cache derrière un doublage.',
    'C’est aussi le moment de dire ce qui vous gêne aujourd’hui et ce que vous voulez garder. La liste des travaux en découle, pièce par pièce.',
    'Pour une grange ou un bâtiment ancien, joignez quelques photos des façades et de l’intérieur à votre demande : elles montrent les murs à garder et ceux à ouvrir.'),
  'toiture-facade': bloc('Avant de rénover',
    'Avant une rénovation, notez ce que vous voulez garder, ce qui doit changer et ce qui vous gêne aujourd’hui. Quelques photos des pièces concernées aident à cadrer la demande.',
    'Toit, isolation et habillage de façade se touchent : les penser ensemble évite de défaire un ouvrage pour en poser un autre.',
    'Dans votre demande, dites ce qui vous pousse à agir : une pièce froide, une infiltration, un bardage fatigué ou un projet d’agrandissement sous un toit plat.'),
  'construction-neuve': bloc('Avant le premier coup de pelle',
    'Avant l’ouverture d’un chantier, mieux vaut avoir arrêté l’ordre des travaux et les pièces qui doivent rester utilisables. Pour savoir si un permis est nécessaire, interrogez le service urbanisme de votre commune.',
    'Terrassement, égouttage et dalle disparaissent ensuite sous la maison : c’est le bon moment pour poser toutes vos questions sur les évacuations et les niveaux.',
    'Si vous avez un terrain et des plans, envoyez-les avec votre demande, en précisant ce que vous imaginez en blocs, en brique, en pierre ou en ossature bois.'),
  extensions: bloc('Vivre chez soi pendant les travaux',
    'Une annexe se monte souvent à l’extérieur avant qu’on ouvre le mur existant, ce qui limite la gêne. La question se règle au moment de préparer le chantier.',
    'Réfléchissez aussi au passage entre l’ancien et le neuf : la largeur de l’ouverture, la lumière, le niveau du sol.',
    'Dites aussi à quoi servira le volume : une cuisine plus grande, un bureau, une chambre au rez, un garage pour la voiture et les vélos.'),
  interieur: bloc('En fin de chantier',
    'À la fin d’un chantier, faites le tour des pièces et des façades et notez par écrit vos remarques avant de considérer les travaux comme terminés.',
    'Avant de commencer, notez les habitudes de la maison : qui utilise la salle de bain le matin, où ranger le linge, quelle pièce manque sous le toit.',
    'Carrelage, cloisons, faux plafonds et sanitaires se suivent dans un ordre précis : indiquez toutes les pièces concernées, même celles prévues plus tard.'),
  exterieur: bloc('Préparer votre demande',
    'Rassemblez les plans s’il y en a, quelques photos de l’existant et vos priorités. Plus la demande est précise, plus le chiffrage poste par poste peut l’être.',
    'Pour les abords, pensez à l’usage : où garer la voiture, par où passer les jours de pluie, où poser la table quand il fait beau.',
    'Précisez la matière qui vous plaît, pierre, klinkers ou bois, ainsi que les endroits où l’eau stagne aujourd’hui.'),
};

// Pages service (phase 2b) : une phrase « ce que c'est » et une phrase « pour quels projets » par service, écrites
// d'après les inclus de donnees.json, sans fait (ni délai, ni prix, ni visite). Le résumé reste à l'accueil.
const C: Record<string, string> = {
  renovation: 'Garder ce qui fait le caractère d’une maison ou d’une grange, et changer ce qui ne va plus : les murs, les ouvertures, la distribution des pièces.',
  'toiture-facade': 'Le dessus et l’enveloppe de la maison : un toit plat refait, des murs mieux isolés, une façade habillée de neuf.',
  'construction-neuve': 'Une maison qui sort de terre, de la préparation du terrain jusqu’aux murs montés.',
  extensions: 'Un volume en plus, accolé à la maison ou posé à côté : une pièce à vivre, un garage, un abri.',
  interieur: 'Ce qui se passe une fois les murs fermés : sols, cloisons, plafonds, isolation, salle de bain, grenier et escalier.',
  exterieur: 'Le terrain autour de la maison : l’entrée, la terrasse, les allées et ce qui borde la piscine.',
};
const P: Record<string, string> = {
  renovation: 'Pour une maison à agrandir de l’intérieur, une grange à rendre habitable ou un rez trop sombre qu’une baie ouvrirait sur le jardin.',
  'toiture-facade': 'Pour un toit plat qui laisse passer l’eau, une pièce froide l’hiver, une façade à rafraîchir ou une annexe dont le toit plat reste à couvrir.',
  'construction-neuve': 'Pour un terrain à bâtir, un volume neuf sur une parcelle déjà construite ou une maison en ossature bois.',
  extensions: 'Pour une famille qui s’agrandit, un rez qui manque d’une pièce, une voiture qui dort dehors ou des vélos et des outils qui encombrent l’entrée.',
  interieur: 'Pour une salle de bain à refaire, un grenier à transformer en chambres ou un étage à redistribuer.',
  exterieur: 'Pour une entrée boueuse les jours de pluie, une terrasse trop petite, un jardin en pente à mettre à niveau ou une voiture à abriter.',
};
export const chapeauDe = (id: string) => (C[id] ? fr(C[id]) : null);
export const projetsDe = (id: string) => (P[id] ? fr(P[id]) : null);
