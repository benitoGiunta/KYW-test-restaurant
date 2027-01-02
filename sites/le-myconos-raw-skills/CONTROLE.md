# Contrôle R1 à R22 · le-myconos-raw-skills (phase 3, 01/01/2027)

Mesures : Playwright (Chromium préinstallé), 6 pages, 390 / 768 / 1280 / 1440 px.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Nappe, serviette, rangée, store sur les captures des 6 pages (404 : rangée à table manquante). |
| R2 | tenu | Ouvertures et formes propres par page, conformes à PLAN-SECTIONS (relecture des captures). |
| R3 | tenu (visuel) | Premiers écrans 1440 relus ; pas de mesure DOM des vides. Le droit de la carte « appel » reste aéré. |
| R4 | tenu | h1 à 1440 : 106,6 px (accueil), 89,3 px (intérieures) ; 404 : 80 px (page sans héros). |
| R5 | tenu | `Nappe` : largeur ≤ source / 1,5 ; à 768 la photo d'ouverture est désormais bornée à cette largeur. |
| R6 | tenu | Accueil : façade et terrasse au premier écran. |
| R7 | tenu | Aucune photo de plat : système typographique. |
| R8 | tenu | Cinzel / Alegreya Sans ; 0 texte de contenu sous 14,9 px. |
| R9 | tenu | Marine, bleu, clair + accent ambre ; tissage. |
| R10 | tenu | 0 lien (hors pied KYW) avec moins de 2 propriétés changées au survol ; transition capturée à 250 ms sans texte superposé ; 0 erreur de page. |
| R11 | tenu | Familles repliables, filtre, sélection, index ; carte mobile 5 049 px. |
| R12 | tenu | 47 prix textuels sur 47 retrouvés ; « 40,00 € » et « 55,00 € » affichés « 40 € » et « 55 € ». |
| R13 | tenu | 5 plats avec prix sur l'accueil. |
| R14 | tenu | Aucune note ni distinction incertaine ; fermeture du 1er janvier datée au build. |
| R15 | tenu | Doublons retirés (conditions des menus groupes, adresse sur « Venir »). Le titre de famille répété dans l'index est voulu. |
| R16 | tenu | Un bouton plein par écran ; numéro en grand une seule fois (« Venir »). |
| R17 | tenu | À 390 : bas du bouton principal entre 398 et 633 px ; les 4 onglets tiennent sans coupe. |
| R18 | tenu | Bas des h1 intérieurs à 1440 : 345 à 447 px. |
| R19 | tenu | `verifier-livraison.mjs` : OK, polices 38 Ko. |
| R20 | tenu | Voir ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans les HTML et CSS. |
| R22 | tenu | 390, 768, 1280, 1440 et 390 → 800 → 390 : aucun débordement. |

## Relecture R20 (captures pleine page 1440 et 390)
- Corrigé : trois fiches « Trois tables pour commencer » vides (texte blanc sur nappe blanche).
- Corrigé : onglet « Venir » coupé en mobile ; filtres de la carte sur trois lignes.
- Corrigé : photo de fin de « La maison » écrasée (colonne sans largeur).
- Corrigé : « ? » isolé en début de ligne (appel de la carte).
- Relus sans défaut : tableau des horaires, menus jumeaux, coupure de presse, plan, pieds, 404.
