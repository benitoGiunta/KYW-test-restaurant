// Masquage des sections maigres (v4, règle G04). Une section n'apparaît que si elle a un intertitre ET au moins deux
// lignes de contenu utile : au moins deux éléments de liste, ou un texte d'environ deux lignes (120 caractères), ou une
// image accompagnée d'un texte. Le socle masque d'office la section plutôt que d'afficher une bande vide ; le gabarit
// qui veut la garder doit d'abord la remplir avec des données réelles.
export interface Matiere { texte?: string | null; items?: unknown[] | null; medias?: number }

export const SEUIL_TEXTE = 120;

export function assez(...matieres: Matiere[]): boolean {
  const texte = matieres.map((m) => m.texte?.trim() ?? '').join(' ').trim().length;
  const items = matieres.reduce((n, m) => n + (m.items?.length ?? 0), 0);
  const medias = matieres.reduce((n, m) => n + (m.medias ?? 0), 0);
  return items >= 2 || texte >= SEUIL_TEXTE || (medias >= 1 && (texte >= 40 || items >= 1));
}

/** Dédoublonnage (G08) : retire d'une liste de phrases celles déjà dites (comparaison sans casse ni ponctuation). */
export function sansRedite(textes: (string | null | undefined)[], dejaDit: Set<string> = new Set()): string[] {
  const cle = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const res: string[] = [];
  for (const t of textes) {
    if (!t) continue;
    const k = cle(t);
    if (!k || dejaDit.has(k)) continue;
    dejaDit.add(k);
    res.push(t);
  }
  return res;
}
