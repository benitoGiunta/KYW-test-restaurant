// Formulaire : validation en texte, un champ par écran en mobile, puis e-mail préparé (aucun serveur).
import { onPage } from '../engine';

onPage(() => {
  const form = document.querySelector<HTMLFormElement>('[data-devis]');
  if (!form) return;
  const etapes = [...form.querySelectorAll<HTMLElement>('[data-etape]')];
  const erreur = form.querySelector<HTMLElement>('.form__erreur')!;
  const progres = form.querySelector<HTMLElement>('[data-progres]')!;
  const pasAPas = matchMedia('(max-width: 767px)').matches;
  let i = 0;
  const montrer = () => {
    etapes.forEach((el, k) => el.classList.toggle('is-courante', k === i));
    form.classList.toggle('is-fin', i === etapes.length - 1);
    form.querySelector<HTMLElement>('[data-suivant]')!.hidden = i === etapes.length - 1;
    progres.textContent = `${i + 1} sur ${etapes.length}`;
  };
  const valide = (el: HTMLElement) => {
    const champ = el.querySelector<HTMLInputElement>('input, select, textarea')!;
    const ok = champ.checkValidity();
    champ.setAttribute('aria-invalid', String(!ok));
    erreur.hidden = ok;
    if (!ok) { erreur.textContent = `Complétez le champ « ${el.firstChild?.textContent?.trim()} ».`; champ.focus(); }
    return ok;
  };
  if (pasAPas) { form.classList.add('is-pas-a-pas'); montrer(); }
  form.querySelector('[data-suivant]')!.addEventListener('click', () => {
    if (!valide(etapes[i])) return;
    i++; montrer(); etapes[i].querySelector<HTMLElement>('input, select, textarea')!.focus();
  });
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!etapes.every(valide)) return;
    const corps = etapes
      .map((el) => [el.firstChild?.textContent?.trim(), el.querySelector<HTMLInputElement>('input, select, textarea')!] as const)
      .filter(([, c]) => c.value.trim() !== '')
      .map(([l, c]) => `${l} : ${c.value}`)
      .join('\n');
    location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Demande de devis')}&body=${encodeURIComponent(corps)}`;
  });
});
