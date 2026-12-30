# ETAT · loco-lunch raw-skills · phase 1 (construction-1) · 30/12/2026

## Fait
- Skills du harnais copiées dans ~/.claude/skills (website-art-direction, section-layout-systems, design-imagery-photography, web-typography) ; design.md téléchargé, `lint` 0 erreur (5 avertissements de jetons non référencés), `export --format css-vars` → src/styles/design-tokens.css.
- DIRECTION.md (audit, 3 directions, choix « le mur de carreaux », objet : carreaux L-O-C-O 14 à 17 + carrelage de la photo 12).
- DESIGN.md (principes, palette du lieu avec fichiers, deux voix Archivo Black / Source Serif 4, 5 composants R1, table photo → emplacement, R1 à R22, Outils raw-skills : O1, O3, O6, O10, O12 retenus).
- PLAN-SECTIONS.md (motifs par page, R11, R13, R15, R16).
- Pages statiques : accueil (scène mur de carreaux + photo 03, tarifs en 3 formules-carreaux, photo 06, étapes avant 11 h), carte (ardoise 12, index collant, vedette pain de viande, 3 rubriques à en-tête collant, Patati Patata avec photo 04, ardoise d'exemple), Loco (côte à côte photo 05, récit, lexique des valeurs en carreaux sur fond vert, frise photo défilante), infos (horaires en phrase, numéro géant unique, plan stylisé + OSM, plateaux business, réseaux), 404 de marque.
- Données : tout depuis donnees.json via src/data.ts (prix normalisés fr-BE avec espace insécable).
- Build OK ; verifier-livraison.mjs (R19) OK : polices 38,9 Ko, aucune image JPG/PNG dans dist ; 0 glyphe d'icône Unicode (R21) ; 45 prix présents (R12) ; numéro géant seulement sur infos (R16).

## Reste (phases 2 et 3)
- Aucune capture faite (consigne phase 1) : vérifier premier écran 1440×900 et 390×844 (R3, R4, R17), surtout la scène d'accueil (h1 en surimpression sur la photo 2×2) et le plan stylisé de la page infos (positions absolues approximatives).
- R10 : séquence d'entrée (pose des carreaux), révélation au défilement, interaction signature, view-transition sur le h1 / la photo de tête, survols à 2 propriétés à vérifier sur tous les liens (pied compris).
- Index collant de la carte : marquer la formule en cours (aria-current) par IntersectionObserver.
- CONTROLE.md (tableau R1 à R22) et relecture R20 ; mesures R5 (naturalWidth), R8 (tailles), R22 (390/768/1280).
- Refero non utilisé (budget) ; Modern Web Guidance et Emil Kowalski à utiliser en phase 2.

## Décisions et hypothèses
- 4 pages + 404 : la page business lunch est fusionnée dans infos (peu de contenu, R2).
- Horaires en phrase (5 jours identiques), aucun statut ouvert/fermé (R14) ; Petit Futé « 14 h 30 » ignoré (donnees.json = 14 h).
- Ardoise présentée comme « par exemple », sans prix (« Prix affichés sur place », une fois).
- Notes Restaurant Guru / Nonoresto non affichées (à confirmer dans donnees.json).
- Photos 09 et 11 écartées (doublon flou, 505 px de haut). Visages non nommés (alt neutres).
- Accent orange #e95a3b avec texte encre (4,7:1) ; trois fonds : crème, vert, rose ; matière : carrelage CSS (--mur).
- Polices : Archivo Black + Source Serif 4 400 (italique écartée pour tenir sous 60 Ko).
