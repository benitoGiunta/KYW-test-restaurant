# ETAT, La Chine awwwards, fin de phase 2
## Fait
Phase 1 (voir DESIGN.md). Phase 2 : pilote `src/motion/composer.ts` (angle du cadran : repos 5 degrés/s, pointeur, élan à chaque numéro composé ; ticker en pause hors écran) ; compteur `data-compte` (hero n° 75, téléphone réservation et pied, 404, chiffres de l'histoire ; re-composition au survol des téléphones) ; cadran de téléphone `Cadran.astro` dans le hero (objet de repos) ; anneau de texte tournant du sceau « moins 10 % » ; menu mobile plein écran accessible (`motion/menu.ts`) ; hovers sous `(hover: hover)` avec jumelles `:focus-visible`, `:active`, liens texte épaissis à l'accent, survol du lien KYW ; cibles tactiles ; transition 0,8 s par sens ; chiffres de l'histoire réduits (ils se chevauchaient sur 3 colonnes en phase 1). Build passe. Mesures Playwright : `scrollWidth` = innerWidth sur 5 pages à 1440 et 390, aucune erreur console, menu (aria-expanded, Tab piégé, Échap, focus rendu), réduit (`.cpt` = 0, texte caché 0).
## Reste (phase 3)
- Shoot complet et jury : vérifier `idleMotion` (cadran du hero, ~0,05 % de pixels attendu), `settledMs`, `hover.noHoverChange` (lien de marque, nav `aria-current`), contraste du `muted` sur papier, axe.
- Aperçu au survol de la carte non fait (décision : la carte reste une liste sans photo, les photos manquent pour 104 plats).
- Lien d'évitement « Aller au contenu » : faux négatif connu de `skipLinkFirst`.
## Décisions
Pas de loader, pas de GL, pas de follower de curseur. Cadran rotatif = objet du verbe « composer ». Menu seulement sous 768 px ; au bureau, la nav reste à plat.
## Pièges
Les chiffres de Boska débordent de leur boîte de 1 em : la colonne du compteur a `padding-block: .3em; margin-block: -.3em` et des cellules de 1,6 em, sinon le chiffre voisin de la pile apparaît en trait au-dessus du numéro.
