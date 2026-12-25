# REVISION-1 · entreprise-generale-v2-d11 « Fiche à filets »

Verdict d'entrée : A_REVISER (note stricte 6,65). Sortie : build OK, `controle-gabarit` **0 FAIL**, 36 WARN (cliche-metier 20, page-pauvre 16 : les mêmes qu'avant) → `qa/controle-revision.json`, copié dans `controle.json`. `apercu.png` recopié (haut de l'accueil changé).
Mesures : script Playwright maison (`launch` de browser.mjs), port 6340, accueil 1440/1024/768/390/360, fiches et service à chaque largeur.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 9, 3 | F0/F2 | « Avant travaux … · en cours » | fait | `metier.ts` : `avantTravaux()` (le sujet le dit), `enCours()` l'exclut, `etatPhoto()` donne « Avant travaux / En cours / Fini ». grep dist : 0 page avec « Avant travaux … · en cours » ni « Toutes prises en cours ». |
| 10 | F1 | Grande photo au premier écran de l'accueil | fait | Photo agrafée passée de 280 px en marge à 5 colonnes sur 12 (497 px à 1440, 394 à 1024) à côté du titre ; en mobile, juste sous le bouton, pleine largeur : photo y 416-684 à 390, 447-693 à 360. Le héros reste « typo_seule » dans la matrice (photo_cadree déjà à 3/3 dans la collection) : le h1 garde la tête, la photo l'accompagne. |
| 1 | F1 | Tampon BCE au premier écran à 390 et 768 | fait | Tampon posé sur le bas de la photo (pastille de papier, `mix-blend-mode: normal`) : haut à 602 px (390×844), 611 (360×780), 828 (768×1024), 351 (1024×768) ; à 1440 dans le premier écran. Source KBO sous la légende. |
| 13 | F1 | Réalisations avant le registre BCE ; numéro lu 4 fois | fait | Ordre : ouverture (01 services, 02 équipe) → Réalisations → rubriques 03-06 → capacités → clôture. Ligne « TVA BE… » et source en double retirées de la case 04. Capacités gardées sur l'accueil (structure du cahier), après les réalisations. |
| 12, 6 | F1/F3 | Vignettes du registre illisibles (120 px) | fait | `Registre` : vignette 320 px sur l'accueil (consigne : annexe-05 et neuf-01 ≤ 320 px), 400 px sur l'index ; pleine largeur sous 640 px. Mesuré 320 px à 1440, 1024, 390 et 360 (2,7× sur l'accueil à cause de la consigne). |
| 11 | F1 | Fiches : ouvrir sur la photo principale | fait | Photo principale (la nette la plus large) sous le titre, avant le tableau : y 360 à 1024, 341 à 390, 339 à 360 ; largeur 968 px à 1024 (maison brique). Tableau « type, états, services » dessous. |
| 14 | F2 | Rythme des photos sur les fiches | fait | `planche-photos` : grille de 2 colonnes dès 900 px, une pièce sur trois en pleine largeur (sauf floue ou intérieur) ; plafonds : largeur_max, 640 px intérieur (cahier), 480 px floue. |
| 15 | F2 | Fiches pauvres ; couper « Photos : 6 / Toutes prises… » | partiel | Rubrique « Photos » retirée. Demande du client, travaux, commune, durée, résultat : absents du dossier (`null` ; la consigne 4 interdit commune et durée) → non inventés ; déjà listés dans `a-demander-au-client.md`. |
| 20 | F2 | Le bordereau porte des faits de chantier | fait | Mention violette d'état (cadre rectangulaire, pas un tampon : consigne 18) sur chaque pièce et sur la photo principale ; rubrique « États photographiés » quand une fiche a plusieurs états (grange : Avant travaux 1, En cours 5, dans l'ordre du chantier). Aucun « fini » inventé : la grange rénovée est `en_cours` dans actifs.json. |
| 16 | F2 | Services : photo principale en grand | fait | Photo sous le titre (500 px à 1440 pour rénovation, plafond intérieur/flou), plus en marge. |
| 17 | F2 | Services : noms répétés | fait (partiel pour le texte) | Liste de noms retirée ; cartes seules (vignette 4:3 + titre numéroté) avec le texte de la réalisation. Aucun texte propre au service inventé (données courtes, consigne 7). |
| 18 | F2 | Coches partout | fait | Coche retirée des fiches (rubriques, services liés), de la zone (adresse, horaires, joindre, travaux assurés) et de l'équipe (entreprise). Restent : listes de signature de l'accueil, inclus des services (cahier), communes (cahier), rubriques vérifiées KBO. |
| 19 | F2 | Rubrique courante sur les pages filles | fait | `EnTete` : `aria-current="true"` sur Réalisations pour `/realisations/x/` et sur Services pour `/services/x/` ; mesuré sur 3 pages filles à 5 largeurs. CSS `a[aria-current]`. |
| 2 | F2 | Nom coupé dans le menu ouvert | fait | `.entete__nom { overflow-wrap: normal }` (le `break-word` du body coupait le mot) ; bouton Menu/Fermer à largeur fixe (5,4em). Nom sur 2 lignes entières à 390/360. |
| 5 | F2 | « samedi et dimanche fermé » | fait | `Horaires.astro` n'affiche plus les jours sans plage ; grep dist « samedi|dimanche » : 0 page. |
| 4 | F2 | Champ pièces jointes au devis | **non fait** | Le socle retire tout champ fichier (G13, `charger.ts`) : pas de version maison du formulaire. Intention gardée : la phrase « Photos ou plans : envoyez-les à … » devient une case large en pointillé dans le bordereau-formulaire. |
| 21 | F2 | Carte de la zone | **non fait** | Aucune coordonnée ni découpage dans le dossier ; dessiner l'emplacement des communes serait inventer une géographie. À reprendre si le client fournit une carte (ajout possible à a-demander-au-client). |
| 7 | F3 | Zone trop longue | partiel | Rubrique 06 « Sur le chantier » retirée ; « Travaux assurés » gardé en liste simple (sans lui la page passerait sous le seuil de mots). |
| 8 | F3 | Coche collée au titre de confirmation | fait | `::before` ☑ + marge 0,5em. |
| 22 | F3 | « Vérifiable sur KBO » répété | fait | Entreprise : une seule mention pour les rubriques 01-05 ; sources à 15 px. |
| 23 | F3 | Perforations | fait | Trous de classeur retirés. |
| 24 | F3 | « Appeler le … » coupé | fait | `white-space: nowrap`. |
| 25 | F3 | Devis mobile : e-mail et horaires en double | fait | `.devis__bureau` masqué sous 900 px ; seul le bouton d'appel reste avant le pied. |
| 26 | F3 | Fil d'Ariane mobile | fait | Sous 900 px, seuls « Accueil / Réalisations » ; hauteur du fil 24 px (1 ligne) à 390 et 360. |
| 27 | F3 | 404 | fait | Plus de texte barré : case cochée d'une croix violette devant le titre ; voisines en 3 colonnes de 900 à 1279 px. |
| 28 | F3 | « Projet » → « Devis » | fait | `navigation.ts` court : « Devis ». |

Hauteur de l'accueil à 390 : 6 612 px (vignettes et photo agrandies à la demande du jury).
