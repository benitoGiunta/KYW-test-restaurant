// Chargeur : data/portfolio-<slug>/client/donnees.json (+ actifs.json, + parcours de fiche-metier.json) → Site.
//
// COMMENT L'ÉTAPE « SOCLE » REMPLIT LE SOCLE (workflow v2) :
//   1. cp -r gabarits/_socle-portfolio gabarits/_socle-<slug> ; renommer `name` dans package.json.
//   2. Copier dans src/data/client/ :
//        donnees.json      ← data/portfolio-<slug>/client/donnees.json (normalisé par 01b : inconnus à null)
//        actifs.json       ← data/portfolio-<slug>/client/actifs.json (01c)
//        fiche.json        ← { "schemaType": "...", "metier": "...", "parcours": fiche-metier.json → parcours, "motion": "M1" }
//      et les photos retenues dans src/photos/ (mêmes chemins que `fichier` : « photos/x.webp » → src/photos/x.webp),
//      recadrages compris (src/photos/recadrages/).
//   3. site.ts détecte ces fichiers et appelle `charger()` : rien d'autre à écrire si le métier n'a que des champs
//      communs. Les champs propres au métier restent dans `site.extras` (typés par le gabarit qui les lit).
//   4. Si donnees.json a des noms de champs différents, compléter ALIAS ci-dessous (jamais inventer une valeur).
//   5. Build du socle rempli : toutes les pages de démonstration doivent passer ; une section dont la donnée est
//      null disparaît, c'est attendu.
//
// Règles : aucune valeur par défaut inventée ; chaîne vide, « à confirmer », « non communiqué », tableau vide → null ;
// les champs de type `pieces_jointes` / fichier sont retirés des formulaires (G13).
import { COUVERTURES, PHOTO_SERVICE } from './choix';
import { lireHoraire, type Semaine } from '../lib/horaires';
import type { Site, Champ, TypeChamp, Parcours, Actif, Personne, Realisation, Caracteristique, CodeM, Horaires } from './types';

type Brut = Record<string, any>;

// Valeurs qui signifient « inconnu » et ne doivent jamais s'afficher (G02).
const INCONNU = /^(|null|n\/?a|nc|-|—|à confirmer|à compléter|à préciser.*|à valider.*|non (communiqué|publié|précisé|connu).*|inconnu.*|\?+)$/i;

/** Normalise une valeur : inconnu → null, tableau vide → null, objet dont tout est null → null. */
export function nul<T = unknown>(v: any): T | null {
  if (v === undefined || v === null) return null;
  if (typeof v === 'string') return (INCONNU.test(v.trim()) ? null : v.trim()) as T;
  if (Array.isArray(v)) { const a = v.map((x) => nul(x)).filter((x) => x !== null); return (a.length ? a : null) as T | null; }
  if (typeof v === 'object') {
    const o: Brut = {};
    let plein = false;
    for (const [k, x] of Object.entries(v)) { o[k] = nul(x); if (o[k] !== null) plein = true; }
    return (plein ? o : null) as T | null;
  }
  return v as T;
}

const str = (v: any): string | null => { const n = nul(v); return n === null ? null : String(n); };
const num = (v: any): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const strs = (v: any): string[] | null => nul<any[]>(v)?.map(String) ?? null;
const premier = (o: Brut | null | undefined, ...cles: string[]) => { for (const k of cles) if (o && o[k] != null) return o[k]; return null; };

// Libellés des caractéristiques de réalisation connues (toutes collections confondues).
const CARACS: Record<string, [string, (v: any) => string]> = {
  surface_m2: ['Surface', (v) => `${v} m²`], duree_mois: ['Durée', (v) => `${v} mois`], budget_fourchette: ['Budget', String],
  architecte: ['Architecte', String], contrainte: ['Contrainte', String], puissance_kwc: ['Puissance', (v) => `${v} kWc`],
  puissance_borne_kw: ['Borne', (v) => `${v} kW`], nb_points: ['Points', String], materiel: ['Matériel', (v) => (Array.isArray(v) ? v.join(', ') : String(v))],
};

// Champs de formulaire connus : nom → libellé, type, autocomplete. Les autres noms deviennent un champ texte.
export const CHAMPS_CONNUS: Record<string, Omit<Champ, 'nom' | 'obligatoire'>> = {
  nom: { libelle: 'Nom', type: 'texte', autocomplete: 'name' },
  prenom: { libelle: 'Prénom', type: 'texte', autocomplete: 'given-name' },
  telephone: { libelle: 'Téléphone', type: 'tel', autocomplete: 'tel' },
  email: { libelle: 'E-mail', type: 'email', autocomplete: 'email' },
  commune: { libelle: 'Commune du chantier', type: 'commune', autocomplete: 'address-level2' },
  adresse: { libelle: 'Adresse', type: 'texte', autocomplete: 'street-address' },
  societe: { libelle: 'Société', type: 'texte', autocomplete: 'organization' },
  message: { libelle: 'Votre message', type: 'message' },
  type_travaux: { libelle: 'Type de travaux', type: 'select' },
  surface: { libelle: 'Surface approximative (m²)', type: 'nombre', min: 1 },
  budget: { libelle: 'Budget envisagé', type: 'select', options: ['Moins de 25 000 €', '25 000 à 75 000 €', '75 000 à 150 000 €', 'Plus de 150 000 €', 'Je ne sais pas encore'] },
  echeance: { libelle: 'Échéance souhaitée', type: 'select', options: ['Dans les 3 mois', 'Dans 3 à 6 mois', 'Dans 6 à 12 mois', 'Plus tard'] },
  date: { libelle: 'Date souhaitée', type: 'date' },
  heure: { libelle: 'Heure souhaitée', type: 'select' },
  couverts: { libelle: 'Nombre de personnes', type: 'nombre', min: 1, max: 30 },
  matiere: { libelle: 'Matière', type: 'select' },
  partie_adverse: { libelle: 'Nom de la partie adverse', type: 'texte', aide: 'Pour vérifier l’absence de conflit d’intérêts.' },
  urgence: { libelle: 'Votre situation est-elle urgente ?', type: 'radio', options: ['Oui, une échéance approche', 'Non'] },
  besoin: { libelle: 'Votre besoin', type: 'select' },
  organisation: { libelle: 'Organisation', type: 'texte', autocomplete: 'organization' },
  fonction: { libelle: 'Fonction', type: 'texte', autocomplete: 'organization-title' },
  taille: { libelle: 'Taille de l’organisation', type: 'select', options: ['1 à 9 personnes', '10 à 49 personnes', '50 à 249 personnes', '250 personnes et plus'] },
};
const FICHIERS = /^(pieces?_jointes?|fichiers?|photos?|plans?|documents?|upload)$/i;

/** Une entrée de contrat (« nom », { nom, libelle?, type?, options? }) → Champ. Renvoie null pour un champ fichier. */
export function champ(entree: string | Brut, obligatoire: boolean, options?: Record<string, string[]>): Champ | null {
  const e: Brut = typeof entree === 'string' ? { nom: entree } : entree;
  const nom = String(e.nom ?? e.name ?? e.id);
  if (FICHIERS.test(nom) || e.type === 'fichier' || e.type === 'file') return null;
  const connu = CHAMPS_CONNUS[nom] ?? { libelle: nom.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase()), type: 'texte' as TypeChamp };
  return { nom, obligatoire, ...connu, ...Object.fromEntries(Object.entries(e).filter(([, v]) => v != null)), options: e.options ?? options?.[nom] ?? connu.options ?? null } as Champ;
}

/** parcours[].formulaire de la fiche métier → Champ[]. Formats acceptés : { obligatoires: [], facultatifs: [] } ou [Champ]. */
export function champsDepuisFiche(formulaire: any, options?: Record<string, string[]>): Champ[] | null {
  if (!formulaire) return null;
  const liste: (Champ | null)[] = Array.isArray(formulaire)
    ? formulaire.map((c: Brut) => champ(c, Boolean(c.obligatoire), options))
    : [...(formulaire.obligatoires ?? []).map((c: any) => champ(c, true, options)), ...(formulaire.facultatifs ?? []).map((c: any) => champ(c, false, options))];
  const ok = liste.filter((c): c is Champ => c !== null);
  return ok.length ? ok : null;
}

function horaires(brut: any, mention: any): Horaires | null {
  if (typeof brut === 'string') { const t = str(brut); return t ? { semaine: null, lignes: null, exceptions: null, fermeJoursFeries: null, mention: t } : null; }
  const lignesBrutes = Array.isArray(brut) ? nul<Brut[]>(brut) : null;
  if (!lignesBrutes) return null;
  const lignes = lignesBrutes.map((l) => ({ jours: str(l.jours) ?? '', heures: str(l.heures) ?? '' })).filter((l) => l.jours && l.heures);
  let semaine: Semaine | null = {};
  for (const l of lignes) { const s = lireHoraire(l.jours, l.heures); if (!s) { semaine = null; break; } Object.assign(semaine, s); }
  return { semaine, lignes: lignes.length ? lignes : null, exceptions: null, fermeJoursFeries: null, mention: str(mention) };
}

/** Chaîne ou objet { texte, titre } (accroche, presentation) → texte (jamais « [object Object] »). */
const texteDe = (v: any): string | null => (v && typeof v === 'object' ? str(v.texte ?? v.titre) : str(v));

/** Rôle déjà dit par le nom (« Un apprenti », rôle « Apprenti ») : retiré. */
const roleUtile = (nom: string | null, role: string | null) =>
  nom && role && nom.toLowerCase().includes(role.toLowerCase().replace(/s$/, '')) ? null : role;

/** « personne physique (Nom, Prénom) », libellé brut du registre → forme lisible. */
const forme = (f: string | null) =>
  f?.replace(/^personne physique(?:\s*\(([^,()]+),\s*([^()]+)\))?$/i, (_, n, p) => `Entreprise en personne physique${n ? ` (${p} ${n})` : ''}`) ?? null;

function personnes(actifs: Record<string, Actif>, ...listes: any[]): Personne[] | null {
  const p = listes.flatMap((l) => nul<Brut[]>(l) ?? []).map((x) => ({
    nom: str(x.nom)!, role: roleUtile(str(x.nom), str(x.role)), detail: str(premier(x, 'detail', 'presentation', 'matieres_preferentielles')),
    photo: photos([x.photo], actifs)?.[0] ?? null, email: str(x.email),
  })).filter((x) => x.nom);
  return p.length ? p.map((x) => ({ ...x, detail: Array.isArray(x.detail) ? x.detail.join(', ') : x.detail })) : null;
}

const ACTIF_VIDE = { chantier: null, services: null, phase: null, cadre: null, largeur_source: null, largeur_max: null, visage: null, droits: null };

/** Photos d'une fiche : chaînes ou objets { src, alt, sujet, avant } → chemins ; l'alt manquant dans actifs.json
 *  y est ajouté (sujet), une photo « avant » est marquée phase en_cours. */
// donnees.json cite parfois l'original d'une photo recadrée ; actifs.json (`original`) fait foi.
let ALIAS: Record<string, string> = {};
function photos(v: any, actifs: Record<string, Actif>): string[] | null {
  const l = (nul<any[]>(v) ?? []).map((x) => {
    if (typeof x === 'string') return ALIAS[x] ?? x;
    const brut = str(x?.src ?? x?.fichier);
    const src = brut ? ALIAS[brut] ?? brut : null;
    if (src && !actifs[src]) actifs[src] = { fichier: src, sujet: str(x.alt ?? x.sujet), ...ACTIF_VIDE, phase: x.avant ? 'en_cours' : null };
    return src;
  }).filter((x): x is string => Boolean(x));
  return l.length ? l : null;
}

// Socle du métier : la vue la plus aboutie d'abord (ni « avant » ni chantier en cours), sinon l'ordre des données.
// La chronologie d'un chantier se relit dans actifs.json (`phase`) et dans donnees.json (`avant`).
function aboutiesDAbord(v: any, actifs: Record<string, Actif>): any[] {
  const rang = (x: any) => {
    const src = typeof x === 'string' ? x : String(x?.src ?? x?.fichier);
    if (/sanitaire-08/.test(src)) return -1; // vue d'ensemble en couverture, jamais le gros plan de douche
    const a = actifs[ALIAS[src] ?? src];
    // À rang égal, la vue nette et assez large d'abord (jamais une vue « exclure_grand_format » ou très étroite en tête).
    return (x?.avant ? 2 : 0) + (a?.phase === 'fini' ? 0 : 1) + (a?.cadre === 'exclure_grand_format' ? 0.5 : 0) + ((a?.largeur_max ?? 1000) < 600 ? 0.25 : 0);
  };
  return [...(nul<any[]>(v) ?? [])].sort((a, b) => rang(a) - rang(b));
}

// Socle du métier : `type` est affiché tel quel (RangeeRealisations) ; le code brut (neuf, renovation…) devient le
// libellé court du service que les photos citent le plus (à égalité, celui que le code annonce).
export const TYPE_DU_SERVICE: Record<string, string> = {
  'construction-neuve': 'Construction neuve', renovation: 'Rénovation', extensions: 'Extension',
  'toiture-facade': 'Toiture et façade', interieur: 'Aménagement intérieur', exterieur: 'Aménagements extérieurs',
};
const SERVICE_DU_CODE: Record<string, string> = { neuf: 'construction-neuve', extension: 'extensions', interieur: 'interieur', renovation: 'renovation' };
function typeLisible(code: string | null, liste: string[] | null, actifs: Record<string, Actif>): string | null {
  const score = new Map<string, number>();
  for (const p of liste ?? []) for (const id of actifs[p]?.services ?? []) score.set(id, (score.get(id) ?? 0) + 1);
  const prefere = code ? SERVICE_DU_CODE[code] : undefined;
  const id = [...score.entries()].sort((a, b) => b[1] - a[1] || Number(b[0] === prefere) - Number(a[0] === prefere))[0]?.[0] ?? prefere;
  return id ? TYPE_DU_SERVICE[id] ?? null : null;
}

function realisations(brut: any, actifs: Record<string, Actif>): Realisation[] | null {
  const r = (nul<Brut[]>(brut) ?? []).filter((x) => x.titre).map((x): Realisation => {
    const caracs: Caracteristique[] = Object.entries(CARACS).filter(([k]) => x[k] != null).map(([k, [libelle, f]]) => ({ libelle, valeur: f(x[k]) }));
    const triees = photos(aboutiesDAbord(x.photos, actifs), actifs);
    const couv = COUVERTURES[str(x.slug) ?? ''];
    const vues = couv && triees?.includes(couv) ? [couv, ...triees.filter((p) => p !== couv)] : triees;
    return {
      slug: str(x.slug) ?? String(x.titre).toLowerCase().normalize('NFD').replace(/[^\w]+/g, '-'), titre: String(x.titre),
      commune: str(x.commune), annee: num(x.annee), type: typeLisible(str(x.type), vues, actifs), texte: str(x.texte), photos: vues,
      caracteristiques: caracs.length ? caracs : null, illustratif: x.illustratif === true,
    };
  });
  return r.length ? r : null;
}

/** donnees.json (+ actifs.json, + fiche.json) → Site. */
export function charger(donnees: Brut, actifsBruts?: any, fiche?: Brut | null): Site {
  const d = donnees;
  const e: Brut = d.entreprise ?? d.cabinet ?? d.etablissement ?? d.restaurant ?? {};
  const adr = nul<Brut>(e.adresse);
  const zone = nul<Brut>(typeof (d.zone ?? e.zone) === 'string' ? { note: d.zone ?? e.zone } : d.zone ?? e.zone);
  const reseaux = nul<Brut>(e.reseaux);
  const avisBrut = d.avis;
  const avisListe = Array.isArray(avisBrut) ? nul<Brut[]>(avisBrut) : null;
  const noteObj = !Array.isArray(avisBrut) ? nul<Brut>(avisBrut) : null;

  const actifs: Record<string, Actif> = {};
  ALIAS = {};
  for (const a of (Array.isArray(actifsBruts) ? actifsBruts : actifsBruts?.photos ?? []) as Brut[]) {
    if (!a?.fichier) continue;
    if (a.original && a.original !== a.fichier) ALIAS[a.original] = a.fichier;
    actifs[a.fichier] = {
      fichier: a.fichier, sujet: str(a.sujet), chantier: str(a.chantier), services: strs(a.services), phase: a.phase ?? null,
      cadre: a.cadre ?? null, largeur_source: num(a.largeur_source), largeur_max: num(a.largeur_max), visage: a.visage ?? null, droits: str(a.droits),
    };
  }

  // Notes de tri du dossier (visages, lumière, cadrage) : jamais publiées en légende ni en alt.
  for (const a of Object.values(actifs)) a.sujet = a.sujet?.replace(/\s*\(visages non reconnaissables\)|,\s*faible lumière|,\s*cadrage vertical[^;]*?(?=\s*;|$)|,\s*pignon bâché|\s+bâché/g, '') ?? null;

  const parcours: Parcours[] | null = nul<Brut[]>(fiche?.parcours)?.map((p) => ({
    code: String(p.code), essentiel: Boolean(p.essentiel), libelle_court: str(p.libelle_court),
    formulaire: champsDepuisFiche(p.formulaire, fiche?.options_champs),
  })) ?? null;

  const CONNUS = new Set(['entreprise', 'cabinet', 'etablissement', 'restaurant', 'zone', 'services', 'realisations', 'equipe', 'avocats',
    'equipe_administrative', 'avis', 'faq', 'forfaits', 'certifications', 'methode', 'engagements', 'aides', 'garanties', 'regle']);

  return {
    entreprise: {
      nom: String(e.nom), schemaType: fiche?.schemaType ?? 'LocalBusiness', metier: str(fiche?.metier),
      forme: forme(str(e.forme)), bce: str(e.bce), tva: str(e.tva), fondee: num(premier(e, 'fondee', 'fondation')),
      slogan: texteDe(premier(e, 'slogan', 'accroche')), presentation: texteDe(e.presentation),
      adresse: adr ? { rue: str(adr.rue), cp: str(adr.cp), commune: str(adr.commune) } : null,
      telephone: str(e.telephone), email: str(e.email), whatsapp: str(e.whatsapp), responsable: str(e.responsable),
      reseaux: reseaux ? Object.entries(reseaux).filter(([, u]) => typeof u === 'string').map(([nom, url]) => ({ nom, url: url as string })) : null,
      prix: str(e.prix ?? fiche?.prix),
    },
    zone: zone ? { communes: strs(zone.communes), rayon_km: num(zone.rayon_km), siege: zone.siege ?? null, note: str(zone.note) } : null,
    horaires: horaires(premier(e, 'horaires_bureau', 'horaires') ?? d.horaires, premier(e, 'mention_horaires')),
    services: nonVide((nul<Brut[]>(d.services) ?? []).filter((s) => s.nom || s.titre).map((s, i) => ({
      id: str(s.id) ?? `service-${i + 1}`, nom: String(s.nom ?? s.titre), resume: str(premier(s, 'resume', 'texte', 'situation')),
      inclus: strs(s.inclus), segment: str(s.segment), photo: PHOTO_SERVICE[String(s.id)] ?? photos([s.photo], actifs)?.[0] ?? null, prix: str(premier(s, 'fourchette', 'prix', 'a_partir_de')), delai: str(s.delai),
    }))),
    realisations: realisations(d.realisations, actifs),
    equipe: personnes(actifs, d.equipe, d.avocats, d.equipe_administrative),
    avis: nonVide(avisListe?.filter((a) => a.texte).map((a) => ({ texte: String(a.texte), auteur: str(a.auteur), source: str(a.source), date: str(a.date), note: num(a.note) }))),
    note: noteObj && num(noteObj.note) !== null ? { note: noteObj.note, nombre: num(noteObj.nombre), source: str(noteObj.source) } : null,
    faq: nonVide((nul<Brut[]>(d.faq) ?? []).filter((x) => x.q && x.r).map((x) => ({ q: String(x.q), r: String(x.r) }))),
    forfaits: nul<Brut[]>(d.forfaits)?.map((f) => ({ nom: String(f.nom), a_partir_de: str(f.a_partir_de), inclus: strs(f.inclus), exclus: strs(f.exclus) })) ?? null,
    certifications: nul<Brut[]>(d.certifications ?? d.garanties)?.map((c) => ({ nom: String(c.nom), detail: str(c.detail), preuve: str(c.preuve), lien: str(c.lien) })) ?? null,
    methode: nul<Brut[]>(d.methode)?.map((m) => ({ titre: String(m.titre), texte: str(m.texte ?? m.description), duree: str(m.duree) })) ?? null,
    engagements: nul<Brut[]>(d.engagements)?.map((m) => (typeof m === 'string' ? { titre: m, texte: null } : { titre: String(m.titre), texte: str(m.texte) })) ?? null,
    aides: nul<Brut[]>(d.aides)?.map((a) => ({ nom: String(a.nom), texte: str(a.texte), lien: str(a.lien_officiel ?? a.lien) })) ?? null,
    parcours,
    actifs,
    motion: (fiche?.motion as CodeM) ?? 'M1',
    extras: Object.fromEntries(Object.entries(d).filter(([k]) => !CONNUS.has(k)).map(([k, v]) => [k, nul(v)])),
  };
}

/** Garantit null au lieu d'un tableau vide (après filtrage). */
export function nonVide<T>(a: T[] | null | undefined): T[] | null { return a && a.length ? a : null; }
