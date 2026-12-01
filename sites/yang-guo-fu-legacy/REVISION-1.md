# Révision 1 · yang-guo-fu · legacy

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| R1-01 | corrigé | `src/pages/404.astro` (nouveau, même chrome, liens accueil et commande, noindex, mention KYW) ; `Base.astro` accepte `page="404"` | `dist/yang-guo-fu/legacy/404.html` existe ; noindex, mention et kyw-signature présents |
| R1-02 | corrigé | `src/layouts/Base.astro` : JSON-LD `Restaurant` (adresse, +3281600889, lundi-samedi 12:00-15:00 et 18:00-22:00, dimanche absent, pas d'aggregateRating) | 1 bloc ld+json sur index, contact, 404 ; JSON valide |
| R1-03 | corrigé | `src/components/Pied.astro` : `<footer>` remplacé par `<section aria-label="Coordonnées et liens">` | `footer` = 1 sur les 3 pages (avant 2) ; axe complet non relancé |
| R1-04 | refusé (sans suite) | aucun | 403 des tuiles Google Maps attribués au bac à sable ; iframe déjà titrée et lazy |
| R1-05 | corrigé | `src/components/Hours.astro` : une ligne « Du lundi au samedi » + « Dimanche » à confirmer ; `Base.astro` : `aria-current` via `data-jours` | « Aujourd'hui » sur la ligne groupée (home et contact), 0 débordement horizontal à 1440 |
| R1-06 | corrigé | `public/robots.txt` (`Disallow: /`) | présent dans `dist/yang-guo-fu/legacy/` |

F3 (R1-07 à R1-11) non traités : hors liste F0-F2.

Build : `pnpm build:site` OK via q.sh, 3 pages. Vérification ciblée uniquement (Playwright 1440 px sur 3 pages, grep).

Hypothèses : le serveur 4871 a échoué à démarrer (port déjà pris, probablement un autre agent) ; la mesure a servi le `dist/` partagé du dépôt, qui contenait ma construction (confirmé par la ligne groupée des horaires).
