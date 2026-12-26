// Textes propres à chaque page service (voix C2, sans fait inventé) : pour quels projets, et le déroulé réécrit.
import { fr } from '../lib/fr';

interface Texte { pour: string; etapes: [string, string, string]; preparer: string }
const t = (pour: string, a: string, b: string, c: string, preparer: string): Texte => ({ pour: fr(pour), etapes: [fr(a), fr(b), fr(c)], preparer: fr(preparer) });

export const TEXTES: Record<string, Texte> = {
  'construction-neuve': t(
    'Une maison, un garage ou une dépendance à sortir de terre : on part du terrain, on prépare les fondations et les évacuations, puis les murs montent.',
    'Racontez-nous le terrain, les plans s’il y en a et ce que vous voulez construire.',
    'Le chiffrage reprend les postes un par un, du terrassement à la maçonnerie.',
    'L’ordre des travaux est posé avant l’ouverture, puis chaque étape est contrôlée sur place.',
    "Rassemblez les plans s’il y en a, l’adresse du terrain et quelques photos des lieux. Indiquez si l’ossature bois vous intéresse, quelle brique ou pierre vous avez en tête, et comment vous comptez occuper les pièces. Signalez aussi les accès pour les engins et les évacuations existantes : ils pèsent sur le chiffrage."),
  renovation: t(
    'Une grange à transformer, un bâtiment ancien à remettre debout, un mur porteur à ouvrir : la rénovation commence par regarder ce qui existe.',
    'Décrivez l’état des lieux et ce que vous voulez changer, quelques photos de l’existant aident beaucoup.',
    'Le devis détaille les ouvertures, les transformations et les aménagements prévus.',
    'On ouvre, on consolide, puis on reprend les finitions.',
    "Prenez des photos des pièces et des façades, notez l’âge approximatif du bâtiment et ce qui vous gêne aujourd’hui. Dites-nous quels éléments vous souhaitez conserver, quelles ouvertures vous imaginez et si vous comptez habiter sur place pendant les travaux. Ces réponses évitent de repartir à zéro."),
  extensions: t(
    'Une pièce de plus, un garage, un volume côté jardin : l’annexe se construit contre la maison, puis on ouvre le mur qui les sépare.',
    'Dites-nous ce qui vous manque dans la maison et où l’annexe pourrait s’installer.',
    'Le devis chiffre le volume, la toiture, les menuiseries et le raccord avec l’existant.',
    'L’extérieur se monte d’abord, puis le mur existant s’ouvre : la gêne reste limitée.',
    "Indiquez la surface que vous imaginez, le côté de la maison concerné et l’usage de la pièce. Une photo de la façade, les plans s’ils existent et vos priorités suffisent pour commencer. Pensez aussi au raccord avec le toit et à la place qu’il reste au jardin."),
  'toiture-facade': t(
    'Une toiture plate à étancher, une façade à isoler ou à habiller de bois : ces travaux protègent la maison et changent son allure.',
    'Indiquez la surface concernée, le type de toit et ce que vous reprochez à la façade actuelle.',
    'Le devis précise l’étanchéité, l’isolant et le bardage retenus.',
    'La toiture et la façade sont traitées dans un ordre qui garde la maison à l’abri.',
    "Notez la surface approximative du toit ou de la façade, le matériau actuel et les signes qui vous inquiètent : infiltrations, humidité, froid. Quelques photos prises de près et de loin aident à comprendre. Précisez la finition souhaitée, bois ou Eternit, si vous en avez une."),
  interieur: t(
    'Une salle de bain à refaire, un grenier à habiter, des cloisons à déplacer : les finitions intérieures sont ce que vous verrez chaque jour.',
    'Montrez-nous la pièce et racontez comment vous voulez l’utiliser.',
    'Le devis détaille le carrelage, les cloisons, les sanitaires et l’isolation.',
    'Les travaux avancent pièce par pièce, des cloisons aux finitions.',
    "Mesurez la pièce, photographiez les arrivées d’eau et d’électricité et décrivez l’usage voulu. Pour une salle de bain, dites si vous préférez une douche italienne ou une baignoire. Pour un grenier, indiquez la hauteur disponible sous les poutres."),
  exterieur: t(
    'Une terrasse, une allée en pierre bleue, des murets en gabions ou un carport : les abords finissent la maison et la relient au jardin.',
    'Décrivez la pente, l’usage que vous voulez du jardin et les matériaux que vous aimez.',
    'Le devis reprend le pavage, les murets et les évacuations des eaux.',
    'Le sol est préparé, les évacuations posées, puis viennent les pavages et les murets.',
    "Faites un croquis des surfaces à couvrir avec leurs dimensions, photographiez la pente et les accès, et notez les matériaux que vous aimez. Précisez aussi ce qui doit être protégé : plantations, murets ou canalisations déjà en place."),
};

export const QUESTIONS: Record<string, { q: string; r: string }[]> = {
  'construction-neuve': [{ q: fr("Que se passe-t-il avant le premier coup de pelle ?"), r: fr("Avant l’ouverture d’un chantier, mieux vaut avoir arrêté l’ordre des travaux et les pièces qui doivent rester utilisables. Pour savoir si un permis est nécessaire, interrogez le service urbanisme de votre commune.") }, { q: fr("Peut-on construire en bois ?"), r: fr("Oui, l’ossature bois écologique fait partie des techniques proposées, à côté de la maçonnerie en blocs, briques ou pierre.") }],
  'extensions': [{ q: fr("Peut-on rester chez soi pendant le chantier ?"), r: fr("Cela dépend du projet : une annexe se monte souvent à l’extérieur avant d’ouvrir le mur existant, ce qui limite la gêne.") }, { q: fr("Un garage peut-il faire partie du projet ?"), r: fr("Oui, les annexes et les garages sont traités ensemble, avec le raccord à la maison et les abords.") }],
  'renovation': [{ q: fr("Faut-il tout démolir ?"), r: fr("Non. Les éléments que vous voulez garder sont repérés au départ, puis les transformations s’organisent autour d’eux.") }, { q: fr("Peut-on ouvrir un mur porteur ?"), r: fr("L’ouverture de baies fait partie des transformations que nous réalisons.") }],
  'toiture-facade': [{ q: fr("Toit plat : de quoi est faite l’étanchéité ?"), r: fr("La couverture des toitures plates se fait en membrane EPDM, avec l’isolation posée en dessous.") }, { q: fr("Quel habillage pour la façade ?"), r: fr("Un bardage en bois ou en Eternit, selon l’allure recherchée et l’entretien que vous acceptez.") }],
  'interieur': [{ q: fr("Que vérifier à la fin des travaux ?"), r: fr("À la fin d’un chantier, faites le tour des pièces et des façades et notez par écrit vos remarques avant de considérer les travaux comme terminés.") }, { q: fr("Une salle de bain sous les combles, est-ce possible ?"), r: fr("Oui, à condition que la hauteur sous poutre permette la douche ou la baignoire que vous souhaitez.") }],
  'exterieur': [{ q: fr("Quelle pierre pour les abords ?"), r: fr("La pierre, les klinkers et le bois sont possibles pour la terrasse ; la pierre bleue habille volontiers les marches et les allées.") }, { q: fr("Les murets sont-ils compris ?"), r: fr("Les murets, y compris en gabions, ainsi que les abords de piscine et les carports peuvent être intégrés au projet.") }],
};
