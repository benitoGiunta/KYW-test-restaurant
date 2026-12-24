// L'en-tête prend le sol de l'ouverture (terre) tant qu'elle est sous lui.
import { onPage } from '../engine';

onPage(() => {
  const ouverture = document.querySelector('.ouverture-sol');
  const entete = document.querySelector<HTMLElement>('.header');
  if (!entete) return;
  if (!ouverture) { entete.removeAttribute('data-sol'); return; }
  const io = new IntersectionObserver(([en]) => entete.setAttribute('data-sol', en.isIntersecting ? 'terre' : 'chaux'), { rootMargin: '-80px 0px 0px 0px' });
  io.observe(ouverture);
  return () => io.disconnect();
});

// Menu mobile (une ligne d'en-tête, JURY-1 correction 8) : bouton Menu, Échap ferme et rend le focus.
onPage(() => {
  const entete = document.querySelector<HTMLElement>('.header');
  const bouton = entete?.querySelector<HTMLButtonElement>('[data-menu]');
  if (!entete || !bouton) return;
  const basculer = (ouvert: boolean) => { entete.classList.toggle('is-ouvert', ouvert); bouton.setAttribute('aria-expanded', String(ouvert)); };
  const clic = () => basculer(bouton.getAttribute('aria-expanded') !== 'true');
  const echap = (e: KeyboardEvent) => { if (e.key === 'Escape' && entete.classList.contains('is-ouvert')) { basculer(false); bouton.focus(); } };
  bouton.addEventListener('click', clic);
  document.addEventListener('keydown', echap);
  return () => { bouton.removeEventListener('click', clic); document.removeEventListener('keydown', echap); basculer(false); };
});
