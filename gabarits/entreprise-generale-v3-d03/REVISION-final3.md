# Révision final3 : entreprise-generale-v3-d03 (verdict A_REVISER, note stricte 6,48)

Preuves : scratchpad `entreprise-generale-v3-final3-d03/verif.mjs` (mesures Playwright, port 6364) et captures
`shots/` (accueil 1440×900, 1366×768, 1280×720, 1024×768, 390 ; ligne 3 ouverte normal et réduit ; équipe 1440/1024 ;
registre 1440/390 et filtre Toiture ; galerie garage 390/360). `apercu.png` recopié (haut de l'accueil changé).

## Arbitrages
- **Première ligne ouverte au chargement (F2, cahier)** : toujours non appliquée, même raison qu'en révision 2 et final2 :
  R10 (Construire, Rénover et Aménager au premier écran) et R2 (≤ 3 images) passent avant la consigne du cahier. Le fond
  du reproche (signature invisible, vignettes minuscules) est traité par le F1 n° 13 : les trois photos de famille
  portent maintenant le premier écran et le signe « + » de chaque ligne dit qu'elle s'ouvre.
- **Envoi réel du formulaire (F2 technique et F2 usabilité)** : non fait. `Formulaire.astro` est le composant du socle
  commun, la maquette n'a pas de serveur d'envoi et la charte de véracité interdit un accusé de réception simulé.
  Décision de mise en production ; demande déjà au dossier client (`a-demander-au-client.md`).
- **« Comment se passe le chantier » identique d'une page à l'autre (F2 contenu)** : étapes non réécrites (`methode` est
  commune aux six services dans les données ; un ordre propre à chaque service serait inventé). La section n'est pas
  retirée : R5 et R6 exigent un déroulé sur chaque page service, avec l'appel sur l'étape d'échange. La partie
  « deux ou trois vraies questions » est faite (n° 19).
- **Fiches pauvres (F2 contenu)** : commune, année, durée, difficulté et résultat sont `null` ; rien n'est inventé,
  demande ajoutée au dossier client (ligne d03 final3).
- **Légendes « Isoler » des pages service (F3, « décrire ce que montre la photo »)** : non fait, contraire à R11
  (aucune étiquette qui décrit l'image) ; R11 passe avant le F3.
- **Photo d'équipe (F2 n° 17)** : aucun portrait au dossier et la seule photo d'ouvriers (transformation-02) est déjà
  dans la bande Toiture de l'accueil (photo jamais répétée) ; le critique offrait l'autre voie, « resserrer en une seule
  composition », appliquée.
- **Tête de la page Rénovation à 768 (F2 n° 15)** : transformation-03 a une `largeur_max` de 500 px (cahier) ; elle n'est
  pas agrandie : le cadre prend toute la colonne sur un plan teinté et la photo s'y pose à droite.

## Corrections
| # | Niv. | Nature | Fait | Ce qui a été fait / pourquoi | Preuve |
| --- | --- | --- | --- | --- | --- |
| 12 | F1 | technique | fait | Registre : marge négative de la liste retirée ; intitulés au-dessus du filet (marge haute 1,25rem, 0,625rem dessous). | bas des intitulés 418, filet 428 (10 px d'air) ; filtres → intitulés 20 px ; capture `registre-1440` |
| 13 | F1 | design | fait | Accueil : colonne de famille élargie (2/12 → 3/10), photo qui prend toute la hauteur du groupe ; lignes plus hautes quand l'écran le permet (`--rang-h` 4,5 / 4,875 / 5,5rem selon la hauteur). Six services entiers, 3 images au premier écran. | vignettes 337×122 à 1440×900 (188×94 avant), 339×102 à 1366×768, 340×90 à 1280×720 ; bas de la 6e ligne 775/900, 725/768, 694/720 ; noms sur une ligne (48 px) partout ≥ 1024 |
| 25 | F1 | design (R8) | fait (partiel) | Relief par la structure, sans effet : photos de famille qui portent la table, équipe sur un plan clair à filet sur le fond sombre, têtes de fiche et de service jusqu'au bord sur plan teinté. | captures `accueil-1440x900`, `equipe-1440` |
| 14 | F2 | usabilité | fait | Un seul geste apparent par ligne : le nom est le lien vers la page du service (souligné olive au survol) ; un « + » rond à droite écarte la ligne (`aria-expanded`, `aria-controls`, libellé « Travaux et photos : … ») ; « Détail », « Replier » et « Voir le service » supprimés. | capture `accueil-ligne3-1440` ; 1 ligne ouverte après clic, normal et réduit |
| 26 | F2 | design (R2) | fait | Douze commandes répétées → six signes ; second bouton du héros masqué sous 600 px. | 390 : 4 services entiers au premier écran (3 et demi avant) |
| 15 | F2 | design | fait | Fiches : sous 1024 px, la tête prend la colonne dans la limite de sa `largeur_max` (plus de plafond 640 px) ; une photo plus étroite se pose à droite sur un plan teinté (fiches et pages service). Galerie sous 600 px bornée par la `largeur_max` de chaque vue, pas par le tiers de rangée. | 768 : cadre 23–745 = colonne sur abords, garage, annexe brique, rénovation, combles ; garage 390/360 : bords droits des vues 373/344 = colonne |
| 16 | F2 | contenu | fait | Filtres du registre : les six services, noms complets, ordre de l'accueil ; un chantier se range aussi sous les services que montrent ses photos (`actifs.json`) : le bâtiment en pierre (isolation de façade, transformation-02 et -03) passe sous Toiture, isolation et façade. | filtre Toiture → « Transformation d'un bâtiment en pierre » ; capture `registre-toiture-1440` |
| 17 | F2 | design | fait | Équipe : une composition en deux colonnes, titre + phrase à gauche, plan clair à droite (Eric Depasse en grand, rôle, renforts), plus de trou ni de moitié vide. | captures `equipe-1440`, `equipe-1024` |
| 19 | F2 | contenu | fait (partiel) | Pages service : deux questions par service (`questionsDu`) : la question d'exemples.json et une seconde (FAQ des données « Où intervenez-vous ? », « vivre pendant les travaux » ou « que joindre à la demande »), jamais la même. Déroulé : voir arbitrage. | neuve : 2 questions ; intérieur : 2 ; extérieur : 2 ; page-pauvre 12 → 9 |
| 3 | F2 | contenu | fait | R11 : « Les autres façades » dit le choix des matériaux du service ; « L'isolation » dit quand elle se pose ; légendes de « Douche et baignoire » et « Avant les travaux » supprimées (le titre suffit). | grep dist : « encadrée de pierre, des baies », « deux ouvriers au travail », « carrelage foncé et la mosaïque » absents des galeries |
| 4 | F2 | contenu | fait | « devient habitable » retiré de la fiche (« est transformée ») et de la ligne « Reprendre un bâtiment ancien ». | `habitable` absent de la fiche (mesure) |
| 1 | F2 | design | non fait | Voir arbitrage. | — |
| 2 | F2 | design | fait | = n° 12. | — |
| 5, 20 | F2 | technique / usabilité | non fait | Voir arbitrage (socle). | — |
| 18 | F2 | contenu | non fait | Données null, demandées au client. | WARN page-pauvre |
| 21 | F3 | design | fait | Photo de famille à hauteur fixe (lignes fermées du groupe) : elle ne s'étire plus à l'ouverture ; volet abaissé (photos 200 → 180 px). | vignettes 337×122 avant et après ouverture de la ligne 3 |
| 22 | F3 | design | fait (partiel) | Combles : tête sur plan teinté jusqu'au bord à 768. Photos toutes floues : pas d'autre source, demandée au client. | — |
| 23 | F3 | usabilité | fait | Voir n° 26. | — |
| 6 | F3 | design | non fait | Galerie Combles : vues bornées par leur `largeur_max` (floues). | — |
| 7 | F3 | design | fait (partiel) | Rangée de deux chantiers (intérieur) : deux chantiers seulement au dossier ; « Qui conduit » resserré : voir n° 17. | — |
| 8 | F3 | design | non fait | Vignette « Aménager » : pas d'autre vue nette d'Aménager hors des bandes ; colonne « Type » non ajoutée. | — |
| 9 | F3 | design | non fait | Messages du socle `Formulaire`. | — |
| 10 | F3 | usabilité | fait | La flèche seule à 390 n'existe plus : le nom est le lien, le « + » déplie. | capture `accueil-390` |
| 11 | F3 | contenu | non fait | Matière demandée au client. | WARN page-pauvre |
| 24 | F3 | contenu | non fait | Voir arbitrage (R11). | — |

## Contrôle
- Rebuild `scripts/build-site.mjs gabarits/entreprise-generale-v3-d03`, `elaguer-dist.sh`, `controle-gabarit` (port 6364)
  → `qa/controle-revision.json` : **0 FAIL**, 16 WARN (page-pauvre 9 : fiches ; cliche-metier 7 inchangés).
- Débordement horizontal 0 à 1440, 1366, 1280, 1024, 768, 390 et 360 sur les pages mesurées ; 0 erreur de page.
- Reste : filtres du registre sur deux lignes à 1440 (« Aménagements extérieurs » seul en seconde ligne) depuis les noms complets.
