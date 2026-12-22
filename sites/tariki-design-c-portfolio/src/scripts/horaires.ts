// Met en évidence le jour courant dans les tableaux d'horaires et affiche l'état du jour (heure de Bruxelles).
// Les créneaux sont lus dans le HTML rendu (attribut data-slots, issu de donnees.json) : aucune donnée en double.
function maintenantBruxelles() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Brussels', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const jour = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { jour, hm: `${get('hour')}:${get('minute')}` };
}

export function annoterHoraires() {
  const { jour, hm } = maintenantBruxelles();
  let slots: string[][] | null = null;
  document.querySelectorAll<HTMLTableRowElement>('[data-hours] tr[data-day]').forEach((tr) => {
    if (Number(tr.dataset.day) !== jour) return;
    tr.classList.add('is-today');
    slots = (tr.dataset.slots || '').split(',').filter(Boolean).map((s) => s.split('-'));
  });
  const el = document.querySelector<HTMLElement>('[data-today]');
  if (!el || !slots) return;
  const cr: string[][] = slots;
  const ouvert = cr.find(([a, b]) => hm >= a && hm < b);
  const prochain = cr.find(([a]) => hm < a);
  el.textContent = ouvert
    ? `Ouvert en ce moment, jusqu’à ${ouvert[1]}.`
    : prochain
      ? `Aujourd’hui, ouverture à ${prochain[0]}.`
      : cr.length ? 'Service terminé pour aujourd’hui.' : 'Fermé aujourd’hui.';
  el.hidden = false;
}
