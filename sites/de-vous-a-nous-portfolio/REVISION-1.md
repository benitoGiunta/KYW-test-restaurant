# REVISION-1 — de-vous-a-nous (portfolio)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | `404.astro` : adresse = rue de Grand Bry 42, Montigny-le-Tilleul | grep `dist/.../404.html` : nouvelle phrase, « avenue de la Plante » absent |
| F1-1 | corrige | `privatisation.astro` : « appelez le restaurant au +32 71 47 47 03. » | grep « se discute » : 0 |
| F1-2 | corrige | `base.css` (`.menu__options strong` nowrap, flex none) ; `site.ts` « +16 € avec la sélection de vins » | mesure Playwright 1440/390 : chaque prix = 1 rectangle de ligne, scrollWidth = largeur |
| F1-3 | corrige | `site.ts` (note de réservation raccourcie) ; `histoire.astro` (ligne retirée) | grep RestoBookings / « n'est pas identifié » : 0 |
| F2-1 | corrige | `404.astro` titre « Page introuvable » | grep « Rideau » dans les pages : 0 |
| F2-2 | corrige | `Footer.astro` : `<footer>` -> `<section aria-label="Coordonnées">` | 1 seul `<footer>` par page (celui de kyw-footer) |
| F2-3 | corrige | `index.astro` : bande galerie `tabindex=0 role=region aria-label` | grep dist : présent |
| F2-4 | corrige | `site.ts` (sous-libellé réécrit ; `heureFr`), `motion/setup.ts` (« 14 h » au compteur) | « 12 h à 14 h » en réservation ; 12:00/14:00 restent seulement dans le JSON-LD |
| F2-5 | corrige | `index.astro` x2, `menu.astro` chapô | textes remplacés comme proposé |
| F2-6 | corrige | `carte.astro` pied, `site.ts` description menu 0 : suppléments retirés ; liens « Les formules » (Header, Footer) | doublon « Filet de biche +4 € » supprimé de /carte/ |
| F2-7 | corrige | `site.ts` : auteur « Un client », « De Vous à Nous » accentué, pastille conservée | grep « Marjorie » : 0 |
| F2-8 | impossible (cette passe) | rien | mesure par pixels sur photo non faite en révision ciblée ; reste à la revue suivante |

Bilan : 10 corrigés, 0 refusé, 1 reporté (F2-8). F3 non traités (hors périmètre demandé). Axe non relancé (pas de QA complète) : à confirmer à la passe suivante.
