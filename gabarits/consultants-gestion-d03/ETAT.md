# État · consultants-gestion-d03 « Jusqu'au bouclage »

## Fait (phase 1, 2026-12-24)
- Copie du socle, `fiche.json` motion M2, police Instrument Sans (`public/fonts/instrument-sans.woff2`), `DESIGN.md`.
- 15 pages réécrites : accueil, /expertises, 8 fiches, /etudes-de-cas, /cabinet, /contact, /proposition, 404.
- Build OK (`dist/gabarits/consultants-gestion-d03/`) ; contrôle : 0 FAIL, 9 WARN `page-pauvre` (fiches peu
  documentées surtout : matière non publiée, pas de remplissage). Pas commité.
- h1 = plus grand texte à 1440 (64 px) et 390 (32 px) ; bouton du premier écran visible à 1440×900 (bas 874),
  390×844 (826), 1280×720 (699) ; anneau 460 px à 1440, 300 px à 390.

## Reste
- Phase 2 (signature et mouvement) : remplissage des neuf arcs au scrub, section épinglée ≤ 150 vh, sans
  épinglage à 390. Crochets prêts : `.hero [data-scene]`, `.anneau__seg[data-arc]` (classe `est-plein`),
  `[data-temps]` et `[data-mot]` au centre (le jalon en cours doit s'y écrire : « Préparation » à 0 %, « closing »
  à 100 %), `li[data-jalon][data-temps-jalon]` pour l'IntersectionObserver à 390. État par défaut = anneau fermé
  (sans JS et mouvement réduit) ; l'état vide ne se pose que sous `html.motion`.
- `data-motion` posé sur les `li` des rangées (entrées du socle M2) : à garder ou remplacer en phase 2.
- Pages intérieures (06b) puis QA (captures à 768 et 1024 non regardées, `apercu.png`, `FICHE.md`, `RAPPORT.md`).
  /contact et /etudes-de-cas à revoir à l'oeil après la dernière retouche CSS.

## Pièges
- Vermillon : sur l'aplat, seuls h1, numéros d'arcs et boutons ; le texte courant reste sur blanc.
- Bouton fixe (`BoutonFixe.astro`) : absent de contact, proposition, 404 ; masqué tant que la bande du premier
  écran ou le pied est visible ; garder en-tête + bouton ≤ 15 % de la hauteur à 390.
- Portraits : toujours par `components/Portrait.astro` (borne `largeur_max`), jamais `Personne.astro`.
- Paragraphes « Avant de commencer » des fiches : écrits dans `expertises/[id].astro`, sans fait ni chiffre.
