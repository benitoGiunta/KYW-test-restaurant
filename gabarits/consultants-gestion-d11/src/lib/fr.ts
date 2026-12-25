// Typographie française (G05). `fr()` est appliquée une fois, au build, à toutes les chaînes de site.ts
// (via `frProfond`) ; un gabarit l'applique aussi à ses propres textes en dur : {fr('Besoin d\'un devis ?')}.
// Espaces : U+00A0 (insécable) avant « : » et dans les guillemets, entre nombre et unité ;
// U+202F (fine insécable) avant « ; ! ? » et entre groupes de milliers.

const NBSP = '\u00A0';
const FINE = '\u202F';

// Mots qui prennent la ligature œ (forme sans accent, minuscules).
const OE = ['coeur', 'coeurs', 'boeuf', 'boeufs', 'oeuvre', 'oeuvres', 'oeuf', 'oeufs', 'soeur', 'soeurs', 'noeud', 'noeuds',
  'voeu', 'voeux', 'oeil', 'oeillet', 'manoeuvre', 'manoeuvres', 'choeur', 'moeurs', 'oecuménique', 'oedème', 'hors-d\'oeuvre'];
const OE_RE = new RegExp(`(^|[^\\p{L}])(${OE.join('|')})(?=$|[^\\p{L}])`, 'giu');

// Unités séparées de leur nombre par une insécable.
const UNITES = '€|%|m²|m³|m2|m3|km|kWc|kWh|kW|kVA|cm|mm|m|ha|h|min|ans?|mois|jours?|semaines?|HTVA|HT|TVAC|TTC|°C|°|personnes?|couverts?|places?|pièces?|chantiers?|logements?';
const UNITE_RE = new RegExp(`(\\d)[ \\u00A0\\u202F]?(${UNITES})(?=$|[^\\p{L}\\d])`, 'gu');

/** Chaîne qui ne doit pas être retouchée : URL, e-mail, chemin, identifiant. */
export function estTechnique(s: string): boolean {
  return /^(https?:|mailto:|tel:|\/|\.\/|#)/.test(s) || /^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(s)
    || /^[\w/.-]+\.(webp|jpe?g|png|avif|svg|pdf|json)$/i.test(s) || /^[a-z0-9]+(-[a-z0-9]+)+$/.test(s);
}

/** Applique les règles typographiques françaises à un texte courant. Idempotente. */
export function fr(texte: string | null | undefined): string {
  if (texte == null) return '';
  let s = String(texte);
  if (!s.trim() || estTechnique(s.trim())) return s;
  s = s
    .replace(/\.\.\./g, '…')
    .replace(/(\p{L})'(?=\p{L}|$)/gu, '$1’') // apostrophe dans un mot
    .replace(/(^|[\s(])'/g, '$1‘').replace(/'/g, '’') // apostrophes restantes
    .replace(/"([^"]+)"/g, `«${NBSP}$1${NBSP}»`) // guillemets droits
    .replace(/«[ \u00A0\u202F]*/g, `«${NBSP}`)
    .replace(/[ \u00A0\u202F]*»/g, `${NBSP}»`)
    .replace(/(?<=[^\s;!?:])[ \u00A0\u202F]*([;!?])/gu, `${FINE}$1`)
    .replace(/(?<=\S)[ \u00A0\u202F]*:(?=\s|$)/g, `${NBSP}:`)
    .replace(/(\d)[ \u00A0](\d{3})(?!\d)/g, `$1${FINE}$2`)
    .replace(/(\d)[ \u00A0](\d{3})(?!\d)/g, `$1${FINE}$2`) // deux passes : 1 200 000
    .replace(UNITE_RE, `$1${NBSP}$2`)
    .replace(/\b(\d{1,2}) ?h ?(\d{2})\b/g, `$1${NBSP}h${NBSP}$2`)
    .replace(/(\s)-(\s)/g, `${NBSP}–$2`) // tiret d'incise
    .replace(/\b([eE])-mail/g, '$1‑mail') // trait d'union insécable
    .replace(/(^|\s)(n°|N°|art\.|p\.|M\.|Me|Mme|MM\.)\s+/g, `$1$2${NBSP}`)
    .replace(/ {2,}/g, ' ');
  s = s.replace(OE_RE, (_m, avant: string, mot: string) => {
    const lie = mot.toLowerCase().replace('oe', 'œ').replace("'", '’');
    return avant + (mot[0] === mot[0].toUpperCase() ? lie[0].toUpperCase() + lie.slice(1) : lie);
  });
  return s;
}

// Clés dont la valeur n'est jamais du texte courant.
const CLES_TECHNIQUES = new Set(['id', 'slug', 'url', 'href', 'lien', 'lien_officiel', 'email', 'telephone', 'whatsapp', 'fax',
  'photo', 'photos', 'fichier', 'src', 'schemaType', 'code', 'type', 'segment', 'nom_champ', 'name', 'autocomplete', 'motion',
  'ouvre', 'ferme', 'date', 'bce', 'tva', 'cp', 'lat', 'lng', 'droits', 'cadre', 'phase', 'nettete', 'visage']);

/** Applique `fr()` à toutes les chaînes d'un objet, sauf aux clés techniques. Retourne une copie. */
export function frProfond<T>(valeur: T, cle = ''): T {
  if (typeof valeur === 'string') return (CLES_TECHNIQUES.has(cle) ? valeur : fr(valeur)) as T;
  if (Array.isArray(valeur)) return valeur.map((v) => frProfond(v, cle)) as T;
  if (valeur && typeof valeur === 'object') {
    const o: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(valeur)) o[k] = frProfond(v, k);
    return o as T;
  }
  return valeur;
}

const VOYELLE = /^[aeiouyàâäéèêëîïôöùûüœæh]/i;
// H aspirés courants (pas d'élision) : on garde « de ».
const H_ASPIRE = /^(haut|hall|hangar|hameau|hêtre|hérisson|hibou|homard|honte|hublot|hutte|hall)/i;

function elide(nom: string) { return VOYELLE.test(nom) && !H_ASPIRE.test(nom); }

/** « de » + nom propre, avec élision et contraction : de('Entreprise Depasse') → « d’Entreprise Depasse »,
 *  de('Les Potes au Feu') → « des Potes au Feu », de('Le Comptoir') → « du Comptoir ». */
export function de(nom: string): string {
  const n = nom.trim();
  const m = n.match(/^(Les|Le|La|L['’])\s*(.*)$/);
  if (m) {
    const [, art, reste] = m;
    if (art === 'Les') return `des ${reste}`;
    if (art === 'Le') return `du ${reste}`;
    if (art === 'La') return `de la ${reste}`;
    return `de l’${reste}`;
  }
  return elide(n) ? `d’${n}` : `de ${n}`;
}

/** « du » + nom commun masculin : du('chantier') → « du chantier », du('atelier') → « de l’atelier »,
 *  du('travaux', { pluriel: true }) → « des travaux ». */
export function du(nom: string, o: { pluriel?: boolean } = {}): string {
  const n = nom.trim();
  if (o.pluriel) return `des ${n}`;
  return elide(n) ? `de l’${n}` : `du ${n}`;
}

/** « à » + nom propre : a('Namur') → « à Namur », a('Le Roeulx') → « au Roeulx », a('Les Isnes') → « aux Isnes ». */
export function a(nom: string): string {
  const n = nom.trim();
  const m = n.match(/^(Les|Le)\s+(.*)$/);
  if (m) return `${m[1] === 'Les' ? 'aux' : 'au'} ${m[2]}`;
  return `à ${n}`;
}

/** Téléphone lisible et insécable : « 0479 25 26 16 » → « 0479 25 26 16 » (espaces U+00A0). */
export function telAffiche(tel: string): string {
  // Révision 1 : un seul format, national belge (0478 26 36 86 · 081 41 29 23 · 02 793 03 90).
  const h = telHref(tel).slice(4);
  if (!h.startsWith('+32')) return tel.trim().replace(/\s+/g, NBSP);
  const n = '0' + h.slice(3);
  const g = (...t: number[]) => { let k = 0; return t.map((l) => n.slice(k, (k += l))).join(NBSP); };
  if (n.length === 10 && n.startsWith('04')) return g(4, 2, 2, 2);
  if (n.length === 9 && /^0[2349]/.test(n)) return g(2, 3, 2, 2);
  if (n.length === 9) return g(3, 2, 2, 2);
  return tel.trim().replace(/\s+/g, NBSP);
}

/** Lien tel: au format international belge. */
export function telHref(tel: string): string {
  // Socle consultants-gestion : « +32 (0)81 … » → le (0) ne se compose pas depuis l’indicatif.
  const chiffres = (tel.trim().startsWith('+') ? tel.replace(/\(0\)/, '') : tel).replace(/[^\d+]/g, '');
  return `tel:${chiffres.startsWith('0') ? '+32' + chiffres.slice(1) : chiffres}`;
}

/** Liste française : ['a', 'b', 'c'] → « a, b et c ». */
export function liste(items: string[], conj = 'et'): string {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} ${conj} ${items[items.length - 1]}`;
}

/** Montant en euros : 1200 → « 1 200 € » (insécables). */
export function euros(n: number): string {
  return `${new Intl.NumberFormat('fr-BE', { maximumFractionDigits: 2 }).format(n).replace(/\s/g, FINE)}${NBSP}€`;
}
