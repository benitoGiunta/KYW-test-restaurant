# Révision 1 · wallaw · portfolio

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | « Droit pénal » (Steinier, Bothy, Embrechts) sans détail ; « Procédure pénale et droit pénal des affaires » (Steinier) (`data/site.ts`) | `dist/` : ancien libellé absent ; fiches Bothy et Embrechts sans procédure pénale |
| F0-2 | corrigé | « Droit de la famille » (4) ; « Droit des personnes » (Steinier, Leblanc, Embrechts) (`data/site.ts`) | fiche Bothy sans « Droit des personnes » |
| F1-1 | corrigé | une seule phrase « En complément d’honoraires de base, un pourcentage… » (`pages/honoraires.astro`) ; a_verifier dans RAPPORT.md | grep `dist/` |
| F2-1 | corrigé | quatre états francs au lieu du scrub continu, épinglage 120 % (`motion/empile.ts`) ; vide ouvert 9 rem (`styles/base.css`) | 1024x660, 1280x720, 1440x900, dix arrêts à la molette et retour : une phrase à opacité 1, non coupée |
| F2-2 | corrigé | `html { scroll-padding-top }` remplace `[id] { scroll-margin-top }` (les deux s’additionnaient) | 390, Maj+Tab, 51 liens : aucun recouvert (deux à 0,4 px sous l’en-tête, atteints par `elementFromPoint`) ; ancre `#bothy` à 72 px |
| F2-3 | corrigé | classe `.seul` (44 px) sur les liens seuls sur leur ligne ; mentions : contacts en colonne | 320 et 390, 7 pages : seul reste l’e-mail en pleine phrase des Mentions (lien de prose) ; liens de famille de l’accueil à 44 px |
| F2-4 | corrigé | matières par famille sur les fiches, portrait collant au bureau (`pages/avocats.astro`, `base.css`) | captures 1440 et 390 ; 0 débordement |
| F2-5 | corrigé | « Négocier » : phrase d’accueil du cabinet sans « meilleur » puis l’agrément ; explication du droit collaboratif en une ligne dans « Le cabinet », sous la pile (`site.ts`, `index.astro`) | capture 1024x660 |
| F3-1 à F3-5 | non traités | hors périmètre de la révision ciblée | |

Contrôle métier après build : 0 ALERTE. `og.jpg` inchangée (elle ne porte aucune phrase ; h1, verbes et adresse identiques). 0 erreur console.
