# Révision final 3 — entreprise-generale-v3-d07 (verdict JURY-final3 : A_REVISER, 7,0)

## Arbitrages
- **F3 #20 « retirer le devis de l'étape Échange » contre R5** (« Déroulé : CTA sur l'étape de premier échange ») : R5 l'emporte, bouton gardé.
- **F2 #15 « contrainte et solution par chantier »** : `contrainte`, `solution`, `resultat`, `duree` valent null pour les 9 réalisations ; rien n'est écrit (déjà demandé : `a-demander-au-client.md`, ligne « Par chantier : commune, année, durée, contrainte rencontrée et solution »). Seule la part sans invention est faite : l'étape Devis de chaque page service nomme les inclus du service (données).
- **F2 #16 photos sombres / non finies** : pas d'autre vue au dossier ; la tête des combles reste renovation-03 éclaircie (révision précédente) ; photos de chantiers terminés déjà demandées (point 12 de `a-demander-au-client.md`). Sur l'accueil, la photo des extérieurs passe à exterieur-04 (fini, nette).
- **F2 #14 mini-dessins** : retirés là où ils étaient illisibles (/services/, contact, registre sous 900 px) plutôt qu'agrandis ; le dessin reste grand à l'accueil, au registre ≥ 900 px (20 rem, filtre) et dans la section repère des pages service (26 rem).

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 10 | F1 | Accueil : vide sous le sous-titre, maison et carte coupées | **fait** : la scène collante englobe h1, intro et grille (même image au défilement 0 et pendant la course), la grille prend le reste de l'écran (`--reste` posé par le script), coupe bornée à ce reste, panneau qui se resserre (flex, 13-20 rem) ; filet : colonne droite plus haute que le reste → pas d'épinglage | maison / panneau (y, px) : 1440×900 220-686 / 485-805 ; 1366×768 217-678 / 417-737 ; 1280×720 212-643 / 393-706 ; 1024×768 198-540 / 478-755 ; lien « Voir ce service » dans l'écran partout ; h1 à 95 px à mi-course |
| 4 | F3 | Bas du panneau 30 px sous 1366×768 | **fait** avec #10 | 737 < 768 |
| 11 | F2 | État actif incohérent en mouvement réduit, départ différent 1440/1024 | **fait** : plus de pilotage au défilement sans épinglage (IntersectionObserver neutralisé) ; seuls survol, focus et toucher choisissent | réduit 1440 et 1024, après défilement 1500 px aller-retour : panneau, ligne lue et zone = Rénovation |
| 13 | F2 | Photo de la carte en bande verticale | **fait** : photo sur la moitié de la carte (1fr/1fr), `sizes` 34vw ; extérieurs : exterieur-04 (marches et palier en pierre bleue, fini) | photo 315×320 (1440), 312×320 (1366) au lieu de ~230×450 |
| 12 | F2 | /services/ sans métier nommé au premier écran | **fait** : nom au-dessus de la photo, photo 16:9, en-tête resserré, filet de teinte du service | bas des deux premiers noms : 524 px à 1440×900, 471 px à 1024×768 |
| 14 | F2 | Mini-dessins illisibles | **fait** (voir arbitrage) | grep `Mini` : /services/ et contact sans dessin |
| 17 | F2 | Contact et « Pour quels projets » : blanc à droite, filets pleine largeur | **fait** : contact en deux colonnes égales (formulaire 40 rem remplit sa colonne) ; projets en 5fr/7fr (texte / inclus), filets bornés à leur colonne | capture à reprendre par la revue |
| 2 / 19 | F2 / F3 | Registre 390/360 : filtres empilés | **fait** : la règle mobile venait avant la règle de base (même spécificité) et perdait ; posée après, `min-width: 0`, dessin retiré sous 900 px | première carte à y 357 (390) et 354 (360) au lieu de 808 ; filtres sur une ligne (48 px) ; scrollWidth = largeur |
| 1 | F2 | « À la fin du chantier » sur des vues en_cours | **fait** : combles et terrasses s'intitulent « Sur les dernières photos » | `RECIT_EN_COURS` dans `realisations/[slug].astro` |
| 15 | F2 | Fiches courtes, étapes identiques | **fait en partie** (voir arbitrage) : étape Devis déclinée aux inclus du service | 6 pages service distinctes |
| 5 | F3 | Deux chantiers sur trois colonnes | **fait** : `est-duo` → 2 colonnes ≥ 1024 px | |
| 16 | F2 | Photos sombres / non finies | non fait (sources ; voir arbitrage) | |
| 18 | F3 | Dessin de la page service plus grand avec prestations | non fait (budget de réponses) | |
| 20 | F3 | Devis répété dans le déroulé | non fait (R5) | |
| 3, 6, 7, 8, 9 | F3 | Combles sombres, largeur_max +21 à +46 px, voisines, envoi par messagerie, pages pauvres | non faits (sources, socle, budget) | |
| 21 | F1 | R8 site cru | **fait en partie** : sections distinctes et relief tenus (alternance fond / sable / papier / ardoise, ombres) ; schémas naïfs retirés des petites tailles ; panneau à photo plus grande ; filet de teinte sur /services/ | |

## Fin
- Build `scripts/build-site.mjs`, élagage (16 → 8 Mo), `controle-gabarit` → `qa/controle-revision.json` : **0 FAIL, 12 WARN** (11 page-pauvre, 1 cliche-metier ; 12 page-pauvre avant). Haut de l'accueil changé : `apercu.png` recopié depuis la capture 1440×900.
- Captures : `<scratchpad>/entreprise-generale-v3-revf3/accueil-1366.png`, `services-1440.png`.
