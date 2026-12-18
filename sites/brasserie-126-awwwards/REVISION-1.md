# REVISION-1 — brasserie-126 awwwards (révision ciblée : F0 aucun ; F1, F2)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `Header.astro` : `aria-label="Brasserie 126, accueil"` sur le lien ; `site.css` : `.tete__nom` visually-hidden sous 40 rem (au lieu de `display:none`) | mesure Playwright à 390 et 360 px : label présent, nom 1 px, scrollWidth = largeur (0 débordement) |
| F1-2 | corrigé | `reservation.astro` : chapo, meta description et carte « Écrire » sans réservation par e-mail ; formulaire réduit à nom + message, note « sans promesse de table… à confirmer avec la brasserie » | grep `par e-mail` dans dist : 0 ; 2 champs de formulaire mesurés |
| F2-1 | corrigé (minimum) | `index.astro` : le statut calculé du hero porte « · illustratif, activité à confirmer ». L'arbitrage sur l'alerte faillite reste à la session mère. | texte du statut relevé à 390 et 360 px |
| F2-2 | corrigé | `public/og.png` recomposé (126, nom, baseline, adresse, 1200×630) | image relue ; og:image présent dans dist |
| F2-3 | corrigé | `site.ts` : « par leurs soins », « brasserie familiale », poisson « le vendredi », phrase de circulation retirée ; `index.astro` et `histoire.astro` : parcours présenté comme mise en scène | grep dist : 0 occurrence des anciennes formulations |

Non traité (hors liste) : F3. Hypothèses : l'alerte d'activité n'est pas tranchée ; le formulaire mailto est gardé comme message libre.
Publiable une fois F2-1 validé par la session mère.
