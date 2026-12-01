# ETAT pho-bo-portfolio (phase 3 sur 3, QA terminée)

## Phase 3
- Contraste empile corrigé (blanc), tirets parasites de la carte nettoyés, build OK, RAPPORT.md écrit. Reste : UTILISATION.md (session mère), publication.


## Fait (phase 1)
- Gabarit affiche adapté, contenu réel (carte 40 articles, horaires, adresse, téléphone, paiements), 6 pages, photos WebP, og.jpg, favicon.

## Fait (phase 2)
- Bug majeur corrigé : `.hero` (grille à une colonne implicite) s'élargissait au contenu du marquee ; le plat du hero était à x = 27 000 px (invisible). `minmax(0, …)` sur `.hero`, `.hero__grille`, `.bento`.
- Signature « Ça s'empile » : le ScrollTrigger visait la scène `position: sticky` (jamais à 0, timeline déjà finie) ; trigger = `.empile` (parent 350svh). Les 5 couches tombent maintenant au scroll (vérifié aux progressions 0 à 0,95), items 01 à 05 allumés au rythme des couches (temps de la timeline).
- Scène empile compactée en desktop 1440x900 : liste en `clamp(1.6rem…3.4rem)`, plat limité à 46 svh, prix `min(t-prix, 17svh, 8.2vw)` en `nowrap` (plus de retour à la ligne des caractères SplitText), détails masqués sous 760 px de haut.
- Mobile : bento sans padding de `ul` (cartes décalées de 40 px), burger collé à droite, horaires en liste qui part d'aujourd'hui puis continue (`--o` posé par le driver, ordre CSS mobile seulement).
- États : survol bento (photo qui bascule), galerie (carte se redresse), pastilles de paiement ; `:active` boutons ; `:focus-within` cartes ; cibles 44 px en `pointer: coarse` ; reduced-motion (transitions coupées, signature statique complète, vérifié en capture).
- Mini-script Playwright (prompt § 3) : 25 clics réels sur les liens d'en-tête des 5 pages, 0 échec ; bas de page (accueil, carte, commander) : bande du site, mention maquette et logo KYW visibles ; menu mobile s'ouvre (aria-expanded true) et se ferme à Échap ; 0 erreur console ; pas de débordement horizontal (1440 et 390).
- Build OK (`scripts/q.sh pho2-build`).

## Reste (phase 3 / captures)
- Shoot complet + audit (agent captures), contrôle LCP/loader, 404 (`/404.html` direct).
- Pages `/carte/`, `/a-emporter/`, `/commander/`, `/la-maison/` : seulement vérifiées pour les clics et le pied de page, pas relues en capture complète.
- Logo-img non utilisé en en-tête (logo blanc, invisible sur crème) : texte conservé.
- RAPPORT.md à écrire en phase 3 ; `gabarits/UTILISATION.md` (affiche : pho-bo) à ajouter par la session mère.

## Pièges
- Pastille « ouvert » : testée seulement à l'heure du sandbox (mardi soir : « Fermé · ouvre mercredi 11h00 ») ; ouvert/bientôt non testés avec page.clock.
- Le hero mobile : le plat dépasse le bas du premier écran (défile avec la page), voulu.
- Hypothèses inchangées : rouge #c8102e non mesuré, e-mail null, texte « La maison » illustratif.
