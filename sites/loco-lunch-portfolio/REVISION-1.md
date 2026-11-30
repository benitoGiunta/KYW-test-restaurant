# Révision 1 · loco-lunch portfolio (ciblée F0 à F2)

Entrée : `REVUE-1.md` (F0 aucun, 2 F1, 5 F2). Rebuild final via `scripts/q.sh` : exit 0, 6 pages, `dist/loco-lunch/portfolio/` à jour.
Bilan : 7 corrigés · 0 refusé · 0 impossible.

| Finding | Décision | Changement | Preuve |
| --- | --- | --- | --- |
| F1-1 carte Jeudi coupée | corrigé | `base.css` : `.horaires` en `minmax(0, 1fr)`, `.horaires__jour` en conteneur, `dd` plafonné à `17cqw` | `right` max des 7 cartes (accueil, /commander/) : 1007 / 1265 / 1426 / 1910 px à 1024 / 1280 / 1440 / 1920 ; 0 `dd` qui déborde |
| F1-2 niveaux de prix hors cadre | corrigé | `base.css` : `.formules` en `minmax(0, 1fr)`, `.formule` en conteneur, prix plafonné à `21cqw` ; même `minmax(0, …)` sur tous les `repeat(N, 1fr)` (bento, équipe, avis, coulisses, pied) | `/carte/` : 3 niveaux visibles côte à côte à 1440 (capture lue), `right` max 1009 / 1268 / 1429 / 1914 |
| F2-1 notes tierces non confirmées | corrigé | `site.ts` : `notes: []` ; `loco.astro` : bloc masqué si vide ; phrase qualitative conservée | grep du build : plus de « Guru » ni « Nonoresto » |
| F2-2 texte adressé au client | corrigé | `site.ts` : « L’ardoise change avec les saisons. » ; `business.astro` : phrase « sur demande » supprimée | grep du build : 0 occurrence |
| F2-3 mentions non prouvées | corrigé | `site.ts` : badges `végé` / `épicé` retirés ; niveaux renommés « Niveau 1 / 2 / 3 » ; « Retirez ou faites-vous livrer / à convenir » devient « Livraison / Livraison possible. » | grep du build : 0 « végé », 0 « Les fous » |
| F2-4 contraste COMMANDER | corrigé | `base.css` : `.nav__cta` encre sur orange | mesuré : rgb(26,21,18) sur rgb(240,96,48), soit ~6:1 |
| F2-5 loader mobile trop long | corrigé | `engine/loader.ts` : plafond 2,6 → 1,8 s, lissage 0,12 → 0,22, arrêt à 98 % | `is-loaded` : mobile 4x CPU 2,3 s (avant 4,7 s), desktop 1,86 s (avant 2,25 s) |

Hypothèses : « Niveau 1/2/3 » est un regroupement neutre par prix (le dossier ne donne pas de noms) ; la carte « Ardoise » reste seule sous les trois niveaux (laissée, hors liste). Pas de QA complète (révision ciblée). À surveiller : le LCP et les F3 n'ont pas été remesurés.
