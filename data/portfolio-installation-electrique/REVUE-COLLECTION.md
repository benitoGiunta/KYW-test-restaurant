# Revue de la collection `installation-electrique` (15 gabarits)

Date : 23/12/2026. Rôle : `agents/portfolio-creation/roles/09-revue-collection.md`. Client de référence : Dyvelec
(Boninne, BCE 0711849544). Entrées : `gabarits/installation-electrique-d01…d15/` (`apercu.png`, `FICHE.md`, dernier
`JURY-*.md`, captures `.shots-installation-electrique-<id>-jury<n>/` de la dernière passe : jury1 pour d01, d04 à d08 ;
jury2 pour d02, d03, d09 à d15), `directions.json`, `fiche-metier.json`, `client/donnees.json`, `client/dossier.md`,
`taxonomie.md`.

Fraîcheur : pour les 15, `home/d-01-hero.png` a le même horodatage que la dernière source et que `dist/index.html`
(captures à jour). En revanche les 15 `apercu.png` sont **antérieurs** à la dernière source (de 5 à 43 min : d02
08:50 contre 09:15, d14 08:41 contre 09:14…) : voir défaut commun 4.

Planches, regardées avant toute lecture (dossier `data/portfolio-installation-electrique/revue-collection/`, script
`planche.py`, contrôle des chiffres `faits.py`) :

| Planche | Contenu |
|---|---|
| `p-heros-desktop.jpg` | 15 `home/d-01-hero.png` (1440 × 900), 5 colonnes, vignettes de 480 px |
| `p-heros-mobile.jpg` | 15 `home/m-01-hero.png` (390 px), 8 colonnes |
| `p-scroll-2.jpg`, `p-scroll-4.jpg` | frames signature et sections suivantes (`d-02-scroll`, `d-04-scroll`) |
| `p-apercus.jpg` | les 15 `apercu.png` (ce que montrera la galerie) |
| `p-d12-titres.jpg`, `p-titres-d09-d15-d10.jpg` | recadrages 1:1 des titres display |

## 1. Ce que montre la galerie

Lecture des vignettes, sans les cahiers :

- **d01** noir presque vide, petit différentiel dessiné à droite, « Plus de courant ? » et numéro en mono rouge-orangé.
- **d02** aplat rouille, capitales étendues sur quatre lignes, tas de photos en bas à droite.
- **d03** pêche, photo de cuisine à gauche, serif italique « 7h00, la cuisine s'allume. », règle horaire en pied.
- **d04** papier, mono, schéma unifilaire du tableau et fiche de circuit.
- **d05** noir, photo de la façade du château d'Annevoie au centre, serif « Poser la lumière », boutons ambre.
- **d06** blanc, « Le prix d'abord. », colonne de tarifs en gros chiffres rouges.
- **d07** noir, capitales condensées blanches et orange, grille de six symptômes, onglet vertical orange.
- **d08** blanc, grotesque « Ce qu'il faut à vos locaux », rack de quatre modules colorés.
- **d09** ardoise, grotesque grasse « Quatre lots, un seul électricien. », quatre objets en rangée.
- **d10** blanc, maison isométrique au trait avec panneaux, curseur du soleil.
- **d11** lin, deux photos partagées (câblage / pièce finie) en haut, serif italique en bas.
- **d12** blanc, rangée de 18 cases noires, « 18 mois » géant, champ de date.
- **d13** photo de parking pleine page, capitales condensées noires « DU TABLEAU À LA BORNE. ».
- **d14** charbon, mono « Votre tableau électrique, ouvert. », grande photo du tableau à droite.
- **d15** trois bandes vert, noir, crème, photo portrait de la chapelle, capitales très larges.

Diversité d'ensemble bonne : 9 valeurs de S, 5 heros sans photo (d02 tas, d04 schéma, d06 tarifs, d07 typo, d12
compteur) et 10 photographiques, 6 fonds clairs, 6 sombres, 3 couleurs pleines (rouille, ardoise, vert). Quatre
rapprochements restent visibles (§ 2).

## 2. Diversité vue (et non déclarée)

| Paire | Ce qui se confond | Qui bouge | Pourquoi lui |
|---|---|---|---|
| **d01 / d07** | Même palette perçue : noir (#0E0F0C / #0A0C0B) et accent rouge-orangé en grand (numéro #E5483A de d01, signal #FF6A3D de d07), même segment dépannage, même parcours V3, même gamme G3, même ton C3. À 320 px, ce sont deux rectangles noirs à accent rouge-orangé ; seule la masse typographique les sépare. | **d01** | Note plus basse (8,2 contre 8,25), design le plus faible de la collection (6,9), hero à 60 % vide. |
| **d01 / d03** | Même photo d'ouverture `strip-led-cuisine` : c'est l'état « allumé » de d01 (`home/d-02-scroll` : crédence blanche, ruban LED sous les meubles hauts) et le premier lieu de la frise de d03 (hero « 7h00 »). `directions.json` donne ce même fichier aux deux. | **d01** | Pour d03, la cuisine à 7h00 porte le concept (frise du matin à la nuit, 8,6) ; pour d01, n'importe quelle pièce rallumée convient. |
| **d09 / d14** | Même photo `tableau-electrique` : `lot-tableau.webp` de d09 en est un recadrage (REVISION-1 de d09, n° 3), d14 la montre en grand. En mobile, même lecture : fond sombre (#3D4448 / #141617), titre en haut, photo du même tableau dessous. | **d09** | La signature de d14 (notice à zones relevées sur la photo) exige cette photo nette, et d14 est la meilleure note (8,7). |
| **d03 / d11** (mobile) | Fond clair chaud (#F6DCC6 / #EDE7DA), mot-symbole « Dyvelec » en serif, titre serif italique sur deux lignes, puis photo sous le titre. Les vignettes mobiles sont presque superposables ; en bureau, la paire est distincte (photo partagée pleine largeur pour d11). | **d11** | Note plus basse (8,2 contre 8,6) ; la correction tient au seul ordre du hero mobile. |

À surveiller, sans correction : quatre heros noirs à accent chaud (d01 rouge-orangé, d05 ambre #E8B65C, d07 orange,
d14 laiton #C9A15A) ; la correction de d01 les ramène à trois, d'imageries toutes différentes (château, typographie,
tableau). d05 et d15 montrent deux chantiers distincts (cour du château contre chapelle) : pas de doublon de photo.

## 3. Niveau homogène

Estimations des derniers jurys (note stricte + 1,1, toutes auto-notées, marquées self : pas d'outil Agent dans les
sessions). Tous `ACCEPTE`, 0 F0, 0 F1.

| Rang | Gabarit | Estimation | Design | Usabilité | Créativité | Contenu | Animations (dév.) | Étalon | Passes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | d14 Tableau ouvert | 8,7 | 7,3 | 7,8 | 7,8 | 7,6 | 7 | proche | 2 |
| 2 | d03 Journée allumée | 8,6 | 7,4 | 7,8 | 7,4 | 7,4 | 6,5 | proche | 2 |
| 3 | d02 Tas de chantiers | 8,5 | 7,4 | 7,5 | 7,3 | 7,0 | 7 | proche | 2 |
| 3 | d04 Schéma unifilaire | 8,5 | 7,3 | 7,5 | 7,6 | 6,9 | 7 | proche | 1 |
| 3 | d09 Rénovation par lots | 8,5 | 7,4 | 7,6 | 7,0 | 7,2 | 6,5 | proche | 2 |
| 3 | d12 Dix-huit mois | 8,5 | 7,4 | 7,4 | 7,3 | 7,3 | **5** | proche | 2 |
| 7 | d13 Câble à la borne | 8,4 | 7,2 | 7,4 | 7,2 | 7,3 | 7,5 | proche | 2 |
| 7 | d15 Vantaux ouverts | 8,4 | 7,3 | 7,6 | 6,9 | 7,2 | 6,5 | proche | 2 |
| 9 | d10 Trajet du kilowatt | 8,35 | 7,0 | 7,5 | 7,5 | 7,0 | 6,5 | proche | 2 |
| 10 | d07 Quel symptôme ? | 8,25 | 7,0 | 7,5 | 7,0 | 7,0 | 6,5 | proche | 1 |
| 11 | d01 Différentiel relevé | 8,2 | **6,9** | 7,2 | 7,6 | 7,0 | 6,5 | proche | 1 |
| 11 | d11 Caché, montré | 8,2 | 7,0 | 7,3 | 7,0 | 7,0 | 7 | proche | 2 |
| 13 | d08 Rack de besoins | 8,1 | 7,1 | 7,0 | 7,0 | 6,7 | 7 | proche | 1 |
| 14 | d06 Tarif affiché | 8,04 | 6,8 | 7,4 | 6,6 | 6,8 | 6,5 | proche | 1 |
| 15 | d05 Ligne de lumière | 8,02 | 7,0 | 6,8 | 7,0 | 6,8 | 7 | proche | 1 |

Médiane 8,4 ; seuil « plus d'un point sous la médiane » 7,4 : **aucun gabarit**. Aucun `en_dessous` de son étalon,
mais aucun `egal` non plus. Écart total 0,7 point : niveau homogène sur le papier. Le trio du bas (d05, d06, d08) passe
le seuil à moins de 0,1 point ; leurs F2 de jury restent ouverts (non visés ici, voir § 8). Lecture étalon refaite sur la
planche : rien ne contredit les `proche`.

Défaut vu sur la planche et relevé par aucun jury : **d12**, titres display illisibles par endroits (§ 7).

## 4. Couverture

| Segment (fiche) | Gabarits réussis (directions) | Verdict |
|---|---|---|
| depannage (G3) | d01, d02, d06, d07, d14 | tenu (5) |
| renovation-conformite | d01, d02, d03, d04, d06, d09, d12, d14 | tenu (8) |
| neuf-extension | d04, d09, d11, d15 | tenu (4) |
| energie | d03, d10, d13 | tenu (3) |
| domotique-premium (G1) | d03, d05, d11, d15 | tenu (4) |
| securite-reseaux | d02, d07, d08 | tenu (3) |
| tertiaire-pme | d02, d05, d08, d13 | tenu (4) |

Gammes : G1 d05, d11, d15 ; G2 neuf gabarits ; G3 d01, d06, d07. Parcours essentiels en principal : V2 dix gabarits ;
**V3 deux exactement (d01, d07)** ; V5 trois (d05, d11, d15). Tout est couvert par au moins deux gabarits à 8 ou plus.
Point fragile : V3 ne tient qu'à d01 et d07 ; la correction de d01 doit garder le numéro cliquable dans le premier écran.

## 5. Honnêteté (échantillon de 3 gabarits : d06, d07, d13 ; d05 en plus pour les chiffres)

Mentions sur les 15 gabarits, toutes pages de `dist/` (11 à 25 pages chacun) : 0 page sans
`<meta name="robots" content="noindex…">`, 0 sans « Maquette KYW, certaines données sont illustratives », 0 sans
`kyw-signature` (un seul logo sur chaque accueil).

| Gabarit | Constat | Verdict |
|---|---|---|
| d06 | Chiffres de l'accueil tous présents dans `donnees.json` (55, 75, 150 € HTVA, 7h00–18h00) ; « devis gratuit et détaillé » et « approche 100 % personnalisée » sourcés ; « Certifications : à confirmer » marqué `illustratif`. | conforme |
| d07 | Seuls nombres absents des données : le 112 (numéro d'urgence européen, dans une consigne) et l'adresse (présente en `rue` + `cp`). Les six fiches symptômes portent « Consignes d'exemple, à valider par l'électricien » ; certifications « à confirmer (illustratif) ». | conforme |
| d13 | 0 nombre absent des données ; délestage, badge RFID, facturation, copropriété sourcés ; cinq « schéma illustratif » et « Agréments et certifications : à confirmer (organisme et numéro non communiqués) ». | conforme |
| d05 | 0 nombre absent des données. | conforme |

Autres faits vérifiés au passage : « depuis 2018 » (d15) = `fondee: 2018` ; garantie 5 ans / 2 ans et avis d'Elisabeth D.
(d14) présents dans `donnees.json`.

## 6. Galerie

**Absente.** `installation-electrique` ne figure pas dans `CATEGORIES` de `scripts/portfolio.mjs` (seulement
`entreprise-generale` et `avocats`) ; `dist/portfolio/index.html` et `cdm.json` ne citent pas la collection, et
`dist/portfolio/installation-electrique/` n'existe pas. Les 15 `dist/gabarits/installation-electrique-d*` sont en place.
Le script rend déjà pitch, segments et parcours à partir de `directions.json` (15 pitchs non vides) : il suffit de
déclarer la catégorie. À faire en clôture : ajouter l'entrée, régénérer les 15 `apercu.png` (défaut commun 4), puis
`pnpm index` et vérifier 15 cartes dans `dist/portfolio/installation-electrique/index.html`.

## 7. Corrections par gabarit visé (4 sur 15)

### installation-electrique-d01 Différentiel relevé (8,2 ; G3, V3 : l'un des deux V3)
- **F2 · design** — Hero au repos (`home/d-01-hero`, `m-01-hero`) : le différentiel occupe environ un quart de la
  largeur, le reste est un noir vide ; en vignette, d01 est un aplat noir. Agrandir la scène (au moins 60 % de la
  hauteur du hero en bureau, 45 % en mobile) et laisser deviner la pièce éteinte derrière (photo à 10–15 % de
  luminance), pour que la vignette montre un objet et un lieu.
- **F2 · design** — Palette perçue identique à d07 (noir + rouge-orangé, même segment, même parcours) : réserver le
  témoin #E5483A au voyant du levier (2 % de la surface au plus) et passer le numéro en encre claire #F4F0E6.
  Vérifier sur une planche des heros qu'à 320 px d01 et d07 ne partagent plus le couple noir et rouge-orangé.
- **F2 · creativite** — État allumé (`home/d-02-scroll`, `d-92-back`) : remplacer `strip-led-cuisine` (ouverture de
  d03) par une photo qu'aucun gabarit n'ouvre : `eclairage-cuisine.jpg` (4608 × 3456) ou `eclairage-miroir.jpg`,
  recadrée nette (JURY-1, n° 2, trouvait déjà la photo actuelle molle). Mettre `photo_ouverture` de d01 à jour dans
  `directions.json`.
- Contrainte : garder le numéro cliquable dans le premier écran (V3 n'a que d01 et d07).

### installation-electrique-d09 Rénovation par lots (8,5 ; G2, V2)
- **F2 · design** — Lot 01 Tableau (`home/d-01-hero`, `m-01-hero`) : `lot-tableau.webp` est recadré dans
  `tableau-electrique`, la photo-signature de d14. Le refaire à partir de `tableau-domotique.jpg` cadré sur le coffret
  entier (d11 n'en montre qu'un gros plan de câbles verts, en demi-écran sur fond lin : pas de confusion possible à
  320 px), mettre à jour les dimensions dans `site.ts`.
- **F2 · design** — Mobile (`m-01-hero`) : sous le titre, montrer les quatre objets en rangée comme en bureau, au lieu
  du tableau en grand coupé par le bord avec l'applique. La vignette doit se lire « quatre lots », pas « un tableau
  sur fond sombre » (lecture actuelle de d14).
- **F3 · design** — Titre « Quatre lots, un seul électricien. » à -0,04 / -0,05 em : espaces de mots serrés
  (`p-titres-d09-d15-d10.jpg`) ; remonter à -0,02 em ou ajouter `word-spacing: 0.1em`.

### installation-electrique-d11 Caché, montré (8,2 ; G1, V5)
- **F2 · design** — Hero mobile (`home/m-01-hero`) : ouvrir sur la paire Caché / Montré avec sa poignée (la
  signature), pleine largeur, sur au moins la moitié du premier écran, et placer le titre serif dessous ou sur la
  couture. Aujourd'hui, titre serif italique puis chapeau puis photo : même lecture que d03 (fond clair chaud, serif
  deux lignes, photo dessous). Bureau inchangé. Contrôle : planche des 15 heros mobiles.

### installation-electrique-d12 Dix-huit mois (8,5 ; G2, V2)
- **F2 · design** — Titres display (`h1` « PV négatif après un achat ? », `h2` « Trois étapes jusqu'à la visite
  favorable », « Ce que Dyvelec installe aussi », « La visite favorable ») : le `letter-spacing: -.03em` sur cette
  grotesque large avale les espaces de mots (« aprèsunachat ? », « jusqu'àla », `p-d12-titres.jpg`), jusque dans la
  vignette du hero. Ajouter `word-spacing: 0.12em` sur h1 et h2 (ou remonter l'interlettrage à -0,01 em), puis
  vérifier à 390 et 1440 que le titre et le compteur « 18 mois » tiennent (réduction par mesure déjà en place).
- **F3 · creativite** — Animations notées 5 au JURY-2 (pas de transition entre pages, survols en couleur seule) :
  JURY-2 n° 2 (survol des boutons principaux) et n° 5 (transition par recomposition des cases de l'en-tête) restent
  ouverts.

## 8. Gabarits non visés (pour mémoire)

- d05 (8,02), d06 (8,04), d08 (8,1) : au seuil, mais ni sous la médiane de plus d'un point, ni dans une paire. Leurs F2
  de JURY-1 (usabilité 6,8 de d05, créativité 6,6 de d06, contenu 6,7 de d08) sont la réserve d'une passe facultative.
- d02, d04, d10, d13, d14, d15 : distincts et au niveau. d03 et d07 gardent leur hero, c'est leur paire qui bouge.

## 9. Défauts communs (socle ou méthode en cause)

1. **Photos d'ouverture en double données par `directions.json`** (d01 / d03, d09 / d14), malgré la leçon du 22/12
   (« fixer une photo_ouverture distincte par direction »). Le client a 17 photos pour 10 directions photographiques :
   des ouvertures toutes distinctes étaient possibles. **Méthode** : le contrôle de l'agent directions s'arrête à
   « ≤ 2 par photo » et ne suit ni les états révélés (état allumé de d01) ni les fichiers dérivés (`lot-tableau.webp`).
   Il doit exiger des photos distinctes quand il y a assez de photos et remonter chaque dérivé à sa source.
2. **Survols faibles et transitions absentes** : la note Animations est de 6,5 ou moins sur 8 gabarits (d01, d03,
   d06, d07, d09, d10, d15, et d12 à 5). Survol en couleur seule sur les boutons pleins : c'est probablement le bouton
   de `_socle-installation-electrique`, à vérifier ; si oui, une correction au socle (remplissage ou déplacement de
   la flèche) remonte tous ces gabarits.
3. **Interlettrage négatif des grotesques display** (d12 à -0,03 em, d09 à -0,04 / -0,05 em) qui avale les espaces
   de mots ; aucun jury ne l'a relevé, il ne se voit qu'en recadrage 1:1. Règle à ajouter au gabarit : au-delà de 48 px,
   pas moins de -0,02 em sur une police large, ou `word-spacing` compensatoire.
4. **Aperçus périmés** : les 15 `apercu.png` sont antérieurs à la dernière source (5 à 43 min). Les écarts sont faibles
   aujourd'hui (`p-apercus.jpg` contre `p-heros-desktop.jpg` : texte de d03, cadrage de d11), mais les révisions de
   cette revue les rendront faux. La clôture les régénère tous (Playwright, environ 6 s d'attente) avant `pnpm index`.
5. **Galerie non déclarée** (§ 6) : troisième collection de suite où il faut ajouter la catégorie dans `CATEGORIES` à
   la main. Méthode : la lire dans `data/portfolio-*/directions.json` plutôt que dans une table du script.
6. **Notes non départageantes** : 15 auto-notations, + 1,1 partout, 15 `proche`, 0 `egal`, 0,7 point d'écart. La
   revue ne peut pas classer finement le niveau ; seuls les défauts visibles sur planche (§ 2, d12) font la
   différence.
7. Sans défaut : les forfaits 55 / 55 / 75 / 150 € et les trois étapes RGIE reviennent sur une dizaine de gabarits ;
   c'est la donnée du client, pas une répétition de conception.

## Verdict : `A_REVISER`

Quatre gabarits visés (d01, d09, d11, d12), corrections F2 seulement, aucune F0 ni F1. Couverture, niveau et
honnêteté tenus. Après révision : rejouer la planche entière des heros bureau et mobile, pas seulement les paires
signalées (une paire corrigée peut en créer une autre). Ensuite, la clôture régénère les aperçus, déclare la catégorie
et lance `pnpm index`.

## Contrôle final (23/12/2026)

`apercu.png` de d01, d09, d11 et d12 recapturés depuis `dist/` (port 4590, `capture-site.mjs` via `q.sh`, 0 erreur
console, journaux `.logs/cf-d*.log`). Planches des 15 heros : `revue-collection/p-final-heros-desktop.jpg` (les
`apercu.png`) et `p-final-heros-mobile.jpg` (captures neuves pour les 4 révisés, `m-01-hero` de la dernière passe
pour les 11 autres). Jugement sur planche par la même session, sans second critique.

### Vérifié

| Point | Résultat | Preuve |
|---|---|---|
| d01 / d07 (noir + rouge-orangé) | **résolu** | Planches : d01 noir et crème autour du différentiel, numéro en crème, voyant seul rouge ; d07 garde noir et orange. |
| d01 / d03 (même photo) | **résolu** | `directions.json` : d01 `eclairage-cuisine.jpg`, d03 `strip-led-cuisine.jpg` ; état allumé de d01 sur la niche inox (`.shots-installation-electrique-d01-final/home/d-02-scroll.png`). |
| d09 / d14 (même tableau) | **résolu** | Planches bureau et mobile : d09 montre quatre objets en rangée, d14 le tableau en grand ; sources distinctes (`tableau-domotique` / `tableau-electrique`). |
| d03 / d11 (mobile) | **résolu** | Planche mobile : d11 ouvre sur la paire Caché / Montré et sa poignée, titre dessous ; d03 ouvre sur la frise horaire et le titre. |
| d12, espaces des titres | **résolu** | Recadrage 1:1 à 1440 : « un achat ? » et « Trois étapes jusqu'à la visite favorable » lisibles ; « 18 mois » tient à 1440 et 390. |
| d09, espaces du titre | **résolu** | Recadrage 1:1 : « Quatre lots, un seul électricien. » |
| Planche entière | **aucune paire nouvelle trop proche** | 15 heros distincts en bureau et en mobile. |

### Restant

- Galerie non déclarée (§ 6) : `installation-electrique` absente de `scripts/portfolio.mjs` et de `dist/portfolio/`.
- `apercu.png` des 11 gabarits non révisés : toujours antérieurs à leur dernière source (défaut commun 4), à régénérer
  par la clôture avant `pnpm index`.
- d09 lot 01 et la moitié « Caché » de d11 viennent du même fichier `tableau-domotique.jpg` (vignette contre
  demi-écran) : admis par le § 7, pas de confusion sur les planches.
- F3, d01 état allumé : un film de protection blanc reste visible en bas à droite de la niche.
- F3, d01 : `public/og.jpg` montre encore l'ancienne photo (signalé par sa révision, non recontrôlé ici).
- F3, `directions.json` : les notes de d03 (« deuxième ouverture avec d01 ») et de d14 (« d09 la détoure ») sont
  périmées.
- Défaut commun 2 (survols au socle) et F2 de jury de d05, d06, d08 (§ 8) : ouverts, hors des quatre révisions.

**Conclusion :** les quatre paires ou défauts visés sont corrigés ; la collection peut passer à la clôture.
