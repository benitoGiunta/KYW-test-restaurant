// Horaires et statut d'ouverture (G21). Toujours au fuseau Europe/Brussels, jamais à l'heure du visiteur.
// Jours ISO : 1 = lundi … 7 = dimanche. Heures « HH:MM » ; une plage qui finit après minuit s'écrit ferme > 24:00
// (ex. « 26:00 ») ou ferme < ouvre (« 02:00 ») : les deux sont acceptées.
// Ce module est importé côté serveur (tableau rendu au build) et côté client (statut calculé dans le navigateur,
// au moment de la visite : un statut figé au build serait faux).

export interface Plage { ouvre: string; ferme: string }
export type Semaine = Partial<Record<1 | 2 | 3 | 4 | 5 | 6 | 7, Plage[]>>;
export interface Exception { date: string; plages: Plage[]; motif?: string | null } // plages [] = fermé ce jour
export interface ReglesHoraires {
  semaine: Semaine;
  exceptions?: Exception[] | null;
  /** Fermé les jours fériés belges (vrai par défaut). */
  fermeJoursFeries?: boolean;
}

export const JOURS = ['', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'] as const;
const JOURS_INDEX: Record<string, number> = { lundi: 1, mardi: 2, mercredi: 3, jeudi: 4, vendredi: 5, samedi: 6, dimanche: 7 };

const min = (h: string) => { const [a, b = '0'] = h.split(':'); return Number(a) * 60 + Number(b); };
const pad = (n: number) => String(n).padStart(2, '0');

/** Date et heure à Bruxelles pour un instant donné. */
export function maintenantBruxelles(d: Date = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    weekday: 'short', hourCycle: 'h23',
  }).formatToParts(d).map((p) => [p.type, p.value]));
  const jour = ({ Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 } as Record<string, number>)[parts.weekday];
  return { date: `${parts.year}-${parts.month}-${parts.day}`, jour, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

function paques(annee: number): Date {
  const a = annee % 19, b = Math.floor(annee / 100), c = annee % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mois = Math.floor((h + l - 7 * m + 114) / 31), jour = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(annee, mois - 1, jour));
}
const iso = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
const plus = (d: Date, j: number) => new Date(d.getTime() + j * 86400000);

/** Les dix jours fériés légaux belges d'une année : { 'AAAA-MM-JJ': nom }. */
export function joursFeriesBelges(annee: number): Record<string, string> {
  const p = paques(annee);
  return {
    [`${annee}-01-01`]: 'Nouvel An', [iso(plus(p, 1))]: 'lundi de Pâques', [`${annee}-05-01`]: 'fête du Travail',
    [iso(plus(p, 39))]: 'Ascension', [iso(plus(p, 50))]: 'lundi de Pentecôte', [`${annee}-07-21`]: 'fête nationale',
    [`${annee}-08-15`]: 'Assomption', [`${annee}-11-01`]: 'Toussaint', [`${annee}-11-11`]: 'Armistice', [`${annee}-12-25`]: 'Noël',
  };
}

function jourSuivant(date: string): { date: string; jour: number } {
  const d = plus(new Date(`${date}T12:00:00Z`), 1);
  return { date: iso(d), jour: ((d.getUTCDay() + 6) % 7) + 1 };
}

/** Plages en vigueur un jour donné (exceptions, jours fériés, semaine type). */
export function plagesDuJour(r: ReglesHoraires, date: string, jour: number): { plages: Plage[]; motif?: string } {
  const ex = r.exceptions?.find((e) => e.date === date);
  if (ex) return { plages: ex.plages, motif: ex.motif ?? undefined };
  const ferie = joursFeriesBelges(Number(date.slice(0, 4)))[date];
  if (ferie && r.fermeJoursFeries !== false) return { plages: [], motif: ferie };
  return { plages: r.semaine[jour as 1] ?? [] };
}

export const heure = (h: string) => {
  const m = min(h) % 1440;
  return m % 60 ? `${Math.floor(m / 60)}\u00A0h\u00A0${pad(m % 60)}` : `${Math.floor(m / 60)}\u00A0h`;
};

export interface Statut { ouvert: boolean; texte: string; jusqua?: string; prochaine?: { jour: string; heure: string } }

/** Statut d'ouverture à l'instant `d` (Europe/Brussels). Texte en français, sans majuscule capitalisée. */
export function statut(r: ReglesHoraires, d: Date = new Date()): Statut {
  const n = maintenantBruxelles(d);
  // Plage de la veille qui déborde après minuit.
  const veille = jourSuivant(iso(plus(new Date(`${n.date}T12:00:00Z`), -2)));
  for (const p of plagesDuJour(r, veille.date, veille.jour).plages) {
    const o = min(p.ouvre), f = min(p.ferme) <= o ? min(p.ferme) + 1440 : min(p.ferme);
    if (f > 1440 && n.minutes < f - 1440) return { ouvert: true, jusqua: heure(p.ferme), texte: `Ouvert jusqu’à ${heure(p.ferme)}` };
  }
  const auj = plagesDuJour(r, n.date, n.jour);
  for (const p of auj.plages) {
    const o = min(p.ouvre), f = min(p.ferme) <= o ? min(p.ferme) + 1440 : min(p.ferme);
    if (n.minutes >= o && n.minutes < f) return { ouvert: true, jusqua: heure(p.ferme), texte: `Ouvert jusqu’à ${heure(p.ferme)}` };
  }
  // Jour férié : on le nomme, sans rien conclure sur l'ouverture (les données ne le disent pas).
  // Révision finale 3 : fermé les jours fériés (règle du socle, fermeJoursFeries vrai par défaut), avec le prochain
  // jour où les données donnent des heures, pour dire quand l'on répond.
  if (auj.motif && !auj.plages.length) {
    let j = jourSuivant(n.date);
    for (let k = 0; k < 10; k++) {
      const pj = plagesDuJour(r, j.date, j.jour);
      if (pj.plages.length) {
        const quand = k === 0 ? 'demain' : JOURS[j.jour];
        return { ouvert: false, prochaine: { jour: quand, heure: heure(pj.plages[0].ouvre) }, texte: `Fermé aujourd’hui (${auj.motif}, jour férié), ouvre ${quand} à ${heure(pj.plages[0].ouvre)}` };
      }
      j = jourSuivant(j.date);
    }
    return { ouvert: false, texte: `Fermé aujourd’hui (${auj.motif}, jour férié)` };
  }
  // Jour absent des données (ex. week-end non renseigné) : aucun statut, plutôt qu'un « fermé » déduit.
  const connu = (jour: number, date: string) => !!r.exceptions?.some((e) => e.date === date) || r.semaine[jour as 1] !== undefined;
  if (!connu(n.jour, n.date)) return { ouvert: false, texte: '' };
  const plusTard = auj.plages.find((p) => min(p.ouvre) > n.minutes);
  if (plusTard) return { ouvert: false, prochaine: { jour: 'aujourd’hui', heure: heure(plusTard.ouvre) }, texte: `Fermé, ouvre à ${heure(plusTard.ouvre)}` };
  const dem = jourSuivant(n.date);
  const pd = plagesDuJour(r, dem.date, dem.jour);
  if (connu(dem.jour, dem.date) && pd.plages.length && !pd.motif)
    return { ouvert: false, prochaine: { jour: 'demain', heure: heure(pd.plages[0].ouvre) }, texte: `Fermé, ouvre demain à ${heure(pd.plages[0].ouvre)}` };
  return { ouvert: false, texte: '' };
  return { ouvert: false, texte: 'Fermé' };
}

/** Regroupe les jours identiques pour l'affichage : [{ jours: 'du lundi au vendredi', heures: '8 h – 19 h' }]. */
export function grouper(semaine: Semaine): { jours: string; heures: string }[] {
  const cle = (j: number) => (semaine[j as 1] ?? []).map((p) => `${p.ouvre}-${p.ferme}`).join(',');
  const groupes: { de: number; a: number; cle: string }[] = [];
  for (let j = 1; j <= 7; j++) {
    const g = groupes[groupes.length - 1];
    if (g && g.cle === cle(j) && g.a === j - 1) g.a = j; else groupes.push({ de: j, a: j, cle: cle(j) });
  }
  return groupes.filter((g) => semaine[g.de as 1] !== undefined).map((g) => {
    const jours = g.de === g.a ? JOURS[g.de] : g.a === g.de + 1 ? `${JOURS[g.de]} et ${JOURS[g.a]}` : `du ${JOURS[g.de]} au ${JOURS[g.a]}`;
    const plages = semaine[g.de as 1] ?? [];
    return { jours, heures: plages.length ? plages.map((p) => `${heure(p.ouvre)}\u00A0–\u00A0${heure(p.ferme)}`).join(', ') : 'fermé' };
  });
}

/** Lit un horaire écrit en clair (donnees.json) : ('lundi au vendredi', '08:00-19:00') → Semaine partielle.
 *  Accepte « lundi au vendredi », « lundi, mardi et jeudi », « samedi », « 8h-12h, 13h30-18h », « fermé ».
 *  Renvoie null si la phrase n'est pas comprise (le composant affiche alors les lignes en clair, sans statut). */
export function lireHoraire(jours: string, heures: string): Semaine | null {
  const j = jours.toLowerCase().normalize('NFC');
  const liste: number[] = [];
  const intervalle = j.match(/(?:du\s+)?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+(?:au|à|-|–)\s+(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)/);
  if (intervalle) {
    const a = JOURS_INDEX[intervalle[1]], b = JOURS_INDEX[intervalle[2]];
    for (let k = a; ; k = (k % 7) + 1) { liste.push(k); if (k === b) break; }
  } else {
    for (const m of j.matchAll(/lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche/g)) liste.push(JOURS_INDEX[m[0]]);
  }
  if (!liste.length) return null;
  let plages: Plage[] = [];
  if (!/ferm/i.test(heures)) {
    for (const m of heures.matchAll(/(\d{1,2})\s*(?:h|:)\s*(\d{2})?\s*(?:-|–|à)\s*(\d{1,2})\s*(?:h|:)\s*(\d{2})?/g))
      plages.push({ ouvre: `${pad(+m[1])}:${m[2] ?? '00'}`, ferme: `${pad(+m[3])}:${m[4] ?? '00'}` });
    if (!plages.length) return null;
  }
  const s: Semaine = {};
  for (const k of liste) s[k as 1] = plages;
  return s;
}
