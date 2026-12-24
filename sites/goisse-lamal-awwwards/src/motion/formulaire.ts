// Aucun envoi : le formulaire prépare un e-mail (mailto) dans la messagerie du visiteur.
import { onPage } from '../engine';

export function initFormulaire() {
  onPage(() => {
    const f = document.querySelector<HTMLFormElement>('[data-mailto]');
    if (!f) return;
    const bouton = f.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (bouton) bouton.disabled = false;
    const envoyer = (e: Event) => {
      e.preventDefault();
      const d = new FormData(f);
      const corps = `${d.get('message') ?? ''}\n\nNom : ${d.get('nom') ?? ''}\nTéléphone : ${d.get('telephone') ?? ''}`;
      location.href = `mailto:${f.dataset.mailto}?subject=${encodeURIComponent(String(d.get('objet') ?? ''))}&body=${encodeURIComponent(corps)}`;
    };
    f.addEventListener('submit', envoyer);
    return () => f.removeEventListener('submit', envoyer);
  });
}
