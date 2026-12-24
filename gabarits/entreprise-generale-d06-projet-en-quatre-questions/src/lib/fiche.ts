// État local du bon de demande : réponses gardées pour la session, écrites dans toutes les fiches de la page.
// La motion (src/motion/fiche.ts) écoute « fiche:ecrite » (detail { cle, noeuds }) pour taper la valeur, et anime
// les lignes de vérification marquées data-neuf. peindre() ne réécrit un noeud que si son texte change (data-texte),
// pour ne pas écraser une frappe en cours.
import { travaux, ages, surfaces, communes, verifications, questions } from '../data/bon';

export type Cle = (typeof questions)[number]['cle'];
export type Fiche = Partial<Record<Cle, string>>;
const CLE_STOCKAGE = 'bon-demande';
let memoire: Fiche = {};

export function lire(): Fiche {
  try { const s = sessionStorage.getItem(CLE_STOCKAGE); if (s) memoire = JSON.parse(s); } catch { /* stockage bloqué */ }
  return { ...memoire };
}
export function ecrire(cle: Cle, valeur: string) {
  memoire = { ...lire(), [cle]: valeur };
  if (!valeur) delete memoire[cle];
  try { sessionStorage.setItem(CLE_STOCKAGE, JSON.stringify(memoire)); } catch { /* idem */ }
  peindre(cle);
  document.dispatchEvent(new CustomEvent('fiche:change', { detail: { cle } }));
}

const sansAccent = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’']/g, ' ').replace(/\s*\(.*\)$/, '').trim();
export const trouverCommune = (saisie: string) => communes.find((c) => sansAccent(c.nom) === sansAccent(saisie));

export function libelle(cle: Cle, v: string | undefined): string {
  if (!v) return '';
  const liste = cle === 'type' ? travaux : cle === 'age' ? ages : cle === 'surface' ? surfaces : null;
  return liste ? (liste.find((c) => c.valeur === v)?.label ?? v) : v;
}

export function aVerifier(f: Fiche): string[] {
  // Une ligne par case remplie, dans l'ordre des cases : le bloc se construit au fil des réponses.
  const out: string[] = [];
  const permisType = f.type === 'extensions' || f.type === 'construction-neuve' || f.age === 'neuf';
  const commune = f.commune ? trouverCommune(f.commune) : undefined;
  if (f.type && verifications.metiers[f.type]) out.push(verifications.travaux(libelle('type', f.type), verifications.metiers[f.type]));
  if (f.commune && !commune) out.push(verifications.horsListe);
  if (commune) out.push(permisType ? verifications.permisCommune(commune.nom) : verifications.communeConnue(commune.nom));
  else if (permisType) out.push(verifications.permis);
  if (f.age === 'plus10' && f.type !== 'construction-neuve') out.push(verifications.tva);
  else if (f.age === 'moins10' || f.age === 'inconnu') out.push(verifications.ageAVerifier);
  if (f.surface === 'inconnu') out.push(verifications.surface);
  else if (f.surface) out.push(verifications.surfaceDeclaree(libelle('surface', f.surface)));
  return out;
}

export function peindre(changee?: Cle) {
  const f = lire();
  const remplies = questions.filter((q) => f[q.cle]).length;
  for (const q of questions) {
    const texte = libelle(q.cle, f[q.cle]);
    const noeuds = [...document.querySelectorAll<HTMLElement>(`[data-val="${q.cle}"]`)];
    if (changee === q.cle) noeuds.push(...document.querySelectorAll<HTMLElement>('[data-derniere]'));
    noeuds.forEach((n) => { if (n.dataset.texte !== texte) { n.textContent = texte; n.dataset.texte = texte; } });
    document.querySelectorAll<HTMLElement>(`[data-case="${q.cle}"]`).forEach((n) => n.toggleAttribute('data-rempli', !!f[q.cle]));
    document.querySelectorAll<HTMLButtonElement>(`[data-reponse="${q.cle}"]`).forEach((b) => b.setAttribute('aria-pressed', String(f[q.cle] === b.value)));
    if (changee === q.cle) document.dispatchEvent(new CustomEvent('fiche:ecrite', { detail: { cle: q.cle, noeuds } }));
  }
  const lignes = aVerifier(f);
  const cle = lignes.join('|');
  document.querySelectorAll<HTMLElement>('[data-verifs]').forEach((bloc) => {
    if (bloc.dataset.lignes === cle) return;
    const avant = new Set((bloc.dataset.lignes ?? '').split('|'));
    const apparu = bloc.hidden && lignes.length > 0;
    bloc.hidden = lignes.length === 0;
    bloc.toggleAttribute('data-apparu', apparu && changee !== undefined);
    bloc.dataset.lignes = cle;
    bloc.querySelector('ul')?.replaceChildren(...lignes.map((t) => {
      const li = Object.assign(document.createElement('li'), { textContent: t });
      if (changee !== undefined && !avant.has(t)) li.setAttribute('data-neuf', '');
      return li;
    }));
  });
  document.querySelectorAll<HTMLElement>('[data-compte]').forEach((n) => { n.textContent = String(remplies); });
  return remplies;
}

/** Corps de l'e-mail : la fiche telle quelle, champs du formulaire de devis. */
export function texteFiche(): string {
  const f = lire();
  const l = [`Type de travaux : ${libelle('type', f.type) || 'à préciser'}`, `Commune : ${f.commune || 'à préciser'}`, `Logement : ${libelle('age', f.age) || 'à préciser'}`, `Surface : ${libelle('surface', f.surface) || 'à préciser'}`];
  const v = aVerifier(f);
  if (v.length) l.push('', 'À vérifier à la visite :', ...v.map((t) => `- ${t}`));
  return l.join('\n');
}
