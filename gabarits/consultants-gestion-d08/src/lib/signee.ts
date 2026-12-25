// Après l'envoi, la phrase revient complétée en grand, comme une lettre signée (contenu seul, aucun mouvement en JS).
// Partagé par toutes les variantes de la phrase (accueil, fiche, lettre, entretien) : la confirmation est une phrase partout.
document.querySelectorAll<HTMLElement>('.phrase').forEach((ph) => {
  ph.addEventListener('formulaire:succes', () => {
    const succes = ph.querySelector<HTMLElement>('.formulaire__succes');
    if (!succes) return;
    const valeur = (t: Element) => {
      const f = t.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea');
      if (!f) return '';
      if (f instanceof HTMLSelectElement) return f.value ? (f.selectedOptions[0]?.textContent ?? '').trim() : '';
      return f.value.trim();
    };
    const copie = (n: Node, sortie: HTMLElement) => {
      n.childNodes.forEach((c) => {
        if (c.nodeType === Node.TEXT_NODE) sortie.append(c.textContent ?? '');
        else if (c instanceof HTMLElement) {
          if (c.classList.contains('trou')) {
            let v = valeur(c);
            // La phrase pose sa propre ponctuation après le trou : on retire celle que le visiteur a saisie (« entreprise.. »).
            if (c.nextElementSibling?.classList.contains('ponct')) v = v.replace(/[\s.,;:!?…]+$/u, '');
            const s = document.createElement('span');
            s.className = v ? 'phrase__rempli' : 'phrase__rempli phrase__rempli--vide';
            s.textContent = v || '…';
            sortie.append(s);
          } else if (!c.matches('.sr-only, .champ__erreur, .phrase__bouton, script, style')) copie(c, sortie);
        }
      });
    };
    let lettre = succes.querySelector<HTMLElement>('.phrase__signee');
    if (!lettre) {
      lettre = document.createElement('div');
      lettre.className = 'phrase__signee';
      succes.querySelector('.formulaire__titre')?.after(lettre);
    }
    lettre.replaceChildren();
    ph.querySelectorAll('.phrase__texte, .phrase__retour').forEach((p) => {
      const q = document.createElement('p');
      copie(p, q);
      if (q.textContent) lettre!.append(q);
    });
    const nom = valeur(ph.querySelector('.trou--nom') ?? document.createElement('span'));
    const societe = valeur(ph.querySelector('.trou--societe') ?? document.createElement('span'));
    if (nom) {
      const sig = document.createElement('p');
      sig.className = 'phrase__signature';
      sig.textContent = [nom, societe].filter(Boolean).join(', ');
      lettre.append(sig);
    }
    let qui = succes.querySelector<HTMLElement>('.phrase__qui');
    if (!qui) { qui = document.createElement('p'); qui.className = 'phrase__qui'; lettre.after(qui); }
    // Aucune promesse après l'envoi (cahier) : la demande est arrivée, rien de plus.
    // Le site n'envoie rien (aucun envoi externe) : le dire, sans délai inventé.
    qui.textContent = `Ce site n’envoie rien : votre demande est prête, mais elle n’est pas transmise au cabinet${ph.dataset.cabinet ? '\u00a0' + ph.dataset.cabinet : ''}. Pour la faire suivre, appelez-le.`;
  });
});
