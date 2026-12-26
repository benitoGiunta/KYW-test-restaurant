# Révision finale 2 · entreprise-generale-v3-d02 « Cadres emboîtés » (jury final p2, A_REVISER 6,5 — 26/12/2026)

Verdict recopié dans `JURY-final2.md` (numéros ci-dessous = ordre du verdict).

## Arbitrages
- **#2 (F1, signature disparue) contre #12 (F1, « remplacer l'emboîtement par une composition à parts lisibles »)** :
  les deux tenues ensemble. Chaque cadre redevient la tête de sa famille de services (concept du cahier : « ils
  deviennent les têtes des trois colonnes ») ; au repos les trois cadres se chevauchent (chaque photo visible aux deux
  tiers, 422×336 px chacune à 1440, plus de cadre de 147 px) ; au défilement (0 → 45 svh, CSS `animation-timeline:
  scroll()`, sans épinglage : R3/R4, la p1 avait refusé la scène épinglée) ils s'écartent jusqu'au-dessus de leur
  famille. Mouvement réduit : directement écartés. L'animation sert la lecture : elle découvre chaque photo entière au
  moment où l'on arrive sur sa famille.
- **Photo principale (#12, R10)** : `annexe-05` (annexe bardée de bois, `fini`, Construire) ; grange `transformation-02`
  (Rénover) ; abords `exterieur-05` (Aménager, nette, prévue au cahier : lève aussi #11, `terrasse-01` est `floue`).
  Le chantier garage et piscine ne reste qu'à la séquence (#29). Écart au cahier (`photo_ouverture: garage-piscine-05`) :
  F1 du verdict d'abord ; cahier non modifié ici (la planche des héros et la matrice relèvent de la session mère).
- **Formulaire (#14)** : aucun serveur d'envoi (garantie du socle Formulaire : brouillon mailto). Forme de repli prise
  au verdict : « Ouvrir l'e-mail », « Copier ma demande » et « Appeler » sur la même rangée, titre « Votre demande est
  prête : envoyez-la, copiez-la ou appelez » (prop `titreSucces`, script de page, socle intact).
- **#23 commune, année, durée** : `null` au dossier, rien inventé ; déjà demandés (`a-demander-au-client.md`, point 1).

## Corrections
| # | Niv. | Fait | Preuve |
|---|---|---|---|
| 1 | F0 | **Fait.** « devient un bâtiment habité » retiré ; contexte repris de la donnée (« isolation de la façade et pignon vitré »). | `grep habité src` : 0 |
| 2 | F1 | **Fait** (voir arbitrage) : cadres = têtes de famille, écartement au défilement. | x des cadres à 1440 : 48/365/683 au repos → 48/509/970 à 50 % d'écran ; réduit : 48/509/970 |
| 3 | F2 | **Fait.** « ordre convenu avec vous », « pensées d'un seul tenant », « Le volume se monte le plus souvent… » retirés. | grep : 0 |
| 4 | F2 | **Fait.** Légendes de séquence (accueil et fiche) réécrites en ce que le visiteur gagne (évacuations avant coulée…), plus de bétonnière. | grep bétonnière src/pages, chantiers.ts : 0 |
| 5 | F2 | **Fait.** Trois cadres égaux : 422×336 (1440), 407×228 (1366), 170×128 (390, une photo par famille à côté de son groupe). | mesure Playwright |
| 6, 15 | F2/F1 | **Fait.** h1 en 3 lignes (corps 3 rem, colonne 7/12, suite à droite ≥ 1200). Six titres de services au premier écran : bas du dernier à 832/900 (1440), 752/768 (1366). | mesure |
| 27 | F1 | **Fait** par #6/#15 : les six services lisibles sans défilement à 1440×900 et 1366×768. | idem |
| 7, 17 | F2 | **Fait.** Cause : la photo en flux masquée gardait sa colonne dans l'étape (texte à ~350 px du trait) ; une colonne en mouvement (Sequence.astro), photo 42 rem, texte 30 rem rapproché, étapes inactives à 42 %. Vaut aussi pour la fiche garage et piscine. | capture seq-n |
| 18 | F2 | **Fait.** Mouvement réduit : grandes paires photo (1,3 fr, ≤ 672 px) et texte sur toute la largeur. | capture seq-r |
| 8 | F2 | **Fait.** « Réalisations proches » toujours à 3 cartes (même service, puis même famille, puis les autres). | [slug].astro |
| 26 | F3 | **Fait.** « Des chantiers voisins » → « Réalisations proches ». | |
| 13 | F1 | **Fait (photo retirée).** `renovation-05` a `largeur_max` 200 (309×550 source) : ne peut pas prendre le gabarit du palier. Cadre vide décoratif des galeries à une photo retiré aussi. | chantiers.ts |
| 14 | F1 | **Fait** (forme de repli, voir arbitrage). | contact.astro |
| 12, 29 | F1/F2 | **Fait** (voir arbitrage). | apercu.png |
| 16 | F2 | **Fait.** `.cadre-aplat` et cadres du contact : filet 1 px + repère de famille 6 px en tête (plus de bord de 14 px). | base.css, contact.astro |
| 19 | F2 | **Fait.** Filtres calculés sur tous les services des photos (comme les pages service) : « Toiture, isolation et façade » ajouté, carte en `data-service~=`. | realisations/index.astro |
| 20, 10 | F2/F3 | **Non refait** : la rangée souple (révision 2) n'a pas été retouchée faute de réponses ; à reprendre en grille régulière (« Tous » pleine largeur + 2/3 colonnes). | — |
| 21 | F2 | **Fait.** Photo de tête alignée à gauche sur sa colonne (`justify-self: start`). | [slug].astro |
| 22 | F2 | **Fait.** 404 : photo de chantier dans le cadre, h1 « Page introuvable ». | 404.astro |
| 23 | F2 | **Partiel.** Présentation d'Eric Depasse sur l'accueil (sous la séquence, rôle tel quel au dossier). Commune/année/durée : null, non inventés. annexe-bois-terrasse : 211 mots (WARN, les deux affirmations retirées en #3 en portaient). | |
| 24 | F3 | **Fait.** Contour simple 1 px (plus d'ombre intérieure doublée). | index.astro |
| 25 | F3 | **Fait.** Cadre d'aplat autour de la grille filtrée retiré. | |
| 28 | F1 | **Fait en partie** : cadres épais retirés, héros recomposé, séquence resserrée, 404 sans vide. Le relief reste celui du système (blanc / sable / encre). | |
| 9 | F3 | **Partiel** : `sizes` des trois cadres refaits (30vw) ; les autres agrandissements non repris. | |
| 11 | F3 | **Fait** (exterieur-05). | |

## Fin
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit` sur 20 pages : **0 FAIL, 2 WARN** (cliche-metier justifié ;
  page-pauvre annexe-bois-terrasse 211/250) → `qa/controle-revision.json`. `apercu.png` remplacé. Serveur 6362 arrêté.
- Reste pour une passe suivante : #20/#10 (grille des filtres), #9 (autres agrandissements), relance de la planche des
  héros et de la matrice (photo d'ouverture changée : `annexe-05`).
