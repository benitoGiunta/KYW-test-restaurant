# Révision 1 · Bayti legacy (F2 ciblés)
Build : `scripts/q.sh revision-build pnpm build:site sites/bayti-legacy` OK (8 pages). Vérifié sur `serve.mjs dist --port 4871` (arrêté), Playwright 390 px, scrollWidth 390 partout. Sloplint et audit complet non relancés (révision ciblée).

| id | décision | changement | preuve |
|---|---|---|---|
| F2-1 | corrige | `galerie.astro` : sizes `(min-width: 60rem) 30vw, (min-width: 40rem) 50vw, 60vw`, `priorite` sur la 1re photo seule (les autres restent lazy) | mobile DPR3 : 11 photos, 480 Ko (contre 2418 Ko) ; 1re image 800 w, eager, fetchpriority high. LCP non remesuré. |
| F2-2 | corrige en partie | `notre-histoire.astro` : lead remplacé par fait du dossier (table familiale, deux adresses Rue du Pont) ; citation sans source supprimée, remplacée par 15 (soir, 8 services) / 6 (jour, Comptoir) | capture `histoire.png` mobile ; grep dist : plus de « Une passion » ni « exotisme ». Recadrage du hero desktop (vide) non traité : non remesuré. |
| F2-3 | corrige | `index.astro` section foyer : 2 phrases tirées de la carte (kaak al quds, kumquat, miel fermenté, musakhan, ashta) | grep dist : « approche innovante » absent |
| F2-4 | corrige | `Reservation.astro` prop `comptoir` ; `menu.astro` l'active : « Comptoir, Rue du Pont 6 : 11 h 00 à 19 h 00, passez sur place ou appelez », bouton « Appeler le comptoir » | dist/menu : bande clôture à 11 h 00 à 19 h 00 ; le 18 h 00 restant vient du bloc Horaires (restaurant), correct |
| F2-5 | corrige | `avis.astro` : « 4,9 / 5 sur Google (+150 avis). », lead « Ce que disent nos hôtes. » | grep dist : « à vérifier » absent |

Hypothèse : le bouton Comptoir pointe vers le téléphone (pas de réservation Barestho pour le traiteur). F3 non traités (hors périmètre), sauf « rakakat » harmonisé dans le nouveau texte. DESIGN.md inchangé.
