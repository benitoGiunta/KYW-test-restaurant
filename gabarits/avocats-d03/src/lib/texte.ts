import { site } from '../data/site';

/** Rattache une matière préférentielle déclarée à une fiche matière, ou null. */
export const matierePour = (libelle: string) =>
  site.matieres.find((m) => {
    const cles: Record<string, RegExp> = {
      circulation: /circulation/i, 'dommage-corporel': /corporel/i, 'responsabilite-medicale': /médicale$|^responsabilité médicale/i,
      assurances: /assurances/i, construction: /construction/i, 'bail-voisinage': /bail|chasse|gibier/i,
      famille: /famille/i, penal: /pénal(?!e et civile)/i, entreprises: /commercial/i,
    };
    return cles[m.id]?.test(libelle);
  }) ?? null;
export const personnes = [
  ...site.avocats.map((a) => ({ id: a.id, nom: a.nom, role: `${a.role.endsWith('rice') ? 'avocate' : 'avocat'} ${a.role}`.replace('avocat associé', 'associé'), photo: a.photo, avocat: true })),
  ...site.equipe_administrative.map((m) => ({ id: '', nom: m.nom, role: m.role, photo: m.photo, avocat: false })),
];
export const initiales = (nom: string) => nom.split(/[\s-]+/).filter((p) => /^\p{Lu}/u.test(p)).map((p) => p[0]).join('').slice(0, 3);
