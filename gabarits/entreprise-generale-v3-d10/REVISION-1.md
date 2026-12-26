# Révision 1 · entreprise-generale-v3-d10 (jury p1, A_REVISER, note stricte 6,45)

## Arbitrages
- **Bascule, état initial (F2 n° 12)** : la consigne du cahier (repos = porte neuf-03, jamais dite terminée) l'emporte sur un F2 ; le repos reste la porte. En revanche les six lignes de détail sont visibles au repos (F1 n° 11), donc la bascule n'est plus nécessaire pour lire les services : elle change la photo et met l'autre côté en retrait.
- **Rénovation « Dehors et dedans » (F1 n° 10)** : sur ses pages (service, fiches) la rénovation se dit « Dehors et dedans » et le côté d'une réalisation se lit dans les services de ses photos (bâtiment en pierre → Dehors, combles → Dedans). Le seuil de l'accueil garde sa composition 4 / 2 (signature majeure, R3) : la rénovation reste rangée dans la colonne de droite.
- **Légendes de photos (F2 n° 13)** : R11 interdit l'étiquette qui décrit l'image ; les légendes demandées sont devenues des annotations d'étape dans `Sequence.astro` (ce que l'étape apprend), seulement sur les chantiers suivis en phases. Commune, situation de départ et résultat chiffré : `null` au dossier, rien d'inventé (à demander au client).
- **Envoi réel du formulaire (F2 n° 16)** : `Formulaire.astro` est un composant du socle (maquette statique, envoi par messagerie) ; pas de version maison. Le point d'envoi est à demander au client.
- **Bloc « Ce que le service comprend » (F2 n° 14)** retiré ; le résumé du service (une phrase) est gardé avec un lien « Voir le service », sinon les fiches à galerie tombaient près de 100 mots.

## Corrections
| # | Niv. | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 | Fiches à photos de phases en `Sequence.astro` | fait | `data/pages.ts` (`etapesFiche`) : garage-et-piscine (5 étapes), annexe-brique-foncee (5), maison-brique-baie-cintree (5), batiment-en-pierre (3), annexe-bois-terrasse (3) ; mesure 1440 : étape active 0/2/4 = vue 0/2/4, cadre collant 640 × 630 ; capture seq-mi-1440 |
| 9 | F1 | Héros service et réalisation : photo sur la moitié, sans filets | fait | `.entree` 1fr / 1fr, `.entree__photo` 630 × 666 à 1440 (avant ~24rem entre filets), ombre courte, `.tete` resserrée |
| 10 | F1 | Rénovation « Dehors et dedans » + intérieur rénové | fait | `coteDe`/`coteRealisation` (`data/categories.ts`) ; héros rénovation en duo longère + ouverture d'un mur porteur (transformation-04) ; bâtiment en pierre affiche « Dehors » |
| 11 | F1 | Métiers signalés comme liens, détail au repos | fait | soulignement mousse + flèche ; 6/6 lignes de détail visibles au repos à 1440, 768, 390 ; bas des noms 647 px à 1440×900 (inchangé) |
| 23 | F1 | R8 site cru | fait | plans alternés : service (pierre chaude / ardoise / pierre chaude / chaux / ardoise / pied), fiche (… / chaux pour l'appel), registre (appel ardoise), contact (formulaire sur chaux) ; ombres courtes sur héros et séquence ; rail relié du déroulé |
| 2 | F2 | Combles sombre à l'accueil et en tête de fiche | fait | accueil : garage-et-piscine à la place des combles ; tête de fiche renovation-01 ; photos des combles redressées (niveaux + gamma, luminance 76 → 98 et 74 → 92 pour renovation-03/05) |
| 12 | F2 | État initial bascule ; photo sous 1024 | partiel | photo 4:3, ≤ 40svh sous 900 px : 516 × 387 à 768, 329 × 247 à 390 (avant 4:5 pleine largeur) ; état initial : voir Arbitrages |
| 13 | F2 | Fiches pauvres | partiel | annotations d'étape : garage 161 → 189 mots, maison-brique 164 → 187, annexe-brique 115 → 172 ; fiches sans phases 109-115 mots (WARN page-pauvre, données courtes) |
| 14 | F2 | « Ce que le service comprend » → lien court | fait | grep : plus aucune occurrence dans dist |
| 15 | F2 | Bas de page service | fait | questions sur chaux en deux colonnes, appel final sur ardoise, réalisations sur pierre chaude |
| 16 | F2 | Envoi réel ; vide du contact | partiel | formulaire à y = 398 à 1440×900 (premier écran) ; envoi : voir Arbitrages |
| 17 | F2 | Héros terrasses ; combles sous-exposés | fait | tête terrasse-03 (table et pergola) ; combles redressées |
| 18 | F2 | Pastilles du registre | partiel | ce sont de vrais filtres (radios, 6 états) : légende visible « Filtrer par service » au-dessus ; taille inchangée |
| 19 | F2 | Un seul nom par métier | fait | les cartes portent le nom complet du service (`metier.ts`) ; « Réalisations de ce service » et « Du même service » filtrés sur le service principal |
| 20 | F2 | Déroulé de l'accueil en séquence reliée | partiel | rail mousse continu + repère par étape ; contenu par étape = `methode` (aucun ajout) |
| 24 | F2 | R2 hiérarchie | fait | « Demander un devis » retiré du héros (gardé en en-tête) : un seul CTA primaire au premier écran + « Voir les réalisations » |
| 3, 21 | F3 | Cartes seules / grilles 3 + 1 | fait | carte seule couchée (photo / texte), deux cartes en deux colonnes ; galerie à 2 ou 4 photos en 2 colonnes, 1 photo seule bornée |
| 4 | F3 | Vide du contact, un seul fond | fait | voir n° 16 |
| 5, 6 | F3 | 768 / 390 : services sous la photo | fait | voir n° 12 ; lignes visibles sans bascule |
| 7 | F3 | Réalisations d'un autre service | fait | voir n° 19 |
| 8 | F3 | FAQ rénovation ; chapeau registre | fait | question propre à la rénovation (sans annexe) ; chapeau adressé au visiteur |
| 22 | F3 | Menu mobile | non fait | coût > une ligne |

## Contrôle
- Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` 20 pages : **0 FAIL**, 16 WARN (page-pauvre 15, cliche-metier 1) → `qa/controle-revision.json`. Aucun débordement (scrollWidth = largeur à 1440, 768, 390). `apercu.png` recopié.
