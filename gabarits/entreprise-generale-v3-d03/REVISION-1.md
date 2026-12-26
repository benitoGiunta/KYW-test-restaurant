# Révision 1 — entreprise-generale-v3-d03 (verdict A_REVISER, note stricte 6,35)

## Arbitrages
- **Catégories Construire / Rénover / Aménager** (F3 « très petits ») : le cahier fixe des non-titres de 14 px ; taille gardée, mais elles passent en capitales espacées, graisse 600, couleur du texte (lisibles sans dépasser le cahier).
- **Hiérarchie h1 / noms de service** (F3, R2) : le h1 reste à 52 px (s'il grandissait, les services passeraient sous le pli, R1/R12) ; les noms de service descendent de 32 à 28 px (21 px à 390). Rapport 1,86 au lieu de 1,6.
- **« Envoyer la demande depuis le formulaire »** : non appliqué. Le socle n'a pas de serveur d'envoi et la charte de véracité interdit une réception simulée ; l'action « Ouvrir l'e-mail » passe en bouton principal sur sa propre ligne.
- **Fermer la ligne ouverte par défaut** : fermée au chargement à moins de 900 px de large OU moins de 861 px de haut (téléphone, 1366×768, 1280×720) ; ouverte à 1440×900, où les six services tiennent avec la bande (signature en majeur gardée là où elle tient).
- **Couverture salle de bain** : sanitaire-07 (pièce entière) écartée, elle est floue dans actifs.json ; sanitaire-05 (baignoire sous pente) prise, comme le propose le jury.
- **Bandeau qualité** : la photo d'Eric Depasse est `null` dans les données : section sans photo (équipe en lignes).

## Corrections
| # | Niv. | Fait | Ce qui a été fait / pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| 13 | F1 | fait | Registre réécrit : une photo cadrée 4:3 par ligne (couverture de l'accueil, sinon première vue nette), colonnes Réalisation / Service (Type retiré), ligne entière liée à la fiche, filtres en pastilles dessinées (radio invisible en `inset: 0`, sélection pleine), rangée défilante à 390 (48 px de haut au lieu de 6 rangées), enveloppe sur plusieurs lignes ≥ 900 px. Sous-titre « mode d'emploi » remplacé. | 9 lignes, 9 images ; filtre « Aménagements extérieurs » → 2 lignes ; scrollWidth 1440/390 = largeur |
| 14 | F1 | fait (partiel) | « Ouvrir l'e-mail » sur sa propre ligne, bouton principal 52 px, sous la phrase (règle `.formulaire__succes > p { display: block }`). Envoi direct non fait (arbitrage). | envoi : haut du bouton 505 > bas de la phrase 485 (1440) ; 439 > 427 (390) |
| 15, 28 | F1 | fait | Lignes fermées au chargement à 390 et sur petit portable (CSS sans flash + script qui remet `aria-expanded=false`). | services entiers au premier écran : 1440×900 6/6 (1 ouverte), 1366×768 6/6, 1280×720 6/6, 390 4/6 (avant : 6, 4, 4, 1) |
| 29 | F1 | fait | Relief : fond de section plus marqué (#ECEDEA → #E4E6DF), photos de tête (service, fiche) avec un plan décalé, section équipe sombre en lignes, registre illustré, en-tête avec marque. | captures accueil, registre, service |
| 1, 20 | F2 | fait | Ligne « N travaux dans ce service · N chantiers en photos » retirée des 6 pages service. « Étape 1 sur 3 » : absent du HTML construit (0 occurrence de « sur 3 »), rien à retirer. | grep dist |
| 2, 16 | F2 | fait | Accueil : salle de bain → sanitaire-05, garage et piscine → garage-piscine-08 (piscine finie) ; couverture préférée par chantier dans `couverture()` (cartes « Du même service » comprises) ; bande extérieure : garage-piscine-08 remplacé par exterieur-01 (aucune photo répétée), bande intérieure à deux vues. | `data/photos.ts` |
| 3 | F2 | fait | Bâtiment en pierre : « Avant les travaux » en premier, légende « La façade en cours d'isolation, deux ouvriers au travail. » (ce qu'on voit, actifs.json rattache la photo au chantier). | `data/fiches.ts` |
| 17 | F2 | fait | Fiches : photo de tête avec plan décalé, galeries pleine colonne (une vue seule en 3:2 sur toute la colonne, bornée à son `largeur_max`), « D'autres chantiers » à trois cartes (même service d'abord). Pages service : photo de tête 7/12 (≤ 720 px et ≤ largeur_max). | 3 cartes liées sur maison, bâtiment, salle de bain |
| 18, 7 | F2 | fait | « La qualité du travail » devient « Qui conduit vos travaux » : Eric Depasse, deux ouvriers qualifiés, un apprenti (données `equipe`) en lignes, puis la phrase de qualité. | accueil-equipe |
| 19 | F2 | fait | Ligne ouverte : le résumé s'efface (opacity 0, visibility hidden), la liste reste alignée sur le haut des photos. | visibilité du résumé ouvert = hidden |
| 21 | F2 | fait | « Pour quels projets » : plus de lignes ouvrables ; chaque ligne nom / phrase, photo visible en 3e colonne quand une photo vérifiée existe. | capture construction-neuve |
| 22, 12 | F2 | fait | Bloc « Le service » réduit à une phrase (trois travaux) + lien ; question TVA retirée des fiches (reste « Qui suit le chantier ? »). Maison cintrée : « L'arche » avant « Les autres façades ». | `[slug].astro`, `fiches.ts` |
| 30 | F2 | fait | Moins de texte et de redites (résumé masqué à l'ouverture, compteur, liste de service, sous-titres explicatifs). | — |
| 4 | F3 | fait | voir arbitrage. | h1 52 / nom 28 px |
| 5 | F3 | fait | Première photo du héros : neuf-08 (angle en brique, baie cintrée, en plein jour) au lieu d'exterieur-07. | capture accueil |
| 6 | F3 | fait | galeries pleine colonne (voir 17). | — |
| 8 | F3 | fait | voir 14. | — |
| 9 | F3 | fait | voir 13. | — |
| 10, 24 | F3 | fait | Précédent / Suivant masqués quand les deux sont désactivés (`:has`). | display none sur 5 pages mesurées |
| 11 | F3 | fait | Sous-titres de /services/ et /realisations/ réécrits. | — |
| 23 | F3 | fait | 404 : flèche avec libellé « Voir les services ». | — |
| 25 | F3 | non fait | Menu 390 : composant d'en-tête du socle, hors budget. | — |
| 26 | F3 | fait | Nom d'en-tête en graisse 800 avec carré olive. | capture accueil |
| 27 | F3 | non fait | Logo KYW : image en chargement différé, absente aussi de mes captures pleine page sans défilement ; paquet `kyw-footer` intact. | — |

## Contrôle
Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` → `qa/controle-revision.json` (résultat ci-dessous).
- **0 FAIL**, 15 WARN : `cliche-metier` 7 (« devis gratuit », fait des données, inchangé) ; `page-pauvre` 8 (fiches réalisation à 207–240 mots pour un seuil de 250, après le retrait de la liste du service et de la question TVA demandé par le jury). À compenser à la finition par une donnée réelle propre au chantier (jamais en remettant la liste) : sujets des photos d'actifs.json en légende, ou matière d'exemples.json non répétée.
- Captures de vérification (scratchpad, script `verif.mjs`) : accueil 1440×900 / 1366×768 / 1280×720 / 390, ligne 2 ouverte, équipe, registre 1440 / 390 + filtre, envoi 1440 / 390, deux pages service, trois fiches, 404 ; aucun débordement (scrollWidth = largeur).
- `apercu.png` non recopié : à reprendre par l'agent captures (le haut de l'accueil a changé : marque, photo d'ouverture, taille des noms).
