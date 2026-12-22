// « Aujourd'hui » à Namur : jour et heure en Europe/Brussels, quelle que soit la zone du visiteur.
// Temporal si disponible (MWG coordinate-global-events), sinon Intl.DateTimeFormat (pas de polyfill à charger).
type Jour = { iso: number; nom: string; plages: string[][] };

const ZONE = 'Europe/Brussels';

function maintenant(): { iso: number; minutes: number } {
  const T = (globalThis as any).Temporal;
  if (T?.Now?.zonedDateTimeISO) {
    const z = T.Now.zonedDateTimeISO(ZONE);
    return { iso: z.dayOfWeek, minutes: z.hour * 60 + z.minute };
  }
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const iso = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday')) + 1;
  return { iso, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

const min = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

export function etat(jours: Jour[]) {
  const { iso, minutes } = maintenant();
  const auj = jours.find((j) => j.iso === iso)!;
  for (const [a, b] of auj.plages) {
    if (minutes >= min(a) && minutes < min(b)) return { iso, ouvert: true, texte: `Ouvert maintenant, jusqu'à ${b}` };
    if (minutes < min(a)) return { iso, ouvert: false, texte: `Fermé pour l'instant, ouvre à ${a}` };
  }
  // Prochaine ouverture : jours suivants.
  for (let k = 1; k <= 7; k++) {
    const j = jours.find((x) => x.iso === ((iso - 1 + k) % 7) + 1)!;
    if (j.plages.length) {
      const quand = k === 1 ? 'demain' : j.nom.toLowerCase();
      return { iso, ouvert: false, texte: `Fermé, réouverture ${quand} à ${j.plages[0][0]}` };
    }
  }
  return { iso, ouvert: false, texte: '' };
}

/** Marque la ligne du jour ([data-iso]) et remplit les [data-etat]. */
export function appliquer() {
  const src = document.getElementById('horaires-data');
  if (!src) return;
  const jours: Jour[] = JSON.parse(src.textContent || '[]');
  const e = etat(jours);
  document.querySelectorAll<HTMLElement>(`[data-iso="${e.iso}"]`).forEach((el) => {
    el.classList.add('is-today');
    const tag = el.querySelector<HTMLElement>('[data-today-tag]');
    if (tag) tag.textContent = "aujourd'hui";
  });
  document.querySelectorAll<HTMLElement>('[data-etat]').forEach((el) => {
    el.textContent = e.texte;
    el.dataset.ouvert = String(e.ouvert);
  });
}
