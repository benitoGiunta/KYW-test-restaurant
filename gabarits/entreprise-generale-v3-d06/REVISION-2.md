# Révision 2 · entreprise-generale-v3-d06 « Aplats de métier »

## Arbitrages
- **Devis au premier aplat (#3 F1, #13 F2) contre R2 (retrait de REVISION-1)** : le F1 et la consigne `premier_ecran` du
  cahier priment. Le héros porte de nouveau « Demander un devis » (bouton clair) et le téléphone sous le sous-titre ;
  R2 reste tenu (1 image, h1 + h2 de services, un seul bouton plein dans le héros, l'en-tête n'est pas compté comme bloc).
- **Photo du héros (#9 F1) contre la consigne « transformation-08 au premier aplat »** : F1 d'abord. Le premier aplat
  montre annexe-05 (fini, net, bardage bois : il illustre « Toiture, isolation et façade » de la même famille).
  transformation-08 (toiture neuve) passe à la page toiture-facade, transformation-03 à la page rénovation.
- **Envoi direct du formulaire (#7 F1)** : non branché. Le dossier n'a ni service d'envoi ni adresse de réception
  dédiée, et la charte du socle interdit de simuler une réception. Le repli « Copier ma demande » (REVISION-1) reste ;
  demande ajoutée à `client/a-demander-au-client.md`.
- **Raconter chaque chantier (#15 F2)** : commune, année, état de départ et difficulté sont `null` ; rien n'est inventé
  (demande ajoutée au client). Le déroulé reste la méthode du dossier (trois étapes), avec un titre propre à chaque service.
- **Photos floues en grand (#2 F1, #5 F3)** : chaque vue est bornée à sa `largeur_max` (floue : 320 px au plus) ;
  `exclure_grand_format` sort de la galerie.

## Corrections
| # | Niv. | Fait | Preuve |
|---|---|---|---|
| 1 | F0 | Fait : les cinq titres disent « de la demande » ou « du premier échange » (pages.ts). | grep « de la visite » dans dist : 0. |
| 2 | F1 | Fait : renovation-02 exclue ; renovation-01 à 320 px, renovation-05 à 200 px ; `sizes` borné (WARN image-surdimensionnee résolu). | combles 1440 : renovation-03:600, renovation-01:320, renovation-05:200. |
| 3, 13 | F1/F2 | Fait : bouton « Demander un devis » et `0479 25 26 16` (`.tel`) sous le sous-titre. | Visibles et non masqués à 1366×768, 1440×900, 1280×720, 768, 390 ; bas du texte 628 < haut de la bande 665 (1366), 595 < 617 (1280). |
| 4, 17 | F3 | Fait : flèche liée au dernier mot (`&nbsp;→` dans l'index, les bandes et le registre ; dernier mot + flèche insécables sur les noms). | Aucun lien dont la dernière ligne ne porte que la flèche (1440, 1366, 1280, 768, 390). |
| 5 | F3 | Fait : photo de /services/ bornée à sa `largeur_max`. | 768 : direct-2592 700 px, transformation-03 500 px. |
| 6 | F3 | En partie : 10 page-pauvre (fiches sans commune ni contexte au dossier) et 1 phrases-copiees-accueil (socle) demeurent. | qa/controle-revision.json. |
| 7 | F1 | Non fait (voir Arbitrages). | |
| 8 | F1 | Fait : de 600 à 899 px, aplats et têtes de page service en deux colonnes (texte / photo à droite) ; tête de fiche en une colonne, photo pleine largeur bornée. | 768 : photo de l'aplat x 453 à 745, page rénovation 453 à 745, fiche 23 à 745. |
| 9 | F1 | Fait : héros annexe-05 (fini, net) ; photo d'équipe : garage-piscine-04 (deux ouvriers, nette) sans légende ; combles éclaircis (filtre CSS, `ECLAIRCIR`) ; page extérieur : exterieur-04 (marches en pierre bleue finies). | accueil-1366x768 ; combles 1440. |
| 10 | F2 | Fait : tête de fiche ouverte sur une grande photo 4:3 (7/12 de la largeur, ombre portée) ; galerie en deux colonnes larges. | garage-et-piscine 1440 : 719 px en tête, galerie 600 à 637 px. |
| 11 | F2 | Fait : « Pendant le chantier » retiré partout (fiches, équipe) ; légende seulement pour « Avant les travaux » et « Travaux terminés ». | grep dist : 0 « Pendant le chantier ». |
| 12 | F2 | Fait : la bande d'un aplat s'efface sur les 18 premiers % de sa montée (au lieu de 45 à 100 %) : plus de noms en double ni de bande fantôme. | Opacité de la bande 2 à 5, 12, 25, 50 % de la pose : 0,73 · 0,34 · 0 · 0. |
| 14 | F2 | En partie : bandes de Construire et Aménager agrandies (noms 1,375 rem, famille 1 rem), toujours liées ; la course reste à 142 vh (plafond 150) : pas d'aplat de plus. | accueil-1366x768. |
| 15 | F2 | Non fait (données `null`, voir Arbitrages). | |
| 16 | F2 | Fait : le menu range les six services sous les trois familles, en plans de couleur (slot `menu` de l'en-tête). | 390 : 11 liens, dont 7 vers /services/. |
| 18 | F3 | Fait : liste « Pour quels projets » en deux colonnes à partir de 900 px. | |
| 19 | F3 | Fait : la rangée de l'accueil montre la salle de bain sous toiture (intérieur) à la place de la seconde annexe. | |
| 20 | F3 | Fait : mention d'accès à la profession à 17 px ; méta des cartes à 16 px, couleur du texte. | |
| 21 | F1 | Fait par la structure : héros net et fini, ombre de la photo de fiche, plans de couleur du menu, galerie élargie ; aucun effet ajouté. | Captures. |
| 22 | F2 | Fait : légendes répétées retirées, une seule ligne d'appel dans le héros. | |

## Contrôle
Rebuild `build-site.mjs`, `elaguer-dist.sh`, `controle-gabarit.mjs` → `qa/controle-revision.json` : **0 FAIL**,
11 WARN (page-pauvre 10, phrases-copiees-accueil 1 ; image-surdimensionnee résolu par des `sizes` bornés). grep dist :
0 « de la visite », 0 « Pendant le chantier ». Aucun débordement ni erreur JS à 390, 768, 1280,
1366, 1440. `apercu.png` recopié (haut de l'accueil changé).
