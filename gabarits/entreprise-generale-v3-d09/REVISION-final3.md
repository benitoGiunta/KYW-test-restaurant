# Révision final3 · entreprise-generale-v3-d09 « Triptyque » (26/12/2026)

Verdict recopié dans `JURY-final3.md` (A_REVISER, note stricte 6,8). Mesures : scripts Playwright maison (`launch` de
browser.mjs, scratchpad `entreprise-generale-v3-d09-f3/`), journaux `.logs/entreprise-generale-v3-d09-f3-*`.

## Arbitrages
- **Envoi réel du formulaire (F1 usabilité)** : non fait, comme pour toute la collection (d02, d03, d04). `Formulaire.astro`
  est le composant du socle (brouillon d'e-mail, aucune donnée transmise à un tiers depuis une maquette) ; la charte de
  véracité interdit un accusé de réception simulé. Le repli reste (« Ouvrir l'e-mail », « Copier ma demande », téléphone).
  Adresse et service de réception demandés au client.
- **Description « dans la carte » (F2 n° 5) contre R2/R7 (« aucun libellé descriptif sur les vignettes »)** : la phrase
  ajoutée n'est pas une étiquette d'image mais les travaux faits sur ce chantier dans ce domaine (table `TRAVAUX`, vérifiée
  photo par photo) : appliquée sur les pages service et les « travaux proches » des fiches, jamais à l'accueil.
- **Descriptions toujours écrites sous les noms (F2 n° 7) et R4** : le survol n'a plus de panneau ; il élargit la photo du
  volet (1fr → 1,7fr), donc montre davantage du chantier. Résumés à la largeur d'un volet étroit : aucun reflux.
- **Déroulé propre à chaque service (F2 n° 14)** : R6 impose un déroulé sur chaque page service ; durées, visites et étapes
  par service sont `null` au dossier. Gardé, rien inventé (déjà demandé, point 5 du fichier client).
- **Fiches enrichies (F2 n° 12)** : demande, contrainte, solution, commune, durée = `null` ; rien inventé (déjà demandé).
- **Tête toiture (F2 n° 10)** : la toiture finie (transformation-08) ouvre la page ; elle ouvre aussi la page rénovation
  (seule vue finie et nette des deux services ; les autres sont en cours, floues ou à largeur_max 500).

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | Photo de séquence entre deux bandes | **fait** | cadre en `aspect-ratio` = rapport médian des photos (`cadreSequence`, actifs.json brut ; série mêlée portrait/paysage : moyenne géométrique), colonne = min(58 %, hauteur utile × rapport, largeur_max) ; part peinte du cadre avant/après : accueil 1440 63-77 % → 100 %, 1024 56-68 % → 100 %, garage 42-60 % → 87-100 %, maison brique 67-85 % → 100 % ; capture `seq-1366` : photo pleine, étape et vue identiques (4/4) |
| 4 | F2 | Même défaut (bâtiment en pierre 47 %) | **fait** | pierre : 2 vues pleines, la vue paysage passe à ~67 % (série mêlée, moyenne géométrique) au lieu de 39 % avec le rapport médian |
| 9 | F2 | Course trop longue | **fait** | étapes 46 → 31svh : 414 → 279 px à 1440×900, 353 → 238 à 1366×768 ; séquence accueil 2351 → 1676 px |
| 16 | F3 | Réduit : photo centrée, texte à gauche | **fait** | `margin-inline: 0` sur la photo en flux |
| 2 | F1 | Envoi réel | **non fait** | arbitrage (socle, aucune adresse de réception au dossier) |
| 3 | F1 | R8 site cru | **fait** (structure) | bandes sombres de séquence supprimées (n° 1), plus de tiers vide sous les cartes (n° 6), plus de titres en double (n° 5), gage BCE en encadré safran ; relief final2 gardé (ombres, tons papier) |
| 5 | F2 | Titres en double sous « Déjà réalisé » | **fait** | prop facultative `notes` dans la copie de `RangeeRealisations` (phrase dans la carte), liste `dl.fait-ici` supprimée |
| 15 | F2 | R2 hiérarchie | **fait** | suit du n° 5 (un seul titre par chantier) |
| 6 | F2 | Deux cartes dans une grille de trois | **fait** | ≥ 1024 : deux cartes horizontales pleine largeur (photo 5/11, hauteur 16rem, texte à côté) ; rénovation 1440 : droite des cartes 1358 (bord de l'enveloppe), photos peintes 290 px pour largeur_max 500/600 |
| 7 | F2 | Descriptions seulement au survol | **fait** | résumés écrits sous chaque nom au repos ; panneau supprimé ; 1440×900 : photos 365 px, bas du triptyque 900 ; 1280×720 : photos 195 px, bas 720, scrollWidth 1280 |
| 17 | F3 | Résumés sans nom au survol | **fait** | suit du n° 7 |
| 8 | F2 | 4 services sur 6 sous le pli à 390/360 | **fait** | sous 900 px, volet en rangée (photo 34 % à gauche, services à droite ; résumés sous 600 px seulement sur les pages service) ; bas du 6e nom : 390×844 → 768 px, 360 → 780 px (les deux actions de l'ouverture tiennent sur une ligne à 360) ; `sizes` mobile recalculé (WARN image-surdimensionnee levé) |
| 10 | F2 | Tête toiture brute ; terrasse délavée | **fait** | toiture : tête transformation-08 (toiture neuve), vignette transformation-02 (isolation en cours) ; terrasse-02 : `contrast(1.22) saturate(1.2) brightness(0.9)` |
| 11 | F2 | Filtres coupés à 390/360 | **fait** | sous 640 px, puces sur deux colonnes (« Tous » pleine largeur), toutes lisibles ; bas du filtre 472 px à 390, scrollWidth 390 |
| 18 | F3 | Deuxième puce tronquée | **fait** | suit du n° 11 |
| 13 | F2 | « Travail fini » / « Finitions en cours » | **fait** | galeries des fiches : plus d'état, légende = ce que la vue montre (`LEGENDES`, sinon sujet d'actifs.json) ; 0 « Travail fini » sur la fiche salle de bain |
| 12 | F2 | Fiches maigres | **non fait** | données `null` (arbitrage) ; page-pauvre 10 inchangé |
| 14 | F2 | Déroulé identique | **non fait** | arbitrage R6 + données `null` |
| 20 | F3 | « Chiffrage poste par poste » | **fait** (index) | « avant d'établir un devis clair et détaillé » ; sur les pages service, la phrase vient d'`exemples.json` (dossier), gardée |
| 26 | F3 | Mention BCE administrative | **fait** | encadré safran « Reconnue pour ces travaux » + capacités + « Accès à la profession enregistré à la Banque-Carrefour des Entreprises » |
| 19, 25 | F3 | Rangées incomplètes à 1024/768 | non fait | coût > une ligne (largeur_max des couvertures en carte pleine largeur) |
| 21 | F3 | Travaux proches du bâtiment en pierre | non fait | une seule réalisation de rénovation au dossier ; cartes proches désormais avec leurs travaux |
| 22 | F3 | h1 hors consigne exacte | non fait | arbitrage jury p1 maintenu |
| 23 | F3 | Variantes de signature | non fait | coût > une ligne |
| 24 | F3 | Pages courtes | non fait | données `null` |

## Fin
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit.mjs` → `qa/controle-revision.json` : **0 FAIL, 18 WARN**
  (page-pauvre 10, cliche-metier 8). `apercu.png` régénéré (résumés sous les noms).
