// Calcul local des mois restants : échéance = date de l'acte + 18 mois (fin de mois bornée). Aucun envoi.
const JOUR = 86400000;
const plusMois = (d: Date, n: number) => {
  const dernier = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, Math.min(d.getUTCDate(), dernier)));
};
const fr = (d: Date) => d.toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 /, '1er ');
const s = (n: number, mot: string) => `${n} ${mot}${n > 1 && !mot.endsWith('s') ? 's' : ''}`;

const blocs = [...document.querySelectorAll<HTMLElement>('[data-compte]')];
const maintenant = new Date();
const aujourdhui = new Date(Date.UTC(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate()));

// Le grand nombre tient toujours sur une ligne : « 31 jours » ou « Dernier jour » réduisent le corps, jamais la largeur.
function ajuster(bloc: HTMLElement) {
  const tete = bloc.querySelector<HTMLElement>('[data-tete]');
  const nb = tete?.querySelector<HTMLElement>('[data-nombre]');
  if (!tete || !nb) return;
  nb.style.fontSize = '';
  const dispo = tete.clientWidth, w = nb.scrollWidth;
  if (w > dispo) nb.style.fontSize = `${(parseFloat(getComputedStyle(nb).fontSize) * dispo * 0.98) / w}px`;
}

function rendre(valeur: string) {
  for (const bloc of blocs) {
    const N = Number(bloc.dataset.mois);
    const q = <T extends HTMLElement>(sel: string) => bloc.querySelector<T>(sel)!;
    const champ = q<HTMLInputElement>('[data-acte]');
    if (champ !== document.activeElement && champ.value !== valeur) champ.value = valeur;
    const acte = valeur ? new Date(`${valeur}T00:00:00Z`) : null;
    const valide = !!acte && !Number.isNaN(acte.getTime()) && acte.getUTCFullYear() >= 1950;
    const futur = valide && acte! > aujourdhui;
    const err = q('[data-erreur]');
    err.hidden = !futur;
    if (futur) err.textContent = `Date à venir : le délai démarrera le ${fr(acte!)} (échéance le ${fr(plusMois(acte!, N))}).`;
    champ.setAttribute('aria-invalid', String(futur));

    let ecoules = 0, depasse = false, nombre = `${N} mois`, legende = 'à compter de l’acte de vente';
    const t0 = q('[data-texte]');
    let texte = t0.dataset.initial || (t0.dataset.initial = t0.textContent ?? '');
    const ok = valide && !futur;
    if (ok) {
      const fin = plusMois(acte!, N);
      depasse = aujourdhui > fin;
      if (depasse) {
        ecoules = N;
        nombre = '0 mois';
        legende = 'le délai est dépassé';
        texte = `L’échéance était le ${fr(fin)}.`;
      } else {
        while (ecoules < N && plusMois(acte!, ecoules + 1) <= aujourdhui) ecoules++;
        let mois = 0;
        while (plusMois(aujourdhui, mois + 1) <= fin) mois++;
        const jours = Math.round((fin.getTime() - plusMois(aujourdhui, mois).getTime()) / JOUR);
        nombre = mois > 0 ? `${mois} mois` : jours > 0 ? s(jours, 'jour') : 'Dernier jour';
        legende = mois === 0 && jours === 0 ? 'l’échéance est aujourd’hui' : (mois > 0 ? mois : jours) > 1 ? 'restants avant l’échéance' : 'restant avant l’échéance';
        texte = mois === 0 && jours === 0
          ? `C’est le dernier jour : échéance le ${fr(fin)}.`
          : `Il vous reste ${mois > 0 ? `${mois} mois${jours ? ` et ${s(jours, 'jour')}` : ''}` : s(jours, 'jour')}. Échéance : ${fr(fin)}.`;
      }
    }
    q('[data-nombre]').textContent = nombre;
    const leg = bloc.querySelector('[data-legende]');
    if (leg) leg.textContent = legende;
    ajuster(bloc);
    q('[data-texte]').textContent = texte;
    q('[data-alerte]').hidden = !depasse;
    q('[data-actions-ok]').hidden = !ok || depasse;
    q('[data-actions-depasse]').hidden = !depasse;
    bloc.classList.toggle('compte--over', depasse);
    const rangee = q('[data-cases]');
    rangee.classList.toggle('cases--over', depasse);
    [...rangee.children].forEach((c, i) => {
      (c as HTMLElement).dataset.etat = i < ecoules ? 'barre' : ok && !depasse && i === ecoules ? 'courant' : 'plein';
    });
    const lien = q<HTMLAnchorElement>('[data-devis-lien]');
    const url = new URL(lien.href);
    if (ok) url.searchParams.set('acte', valeur);
    lien.href = url.pathname + url.search;
  }
}

for (const bloc of blocs) {
  const champ = bloc.querySelector<HTMLInputElement>('[data-acte]')!;
  champ.max = aujourdhui.toISOString().slice(0, 10);
  champ.addEventListener('input', () => {
    // Seul le bloc manipulé est annoncé par les lecteurs d'écran.
    for (const b of blocs) b.querySelector('[data-resultat]')!.setAttribute('aria-live', b === bloc ? 'polite' : 'off');
    // Année en cours de frappe (0002…) : on attend une valeur plausible.
    if (champ.value && Number(champ.value.slice(0, 4)) < 1950) return;
    rendre(champ.value);
  });
}

let attente = 0;
addEventListener('resize', () => { clearTimeout(attente); attente = window.setTimeout(() => blocs.forEach(ajuster), 150); });
