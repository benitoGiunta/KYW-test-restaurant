# Révision 2 · consultants-gestion-d09 (verdict jury p2 : A_REVISER, 6,85)

Preuves : `/tmp/claude-0/s/467410499116/scratchpad/consultants-gestion-r2-d09/` (`pivot.mjs` : quad du mot transformé
(DOMMatrix, 41 × 7 points) contre les boîtes du texte visible, à 0/10/25/40/50/60/75/90/100 % de la course, à 1440×900,
1280×720, 1024×768, 768×1024, 390×844 et 360×740 ; `planche-pivot.png`, `planche-vues.png` ; `mesure.mjs`, `ens.mjs`),
`qa/controle-revision.json`.

## F1
| Correction | Fait | Preuve |
|---|---|---|
| F1 design : G de « CLOSING » coupé à 1024, touche le bord à 1440 et 390 | Fait : la cible ne prend plus `max(taille CSS, ajustée)` (la taille CSS comptait la marge dans la largeur) ; elle est ajustée à 97 % de la colonne de contenu, bornée par la hauteur libre ; CSS en `100cqi − col-nom − 2 marges`. Aligné sur le titre (x du mot = x du h2). | fin de course, bord droit du mot / largeur : 1373/1440, 1219/1280, 973/1024, 724/768, 364/390, 336/360 (marge droite ≥ marge gauche) ; x mot = x h2 : 352, 314, 253, 67, 61, 60 |
| F1 usabilité : écran noir avec le seul mot sur la moitié de la course | Fait : titre, phrase et boutons présents dès le début (fondu sur les 10 premiers % seulement) ; le mot part de la marge, tourne et grandit au-dessus d'eux ; course raccourcie (170 svh au lieu de 200, 135 au lieu de 150 en mobile) ; en mobile, l'échelle monte dès le départ (240 px de large à 25 % à 390). Le pivot est calculé à chaque image sous deux bornes (pied au-dessus du titre dès qu'il passe sur la colonne, haut sous l'en-tête). | `pivot.mjs` : 0 point du mot sur un texte visible aux 54 positions mesurées ; haut du mot toujours sous l'en-tête ; opacité du h2 = 1 dès 10 % ; scrollWidth = largeur ; 0 erreur JS |

## F2
| Correction | Fait | Preuve / pourquoi |
|---|---|---|
| Design : nom de 35 px en marge à 390/768 | Fait : sous 900 px, enseigne horizontale « CLOSING » en tête du héros (dans le h1, `aria-hidden`), à la largeur de la colonne ; la marge verticale reste | 80 → 101 px à 390 (métier 39 px), glyphes 61-344/390, 67-680/768 (`ens.mjs`) ; capture v-acc-390 |
| Contenu : manière de faire du cabinet (cession) | Fait : « approchés avec discrétion », « un par un », « calendrier reste le vôtre » remplacés par la matière du déroulé (recherche d'acquéreurs… conventions) et une phrase générique | grep dist cession : 0 (seul le titre générique « La discrétion » reste) |
| Créativité : onglet simple étiquette | Fait : l'onglet devient un dossier sur chaque page : numéro d'étape « 01/05 » (chapitre traversé) en pied de colle et jauge d'avancement de la page sur son bord ; retirés pendant le pivot | captures v-exp-1440, v-cas-1440, v-cab-390 (02/03, 01/02, 03/04) |
| Contenu : cas en communiqué, Fidusud par « Fort de plus de dix années » | Fait : `src/data/cas.ts`, neuf cas réécrits en Situation / Intervention / Issue et une ligne de fait (cédant, repreneur), tirés des seuls champs du dossier ; index, accueil et fiches les reprennent | grep dist « Fort de plus » : 0 ; capture v-cas-1440 |
| Usabilité : portraits un par rangée à 360/390 | Fait : deux colonnes sous 600 px | /cabinet à 390 : deux portraits au même y (2455/2455), 148 px de large ; hauteur 6893 px |
| Design : « CONSEIL FINANCIER STRATÉGIQUE » sur trois lignes à 1440 | Fait : les lignes passent titre puis texte à toutes les largeurs (texte ≤ 62 ch) | 1 ligne à 1440 (2 à 390) ; capture v-exp-1440 |
| Design : marches en L entre marge et section | Fait : la colle est transparente, la marge prend le fond de la section qu'elle longe ; seul le mot change de couleur | capture v-exp-1440 (lilas / nuit au même y dans la marge et le contenu) |
| Contenu : « Avant d'envoyer » après le bouton, phrase orpheline | Fait : bloc remonté avant le formulaire, avertissement de confidentialité inclus, labellisation reliée à la question « chèques-entreprises » et attribuée à Thierry Dehout ; chapitre nuit = « Plutôt en parler de vive voix ? » | dist : « Avant d’envoyer » avant `<form>`, « Thierry Dehout est expert » présent |
| Usabilité : « À regarder ensemble » et registre petits et pâles | Fait : 16 px, couleur du texte (opacité 0,92 pour le registre) | mesure : 16 px sur /expertises et /expertises/cession |
| Usabilité : publications sans lien | Fait : bloc retiré de /cabinet (aucun lien d'article au dossier) | grep « Nos publications » : 0 |
| Contenu : « a eu le plaisir / est ravi » ×6 (cession) | Fait : une ligne de fait par dossier (secteur, année : cédant, repreneur) | grep dist « plaisir / est ravi / est fier » : 0 sur tout le site |
| Contenu : page-pauvre (montage, reporting, transmission) | Fait : un paragraphe de questions fréquentes propres à chaque mission (montage, reporting) et une phrase sur la forme de transmission, sans fait ni chiffre | mots : montage 344, reporting 305, transmission familiale 308 ; 0 WARN |

## F3
- Fait : écran nuit vide à 1440 (texte dès le début) ; Fidusud nommé d'emblée (« Closing accompagne la famille Legrain… ») ; logo centré sur la colonne de marge à ≥ 900 px (centre 158 = centre de la colle 158 à 1440) ; « CLOSING » en tête du héros mobile ; entretien sans mouvement aligné à gauche comme l'état animé (capture v-acc-red-1440) ; téléphones des bureaux sur /contact (même règle que /cabinet : Namur, Liège, Louvain-la-Neuve, Bruxelles).
- Non fait : vide à droite des trois associés à 1440 (portraits bornés à 200 px par la source ; F3, budget).

## Contrôle
`qa/controle-revision.json` : 15 pages, **0 FAIL, 0 WARN** (un passage intermédiaire à 3 FAIL typo-espace-ponctuation, « : » en tête d'un fragment après `{…}`, corrigé par une insécable explicite). Après le dernier réglage de l'enseigne : controle `--pages accueil` 0 FAIL, 0 WARN. `apercu.png` recopié (logo et onglet). Serveur 5496 arrêté. Rien n'est commité.
