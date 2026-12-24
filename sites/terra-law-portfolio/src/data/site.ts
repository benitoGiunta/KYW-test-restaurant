// Contenu du site : faits du dossier data/avocats/terra-law (cabinet.json est généré depuis donnees.json).
import json from './cabinet.json';

export type Famille = 'territoire' | 'public' | 'bati' | 'assurances';
export interface Avocat {
  id: string; nom: string; prenom: string; titre: string; depuis: string | null; matieres: string[]; formation: string[]; bio: string;
  telephone: string | null; email: string | null; aide: boolean; photo: string; feminin: boolean;
  publications: { titre: string; lignes: string[] }[];
}
export interface Matiere { id: string; nom: string; famille: Famille; avocats: string[]; sujets: { slug: string; texte: string }[]; texte?: string }

export const avocats = json.avocats as Avocat[];
export const matieres = json.matieres as Matiere[];
export const actualites = json.actualites as { date: string; titre: string; url: string }[];
export const dimensions: Record<string, { largeur: number; hauteur: number }> = json.dimensions;

export const cabinet = {
  nom: 'Terra Law',
  forme: 'SRL',
  barreau: 'Namur-Dinant',
  bce: '1039.337.479',
  tva: 'BE 1039.337.479',
  rue: 'Rue Jean-Baptiste Brabant 56',
  cp: '5000',
  commune: 'Namur',
  accroche: 'Cabinet d’avocats en droit de l’immobilier, de l’urbanisme, administratif et de l’environnement.',
  publics: 'Nous offrons des services juridiques aux collectivités locales, aux particuliers et aux entreprises.',
};
// Structures des associés (BCE).
export const structures = [
  { nom: 'JBE LAW (SRL), Julien Bouillard', bce: '0693.703.220' },
  { nom: 'Société de Gautier Beaujean', bce: '0766.942.574' },
  { nom: 'Sophie BAUDOIN Avocate (SRL)', bce: '1035.072.548' },
];
export const familles: Record<Famille, { nom: string; court: string; ton: 'menthe' | 'ciel' | 'paille' | 'sable' }> = {
  territoire: { nom: 'Territoire et environnement', court: 'Territoire', ton: 'menthe' },
  public: { nom: 'Pouvoirs publics', court: 'Pouvoirs publics', ton: 'ciel' },
  bati: { nom: 'Construction et immobilier', court: 'Construction', ton: 'paille' },
  assurances: { nom: 'Assurances', court: 'Assurances', ton: 'sable' },
};
export const liens = {
  deontologie: 'https://avocats.be/deontologie',
  aide: 'https://avocats.be/aide-juridique',
  carte: 'https://www.openstreetmap.org/search?query=Rue%20Jean-Baptiste%20Brabant%2056%2C%205000%20Namur',
};
export const adresseLigne = () => `${cabinet.rue}, ${cabinet.cp} ${cabinet.commune}`;
export const tel = (n: string) => `tel:+32${n.replace(/\D/g, '').slice(1)}`;
export const avocat = (id: string) => avocats.find((a) => a.id === id)!;
export const matiereDe = (nom: string) => matieres.find((m) => m.nom === nom);
export const associes = avocats.filter((a) => a.titre.includes('associé'));
export const statut = (a: Avocat) => (a.titre === 'Avocat associé' && a.feminin ? 'Avocate associée' : a.titre);
export const dateFr = (d: string) => new Intl.DateTimeFormat('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d));
export const description = 'Terra Law, avocats à Namur : droit de l’immobilier, de l’urbanisme, administratif et de l’environnement.';
