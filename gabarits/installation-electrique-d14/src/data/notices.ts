// Contenu des « notices » (accordéon qui pilote le zoom). Coordonnées relevées sur les photos du client,
// en fractions de la scène 3:4. Rien de chiffré sur le matériel sans preuve au dossier.
import type { Zone } from '../lib/zoom';

export interface Ligne {
  id: string;
  titre: string;
  etiquette: string;
  zone: Zone | null;
  texte: string[];
  liste?: string[];
  prix?: string;
  image?: string;
  exemple?: string; // mention visible quand la donnée n'est pas prouvée
  lien?: { href: string; label: string };
}

export const T = 'tableau-electrique';
export const Z = {
  differentiel: [0, 0.147, 0.157, 0.154],
  contacteurs: [0.151, 0.148, 0.259, 0.154],
  disjoncteurs: [0.409, 0.149, 0.591, 0.151],
  borniers: [0.238, 0.524, 0.606, 0.11],
  rail: [0.09, 0.44, 0.62, 0.065],
} satisfies Record<string, Zone>;

const photoTableau = { href: '/devis/#photos', label: 'Envoyer une photo de mon tableau' };

export const organes: Ligne[] = [
  { id: 'differentiel', titre: 'Interrupteur différentiel', etiquette: 'Repère Q1', zone: Z.differentiel, lien: photoTableau,
    texte: ["Il compare le courant qui part et celui qui revient. S'il en manque, par exemple parce qu'il fuit vers la terre, il coupe.", "Le bouton TEST sur sa façade sert à vérifier qu'il déclenche."] },
  { id: 'contacteurs', titre: 'Contacteurs K1 et K2', etiquette: 'Repères K1, K2', zone: Z.contacteurs, lien: photoTableau,
    texte: ["Un contacteur est un interrupteur commandé à distance : un petit signal ouvre ou ferme un circuit.", "Ce que commandent K1 et K2 dans cette installation n'est pas connu : la photo seule ne le dit pas."] },
  { id: 'disjoncteurs', titre: 'Disjoncteurs F1 à F15', etiquette: 'Repères F1 à F15', zone: Z.disjoncteurs, lien: photoTableau,
    texte: ["Un disjoncteur par circuit : il coupe en cas de surcharge ou de court-circuit, sans priver le reste de la maison.", "Chaque repère permet de retrouver le circuit sur le schéma unifilaire."] },
  { id: 'borniers', titre: 'Borniers', etiquette: 'Bornes numérotées', zone: Z.borniers, lien: photoTableau,
    texte: ["Les câbles qui viennent des pièces arrivent ici, sur des bornes numérotées, avant de rejoindre les appareils du haut.", "On intervient sur un circuit sans démêler les autres."] },
  { id: 'rail', titre: 'Place libre sur le rail', etiquette: 'Rail libre', zone: Z.rail, lien: photoTableau,
    texte: ["Un rail vide, c'est de la place pour un circuit de plus : une borne, des panneaux, une extension.", "Un tableau bien prévu ne se remplit pas jusqu'au dernier module."] },
];

export const remplacement: Ligne[] = [
  { id: 'protections', titre: 'Les protections', etiquette: 'Différentiel et disjoncteurs', zone: [0, 0.147, 0.62, 0.154], lien: photoTableau,
    texte: ["Des fusibles à broches, des déclenchements répétés, aucun différentiel : autant de raisons de faire regarder le tableau."] },
  { id: 'reperage', titre: 'Le repérage', etiquette: 'F1 à F15', zone: Z.disjoncteurs, lien: photoTableau,
    texte: ["Si personne ne sait quel disjoncteur coupe quoi, chaque intervention commence par une enquête. Un tableau neuf se repère circuit par circuit."] },
  { id: 'place', titre: 'La place disponible', etiquette: 'Rail libre', zone: Z.rail, lien: photoTableau,
    texte: ["Une borne de recharge, des panneaux ou une batterie demandent des protections en plus. S'il n'y a plus de place, le tableau doit évoluer."] },
  { id: 'cablage', titre: 'Les raccordements', etiquette: 'Borniers', zone: Z.borniers, lien: photoTableau,
    texte: ["Câbles abîmés, dominos volants, échauffement : la distribution se modernise en même temps que le tableau."] },
];

export const controle: Ligne[] = [
  { id: 'differentiel', titre: 'La protection différentielle', etiquette: 'Q1', zone: Z.differentiel, lien: photoTableau,
    texte: ["Le diagnostic vérifie que les protections différentielles sont présentes et adaptées aux circuits."] },
  { id: 'schema', titre: 'Le schéma unifilaire', etiquette: 'Repères F1 à F15', zone: Z.disjoncteurs, lien: photoTableau,
    texte: ["Le schéma unifilaire fait partie des documents à fournir. Les repères du tableau permettent de faire le lien avec lui."] },
  { id: 'terre', titre: 'La mise à la terre', etiquette: 'Fils vert et jaune', zone: [0.24, 0.5, 0.3, 0.16], lien: photoTableau,
    texte: ["La mise à la terre fait partie des travaux de conformité. Ses fils se reconnaissent à leur gaine verte et jaune."] },
  { id: 'cables', titre: 'Les câbles', etiquette: 'Départs', zone: [0.22, 0.62, 0.55, 0.18], lien: photoTableau,
    texte: ["Des câbles à remplacer font partie des travaux les plus courants après un rapport négatif."] },
];

export const panne: Ligne[] = [
  { id: 'general', titre: 'Tout est coupé', etiquette: 'Différentiel', zone: Z.differentiel,
    texte: ["Une coupure générale peut venir du différentiel. Notez sa position et ce qui fonctionnait juste avant, puis appelez."] },
  { id: 'circuit', titre: 'Une pièce ou un appareil ne marche plus', etiquette: 'Disjoncteurs', zone: Z.disjoncteurs,
    texte: ["Un seul circuit coupé oriente vers son disjoncteur. Notez son repère et l'appareil branché au moment de la panne."] },
  { id: 'commande', titre: 'Une commande ne répond plus', etiquette: 'Contacteurs', zone: Z.contacteurs,
    texte: ["Un circuit commandé à distance passe par un contacteur. Dites ce qui ne s'allume ou ne s'enclenche plus."] },
  { id: 'chauffe', titre: 'Une prise ou un câble chauffe', etiquette: 'Raccordements', zone: Z.borniers,
    texte: ["Surchauffe et câblage défectueux font partie des pannes prises en charge. Signalez-le dès l'appel."] },
];

export const domotique: Ligne[] = [
  { id: 'ensemble', titre: 'Le tableau domotique', etiquette: 'Vue entière', zone: null, image: 'tableau-domotique',
    texte: ["Les circuits commandés arrivent dans une armoire : c'est là que la maison décide qui s'allume, et quand."] },
  { id: 'liaisons', titre: 'Les câbles vers les pièces', etiquette: 'Liaisons', zone: [0.02, 0.05, 0.42, 0.66], image: 'tableau-domotique',
    texte: ["En domotique filaire, boutons et points lumineux sont ramenés jusqu'au tableau. Cela se prévoit avant les finitions."] },
  { id: 'modules', titre: 'Les rangées de modules', etiquette: 'Modules', zone: [0.4, 0.42, 0.4, 0.46], image: 'tableau-domotique',
    texte: ["Des appareils alignés sur rail reçoivent les commandes et pilotent les circuits."], liste: ['Niko Home Control II', 'Loxone', 'Qbus', 'Zigbee sans fil pour l’existant'] },
  { id: 'haut', titre: 'Le haut de l’armoire', etiquette: 'Rang supérieur', zone: [0.4, 0.28, 0.32, 0.2], image: 'tableau-domotique',
    texte: ["Programmation et dépannage font partie du service : le système se règle après la pose."] },
];

export const photographier: Ligne[] = [
  { id: 'entier', titre: 'Le tableau entier, porte ouverte', etiquette: 'Photo 1', zone: null,
    texte: ["De face, en lumière du jour si possible, sans rien démonter."] },
  { id: 'gauche', titre: 'Le différentiel de près', etiquette: 'Photo 2', zone: Z.differentiel,
    texte: ["La façade lisible : ses inscriptions aident à préparer la visite."] },
  { id: 'reperes', titre: 'Les disjoncteurs et leurs repères', etiquette: 'Photo 3', zone: Z.disjoncteurs,
    texte: ["Les manettes et les étiquettes visibles."] },
];
