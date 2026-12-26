# Révision final3 · entreprise-generale-v3-d10 (26/12/2026)

Verdict calculé recopié dans `JURY-final3.md` (A_REVISER, note stricte 6,85). Rebuild par `scripts/build-site.mjs`, élagage,
`controle-gabarit` (`qa/controle-revision.json`) : voir la dernière ligne. Mesures avant/après : script Playwright maison
(`.logs/entreprise-generale-v3-d10-mesure1.log` puis `-mesure2.log`) : services visibles au premier écran, photo du seuil,
bascule (repos, Dehors, Dedans, second clic), facteur d'agrandissement des images (affiché / fichier servi, > 1,4) sur 10 pages
à 1440, 1024 et 390, cadres des cartes de la page Rénovation ; planche repos / Dehors / Dedans à 1440, 1024, 768, 390 lue.

## Arbitrages
- **Envoi réel du formulaire (F1 usabilité, n° 11)** : NON APPLIQUÉ. Le formulaire est une garantie du socle (brouillon d'e-mail,
  « rien ne part avant cet envoi ») et la maquette est statique, sans serveur ; brancher un service d'envoi ferait partir de
  vraies demandes vers l'adresse réelle de l'entreprise depuis une maquette aux données illustratives. Le branchement se fait
  au lancement du site client (adresse de réception à demander, ajouté à `client/a-demander-au-client.md`). Amendement proposé
  au rôle du jury.
- **Repos neutre contre « Dehors actif par défaut » (n° 1, n° 13 de final2)** : le critique laisse le choix ; le repos neutre
  (façade à baie cintrée, aucun côté pressé) répond à la fois au F1 photo (n° 9) et au F2 signature (n° 1) : chaque côté est
  maintenant une vue distincte du repos, et l'allée du cahier (terrasse-05) revient sur Dehors.
- **Titres de colonnes (n° 13) contre « Dehors/Dedans écrits une fois » (F1 R2 de la revue de collection)** : à partir de 1200 px
  les deux boutons de la bascule SONT les titres des colonnes (une seule mention, plein mousse sur le côté choisi, filet mousse
  en tête de sa liste, l'autre en brun pierre).
- **Avant/après de la grange à l'accueil (n° 16)** : NON APPLIQUÉ. Le cahier (DESIGN.md : « aucun avant/après » au seuil) et R3
  (signature majeure une fois : la bascule) l'interdisent ; la paire n'a pas d'après `fini` (transformation-03 `en_cours`). Le
  bâtiment en pierre est désormais présent à l'accueil avec ses deux services (Toiture ; Rénovation).
- **Photo du seuil verticale (n° 4)** : arbitrage maintenu (revue de collection) ; sous 1200 px la photo passe en pleine largeur
  au-dessus des services, comme le demande le n° 12 (F2 l'emporte sur F3).
- **Pages chantier pauvres, voix de l'entreprise (n° 18, 19)** : `contrainte`, `surface_m2`, `duree_mois`, délais, permis et prix
  sont `null` ; rien n'est inventé (déjà au fichier à demander au client).

## Corrections
| # | Niveau | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 9 | F1 design | Légende « baie cintrée » sur une porte de chantier | FAIT | repos = neuf-01 (façade, arche et menuiseries visibles), légende « Maison neuve en brique à grande baie cintrée » vers la fiche ; `image` de l'accueil = neuf-01. Planche 1440/1024/768 : l'arche est dans le cadre |
| 10 | F1 contenu | Un chantier change de service selon la page | FAIT | `RangeeRealisations`, registre et en-tête de fiche affichent `servicesDe(r)` joint par « · » (prop `service` retirée) : bâtiment en pierre = « Toiture, isolation et façade · Rénovation et transformations » partout ; combles = « Aménagements intérieurs · Rénovation… » |
| 11 | F1 usabilité | Envoi réel | NON FAIT | voir Arbitrages |
| 1 | F2 design | Dehors = repos | FAIT | `data-cote=""` au chargement, aucun bouton pressé ; Dehors = allée terrasse-05, Dedans = salle de bain ; second clic = retour au repos (mesuré : « second clic dedans → repos » à 1440, 1024, 390) |
| 13 | F2 design | Colonnes muettes, non titrées | FAIT | ≥ 1200 px : boutons Dehors / Dedans en tête des colonnes (Instrument Serif 1,75rem), côté choisi plein mousse + filet 2 px, l'autre en brun pierre |
| 2 | F2 design | Photos agrandies | FAIT (en grande partie) | cadre 4:3 pour les photos paysage des têtes (`data-format` posé par `Photo.astro`), `sizes` de la galerie et de /services/ recalés, cartes sans plafond hétérogène. 1440 : annexe-05 ×1,84 → < 1,4 ; combles ×1,79/×1,86 → < 1,4 ; garage-piscine-08 ×1,91 → < 1,4. 1024 : ×2,21-2,29 → < 1,4. Restent ≤ ×1,6 : cartes « Du même service » (annexe-02, neuf-01, sanitaire-08 ×1,46-1,61), séquence garage ×1,46 à 1024, renovation-03 (fichier source de 800 px, borné à 600) |
| 3, 17 | F2 design | Cartes Rénovation désalignées | FAIT | piste `repeat(auto-fill, minmax(18rem, 26rem))`, image 4:3 `cover` pour toutes les cartes : 416×312 et 416×312 à la même hauteur (y 1479) |
| 12 | F2 design | Accueil à 1024 : bande verticale, boutons à côté | FAIT | 640-1199 px : bascule et photo de même largeur (704 px), photo pleine au-dessus, services en deux colonnes ; chapeau puis boutons empilés sous 1200 px |
| 14 | F2 design | Index des services : vignettes étroites, listes pauvres | FAIT | grande photo 4:3 (743×557 à 1440), filets retirés, colonnes 5fr/7fr ; mêmes travaux que les pages service (`INCLUS` déplacé dans `data/pages.ts`, partagé) |
| 15 | F2 contenu | 5 chantiers dehors sur 6 | FAIT | garage-et-piscine remplacé par combles-amenages : 4 dehors, 2 dedans, rénovation présente deux fois |
| 16 | F2 créativité | Avant/après à l'accueil | NON FAIT | voir Arbitrages |
| 18 | F2 contenu | Fiches pauvres | NON FAIT | données null (voir Arbitrages) ; galerie à une photo en format naturel (plus de recadrage) |
| 19 | F2 contenu | Chapeaux et questions génériques | NON FAIT | chapeaux = `resume` du client ; délais, permis, prix absents des données |
| 20 | F2 design | Séquence garage : vides | NON FAIT | faute de budget de réponses ; étapes à 42svh (règle ~45 vh) |
| 6 | F3 design | Colonne Dedans à moitié vide | PARTIEL | sous 1200 px les deux listes sont côte à côte sous la photo ; au bureau inchangé (2 services) |
| 7 | F3 contenu | Filtre Rénovation et étiquettes | FAIT | voir n° 10 |
| 8 | F3 contenu | « gros œuvre terminé » (annexe-02) | FAIT | `Photo.astro` : « gros œuvre monté » dans l'alt |
| 24 | F3 design | 768 : photo plus étroite que la bascule | FAIT | 704 px et x = 32 pour les deux |
| 25 | F3 technique | transformation-03 surdimensionnée | NON FAIT | WARN image-surdimensionnee toujours présent (1312 px pour 500, ×2,6) |
| 5, 21, 22, 23 | F3 | 390 (2/6), menu mobile, compteur doublé, « Les travaux du service » | NON FAIT | hors budget (F3) ; 1024 : 4/6 au premier écran (6/6 avant, prix de la photo pleine largeur demandée au n° 12), 768 : 6/6 |

`apercu.png` recopié (1440×900, repos neutre).

**Contrôle final** : `controle-gabarit` 20 pages, **0 FAIL**, 15 WARN (page-pauvre 11 au lieu de 12, phrases-copiees-accueil 2 nouveaux, image-surdimensionnee 1, cliche-metier 1), 144 s.
