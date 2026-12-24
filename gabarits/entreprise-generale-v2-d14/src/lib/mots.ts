// Mots du trou : un bloc en ligne par mot (fenêtre `.mot`, contenu qui roule `.mot__i`), le dernier porte le chevron et le point.
const echappe = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
export function mots(libelle: string): string {
  // Un mot de trois lettres au plus reste avec le mot suivant, un seul (jamais de petit mot seul dans son bloc,
  // jamais de bloc insécable trop long pour la ligne à 360 px).
  const l: string[] = [];
  let attente = '';
  for (const m of libelle.split(' ')) {
    if (attente) { l.push(attente + m); attente = ''; continue; }
    if (m.length <= 3) { attente = `${m} `; continue; }
    l.push(m);
  }
  if (attente) l.push(attente.trim());
  return l.map((m, i) => `<span class="mot" style="--n:${i}"><span class="mot__i">${echappe(m)}${i === l.length - 1 ? '<span class="trou__chevron" aria-hidden="true"></span>.' : ''}</span></span>`).join(' ');
}
