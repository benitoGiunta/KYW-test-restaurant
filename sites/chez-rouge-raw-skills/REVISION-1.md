# Révision 1 · Chez Rouge raw-skills (30/12/2026)

F1 : 3 corrigés. F2 : 8 corrigés. Refusés : 0. Impossibles : 0. F3 hors périmètre.

| Id | Décision | Changement (fichier) | Vérification |
|---|---|---|---|
| F1-1 | corrigé | `data/site.ts` : titres et auteurs de presse explicites ; Vif = intertitre du scan, Le Fooding sans titre ; `maison.astro` | capture à 1440 ; titre Moustique confirmé en ligne ; la page web du Vif demande une vérification humaine |
| F1-2 | corrigé | `site.css` : en-tête mobile compact, « Réserver » visible | 360 et 390, 4 pages : bouton 86 × 44, scrollWidth = largeur, en-tête 70 px |
| F1-3 | corrigé | `carte.astro` : « vins nature et biodynamiques » (dossier.md, § carte, Le Vif) | grep dist |
| F2-1 | corrigé | `carte.astro`, `maison.astro` : « tout » et « le reste » retirés | grep dist : 0 |
| F2-2 | corrigé | carte : menu seul (`16-menu-fond-rouge.webp`), cocktail à la place du poisson ; accueil : saucisse-purée | capture 390 et 768 |
| F2-3 | corrigé | phrase de Moustique attribuée sur La maison ; redites sur le bar retirées (accueil, carte) | build, lecture du source |
| F2-4 | corrigé | nom dans le surtitre de l'accueil et dans le pied | lecture du source |
| F2-5 | corrigé | `site.css` : assiette à 32vw entre 761 et 1000 px | 768 : x 431 à 701 |
| F2-6 | corrigé | `Base.astro` : horaires de cuisine et `hasMenu` dans le JSON-LD | grep dist |
| F2-7 | corrigé | module Zenchef direct (rid 385106, lu sur chezrouge.be) | HTTP 200 ; widget non essayé |
| F2-8 | corrigé | `site.css` : coupure scannée limitée à 440 px | 768 : 440 px affichés, image nette |

Non refait : audit complet, axe, clavier (revue suivante).
