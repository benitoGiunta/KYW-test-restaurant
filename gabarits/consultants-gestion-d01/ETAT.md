# ETAT · consultants-gestion-d01 (2026-12-24)

## Fait · phase 1 (structure et contenu)
- DESIGN.md, tokens + registre.css, `components/Registre.astro` (filtres, 10 lignes + « voir les 28 », détail déplié,
  plein écran avec « Fermer » sous 860 px, Échap), `data/voix.ts`, toutes les pages (15).
- Build OK ; controle-gabarit : 0 FAIL, 11 WARN (`controle.json`). Filtre « cession » -> 15, Yvelec se déplie,
  0 erreur console, 0 débordement à 1440 et 390. Rien n'est commité.

## WARN restants (à justifier dans RAPPORT.md)
- page-pauvre (6) : fiches d'expertise peu documentées, rien à inventer (le cahier l'admet).
- phrases-copiees-accueil (4) : intitulés du registre et secteurs repris par les pages (le registre est la variante
  de signature demandée), texte de famille du cabinet.
- canonical-404 (1) : socle.

## Reste
- Phase 2 : signature (resserrement 28 -> 15 au filtre, surlignage, dépliage), 0/50/100 % sur image fixe, états
  hover/focus, accès permanent aux dernières opérations (« a_egaler » de l'étalon, non fait), compteur sans animation.
  Le rythme des sections sous le registre reste sobre : à travailler (chiffre, familles).
- Phase 2b : pages intérieures (rythme des têtes de page et des asides, formulaires).
- Phase 3 : capture-gabarit complet, apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- Pendant phase 2 : ne pas mettre de `data-motion` ni de transform sur un ancêtre du registre (la fiche mobile est
  en `position: fixed`).
- Les lignes au-delà de 10 sont masquées par `[data-sup]` avant JS, puis par `hidden`.
- Ligne surlignée au repos = la première (cahier : la 4e), pour rester visible à 390.
