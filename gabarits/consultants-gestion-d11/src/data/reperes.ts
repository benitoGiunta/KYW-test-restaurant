// Gloses des temps de la méthode (révision 1 : blocs « repères » des fiches retirés, remplissage générique).
import { fr } from '../lib/fr';

// Les temps de la méthode : titres du dossier ; phrases tirées d'exemples.json (usage methode), sans durée ni livrable.
export const gloses: Record<string, string> = {
  'Bouclage (le « closing »)': fr('Les conditions convenues sont vérifiées, les documents définitifs signés, le prix réglé : la propriété change de mains.'),
  'Réflexion': fr('Céder tout ou partie, à qui, à quel moment, et ce que vous en attendez pour vous comme pour l’entreprise : le cap se fixe ici.'),
  'Préparation': fr('Analyse, valorisation, documents de présentation : ce qu’un acquéreur ou un investisseur devra lire pour se décider.'),
  'Mise en œuvre': fr('Contacts, échanges et négociations, jusqu’aux conventions qui fixent l’accord.'),
};
export const glose = (titre: string): string | null => gloses[titre.replace(/\u00A0/g, ' ')] ?? null;
/** Texte d'un temps : la description du dossier d'abord (Premier contact), sinon la glose. */
export const texteTemps = (m: { titre: string; texte?: string | null }): string | null => m.texte || glose(m.titre);
