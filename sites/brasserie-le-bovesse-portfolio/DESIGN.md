# DESIGN — Brasserie Le Bovesse, variante portfolio (gabarit « Guinguette » adapté)

## Choix du gabarit
Matrice sur 5 (positionnement, ambiance, richesse du contenu, type de carte, réservation, signature). Seuls les gabarits
dont la FICHE a été lue en entier (guinguette, journee, cahier) sont notés ; les autres sont écartés sur leur intitulé
ou `gabarits/UTILISATION.md` (déjà utilisés par un autre restaurant, ou cibles gastronomique, asiatique, italien, bar).

| Gabarit | Position. | Ambiance | Contenu | Carte longue | Réserv. | Signature | Total /30 |
|---|---|---|---|---|---|---|---|
| **guinguette** | 5 (brasserie familiale avec terrasse) | 5 (terrasse, véranda) | 4 (14 photos, terrasse en carrés) | 5 (carte longue prévue) | 5 (Zenchef) | 4 (table de tirages = terrasse) | **28** |
| journee | 4 (ouvert 9 h à 23 h) | 3 | 3 (6 moments à remplir, tout illustratif) | 3 | 5 | 3 (cadran sans matière pour le matin) | 21 |
| cahier | 2 (produits locaux, origines inconnues) | 2 | 2 (fournisseurs inconnus) | 2 | 5 | 2 | 15 |

Décision : **guinguette**, non encore utilisé (UTILISATION.md : non modifié, `gabarits/` est interdit d'écriture ici ;
à ajouter : `guinguette | brasserie-le-bovesse`).

## Concept
Le site est la table de la terrasse. Objets au trait (frites, parasol, verre, bouteille, citron, fourchette) et tirages
à cadre blanc posés sur la nappe, que l'on attrape. Verbe de motion : rebondit (hero, boutons). Signature conservée :
« La table », 12 tirages (terrasse, véranda, salle, plats) à déplacer.

## Art direction
- Palette tirée du site actuel (vert sapin, or/sable) en gardant les NOMS de jetons du moteur : `--c-canard` devient
  sapin `#1F4D3A` (bandes, pied de page), `--c-corail` devient or `#DBA33A` (surfaces, boutons, prix cerclés),
  `--c-corail-ink` devient or foncé `#7A5210` (texte, 5,7:1 sur lin). Encre sur or 7,6:1 ; lin sur sapin 7,9:1.
- Typographie inchangée (Zodiak titres, Satoshi texte) : le site actuel titre déjà en serif (Noto Serif).
- Favicon : « B » or sur sapin (SVG). OG : photo de la terrasse recadrée 1200 x 630.

## Sections
- **Conservées** : accueil (hero poster, la maison, la table, aperçu de carte, avis, manifeste, horaires), carte,
  la maison, terrasse, à emporter, réservation, 404.
- **Retirées** : équipe (aucun nom connu), privatisation du samedi (inconnue), menu unique 4 services, carte d'exemple,
  deux formules du midi.
- **Modifiées** : accueil : 4 catégories réelles seulement (suggestion du mois, préférées, moules, desserts) ; carte : 12
  rubriques réelles (`src/data/carte.json`, issues de donnees.json, avec note par rubrique) + section « Menu de Noël »
  (texte et affiche) ; terrasse : page réelle (terrasse, véranda, 100 couverts, groupes au-delà de 18 personnes) ;
  à emporter : page marquée illustrative (service cité, modalités inconnues) avec la petite restauration réelle ;
  réservation : groupe au-delà de 18 personnes, e-mail réel.
- **Composants créés** : aucun (note de rubrique `c.note` réutilise `.cat__note`).

## Données et placeholders
Réel : nom, adresse d'exploitation (pas le siège BCE), téléphone, e-mail, horaires du site (fermeture à minuit codée
`24:00`, affichée « minuit »), Zenchef, réseaux, carte complète, menu de Noël, photos. Illustratif (`placeholder`) :
4 avis d'exemple (étiquetés « Exemple d'avis »), page à emporter (bandeau), GPS (milieu de rue, à confirmer).
Titre hero « À table, à Jambes » ; slogan tiré des faits du dossier (non marqué).

## Adéquation estimée : 82 %
1. Brasserie familiale avec terrasse et carte longue : cœur de cible du gabarit.
2. Photos de terrasse et de plats nettes (1920 px) utilisables en carrés.
3. Réservation Zenchef et horaires réels.
Limites : photos de salle avec clients reconnaissables (ambiance seulement), pas de photo d'équipe ni d'histoire,
aucun avis réel, carte très longue (une page de défilement), objets dessinés génériques (pas de moule ni de grill).
