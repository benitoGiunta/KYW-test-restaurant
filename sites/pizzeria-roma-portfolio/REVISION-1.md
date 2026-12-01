# Révision 1 · Pizzeria Roma portfolio

Bilan : 8 findings corrigés (F2-1 à F2-6, F3-1, F3-2), 1 refusé (F1-1), 0 impossible. Build OK (`pnpm build:site`).

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0 | rien à faire | – | – |
| F1-1 photos / cadre | refuse : artefact de mesure | – | `offsetWidth` de l'img = largeur intérieure du cadre (cadre moins padding 14,4 px) sur 5 pages à 1440 et 390 px (0 écart ; 4 écarts à 390 = carrousel masqué, largeur 0). La revue mesurait `getBoundingClientRect` de cadres inclinés. Capture ciblée des camionnettes : image pleine, marges égales. |
| F2-1 finale mobile | corrige | `styles/base.css` (`clamp(2.2rem, 11vw, 5rem)`) | bord droit du texte : 352 px à 390, 324 à 360, 1298 à 1440 ; `scrollWidth` = largeur de fenêtre |
| F2-2 « Livré » | corrige | `pages/index.astro` (texte en `::before` via `data-mot`), `styles/base.css` (`filter: none` sous 768 px) | axe color-contrast : 0 violation à 1440, 390, 360 sur accueil, histoire, contact |
| F2-3 Contact | corrige | `reservation.astro` (title, h1, lead, lien externe supprimé), `Header.astro` (nav « Réserver ») | grep dist : plus de « formulaire », « site actuel » (sauf source de la carte) |
| F2-4 texte | corrige | `data/site.ts` (histoire[2], titre du manifeste « Du frais, du fait maison ») | grep dist |
| F2-5 répétitions | corrige en partie | accueil : un seul paragraphe d'histoire ; texte du manifeste reformulé (plus de reprise des slogans) | horaires de la page contact (bandeau, carte, pied) laissés : composants globaux |
| F2-6 patrons | corrige en partie | italique conservé sur 2 titres de l'accueil (« au four », « venir ») ; eyebrows retirés (livraison, horaires et adresse) ; 4 cartes de histoire remplacées par une liste compacte (`.valeurs`) | grep `<em>` ; pictogrammes flottants du hero non touchés |
| F3-1 horaires | corrige | `data/site.ts` (`11 h 30 à 14 h`, espaces insécables) | texte rendu relevé |
| F3-2 coquilles | corrige | `data/carte.json` (chair, olives noires, veau braisé) | grep dist |

DESIGN.md inchangé. À noter dans RAPPORT : coquilles du client corrigées.
