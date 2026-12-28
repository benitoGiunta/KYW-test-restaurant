# El Greco · raw-skills · ETAT (fin de phase 1, 28/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions (lavis du logo, bouteille à la ficelle, coupole des Cyclades), choix écrit : **le lavis bleu du logo** (`photos/05-logo.png`, copié en `public/lavis.webp`, 485 × 159).
- `DESIGN.md` : lint `@google/design.md` 0 erreur 0 avertissement ; export `css-vars` → `src/styles/design-tokens.css` (référence, `site.css` porte les mêmes valeurs). Palette relevée par script sur le lavis, deux voix (Instrument Serif italique / Figtree), 6 composants R1 (Badigeon, Fond de lavis, Trait, Touche, Bouton lavis, Marque), table photo → emplacement, R1–R20 en Do's and Don'ts, « Outils raw-skills » (retenus O1, O5, O7, O12).
- `PLAN-SECTIONS.md` : motifs par page, une forme exclusive par page (palette de touches, carte filtrable à index collant, trois produits de Grèce, plan stylisé).
- Pages : accueil, carte (62 lignes, tous les prix), maison, infos, 404 de marque. Données lues dans `donnees.json` par `src/data.ts` (le build échoue si un plat cité n'existe pas).
- R19 : og.png 1200×630 composée (script Playwright hors dépôt), favicon svg/32 + apple-touch, canonical, JSON-LD Restaurant, polices 41,3 Ko préchargées. `verifier-livraison.mjs` : ✓.
- Build : `scripts/q.sh el-greco-raw-skills-build node scripts/build-site.mjs sites/el-greco-raw-skills` ✓ → `dist/el-greco/raw-skills/`.
- Relecture texte rendu : aucun « à confirmer / source / inconnu / placeholder » visible.

## Reste (phases 2 et 3)
- R10 mouvement : entrée du Badigeon peint de gauche à droite (clip-path sur le calque, h1 jamais caché), Traits qui se tracent au défilement, Touche de l'index qui suit la famille lue (signature), `view-transition-name` sur le h1 (400–700 ms), reduced-motion.
- QA navigateur (aucune capture faite en phase 1, consigne) : R3 (vide > 200 px à droite du titre dans la scène ?), R4 (h1 ≈ 216 px à 1440), R17 (390×844 : en-tête sur 2 lignes car la nav passe dessous ; vérifier CTA dans le premier écran), R11 hauteur mobile de la carte (cuisine ouverte, boissons fermées), contraste du texte blanc sur les zones claires effilochées du lavis (titre posé sur le cœur du pinceau, à mesurer), lisibilité du bouton au bord effiloché (masque).
- R16 : sur l'accueil, deux « Réserver » dans le premier écran (en-tête + scène) ; décider en phase 2 (masquer le CTA d'en-tête tant que la scène est visible, ou le passer en lien).
- `CONTROLE.md` (tableau R1–R20) et relecture R20 : phase 3.
- Socle D non téléchargé (Refero, web-typography, Modern Web Guidance, Emil Kowalski) faute de budget de réponses ; seul `@google/design.md` a servi (lint + export). Emil Kowalski à charger en phase 2 pour le mouvement.
- `pnpm index` non lancé (laissé à la session mère pour éviter les conflits sur `dist/index.html` entre agents frères).

## Décisions et hypothèses
- **Aucune photo affichée** : les 3 photos du dossier sont des photos de stock (Santorin, Cyclades) qui ne montrent pas le restaurant (R6) ; stratégie R7 = système typographique + matière réelle (le lavis).
- Marque d'en-tête : le fichier logo ne contient que le coup de pinceau ; le nom « El Greco » est posé en HTML italique blanc dessus (comme sur le site actuel).
- Horaires : tous « à confirmer » et contradictoires → aucune grille ni statut ; phrase « Service du soir à partir de 18 h, jours d'ouverture au 081 20 07 47 » (les sources s'accordent toutes sur un début à 18 h le soir).
- Réservation : action principale = appel `tel:+3281200747` (outil réel indiqué par donnees.json) ; le lien `/contact/` du site actuel (cible non vérifiée) n'est pas utilisé.
- Avis : citations attribuées (prénom ou pseudo), notes Tripadvisor 4,0 (121) et Trustindex 4,2 (700) avec leur source ; l'avis négatif et le pseudo illisible ne sont pas cités. Le changement de propriétaire (à confirmer) est omis.
- Carte 62 lignes (> 60) → familles `details` (cuisine ouverte, boissons fermées), filtre CSS `:has()` sans JS, index collant (horizontal en mobile).
- « Trois produits venus de Grèce » : plats calculés par expression régulière sur les descriptions de la carte (feta AOP 7, huile de Crète 6, fèves de Santorin 2).
