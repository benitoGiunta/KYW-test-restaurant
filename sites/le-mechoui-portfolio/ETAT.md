# ETAT le-mechoui · portfolio · construction-3 (phase 3/3, QA terminée), 17/12/2026

## Phase 3 (QA)
Contrastes cite et note pied 404 corrigés, théière manifeste mobile déplacée (base.css, fin de fichier), rebuild OK, vérifié par capture. RAPPORT.md écrit. Reste : `pnpm index` par la session mère si besoin, points non vérifiés listés dans RAPPORT.md.


## Fait en phase 1 (inchangé)
Gabarit guinguette, contenu réel (59 plats, 4 avis Takeaway, notes), pages accueil / carte / histoire / commander / 404, palette terre cuite, objets au trait, cartes-plats `.motif`. Voir DESIGN.md.

## Fait en phase 2
- Défaut corrigé : le rail mobile `.table__rail` s'affichait aussi en desktop (`.rail { display: flex }` écrasait `display: none`) et décalait le titre de la table sous les cartes. Sélecteurs doublés (`.table .table__rail`).
- Signature « La table » : 12 cartes redisposées (rangée haute, rangée basse, deux cartes latérales) pour dégager le titre (recouvrement titre/cartes de 75-105 % à 16-40 % mesurés, reste le recouvrement des rotations) ; titre plafonné à 4,4 vw dès 768 px ; 3 objets au trait (verre, citron, brochette) hors du titre.
- Interactions ajoutées (setup.ts, `outilsTable`) : statut annoncé `role="status"` (« Dans la main », « Posé », « Déplacé », « Table remise en place »), bouton « Remettre la table » (rebond `bounce.out`, saut direct en reduced motion). Testés : glisser à la souris (dx -411, dy 247), flèches au clavier, remise en place.
- Hero : théière, brochette et citron décalés pour ne plus toucher le titre ni les boutons (1440, 1280, 1024).
- Avis : 4 colonnes dès 1100 px (plus de 4e carte seule), marge sous la ligne de notes.
- États : survol des lignes de carte (fond safran, pastille de prix), survol des cartes d'avis, `::selection`, `scroll-margin-top`, `aria-label` du rail corrigé (« Cartes de plats de la table »).
- Mobile (390) : `scrollWidth` 390 sur les 4 pages (`.section { overflow-x: clip }`, la carte en `data-reveal="scale"` faisait gonfler le viewport sur /carte/), cibles de la barre basse et de la marque à 44 px, liens du pied à 38 px.
- Reduced motion : grille statique des 12 cartes à largeur de colonne (elles se chevauchaient), bouton de remise en place posé sous la grille, gouttière.
- Mesures (mini-scripts Playwright, pas de shoot complet) : 0 erreur console sur 4 pages × 3 contextes (1440, 390 tactile, reduced), 0 `scrollWidth` > fenêtre, clics réels sur les 4 liens d'en-tête (hit sur un `<a>`, URL changée), bas de /commander/ en 1440 : mention « Maquette KYW » et logo visibles, tabulation sans élément sans anneau (23 arrêts en motion).
- Contrastes (calculés) : corail-ink sur lin 4,38 (réservé aux grands corps), lin sur majorelle 6,9, encre sur terre cuite 5,31, encre sur safran 9,6, majorelle sur safran 4,63. Lin sur terre cuite 2,69 : jamais utilisé en texte (survol des boutons de la section corail : fond encre).
- Build : `pnpm build:site sites/le-mechoui-portfolio` passe (5 pages). Serveur 4471 arrêté.

## Reste (phase 3)
- Shoot complet et audit axe par l'agent captures ; LCP et loader ; RAPPORT.md (placeholders : horaires et fixe « à confirmer », aucune photo) ; `pnpm index` ; commit de `dist/index.html`.
- Photos libres de plats marocains toujours non ajoutées (option : photos.mjs, marquées placeholder, crédit en colophon).
- CSS : classes inutilisées du gabarit (.grille-photos, .membre…), sans effet.
- Non vérifié : reduced motion sur mobile, LCP, axe, 320/360 px (seul 390 mesuré), `prefers-reduced-motion` sur les pages carte/histoire/commander en capture visuelle.

## Hypothèses
- Remise en place : bouton visible seulement en desktop (la scène est un rail en mobile, sans glisser-déposer).
- `gabarits/UTILISATION.md` à mettre à jour par la session mère : « guinguette | le-mechoui ». Aucun fichier de agents/ ni gabarits/ modifié ; leçon proposée dans data/usage/test-4/lecons-proposees/le-mechoui.md.

## Pièges
- Lire un fichier de plus de 80 lignes par Read avec limit ; le hook refuse cat et sed -n au-delà.
- Un `focus()` Playwright fait défiler la page : les `boundingBox` avant/après ne se comparent plus.
- ObjetId est un type fermé dans site.ts : tout nouvel objet doit être ajouté dans Objet.astro et dans le type.
