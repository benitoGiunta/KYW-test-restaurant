import { site } from '../data/site';

/** Rattache une matière préférentielle déclarée à une fiche matière, ou null. */
export const matierePour = (libelle: string) => {
  const cles: Record<string, RegExp> = {
    circulation: /circulation/i, 'responsabilite-medicale': /médicale|corporels/i, immobilier: /construction|bail|chasse|gibier|incendie|expropriation/i,
    obligations: /commercial|contrat|créance|professionnelle/i, famille: /famil|succession|divorce|jeunesse/i, penal: /pénal(?!e et civile)/i,
  };
  return site.matieres.find((m) => cles[m.id]?.test(libelle)) ?? null;
};
export const personnes = [
  ...site.avocats.map((a) => ({ id: a.id, nom: a.nom, role: `${a.role.endsWith('rice') ? 'avocate' : 'avocat'} ${a.role}`.replace('avocat associé', 'associé'), photo: a.photo, avocat: true })),
  ...site.equipe_administrative.map((m) => ({ id: '', nom: m.nom, role: m.role, photo: m.photo, avocat: false })),
];
export const initiales = (nom: string) => nom.split(/[\s-]+/).filter((p) => /^\p{Lu}/u.test(p)).map((p) => p[0]).join('').slice(0, 3);
