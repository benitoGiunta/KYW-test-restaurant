# ETAT, bord-o-wepion portfolio, phase 3/3 QA terminée (17/12/2026)

Phase 3 : QA relue, aucun défaut réel (404 = faux positifs serve.mjs, clics en-tête et bas de page 1440 OK). Voir RAPPORT.md. Build final : OK, sources inchangées. Reste : voir « Reste » ci-dessous (points mineurs).

## Phase 2 (historique)

## Fait en phase 2 (build OK, 18 captures desktop/390/768 sans erreur console ni débordement, 12 en reduced motion sans texte caché)
- Signature : jauge « niveau de la Meuse » (`#niveau`, desktop ≥ 1024 px, pointeur fin) : monte de 0,00 m à 2,40 m avec la lecture, même échelle que le loader ; persistante entre pages (`transition:persist`), `aria-hidden`.
- En-tête de l'accueil en écume (thème `photo`) + voile bleu en haut du hero : le logo ink disparaissait sur la façade sombre.
- Marée des services : 7 colonnes au bureau (le service du soir 18h30-22h30 était caché par le défilement horizontal).
- Nom du hero : mesure `fitNom` instable en reduced motion, désormais taille CSS en reduced (22 / 27 vw mobile, 13,6 vw bureau) ; mesure par `offsetWidth`, re-mesure au `loadingdone` et au load ; footer : « Bord'O Wépion » en CSS pur (13,5 vw) au lieu de « Bord'O » seul.
- Interactions et états : `:active` des boutons, focus-visible des boutons, survol des badges et des lignes d'index (liseré), survol de ligne de la marée ; tout neutralisé en reduced motion.
- La maison : galerie de 4 photos sans trou (`galerie--4`), colonne avis supprimée quand il n'y a aucun avis (la section valeurs prend sa place).
- Mobile (390 / 768) : relu, aucun débordement ; hero sans intro (déjà décidé en phase 1).

## Reste (phase 3 et captures)
- Agent « captures » : shoot/audit complets, LCP, axe ; clics réels sur l'en-tête (script lancé, voir RAPPORT) et bas de page en 1440.
- Photos en `<img>` simples sans srcset mobile (à voir si le LCP le demande).
- Plan schématique non retracé sur OpenStreetMap ; un seul membre d'équipe sans photo (initiale S).
- Jauge `#niveau` : vérifier qu'elle ne gêne pas la lecture à 1024 px (gouttière ≈ 2,9 rem, jauge de 1,1 rem).

## Pièges
- `fitNom` ([data-fit]) : ne pas mesurer en reduced motion (voir leçon proposée) ; `scrollState` est une fonction.
- Aucune donnée inventée ajoutée ; placeholders inchangés (phase 1).
