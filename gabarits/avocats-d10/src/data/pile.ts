// Composition propre au gabarit : ordre de la pile, titres courts, texte des scènes. Un autre cabinet ne change que
// ce fichier, site.ts, memos.ts et lib/scenes.ts.
import { site } from './site';
import { memos } from './memos';

export type Ton = 'pale' | 'celadon' | 'brun';

export interface Feuille { id: string; court: string; ton: Ton; scene: string }

export const pile: Feuille[] = [
  { id: 'construction', court: 'Droit de la construction', ton: 'pale', scene: 'Sur un chantier, un homme mesure une fissure qui descend le long d’un mur en briques, à côté de l’échafaudage.' },
  { id: 'bail-voisinage', court: 'Bail, voisinage et dégâts de gibier', ton: 'brun', scene: 'Devant une haie mitoyenne, un agriculteur regarde un sanglier qui retourne son champ.' },
  { id: 'dommage-corporel', court: 'Dommages corporels', ton: 'celadon', scene: 'Une personne sur des béquilles rentre chez elle, accompagnée d’un proche qui porte son sac.' },
  { id: 'responsabilite-medicale', court: 'Responsabilité médicale', ton: 'pale', scene: 'Dans un cabinet de consultation, un médecin montre une fracture sur une radiographie à un patient assis.' },
  { id: 'assurances', court: 'Assurances et responsabilités', ton: 'brun', scene: 'Devant une maison d’où sort de la fumée, deux habitants constatent les dégâts, un dossier à la main.' },
  { id: 'circulation', court: 'Droit de la circulation routière', ton: 'celadon', scene: 'À un carrefour de village, un conducteur remplit le constat entre deux voitures accrochées.' },
  { id: 'famille', court: 'Droit de la famille', ton: 'pale', scene: 'Deux adultes assis face à face à la table de la cuisine relisent le même document.' },
  { id: 'penal', court: 'Droit pénal', ton: 'brun', scene: 'À l’audience, un avocat en robe plaide debout devant les trois juges.' },
  { id: 'entreprises', court: 'Créances et contrats d’entreprise', ton: 'celadon', scene: 'Au comptoir d’un atelier, une facture change de main sous un calendrier entouré.' },
];

export const matiere = (id: string) => site.matieres.find((m) => m.id === id)!;
export const memosDe = (id: string) => memos.filter((m) => m.matiere === id);
export const numero = (i: number) => String(i + 1).padStart(2, '0');
export const total = numero(pile.length - 1);

const feminin = ['bayet', 'van-helleputte', 'colot', 'pierard'];
export const roleDe = (id: string, role: string) =>
  role === 'associé' ? 'Associé' : feminin.includes(id) ? 'Collaboratrice' : 'Collaborateur';
/** Avocats d'une matière ; Me Bayet en tête du panneau construction (photo d'ouverture). */
export const avocatsDe = (id: string) => {
  const liste = matiere(id).avocats.map((a) => site.avocats.find((x) => x.id === a)!);
  return id === 'construction' ? liste.sort((a) => (a.id === 'bayet' ? -1 : 1)) : liste;
};
