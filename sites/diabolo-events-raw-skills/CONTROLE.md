# CONTROLE · diabolo-events-raw-skills · R1 à R22 (02/01/2027, après corrections)

Mesures : Playwright hors dépôt à 390, 768, 1280 et 1440 sur les 5 pages ; axe-core à 390 ; captures pleine page.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | coin de meule, damier, coulée, grille de départ, tracé : visibles sur chaque page (captures) |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS ; scène « Départ » propre à l'accueil ; au plus 1 section photo/texte par page |
| R3 | tenu (corrigé) | ouvertures Infos (quart de meule) et bandes d'arrivée (2 colonnes) : plus de moitié vide ; contact Infos en 2 colonnes |
| R4 | tenu | h1 accueil 187 px à 1440 |
| R5 | tenu (corrigé) | photo de tête plafonnée à 800 px (source 1200), tablée à 1200 px (source 1800) |
| R6 | tenu | raclette sous résistance et table dressée au premier écran ; voile mobile allégé |
| R7 | tenu | carte, infos, 404 : système typographique + composants |
| R8 | tenu (corrigé) | aucun texte de contenu < 15 px ; axe 0 violation ; numéro ramené à 96 px (un seul effet > 100 px par page) ; accents et virgules des titres ne se chevauchent plus (interligne 1 à 1,02) |
| R9 | tenu | 3 fonds (encre, crème, fromage), 1 accent rouge, matière grain |
| R10 | tenu (corrigé) | survols : tous les liens visibles changent (le logo : transform + filter, le lien d'évitement n'est pas survolable) ; titre partagé retiré en révision 1 (superposition vue en revue 1), reste le balayage de page ; 0 animation en reduced-motion |
| R11 | tenu | 19 lignes tarifées (formules comprises) : familles + index de virages collant |
| R12 | tenu | 0 prix de donnees.json manquant sur la carte |
| R13 | tenu | 3 Chicane et 3 formules avec prix sur l'accueil |
| R14 | tenu | horaires et saison de donnees.json, état selon la date de build ; aucun « à confirmer » |
| R15 | tenu | formules détaillées sur la carte, calendrier sur Infos, résumé en pied |
| R16 | tenu, réserve | une seule action (inscription) ; « Réserver » de l'en-tête et le bouton de section, même action, coexistent à l'écran ; numéro géant sur Infos seulement |
| R17 | tenu (corrigé) | 390×844 : logo, photo, h1 (bas 571 px) et CTA dans le premier écran. En-tête mobile de 64 px (révision 1) |
| R18 | tenu (corrigé) | bas du h1 à 1440 : carte 490, Grand Prix 462 (était 677), infos 490 px |
| R19 | tenu | verifier-livraison.mjs OK, polices 58,4 Ko |
| R20 | tenu | voir relecture |
| R21 | tenu | 0 glyphe Unicode d'icône dans les pages |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et 390 → 800 → 390 |

## Relecture R20 (1440 et 390)
- Titres : accents et virgules collaient à la ligne voisine : corrigé.
- Tableaux de la carte, cases des formules, calendrier, panneaux, boutons, pieds : rien à reprendre.
- Aucune image sous 200 px hors logos.

## Faux positifs et réserves
- QA-build « 404 » (axe, cible 128×20) : c'est la page 404 du serveur de test (« Page introuvable »), pas celle du site (« Sortie de piste », axe 0).
- WARN robots/sitemap : serveur de test. WARN tirets : noms réels des plats (« La Chicane – Jura »).
