// Classement du tiroir : dérivé de site.ts (FAQ) et memos.ts (titres publiés). Aucune donnée propre au client ici,
// sauf les couleurs et préfixes de cote, à ajuster par métier / client.
import { site } from './site';
import { memos } from './memos';

export interface Dossier { slug: string; titre: string; matiere: string; cote: string; url: string; reponse: string | null }
export interface Classeur { id: string; nom: string; court: string; prefixe: string; couleur: string; encre: string; dossiers: Dossier[] }

const habits: Record<string, [string, string, string, string]> = {
  circulation: ['CR', '#A9473C', '#FBF6EC', 'Circulation'],
  'dommage-corporel': ['DC', '#4F6B58', '#FBF6EC', 'Dommage corporel'],
  'responsabilite-medicale': ['RM', '#8FAFB3', '#121212', 'Médical'],
  assurances: ['AR', '#3F5A7A', '#FBF6EC', 'Assurances'],
  construction: ['CO', '#C9804F', '#121212', 'Construction'],
  'bail-voisinage': ['BV', '#B9A27A', '#121212', 'Bail et voisinage'],
  famille: ['FA', '#D8A7A0', '#121212', 'Famille'],
  penal: ['PE', '#6E4A66', '#FBF6EC', 'Pénal'],
  entreprises: ['OC', '#9C9A55', '#121212', 'Créances et contrats'],
};
const autres: [string, string, string] = ['#B9A27A', '#121212', ''];

const norme = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const classeurs: Classeur[] = site.matieres.map((m) => {
  const [prefixe, couleur, encre, court] = habits[m.id] ?? [m.id.slice(0, 2).toUpperCase(), ...autres];
  const reponses = new Map(m.faq.map((f) => [norme(f.q), f.r]));
  // Un titre publié deux fois (même question, deux pages) n'occupe qu'un dossier : sinon deux cotes, une seule page.
  const vus = new Set<string>();
  const titres = memos.filter((x) => x.matiere === m.id && !vus.has(norme(x.titre)) && vus.add(norme(x.titre)));
  // Les dossiers à réponse passent devant.
  const tries = [...titres].sort((a, b) => Number(reponses.has(norme(b.titre))) - Number(reponses.has(norme(a.titre))));
  return {
    id: m.id, nom: m.nom, court: court || m.nom, prefixe, couleur, encre,
    dossiers: tries.map((x, i) => ({
      slug: `${prefixe.toLowerCase()}-${norme(x.titre)}`, titre: x.titre, matiere: m.id,
      cote: `${prefixe} ${String(i + 1).padStart(2, '0')}`, url: x.url, reponse: reponses.get(norme(x.titre)) ?? null,
    })),
  };
});

export const tous = classeurs.flatMap((c) => c.dossiers);
export const avecReponse = tous.filter((d) => d.reponse);
export const classeur = (id: string) => classeurs.find((c) => c.id === id)!;
/** Matière tirée à l'ouverture de l'accueil. */
export const matiereOuverte = classeurs.find((c) => c.id === 'bail-voisinage')?.id ?? classeurs[0].id;
