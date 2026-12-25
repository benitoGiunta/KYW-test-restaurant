# REVISION-2 · entreprise-generale-v2-d09 (suite de JURY-2, passe p2)

Build : `node scripts/build-site.mjs gabarits/entreprise-generale-v2-d09` OK (21 pages). `qa/controle-revision.json`
(recopié dans `controle.json`) : **0 FAIL**, 20 WARN (page-pauvre 17 : matière absente ; phrases-copiees-accueil 2 ;
cliché 1, fait du dossier). Mesures : scripts Playwright du scratchpad (`mesure.mjs`, `recouvre.mjs`, `shots.mjs`, port 6336),
journaux `.logs/entreprise-generale-v2-d09-r2-*.log`.

## Arbitrage de la signature (corrections 3, 4, 5, 14, 15, 27, 10)
Le verdict demande à la fois « 60° au chargement » (cahier) et « partir ouvert, ouverture complète une fois et en
grand, sobriété ailleurs » (critique). Tenu ainsi : **un seul triptyque `hero`** (premier écran) part à 60° (dos
visibles) et s'ouvre en grand jusqu'à plat au défilement ; **tous les autres partent aux trois quarts (135°)**,
photos lisibles, et finissent à plat en bonus ; fiche et 404 sont posés ouverts ; l'index des réalisations n'a plus de triptyque.

## Corrections
| # | Niv. | Fait | Preuve |
|---|---|---|---|
| 1 | F0 | Fait : trois étapes distinctes (`avantTravaux`, `etape` dans d09.ts). Fiche pierre : « Trois photos : une montre l'état avant travaux et deux sont prises en cours de chantier » ; « État sur les photos : avant travaux, puis en cours de chantier ». | capture fiche-1440 |
| 2 | F0 | Fait : paragraphe `.source` et la variable `sources` retirés d'entreprise.astro. | `grep -c "KBO Public" dist/.../entreprise/index.html` = 0 |
| 3 | F1 | Fait : `premier` = haut de rangée dans le premier écran (plus « rangée entière ») ; tête de l'accueil en deux colonnes à partir de 1024 px et largeur bornée par `(100svh - 21rem) * 3`. | angle au chargement **60°** à 1440x900, 1440x828, 1024x768, 768x1024, 390x844, 360x640 ; bas de rangée 797/900 et 794/828 (avant 984) ; course 60 → 89 → 118 → 157 → 180 à 0/60/120/200/300 px |
| 4 | F1 | Fait pour le premier écran : sous 768 px, vrai triptyque 3D (rangée 2:1, volets, dos, légendes repérées « À gauche / Au centre / À droite »). Les autres triptyques restent des photos pleine largeur (correction 27 du critique). Centre à 70 % non repris : volets de 15 % illisibles. | acc-390-0, acc-390-300 |
| 5 | F2 | Fait : état de départ 60° visible sur image fixe à toutes les largeurs (cf. 3). | mesure.mjs |
| 6, 11 | F2, F0 | Fait : réserve sous la rangée en `cqi` (`margin-bottom` 3,6cqi premier écran, 2,6cqi ailleurs ; perspective `220cqi`, géométrie invariante). La réserve était d'abord en `padding` de la scène, sous les légendes : sans effet. | recouvrement volets/légende max sur 60-165° : -4 à -14 px (aucun) à 1440/1024/768/390, accueil et services construction-neuve, exterieur, interieur (avant +16 à +40) |
| 7 | F2 | Fait : fiche `etat="ouvert"` ; services, fiches et ouvrages en `largeur={1400}` (bornés par la largeur permise des photos, alignés à gauche). | serv-1440, fiche-1440 |
| 8 | F2 | Fait : chapeau factuel (« chaque chantier a sa page, avec toutes ses photos »). | real-1440 |
| 9, 13, 21 | F3, F0, F2 | Fait : plus de mot découpé ; seul le premier écran montre un dos, qui porte l'inclus entier du service (« Pavage et dallage »), corps calculé sur la longueur du texte (`--n`) et du mot le plus long (`--m`). | débord du texte du dos ≤ 1 px à 360-1440 (avant 18 px à 390) |
| 12 | F0 | Vérifié : à 768 en mouvement réduit, photo centrale chargée (`naturalWidth` > 0) et visible ; aucun volet dessus. | acc-768R |
| 16 | F1 | Fait : légende = étape (« Avant travaux », « Chantier en cours », « Ouvrage terminé »), réalisation nommée une fois (sous le triptyque si les trois photos en viennent, sinon « Réalisation, étape ») ; la description reste dans `alt`. Galeries : « Service, étape », sans le nom du projet sur sa propre fiche. | captures |
| 17 | F1 | Fait : la galerie de fiche ne reprend plus les photos du triptyque (« Les n autres photos »). | fiche-1440 |
| 18 | F1 | Fait : index en grille (vignette, titre, type, nombre de photos, texte), filtres gardés. | real-1440 |
| 19 | F2 | Fait : titre, chapeau et scène sur le même bord gauche, scène en pleine largeur de grille. | serv-1440 |
| 20 | F2 | Fait : alternance chaux (ouvrages des services, galerie et données des fiches ; engagements déjà sur chaux). | serv, fiche |
| 22 | F2 | Fait : bouton seulement sur le premier écran, « Voir les 3 photos » / « Refermer les volets ». | acc-1440-* |
| 23 | F2 | Fait : horaires en grille à deux colonnes, même corps, même graisse, même ligne de base (d09.css). | zone-390 |
| 24 | F2 | Partiel : engagements en liste numérotée ; données officielles repliées (`details`). Pas de portrait : aucune photo avec visage au dossier (consigne « aucun visage ») ; déjà demandé (`a-demander-au-client.md`, points 4 et 16). Engagements remplacés par des faits : non, ce sont les textes du client. | ent-1440 |
| 25 | F2 | Non fait : commune, année, durée, demande du client sont `null` (déjà demandés, point 1). Ajout réel : la portée de chaque service lié (« Le service comprend : … ») et le nombre de photos. | — |
| 26 | F2 | Fait : sur téléphone, une seule photo par service à l'accueil (`centreMobile`). Menu inchangé (socle). | acc-390 |
| 28 | F2 | Fait : 404 avec un triptyque ouvert sur trois photos hors accueil. | 404-1440 |
| 29 | F3 | Fait pour la majuscule ; communes : aucune au dossier (demandé, point 7). | zone-390 |
| 30 | F3 | Non fait : « Appeler » dans l'en-tête chevauche le nom à 390 (21 FAIL chevauchement-texte) ; retiré. | contrôle |
| 31 | F3 | Fait (liste, cf. 24). | ent-1440 |

`apercu.png` recopié (haut de l'accueil changé). `dist/` non commité (rôle clôture).
