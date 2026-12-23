import { site, affiches, memos as memosBruts, dimensions } from '../data/site';

export const slugNom = (nom: string) => nom.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const initiales = (nom: string) => nom.split(/\s+/).filter((m) => /^\p{Lu}/u.test(m)).map((m) => m[0]).join('').slice(0, 2);
const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Une phrase publiée qui finit sur « : » sans suite se termine par un point. */
const finir = (s: string) => s.replace(/\s*:\s*$/, '.');

/** Mémos dédoublonnés par titre normalisé (le site client publie certaines questions deux fois). */
export const memos = memosBruts.filter((x, i, t) => t.findIndex((y) => norm(y.titre) === norm(x.titre)) === i);

/** Compositions de l'affiche, en cycle : chiffre à gauche, chiffre à droite, écran partagé (aplat opposé). */
export type Composition = 'gauche' | 'droite' | 'partage';
const COMPOSITIONS: Composition[] = ['gauche', 'droite', 'partage'];

// Portrait détouré posé devant le chiffre : un avocat de la matière dont la photo est assez grande, en évitant de
// reprendre celui du chapitre précédent. Aucun portrait si la matière n'a pas d'avocat nommé ou pas de photo.
let precedent = '';
const portraitDe = (ids: string[], i: number) => {
  const avec = ids.map((id) => site.avocats.find((v) => v.id === id)!).filter((v) => v.photo && (dimensions[v.photo]?.largeur ?? 0) >= 400);
  if (!avec.length) return (precedent = ''), null;
  const ordre = [...avec.slice(i % avec.length), ...avec.slice(0, i % avec.length)];
  const v = ordre.find((x) => x.id !== precedent) ?? ordre[0];
  precedent = v.id;
  return { src: v.photo!, nom: `Me ${v.nom}` };
};

/** Les matières dans l'ordre des affiches, avec numéro, ton alterné, composition et noms. */
export const panneau = affiches.map((a, i) => {
  const m = site.matieres.find((x) => x.id === a.id)!;
  const situation = m.situations[a.situation];
  const resumes = [m.resume, ...m.faq.map((f) => f.r)].filter(Boolean).map((s) => norm(s!));
  const deja = (s: string) => resumes.some((r) => r.startsWith(norm(s)) || norm(s).startsWith(r));
  // Sous-rubriques : leur résumé s'il n'est pas déjà sur la page, sinon la situation publiée qui l'annonce.
  const sous = (m.sous_matieres ?? []).map((s) => {
    const r = s.resume && !deja(s.resume) ? finir(s.resume) : null;
    const accroche = r || !s.accroche_situation || norm(s.accroche_situation) === norm(situation) ? null : s.accroche_situation;
    return { titre: s.titre, texte: r, accroche, url: !r && !accroche ? s.url : null };
  });
  const dejaVues = new Set([situation, ...sous.map((s) => s.accroche)].filter(Boolean).map((s) => norm(s!)));
  return {
    ...m,
    court: a.court,
    numero: String(i + 1).padStart(2, '0'),
    ton: (i % 2 ? 'noir' : 'char') as 'noir' | 'char',
    composition: COMPOSITIONS[i % 3],
    portrait: portraitDe(m.avocats, i),
    situation,
    resume: m.resume ? finir(m.resume) : m.resume,
    faq: m.faq.map((f) => ({ ...f, r: finir(f.r) })),
    autresSituations: m.situations.filter((s) => !dejaVues.has(norm(s))),
    sous,
    noms: m.avocats.map((id) => `Me ${site.avocats.find((v) => v.id === id)!.nom}`),
    memos: memos.filter((x) => x.matiere === a.id && !m.faq.some((f) => norm(f.q) === norm(x.titre))),
    publications: site.publications.filter((p) => p.matiere === a.id),
  };
});
