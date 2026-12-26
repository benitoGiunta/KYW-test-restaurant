# Révision 2 : entreprise-generale-v3-d03 (verdict A_REVISER, note stricte 6,38)

## Arbitrages
- **État initial de la table (n° 4, 12, 14, 26)** : le n° 4 (F2, cahier : première ligne ouverte en bande compacte) contredit le n° 12 (F1 : chantiers de Construire, Rénover et Aménager au premier écran), le n° 14 (F2 : même état partout, photos des trois familles) et R10 (aucun segment ne domine). Une ligne ouverte montre trois photos d'un seul service, et ajouter des vignettes ferait plus de 3 images (R2). Ordre suivi : F1 et règles v3, puis cahier. Résultat : lignes fermées au chargement à toutes les tailles, et une vignette de chantier par famille dans la colonne des catégories (neuf-03, transformation-08, exterieur-05 ; aucune ailleurs sur l'accueil hors bandes). La signature « écarter » reste au clic, et le plus qui devient moins l'annonce.
- **Envoi réel du formulaire (n° 13, F1)** : non fait. La maquette n'a pas de serveur d'envoi et la charte de véracité interdit un accusé de réception simulé. Le moyen de réception est déjà demandé au client (`a-demander-au-client.md`, révision d14).
- **Étapes propres à chaque service (n° 17)** : `methode` est commune aux services, et écrire un ordre des travaux, un permis ou l'occupation de la maison inventerait des données. On retire donc les blocs répétés (« Avant d'ouvrir / À la fin » regroupés une seule fois sur /services/, « Qui suit le chantier ? » retiré des pages service et des fiches, l'équipe n'étant plus que sur l'accueil). Le déroulé reste, car le cahier l'impose avec l'appel sur Échange (R5). La donnée est demandée au client.
- **Bouton dans l'étape Échange (n° 21, F3)** : gardé, c'est une consigne du cahier (« Deroule avec appel sur Échange »).
- **Fiches sous 250 mots (n° 10)** : aucune donnée propre au chantier n'est au dossier (contrainte, surface, durée, commune et année sont `null`). On n'ajoute pas de légende de sujet, que R11 interdit (une étiquette qui décrit l'image), et on ne remet pas la liste du service. Seul un WARN reste, la demande est faite au client.

## Corrections
| # | Niv. | Fait | Ce qui a été fait / pourquoi | Preuve (scratchpad `entreprise-generale-v3-d03r2/verif.mjs`) |
| --- | --- | --- | --- | --- |
| 11, 1, 3 | F0/F1/F2 | fait | Équipe : titre seul au-dessus sous 1200 px, liste sur 8/12 au-delà ; nom puis rôle empilés ; `overflow-wrap: normal`, colonnes ≥ 15rem. | li le plus étroit : 245 px (1440), 307 (1024), 349 (768) ; liste = 64 % de la section à 1440, 100 % en dessous ; capture equipe-1024 : aucun mot coupé |
| 12, 14, 4, 26 | F1/F2 | fait (voir arbitrage) | Une vignette par famille dans la table, toutes les lignes fermées au chargement. | 1440×900, 1366×768, 1280×720, 1024, 768 : 6/6 services entiers, 3 images (neuf-03, transformation-08, exterieur-05), 0 ligne ouverte ; 390 : 3/6 services entiers (4 avant), 2 images |
| 2 | F1 | fait | Tête de fiche limitée à la largeur_max, et à 400 px quand la photo est floue (netteté lue dans actifs.json brut). | combles : 640 → 400 px à 1440/1024/768, 357 à 390 |
| 25 (R8) | F1 | fait | Relief et sections distinctes : vignettes de chantier dans la table ; devis sur fond teinté avec le formulaire sur un plan clair à filet olive (teinté, sombre, teinté) ; en-têtes intérieurs situés (famille + filet olive) ; ombre décalée retirée. | captures haut-1366, ouverte-1440 |
| 13 | F1 | non fait | Voir arbitrage. | — |
| 15 | F2 | fait | Un plus après le nom (le moins une fois ouvert) ; il reste collé au dernier mot (bouton en flex). La flèche reste le lien vers la page. | ouverte-1440 : « Rénovation et transformations — » |
| 16, 5 | F2/F3 | fait | « Pour quels projets » : lignes compactes nom \| phrase, puis une galerie régulière (4:3, même largeur, légende = le travail). | 289×217 ×3 (1440), 351×263 (768) |
| 17, 9 | F2/F3 | fait (partiel) | Voir arbitrage. | grep dist : « Qui suit le chantier » absent des services et des fiches |
| 18, 6 | F2/F3 | fait | Galerie : même largeur dans la rangée (la plus petite largeur_max), même ratio ; vues floues éclaircies (`brightness 1.18`). | combles 200×150 ×3 à toutes les tailles |
| 19 | F2 | fait | Pages service et fiches : famille en petites capitales au-dessus du h1, filet olive sous le nom ; sur les pages service, sommaire des six services par famille, page courante sous filet olive (`aria-current`). | capture services-construction-neuve-1440 |
| 7 | F3 | fait | Tête de fiche bornée par `--lmax` ; bande de l'accueil plafonnée à 600 px sous 900. | « trop » vide sur 8 pages × 6 tailles (avant : transformation-03 640/500, bande 721/700 à 768) |
| 8 | F3 | fait | « Nous travaillons à … » sur les fiches. | `[slug].astro` |
| 10 | F3 | non fait | Voir arbitrage. | WARN page-pauvre |
| 23 | F3 | fait (halo) | Halo de focus vert olive foncé #3D4516 au lieu du bleu. Messages du socle `Formulaire` inchangés. | `tokens.css` |
| 24 | F3 | fait | 404 : surtitre et flèche retirés, plus de téléphone ; une phrase, un bouton, les six services en taille courante. | 41 mots |
| 20, 22 | F3 | non fait | Registre et menu 390 (composant d'en-tête du socle) : hors budget. | — |
| 21 | F3 | non fait | Consigne du cahier. | — |

## Contrôle
- Rebuild avec `scripts/build-site.mjs`, élagage, `controle-gabarit` → `qa/controle-revision.json` : **0 FAIL**, 19 WARN (cliche-metier 7 inchangés ; page-pauvre 12 : 9 fiches à 178–226 mots, et extensions, rénovation, toiture-façade à 231–236 mots après le retrait des blocs répétés). Aucun débordement horizontal sur 8 pages × 6 tailles.
- `apercu.png` recopié (haut de l'accueil à 1440×900).
