// Récit photo de chaque réalisation, tiré des sujets d'actifs.json (rien d'autre). `etapes` : progression (cadre
// collant), réservée aux photos nettes d'au moins 1200 px utiles ; `vues` : galerie légendée pour les autres.
import { fr } from '../lib/fr';

export interface Vue { photo: string; legende: string; texte: string | null }
export interface Recit { titre: string; etapes?: { titre: string; texte: string; photo: string }[]; vues?: Vue[] }
import { p } from './chemin';
const e = (titre: string, photo: string, texte: string) => ({ titre: fr(titre), texte: fr(texte), photo: p(photo) });
const v = (photo: string, legende: string) => ({ photo: p(photo), legende: fr(legende), texte: TEXTES[photo] ? fr(TEXTES[photo]) : null });

// Une phrase par photo : les travaux visibles, tels que les sujets d'actifs.json les nomment.
const TEXTES: Record<string, string> = {
  'annexe-05': 'Le bardage en bois et les panneaux gris entourent des baies coulissantes ouvertes sur la terrasse.',
  'annexe-01': 'Un toit plat garde l’annexe plus basse que la maison ; bois et panneaux gris se partagent la façade.',
  'annexe-08': 'Le bois du bardage revient sous le toit plat : la finition du toit reste dans la même matière que la façade.',
  'transformation-01': 'La grange d’origine, en pierre et en brique, au milieu d’un jardin en friche.',
  'transformation-02': 'La façade reçoit son isolation ; le pignon reste protégé pendant le travail.',
  'transformation-03': 'Un parement en pierre habille la façade, percée d’un pignon vitré, d’un oculus et d’une porte en bois.',
  'sanitaire-05': 'La baignoire se loge sous la pente, avec un tablier en carrelage noir et mosaïque.',
  'sanitaire-08': 'Un meuble en chêne suspendu porte la vasque, à côté d’une douche carrelée de noir.',
  'sanitaire-04': 'La douche est carrelée de noir, soulignée d’une bande de mosaïque sur un receveur blanc.',
  'sanitaire-06': 'La salle de bain sous toiture réunit la baignoire et un meuble vasque en bois suspendu.',
  'garage-piscine-08': 'La piscine enterrée reçoit sa plage en grands carreaux clairs, bordée d’un muret en pierre.',
  'terrasse-02': 'De grandes dalles grises, un mur en gabions, un claustra et un portail ferment la cour.',
  'terrasse-03': 'La terrasse dallée s’abrite sous une pergola à lames.',
  'terrasse-01': 'Le bois composite s’étage sur deux niveaux devant la maison.',
  'terrasse-07': 'Escalier et allée en pierre bleue entre murets, sur une membrane drainante.',
  'terrasse-05': 'Une allée latérale en dalles de pierre bleue longe la façade en brique.',
  'renovation-03': 'Sous les combles, une fenêtre de toit éclaire la pièce et la poutre reste apparente.',
  'renovation-01': 'Le palier des combles ouvre sur une salle de bain à double vasque.',
  'renovation-05': 'La sous-pente garde sa poutre ancienne autour de la fenêtre de toit.',
  'renovation-02': 'Les murs de cette pièce sont enduits et le parquet stratifié est posé ; une gaine attend encore au mur.',
};

export const RECITS: Record<string, Recit> = {
  'annexe-bois-terrasse': { titre: fr('L’annexe à toit plat'), vues: [
    v('annexe-05', 'Baies coulissantes posées'), v('annexe-01', 'Bardage bois et panneaux gris'), v('annexe-08', 'Finition du toit plat')] },
  'annexe-brique-foncee': { titre: fr('Comment l’annexe s’est montée'), etapes: [
    e('L’élévation en blocs', 'annexe-07', 'Contre la maison, sur la terre des fouilles, les murs montent en blocs autour d’une structure métallique qui portera les grandes ouvertures.'),
    e('La structure métallique', 'annexe-06', 'Un portique en acier rouge et des étais tiennent l’ensemble pendant la maçonnerie, la baie courbe attend déjà sa place dans les blocs.'),
    e('Le parement en brique', 'annexe-03', 'La brique foncée habille le gros œuvre et dessine le volume d’angle ; les baies restent ouvertes, les menuiseries viennent ensuite.'),
    e('Vue du jardin', 'annexe-04', 'Vue du jardin, l’annexe en brique foncée prend sa place contre la maison ; les menuiseries ne sont pas posées et le terrain reste à aménager.')] },
  'maison-brique-baie-cintree': { titre: fr('Les temps forts de la maison'), etapes: [
    e('L’arche coffrée et armée', 'neuf-04', 'Depuis l’échafaudage, la grande arche en brique se monte sur un coffrage, avec son armature, avant de porter la baie cintrée de la façade.'),
    e('La façade arrière', 'neuf-07', 'Côté jardin, la façade arrière en brique abrite des baies vitrées en retrait sous un porte-à-faux, au-dessus d’abords encore en terre.'),
    e('L’entrée', 'neuf-03', 'Devant les abords en gravier, une porte d’entrée double, encadrée de pierre bleue et encore sous film de protection, ouvre la façade en brique.'),
    e('Le pignon du garage', 'neuf-02', 'Le garage est bâti avec la maison, dans le même chantier : un pignon en brique, fermé par une porte sectionnelle, sur des abords encore en terre.')] },
  'batiment-en-pierre': { titre: fr('Avant et pendant les travaux'), vues: [
    v('transformation-01', 'Avant les travaux'), v('transformation-02', 'Isolation de la façade'), v('transformation-03', 'Parement en pierre et pignon vitré')] },
  'abords-pierre-bleue': { titre: fr('La pierre bleue devant la maison'), etapes: [
    e('L’allée côté rue', 'exterieur-01', 'Côté rue, un muret en blocs noirs et des jardinières bordent l’allée pavée, drainée par un caniveau à grille jusqu’à l’entrée de la maison.'),
    e('Le perron', 'exterieur-03', 'Devant l’entrée, le perron et ses marches en pierre bleue montent jusqu’à la porte en bois, pendant que le chantier se termine autour.'),
    e('Le pavage du garage', 'exterieur-05', 'La pierre bleue couvre aussi l’accès du garage et l’escalier d’entrée : un même pavage relie la rue, la porte en bois et le garage.')] },
  'salle-de-bain-sous-toiture': { titre: fr('La salle de bain, pièce par pièce'), vues: [
    v('sanitaire-05', 'Baignoire sous la pente'), v('sanitaire-08', 'Meuble vasque en chêne et douche'), v('sanitaire-04', 'Douche à bande de mosaïque'), v('sanitaire-06', 'Vasque suspendue sous toiture')] },
  'garage-et-piscine': { titre: fr('Des fouilles aux murs du garage'), etapes: [
    e('L’implantation', 'garage-piscine-05', 'Le terrassement ouvre les fouilles contre la maison ; des piquets d’implantation marquent au sol l’emplacement exact des futurs murs du garage.'),
    e('Les fondations', 'garage-piscine-04', 'Deux ouvriers de l’équipe coulent les fondations dans les fouilles, avec la bétonnière et le tas de sable installés à pied d’œuvre.'),
    e('La dalle', 'garage-piscine-06', 'La dalle de béton est coulée dans ses coffrages, avec les attentes d’évacuation déjà en place avant que les murs ne montent dessus.'),
    e('Les murs', 'garage-piscine-07', 'Sur la dalle, les murs du garage montent en blocs, avec la bétonnière, le sable et les palettes de blocs à portée de main.')] },
  'terrasses-et-allees': { titre: fr('Terrasses, allées et escaliers'), vues: [
    v('terrasse-02', 'Dalles grises et mur en gabions'), v('terrasse-03', 'Terrasse et pergola à lames'), v('terrasse-01', 'Bois composite sur deux niveaux'), v('terrasse-07', 'Escalier en pierre bleue'), v('terrasse-05', 'Allée en pierre bleue')] },
  'combles-amenages': { titre: fr('Les combles aménagés'), vues: [
    v('renovation-03', 'Fenêtre de toit et poutre'), v('renovation-01', 'Palier vers la salle de bain'), v('renovation-05', 'Sous-pente avec poutre ancienne'), v('renovation-02', 'Murs enduits, parquet posé')] },
};
