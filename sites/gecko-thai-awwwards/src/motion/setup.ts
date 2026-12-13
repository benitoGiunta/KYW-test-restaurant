// Mouvement global de Gecko. Phase 1 : seule l'heure de retrait (maintenant + préparation) est calculée côté client,
// sans animation. La transition « palette du comptoir » et les chiffres qui basculent arrivent en phase 2.
const pad = (n: number) => String(n).padStart(2, '0');

function majRetrait() {
  const prep = Number(document.body.dataset.prep || 30);
  const t = new Date(Date.now() + prep * 60000);
  const hhmm = `${pad(t.getHours())}:${pad(t.getMinutes())}`;
  document.querySelectorAll<HTMLElement>('[data-retrait]').forEach((el) => {
    el.textContent = hhmm;
    el.setAttribute('datetime', hhmm);
  });
}

export function setupMotion() {
  const go = () => majRetrait();
  document.addEventListener('astro:page-load', go);
  go();
  window.setInterval(majRetrait, 20000);
}
