# ETAT · consultants-gestion-d09 (2026-12-24)

## Fait · phase 1 (structure et contenu)
- DESIGN.md ; `components/PageMarge.astro` (mot en marge / bandeau mobile, couleur par chapitre), `styles/marge.css`,
  toutes les pages (15), polices auto-hébergées, action d'en-tête = entretien (V1), « Appeler » forcé.
- Build OK (`dist/gabarits/consultants-gestion-d09/`) ; controle-gabarit : 0 FAIL, 9 WARN (`controle.json`) ;
  0 débordement à 1440 et 390, 0 erreur JS. Rien n'est commité.

## WARN restants (à justifier dans RAPPORT.md)
- page-pauvre (8) : fiches d'expertise peu documentées et deux index, rien à inventer (le cahier l'admet).
- canonical-404 (1) : socle.

## Reste
- Phase 2 : pivot final du nom vers l'horizontale (sur 100 vh ; aujourd'hui le dernier chapitre `.entretien` affiche
  une copie horizontale statique `aria-hidden` sous la fin de la colonne) ; transition de couleur entre chapitres
  (ScrollTrigger peut remplacer le script de `PageMarge`) ; ajuster le nom à toute la hauteur utile (aujourd'hui
  `(100svh - en-tête) / (n × 0,5)`, borné à 0,74 × colonne) ; états hover/focus ; reduced motion (pas de pivot).
- Phase 2b : pages intérieures (rythme, chapeaux, portraits de /cabinet, formulaires sur fond ivoire).
- Phase 3 : capture-gabarit complet, apercu.png, FICHE.md, RAPPORT.md ; test d'un nom de 25 caractères.

## Pièges
- Le h1 couvre toutes les rangées de la grille (subgrid) : chaque `section` reçoit sa rangée par `:nth-of-type`
  (5 au plus sur les pages, 5 sur l'accueil) ; `rangees` doit égaler le nombre de sections.
- Le mot visible est `aria-hidden`, son double `sr-only` porte le texte du h1 (le bandeau mobile opaque déclenchait
  sinon `chevauchement-texte`).
- Actif `actifs.json` de ce gabarit : « de Olivier / de Oscar » corrigés en « d’ » ; `Personne.astro` laisse l'alt au sujet.
