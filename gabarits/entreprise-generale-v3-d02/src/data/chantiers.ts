// Matière des pages intérieures : uniquement ce que le texte de la réalisation et les sujets d'actifs.json disent.
// Aucune commune, date, surface, durée ni budget (inconnus).
import { fr } from '../lib/fr';

export interface Vue { src: string; legende: string; texte: string }
export interface Fiche { contexte: string; travaux: string[]; principale: string; suite: Vue[]; sequence: boolean; conseil: string }

const p = (nom: string) => `photos/${nom}.webp`;
const r = (nom: string) => `photos/recadrages/${nom}.webp`;
const v = (src: string, legende: string, texte: string): Vue => ({ src, legende: fr(legende), texte: fr(texte) });
const f = (x: Fiche): Fiche => ({ ...x, contexte: fr(x.contexte), travaux: x.travaux.map((t) => fr(t)), conseil: fr(x.conseil) });

export const FICHES: Record<string, Fiche> = {
  'annexe-bois-terrasse': f({
    contexte: "Le volume à toit plat s'habille de bois et de panneaux gris, et s'ouvre côté jardin par de grandes baies vers une terrasse dallée.",
    travaux: ['Volume d’annexe à toit plat', 'Bardage en bois et panneaux gris', 'Baies coulissantes vers la terrasse', 'Terrasse en grands carreaux clairs'],
    principale: r('annexe-05'),
    conseil: "Pour un projet semblable, notez la surface que vous imaginez, la façon dont vous voulez passer de la maison au jardin et la lumière souhaitée.",
    sequence: false,
    suite: [
      v(p('annexe-01'), 'Le bardage se pose', 'Le bois et les panneaux gris habillent le volume avant la pose de la menuiserie.'),
      v(p('annexe-08'), 'La jonction au débord', 'La sous-face et le bardage clair se rejoignent à l’angle du toit.'),
    ],
  }),
  'annexe-brique-foncee': f({
    contexte: "Une annexe en brique foncée contre une maison existante, avec un grand volume d'angle qui regarde le jardin. Le gros œuvre associe des murs en blocs et une structure métallique, avant le parement et les menuiseries.",
    travaux: ['Élévation en blocs', 'Structure métallique et baie courbe', 'Parement en brique foncée', 'Ouvertures préparées côté jardin'],
    principale: p('annexe-03'),
    conseil: "Une annexe en brique se réfléchit avec la maison qu’elle prolonge : teinte du parement, forme du toit, place des ouvertures sur le jardin. Apportez vos photos de la façade existante et l’usage prévu pour la nouvelle pièce, cela aide à chiffrer poste par poste. Pour savoir si un permis est nécessaire, interrogez le service urbanisme de votre commune.",
    sequence: true,
    suite: [
      v(p('annexe-07'), 'Les murs sortent de terre', 'L’élévation en blocs prend place contre la maison, à côté de la structure métallique.'),
      v(p('annexe-06'), 'La structure se dresse', 'Le portique métallique porte la future baie courbe ; les étais tiennent le temps de la prise.'),
      v(r('annexe-02'), 'Le gros œuvre est fermé', 'Le parement en brique foncée habille le volume ; les ouvertures attendent leurs menuiseries.'),
      v(p('annexe-04'), 'Vue depuis le jardin', 'Le volume vu de l’arrière, avant la pose des menuiseries et l’aménagement des abords.'),
    ],
  }),
  'maison-brique-baie-cintree': f({
    contexte: "Une maison aux façades en brique rouge-brun, avec une grande baie cintrée comme pièce maîtresse. L'arche a été coffrée et armée sur place avant de recevoir sa menuiserie.",
    travaux: ['Élévation et façades en brique', 'Arche coffrée et armée', 'Baie cintrée et baies vitrées', 'Porte d’entrée encadrée de pierre bleue'],
    principale: p('neuf-01'),
    conseil: "Une ouverture cintrée se décide tôt : sa largeur, sa hauteur et la menuiserie qui la ferme. Si vous construisez, joignez les plans existants, le terrain et vos priorités. Plus la demande est précise, plus le chiffrage poste par poste peut l’être aussi.",
    sequence: true,
    suite: [
      v(p('neuf-04'), 'L’arche sur son coffrage', 'Le coffrage et l’armature donnent sa courbe à la future baie.'),
      v(p('neuf-07'), 'La façade arrière', 'Les baies vitrées se placent en retrait, sous un porte-à-faux en brique.'),
      v(p('neuf-03'), 'L’entrée se dessine', 'La porte double est encadrée de pierre bleue ; les abords restent à faire.'),
      v(p('neuf-02'), 'Le pignon et le garage', 'La porte de garage sectionnelle complète la façade.'),
    ],
  }),
  'batiment-en-pierre': f({
    contexte: "Un bâtiment ancien en pierre et brique, au milieu d'un jardin en friche : isolation de la façade et pignon vitré. Le parement en pierre est conservé à l'avant, avec un oculus et une porte en bois qui redessinent la façade.",
    travaux: ['Isolation de la façade', 'Pignon vitré et oculus', 'Parement en pierre', 'Porte en bois'],
    principale: r('transformation-03'),
    conseil: "Avant de transformer un bâtiment ancien, il faut regarder l’état des murs, de la toiture et des planchers, et savoir ce que vous voulez garder. Pour savoir si un permis est nécessaire, interrogez le service urbanisme de votre commune. Plus vous décrivez précisément ce que vous attendez de chaque pièce, plus le chiffrage poste par poste peut l’être aussi.",
    sequence: true,
    suite: [
      v(r('transformation-01'), 'La grange à l’origine', 'Le bâtiment en pierre et brique avant les travaux, au milieu d’un jardin en friche.'),
      v(r('transformation-02'), 'La façade s’isole', 'L’isolant habille la façade pendant que le pignon reste protégé.'),
    ],
  }),
  'abords-pierre-bleue': f({
    contexte: "Côté rue et à l'entrée, la pierre bleue dessine le pavage, les marches et les murets. L'ensemble relie la porte d'entrée et le garage au trottoir.",
    travaux: ['Pavage en pierre bleue', 'Marches et perron d’entrée', 'Muret en blocs noirs et jardinières', 'Caniveau à grille le long de l’allée'],
    principale: p('exterieur-05'),
    conseil: "Les abords se préparent avec la pente, l’écoulement des eaux et les passages de tous les jours en tête. Dites-nous où vous rentrez, où vous garez la voiture et quels matériaux vous plaisent : le pavage et les marches se dessinent à partir de là. Pensez aussi à l’éclairage, aux évacuations et à ce qui doit rester accessible pendant les travaux.",
    sequence: false,
    suite: [
      v(p('exterieur-04'), 'Les marches d’entrée', 'Un palier en pierre bleue devant la façade en moellons.'),
      v(r('exterieur-01'), 'Les abords côté rue', 'Muret, jardinières et allée pavée structurent la devanture.'),
      v(r('exterieur-03'), 'Le perron en cours', 'Les marches se posent devant la porte en bois.'),
    ],
  }),
  'salle-de-bain-sous-toiture': f({
    contexte: "Sous la pente du toit, la salle de bain réunit une douche, une baignoire et un meuble en bois. Le carrelage noir et la mosaïque marquent les deux points d'eau.",
    travaux: ['Douche carrelée de noir avec mosaïque', 'Baignoire posée sous la pente', 'Meuble vasque en chêne suspendu', 'Miroir et finitions des murs'],
    principale: r('sanitaire-05'),
    conseil: "Sous une pente, chaque centimètre compte : la hauteur sous poutre fixe la place de la douche et de la baignoire. Envoyez quelques photos de la pièce et vos envies de carrelage, nous en parlons avant de chiffrer. Signalez les arrivées d’eau existantes et la ventilation : elles changent souvent le plan de la pièce.",
    sequence: false,
    suite: [
      v(r('sanitaire-08'), 'Le meuble en chêne', 'La vasque, le miroir et la douche partagent la même mosaïque.'),
      v(r('sanitaire-04'), 'La douche', 'Un receveur blanc et une bande de mosaïque sur toute la hauteur.'),
    ],
  }),
  'garage-et-piscine': f({
    contexte: "Un garage et une piscine construits depuis le terrain nu : fouilles, fondations, élévation en blocs puis plage de piscine. Le chantier se suit ici dans l'ordre où il avance.",
    travaux: ['Terrassement et fondations', 'Dalle en béton', 'Élévation du garage en blocs et brique', 'Piscine et plage en grands carreaux'],
    principale: r('garage-piscine-08'),
    conseil: "Un garage et une piscine mettent le terrain à l’épreuve : accès des engins, évacuations, place pour les terres. Décrivez-nous le jardin et les accès, en précisant ce que vous voulez garder en l’état.",
    sequence: true,
    suite: [
      v(r('garage-piscine-05'), 'Les fouilles s’ouvrent', 'L’implantation fixe la place exacte du garage contre la maison avant de creuser.'),
      v(p('garage-piscine-04'), 'Les fondations', 'Les fondations portent tout l’ouvrage : elles se règlent avant la première coulée.'),
      v(r('garage-piscine-06'), 'La dalle coulée', 'Les évacuations sont placées avant la coulée : rien à casser plus tard.'),
      v(r('garage-piscine-07'), 'Les murs montent', 'Le gros œuvre monte en blocs, la base des murs du garage.'),
      v(p('garage-piscine-03'), 'Le garage', 'La brique de parement habille les blocs : le garage prend sa façade.'),
      v(r('garage-piscine-08'), 'La piscine', 'La piscine enterrée reçoit sa plage en grands carreaux clairs, fermée par un muret en pierre.'),
    ],
  }),
  'terrasses-et-allees': f({
    contexte: "Terrasses en bois composite ou dallées, mur en gabions, allées et marches en pierre bleue. Plusieurs aménagements pour circuler et s'installer autour de la maison.",
    travaux: ['Terrasses en bois composite ou dallées', 'Mur en gabions et portail en bois', 'Allées en pierre bleue', 'Escaliers entre murets'],
    principale: p('terrasse-02'),
    conseil: "Une terrasse se choisit d’après l’usage : table pour huit, coin ombragé ou allée pratique toute l’année. Indiquez les dimensions approximatives, l’exposition et les matériaux que vous aimez. Si vous prévoyez un barbecue, une pergola ou des bacs, parlez-en au départ pour préparer les appuis au bon endroit.",
    sequence: false,
    suite: [
      v(p('terrasse-03'), 'La terrasse dallée', 'Une grande table et une pergola à lames sur la dalle.'),
      v(r('terrasse-05'), 'L’allée latérale', 'Les dalles de pierre bleue longent la façade jusqu’à la haie.'),
      v(r('terrasse-07'), 'L’escalier en cours', 'Les marches montent entre les murets, sur une membrane qui draine les eaux.'),
    ],
  }),
  'combles-amenages': f({
    contexte: "Les combles deviennent une pièce à vivre : fenêtres de toit, parquet posé et accès à une salle de bain. La pente du toit reste lisible, avec ses poutres. Les fenêtres de toit apportent le jour sous la charpente, et la sous-pente gagne une vraie place dans la maison.",
    travaux: ['Aménagement sous fenêtres de toit', 'Sous-pente habillée de plaques de plâtre', 'Murs enduits et parquet stratifié posé', 'Poutres apparentes conservées', 'Accès à une salle de bain à double vasque'],
    principale: p('renovation-03'),
    conseil: "Un aménagement de combles demande de vérifier la hauteur disponible, l’isolation et l’accès par l’escalier. Quelques photos de la charpente et l’usage envisagé suffisent pour commencer la conversation. Signalez aussi la place du chauffage et des prises : ils se prévoient avant la pose des plaques et du parquet.",
    sequence: false,
    suite: [
      v(p('renovation-01'), 'Le palier', 'La porte s’ouvre sur la salle de bain à double vasque.'),
    ],
  }),
};

/** Photo de couverture d'une réalisation sur les pages de liste (la vue la plus aboutie et nette). */
export const COUVERTURES: Record<string, string> = Object.fromEntries(Object.entries(FICHES).map(([slug, x]) => [slug, x.principale]));

/** Photo nette du service (services[].photo pointe parfois sur un actif flou ou petit). */
export const PHOTO_SERVICE: Record<string, string> = {
  'construction-neuve': r('garage-piscine-05'),
  renovation: r('transformation-03'),
  extensions: p('annexe-06'),
  'toiture-facade': r('transformation-01'),
  interieur: r('sanitaire-08'),
  exterieur: p('exterieur-05'),
};
