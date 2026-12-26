# Révision 1 · entreprise-generale-v3-d15 (verdict JURY-1 : A_REVISER, note stricte 6,25)

## Arbitrages
- **Photo du héros (R10 contre le cahier)** : le cahier fixe garage-piscine-07 (mur en blocs). R10 (règle v3) passe
  avant le cahier : le héros ouvre maintenant sur annexe-05 (annexe finie, bardage, baies posées, terrasse : extension
  et aménagement extérieur), boîte bornée à sa `largeur_max` de 1 400 px (cover sans agrandir). La page Extensions qui
  montrait annexe-05 prend annexe-02 (le héros ne se répète sur aucune page).
- **Un seul bloc d'appel sur les pages service (F2) contre R5** : R5 impose l'appel sur l'étape Échange du déroulé.
  Le bouton de la colonne collante est retiré (l'en-tête garde « Demander un devis ») ; restent l'appel du déroulé (R5)
  et le bloc final.
- **Question propre au service (F2) contre la charte de véracité** : le dossier n'a qu'une FAQ générale. Le bloc
  « Une question souvent posée » est retiré des six pages plutôt que d'inventer une question ; demande ajoutée à
  `data/portfolio-entreprise-generale-v3/client/a-demander-au-client.md`. Les mots perdus sont compensés par une donnée
  réelle : « À voir aussi », l'autre service de la même catégorie avec son résumé du dossier.
- **Liste des services au mobile (F2, « supprimer la liste ou les titres répétés »)** : R1 exige les six services dans
  les deux premiers écrans. La liste reste donc l'index du mobile ; ce sont les titres répétés qui disparaissent :
  chaque groupe de photos porte une légende (nom en petit + « Voir le service ») et le résumé, sans « Demander un devis ».
- **Mouvement réduit** : la liste reste collante et suit les photos (position, pas animation) ; les transitions
  sont coupées par la règle globale de `base.css`. Une seule ligne dépliée, comme en mouvement normal.

## Corrections
| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 7 | F1 | Mouvement réduit : colonne vide face aux photos | fait | sonde 1440×900 et 1024×768 réduit : `panneau--suivi`, liste entière à l'écran 56/60 et 43/47 positions (les 4 hors champ sont l'entrée et la sortie de section), légende par groupe ; `panneau-1440-reduit.png` |
| 8, 1 | F1, F2 | Ligne active en retard sur les photos | fait | bascule sur le groupe dont les photos occupent la plus grande part de la fenêtre (défilement + rAF, plus d'IntersectionObserver) ; groupes espacés (gap 7u → 9u) et légendés ; écarts ligne/photos par pas de 100 px : 0/60 (1440), 0/60 (1366×768), 0/47 (1024), 0 en réduit (avant : 6/47) |
| 21, 9 | F1, F2 | R12 / services non lus au premier écran | fait | sous-titre : « Construction neuve, extensions, rénovation, toiture et façade, aménagements intérieurs et extérieurs : un suivi constant et rigoureux, jusqu'aux finitions. », en couleur texte ; `accueil-1366.png` |
| 10, 25 | F2 | Héros 100 % gros œuvre (R10) | fait en partie | héros annexe-05 (deux métiers, ouvrage fini) ; la grille des six garde batiment-en-pierre (rénovation, toiture) : aucune réalisation du dossier n'a pour couverture une toiture finie |
| 2, 11 | F2 | Aucun signe de lien vers la page service | fait | « Voir le service » (gras, souligné) dans la ligne dépliée et dans chaque légende de groupe ; flèche « → » sur le nom actif, au survol et au focus ; 6 liens visibles à 390 |
| 3 | F3 | « Nos services » effacé | fait | classe `section__titre` (t-xl, couleur texte, sous le h1) |
| 16 | F2 | Mobile : titres répétés + six devis | fait | voir Arbitrages ; légende en petit, 0 devis visible dans les groupes à 390 |
| 12, 24 | F2 | Intertitres grisés au défilement | fait | règles `.carnet--suivi … h2` retirées de `theme.css` ; Carnet retiré des pages service |
| 14, 22 | F2, F1 | Pages service en un aplat, filet partout (R8) | fait | « Les travaux compris » sur un plan crème (relief), filet réservé au h1 ; les blocs n'ont plus de filet ; `service-1440.png` |
| 15 | F2 | Gris peu contrastés sur brun | fait | `--c-discret` #A39A8E → #C4BAAD (≈ 7:1 sur #2E2620) ; sous-titre du héros en couleur texte |
| 13, 4 | F2, F3 | Photo de tête étroite, galeries d'une vignette | fait | fiche : titre et photo de tête côte à côte ≥ 900 px (5/7) ; galerie d'une seule photo en intertitre à gauche + photo à droite (`fiche-1440.png`, `fiche-gp-1440.png`) ; les rangées « Dans le même service » à une carte restent (une seule réalisation liée au dossier) |
| 17 | F2 | Même question, même déroulé, trois devis | fait | voir Arbitrages ; déroulé renommé |
| 18 | F3 | Libellés obscurs | fait | « Avant les finitions » (séquence), « Du premier appel au chantier » (déroulé des pages service) |
| 6 | F3 | Compteur en titre de /services/ | fait | « De la dalle aux abords » |
| 5 | F3 | /realisations/ 102 mots | fait | 133 → 150+ mots : phrase sur les fiches, ligne de zone (communes du dossier), phrase de la méthode du dossier |
| 19 | F3 | Contact : formulaire repoussé, second geste | fait | sous 900 px le formulaire suit le numéro et l'adresse (haut à 655 px à 390) ; chapeau : « Le bouton prépare un e-mail dans votre messagerie ; il vous restera à l'envoyer. » |
| 20 | F3 | Sept filtres empilés à 390 | fait | rangée défilante de pastilles ; premier chantier à 647 px (avant : 860 px), scrollWidth 390/390 |
| 23 | F2 | R2 hiérarchie | fait par les points 16, 12, 14, 17 | — |

## Vérifications
- Débordement : scrollWidth = largeur sur /, /contact/, /realisations/, fiche, service à 1440, 1366 et 390.
- Captures de la sonde : `<scratchpad>/entreprise-generale-v3-d15-r1/` (accueil 1440 / 1366 / 390, panneau normal et
  réduit, service, deux fiches, contact et registre à 390). `apercu.png` recopié (héros changé).
- Contrôle final : 0 FAIL, 1 WARN page-pauvre (/services/interieur/, 248 mots, seuil 250) ; `qa/controle-revision.json`.
