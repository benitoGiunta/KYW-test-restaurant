# Contrôle R1 à R22 : incorrect / raw-skills (phase 3)

Mesures : script Playwright hors dépôt (390, 768, 1280, 1440 ; 5 pages), captures ciblées, `verifier-livraison.mjs`.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Lettre retournée, coupe « jambe », plaque d'enseigne, marqueur Я visibles sur les 5 pages. |
| R2 | tenu | Scène (accueil), index collant (carte), setlist (maison), plan stylisé (infos). |
| R3 | tenu | Héros plein à 1440×900 ; CTA dégagé (recouvrement corrigé) ; polaroïd de la maison replacé à droite. |
| R4 | tenu | h1 accueil 138 px à 1440. |
| R5 | tenu, 1 écart | Largeur source / 1,5 respectée partout (hero et maison corrigés) ; illustration 15 de la 404 : 213 px affichée à 200 px (ratio 1,06), dessin au trait laissé à 200 px (R20). |
| R6 | tenu | Accueil : pizza verte sur table, en couleur. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Big Shoulders Display / IBM Plex Mono ; aucun texte de contenu sous 15 px. |
| R9 | tenu | Fonds nuit, clair, ambre ; coupes diagonales ; grain. |
| R10 | tenu, réserve | Entrée, révélation, survol signature, view-transition (phase 2). Survols à 2 propriétés : les 3 liens de navigation ne sont pas mesurables 200 ms après chargement (transition de page en cours) mais changent bien (0 px 2px → 100 % 2px et couleur, mesuré à 1,5 s) ; le lien du pied KYW (paquet partagé) ne change que l'opacité, non surchargé. Sous reduced motion : 0 animation. |
| R11 | tenu | 56 lignes : grille et index collant. Mobile : 8 628 px (le plafond ne vaut qu'au-delà de 60 lignes). |
| R12 | tenu | 56 prix de donnees.json retrouvés dans `/carte/`, 0 absent. |
| R13 | tenu | 4 pizzas nommées avec prix sur l'accueil. |
| R14 | tenu | Horaires en phrase, aucun statut ouvert/fermé ; mention de méthode retirée sous le plan. |
| R15 | tenu | Adresse en double retirée de la scène d'accueil (reste la plaque de fin et le pied). |
| R16 | tenu | Réserver dans l'en-tête sticky ; numéro en très grand sur infos seulement (144 px à 1440) ; pied complet. |
| R17 | tenu | 390×844 : marque, photo, h1 (bas 511) et CTA (bas 592) dans le premier écran. |
| R18 | tenu | Bas des h1 intérieurs à 1440 : carte 376, maison 404, infos 467 (corrigés). |
| R19 | tenu | `verifier-livraison.mjs` : OK ; polices 43,6 Ko. |
| R20 | tenu | Voir ci-dessous. |
| R21 | tenu | 0 glyphe flèche/symbole dans le texte rendu. |
| R22 | tenu | `scrollWidth` = largeur à 390, 768, 1280, 1440 sur les 5 pages. |

## QA section-layout-systems et design-imagery-photography
Motifs rendus conformes à `PLAN-SECTIONS.md`. Ratios et points focaux vérifiés à 390, 768 (portrait : scène empilée) et 1440 ; voile ajouté sous le h1 ; aucune image agrandie hormis l'écart R5.

## Relecture R20
Scène, liste de plats, duo, grande citation, plaques, carte et index, setlist, frise (numéros parasites et flèches détachées corrigés), plan (flèche étirée sur le bouton corrigée), Я invisible sur fond ambre (corrigé), puces invisibles dans les plaques (corrigé), pied restaurant et pied KYW.
