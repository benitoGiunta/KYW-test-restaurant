# Révision heros — d03 « Index des réalisations » (planche des heros, tour 1, 24/12/2026)

Source : `data/portfolio-entreprise-generale-v2/heros/tour-1/HEROS.md`, paire 2 **d03 / d08**, bouge : d03.
Demande : « ligne ouverte de la liste menée par annexe-04 (annexe vue du jardin), annexe-07 retirée du premier écran ;
accent olive 69° promis rendu visible (numéros, filets, bouton) au lieu du vert à 3 % ».
Port 6324, preuves dans `qa/revision-heros/` (avant / après, 1440 et 390, mouvement normal et réduit).

## Corrections

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | Photo d'ouverture : annexe-04 en tête de la ligne ouverte | fait | Vues visibles au premier écran, mesurées dans le DOM. Avant, 1440 : annexe-02, **annexe-07**, **annexe-06**, annexe-03 (bord). Après, 1440 : annexe-04 (36-532), annexe-02 (536-992), annexe-03 (996-1492, coupée au bord). Avant, 390 : annexe-02, **annexe-07**. Après, 390 : annexe-04, annexe-02. Même résultat en mouvement réduit. |
| 2 | annexe-07 hors du premier écran (et annexe-06, la photo d'ouverture de d08) | fait | `OUVERTURE.fin` met les deux photos de gros œuvre en fin de bande, sur l'accueil seulement. La fiche garde l'ordre des données, avec annexe-04 en tête. Avec la bande à 280 px, il restait 84 px d'annexe-07 au bord à 1440. Je l'ai donc passée à **310 px dès 900 px**, ce qui met les trois vues de l'annexe montée bord à bord. À 1536 × 864, 28 px d'annexe-07 restent visibles au bord droit. Les liens de la ligne ouverte s'arrêtent à 885 px, en dessous de 900 à 1440. Le bouton « Ouvrir une réalisation » s'arrête à 171 px (1440) et à 351 px (390). Aucun débordement horizontal. |
| 3 | Olive 69° visible : numéros, filets, bouton | fait | Tokens : `--c-accent` #5C6721 (olive encre, 69,4°) pour les numéros de l'index, les boutons principaux (« Ouvrir une réalisation », « Décrire mon projet », « Devis ») et la jauge de bande. `--c-filet` #AAB27A (lichen pâle, 68,6°) pour les filets de l'index. Filet lichen #7C8A2E sous la ligne ouverte et trait sous le numéro actif. Contraste de l'olive encre : 5,8:1 sur papier, 5,2:1 sur pierre. Le blanc sur le bouton est aussi à 5,8:1. Pixels olive (55-85°, saturation > 0,3) hors photos à 1440 : **0,01 % avant, 2,6 % après**. |
| 4 | Cahier et matrice | fait | `directions.json` d03 : `photo_ouverture` vaut photos/annexe-04.webp. J'ai aussi mis à jour la signature (ordre de la bande, 310 px en bureau, olive), la palette (olive encre et filet ajoutés, rôle du lichen) et les deux consignes qui citaient annexe-02 et « lichen réservé au trait ». Fond perçu (clair neutre), accent_hue (69), type de héros (mosaïque) et sujet (réalisation) sont inchangés. `matrice-diversite.py` : **0 FAIL**, 1 WARN. |

## Ce qui n'est pas appliqué tel quel, et pourquoi

- **« Annexe finie »** : `actifs.json` donne annexe-04 en phase `en_cours` (« menuiseries non posées, terre nue »).
  Les cinq photos de l'annexe en brique foncée sont en cours, et aucune ne montre l'annexe terminée. La légende reste
  donc « en cours », selon la charte de véracité. annexe-04 est la vue la plus proche d'une réalisation : un volume
  monté, sans échafaudage ni structure apparente. Le WARN `photo_ouverture` de la matrice existait déjà avec annexe-02,
  et il vise désormais annexe-04. Pour le lever, il faut une photo de l'annexe finie, ou changer de chantier
  d'ouverture, ce qui sort de cette paire.
- Le texte de la ligne (« Gros œuvre en blocs et structure métallique, parement en brique foncée. ») vient des données
  (`realisations[].texte`) et n'est pas réécrit.

## Vérifications

- Le geste fonctionne en mouvement normal et réduit, à 1440 et 390. Un clic sur 07 ouvre la ligne 07 (filet lichen
  sous elle), un clic sur 02 rouvre la 02 dans l'ordre annexe-04, -02, -03, -07, -06. 0 erreur JS, aucun débordement
  horizontal.
- `controle-gabarit` (`qa/controle-revision.json`) : 21 pages, **0 FAIL**, 25 WARN, 174 s. Ce sont les mêmes WARN
  qu'avant la révision : page-pauvre 17, cliche-metier 3, phrases-copiees-accueil 2, meta-description-longueur 1,
  canonical-404 1, image-surdimensionnee 1.
- `apercu.png` est recopié (haut de l'accueil à 1440 × 900 après correction).

Fichiers : `src/data/voix.ts`, `src/components/Chantiers.astro`, `src/styles/tokens.css`, `src/styles/base.css`,
`DESIGN.md`, `ETAT.md`, `apercu.png`, `qa/revision-heros/`, `qa/controle-revision.json`,
`data/portfolio-entreprise-generale-v2/directions.json`, `matrice-diversite.json`.
