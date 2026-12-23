# JURY final — avocats-d08 « Encre lente » (passe finale)

Estimation, sans lien avec Awwwards. **Auto-évaluation** : aucun outil de sous-agent n'était disponible dans ce run, donc
le critique et le juré sont la même instance. Elle reste aveugle au code : ni `src/`, ni `DESIGN.md`, ni les jurys
précédents n'ont été lus. Preuves : 3 pages de `QA-final.md` (`.shots-avocats-d08-final/` : accueil, `avocats/`, 404,
audit sur 15 pages) et 4 pages capturées en plus ici, faute de preuve (`.shots-avocats-d08-jf/` : `rendez-vous/`,
`matieres/penal/`, `honoraires/`, `contact/`, planches `planche-d.png` et `planche-m.png`). Serveur sur le port 4515,
le 23/12/2026.

**L'idée, telle que le critique la lit** : un cabinet qui répond à vos vraies questions. Chaque écran pose une question
en grand serif, une ligne d'encre la coupe en deux et la réponse s'écrit dans le noir qui monte au fil des chapitres.

**Note stricte du critique : 7,36** (0,4 × 7,3 + 0,3 × 7,4 + 0,2 × 7,3 + 0,1 × 7,6)
**Estimation jury : environ 8,5** (7,36 + 1,1)
**Bande selon l'estimation** : Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | `home/d-01-hero` : la question en serif à environ 7vw chevauche la ligne d'encre (moitié haute brune sur crème, moitié basse crème sur noir) et l'image tient seule. Bandeau fin avec la marque HEGER, la mention « Association d'avocats » et un vrai bouton noir. Le système tient sur toutes les pages (`planche-d.png` : rendez-vous, pénal, honoraires, contact). En retrait : `home/d-04-scroll` est vide aux 45 % du haut (noir) entre deux chapitres, et sous la réponse de `d-05-scroll` le noir reste vide sur 60 %. Les heros intérieurs sont tous composés pareil (`planche-m.png`), il n'y a pas d'image en dehors des portraits et les survols ne font que changer une couleur. |
| Usabilité (30 %) | 7,4 | LCP mobile bridé 1,0 s (accueil) et 1,25 s (`avocats/`), CLS 0, 60 FPS. Téléphone dans le bandeau sur les 16 pages (grep `tel:`). « Aller au contenu » est le premier arrêt clavier (`keyboard.stops[0]`) et aucun focus n'est invisible. `m-01-hero` : la question, la réponse et « En parler au cabinet » tiennent dans le premier écran à 390 px. Pas de débordement dans `main` à 360 ni à 390 px, sur 8 pages (mesure par éléments). En retrait : `label-content-name-mismatch` sérieux sur `.bandeau__marque` dans toutes les pages, cible « HEGER » de 19 px de haut sur mobile, rendez-vous à 2 touches sur mobile (passer par Menu). |
| Créativité (20 %) | 7,3 | La ligne d'encre qui coupe la question, la réponse qui s'écrit (`d-05` : texte coupé au milieu d'un mot, « …de divorcer, p ») et le noir qui gagne d'un chapitre à l'autre (`d-02` → `d-04`) : l'idée vient de la FAQ d'un cabinet et elle est portée jusqu'aux pages intérieures (« Par où commencer ? », « Combien coûte un avocat ? », « Où se trouve le cabinet ? »). L'idée se lit sur des images fixes, mais le site ne bouge pas au repos (`idleMotion: false`). |
| Contenu (10 %) | 7,6 | Vraies questions publiées avec leur réponse, avocat référent nommé pour chaque sujet, barème proportionnel et frais repris des données du client (`honoraires/d-02`). Premier rendez-vous honnête : « à préciser par le cabinet » (durée, coût, visio) et étapes marquées « exemple » (`rendez-vous/m-03`). Avertissement de confidentialité sous le formulaire. 51 phrases répétées dans l'audit, surtout parce que chaque question figure deux fois sur les pages des matières. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | audit 0 FAIL, un `<h1>` par page, `sitemap-index.xml` et `robots.txt` dans le gabarit (l'audit les cherche à la racine de l'hôte), 404 réelle, noindex voulu |
| Animations/Transitions | 6,5 | `d-90-transition-a..c` : volet noir entre deux pages ; les survols ne font que souligner ou changer une couleur (`colorOnly` h-01, h-04, h-05) ; `h-03` « 1. Partie civile » sans changement (chapitre actif) ; `idleMotion` false |
| Accessibilité | 7 | lien d'évitement en premier, focus visible sur les 12 arrêts, `hiddenText` 0, rien ne bouge en mouvement réduit ; 1 violation sérieuse par page (`label-content-name-mismatch`), contraste 4,36:1 de `.kyw-footer__note` sur la 404 |
| WPO | 8,5 | LCP mobile de 1,0 à 1,25 s, CLS 0, pas d'écran de chargement, page la plus lourde ~111 Ko |
| Responsive | 7,5 | aucun débordement dans `main` à 360/390 px, mobile composé (`m-01`), une cible petite (« HEGER » 82×19) |
| Markup/Méta | 7,5 | audit 0 FAIL, `og.jpg`, favicon SVG, viewport ; noms accessibles du bandeau à aligner |

## Lecture étalon — `proche`

Planche : `home/d-01-hero.png` face à `data/portfolio-avocats/captures/schillingspartners/desktop-frame-1.png` (tiers
gauche, « High stakes, handled. »). Points communs : serif ample, très peu de mots à l'écran, bandeau d'appel constant.
d08 ajoute la masse demandée : la moitié basse en noir de seiche, chevauchée par la question à environ 7vw. Sur la
composition, d08 tient la comparaison. Sur le soin du détail, il reste en dessous : Schillings joue du romain contre
l'italique et ses filets d'accent sont dessinés, alors que les survols de d08 se limitent à un soulignement et que
certains écrans de défilement sont vides (`d-04`). Résultat : **proche**, pas égal.

## Lecture métier

- **Parcours principal (V3, téléphone)** : « +32 81 23 08 13 » dans le bandeau des 16 pages, à 1 clic, visible en moins
  de 3 s sur bureau et sur mobile (`m-01-hero`). Au bureau, le bouton « Prendre rendez-vous » est sur chaque page. Sur
  mobile, il faut passer par Menu, mais « En parler au cabinet » est dans le premier écran de l'accueil. Le client n'a
  pas de numéro de permanence (`telephone_urgence: null`) et le site n'en invente pas.
- **Contenus obligatoires** : 10 pages de matières avec leurs questions et un avocat référent, `avocats/`, `honoraires/`
  (taux indicatif, barème, TVA 21 %, frais et débours, protection juridique), `rendez-vous/` (premier rendez-vous,
  documents à apporter, conflit d'intérêts), `contact/` (adresse, plan, horaires, juridictions), `mentions/`
  (Barreau de Namur, TVA BE0463.855.780, lien déontologie AVOCATS.BE). Tout y est.
- **Données d'exemple** : marquées là où elles s'affichent (étiquettes « exemple », « à préciser par le cabinet ») ;
  noindex et mention « Maquette KYW, certaines données sont illustratives » sur les 16 pages ; un seul pied de page KYW
  (`kyw-signature`) par page.

## Vérification des corrections de REVUE-COLLECTION.md (§ 7 d08 et défauts communs)

| # | Correction demandée | Constat | État |
|---|---|---|---|
| 1 | F2 design : premier écran mobile vide aux 45 % du haut ; remonter la ligne d'encre vers 30 % à 390 px (question, deux lignes de réponse et l'appel dans le premier écran) ; question à environ 7vw au bureau | `home/m-01-hero` : ligne d'encre à 506/1688 px (30 %), la question, la réponse entière, le référent et « En parler au cabinet » tiennent dans l'écran. `d-01-hero` : capitales d'environ 100 px pour 1440 px, soit à peu près 7vw | **corrigé** |
| 2 | F2 design : écrans à moitié vides entre deux chapitres (`d-04`, `d-05`) ; amorcer la réponse quand la question arrive | `d-05` : la réponse est amorcée sous « Comment divorcer ? » (corrigé sur ce point), mais 60 % du noir reste vide dessous. `d-04` : encore 45 % de noir vide en haut entre deux chapitres, avec un reste de « En parler au cabinet » coupé sous le bandeau | **partiel** (F2 n° 1 ci-dessous) |
| 3 | F2 design : wordmark HEGER à gauche, « Prendre rendez-vous » en vrai bouton | `d-01-hero` et toutes les pages au bureau : « HEGER Association d'avocats » à gauche, bouton noir « Prendre rendez-vous » à droite ; mobile : « HEGER » à gauche | **corrigé** |
| 4 | F2 contenu : retirer « plus de 30 ans » et « plus de 90 années » | grep `30 ans\|90 ann\|80 ann` sur les 16 HTML de `dist/gabarits/avocats-d08/` : 0 | **corrigé** |
| C2 | Défaut commun : « Droit Pénal Finacier » | grep `Finacier` : 0 ; « Droit Pénal Financier » : 2 occurrences | **corrigé** |
| C3 | Méthode : pas de valeur nue pour la durée, le coût ou la visio du premier rendez-vous | `rendez-vous/` : « Durée / Coût / En visioconférence : à préciser par le cabinet », étapes marquées « exemple » | **conforme** |

## Corrections, les plus rentables d'abord (facultatives, aucune n'est bloquante)

1. **F2 · design** — `home/d-04-scroll` (et `d-05` sous la réponse) : à 1440 px, les écrans de passage entre chapitres
   restent vides à moitié. Tenir la question suivante au plus à 40 % du haut quand la précédente sort, ou faire monter
   le référent et l'appel sous la réponse pour remplir le bas.
2. **F2 · technique** — `.bandeau__marque` : `label-content-name-mismatch` (axe, sérieux) sur toutes les pages. Le nom
   accessible doit commencer par le texte visible (« HEGER Association d'avocats ») ou l'`aria-label` doit être retiré.
3. **F3 · design** — survols : les liens « l'équipe en droit pénal », la marque et le téléphone ne font que changer de
   couleur (`h-01`, `h-04`, `h-05`). Leur donner le soulignement qui s'étire déjà utilisé par « En parler au cabinet »
   (`backgroundSize`).
4. **F3 · usabilite** — mobile : la cible « HEGER » fait 19 px de haut ; la porter à 24 px au moins (padding vertical).
5. **F3 · technique** — 404 : `.kyw-footer__note` en #6b787d sur #fbfaf8 donne 4,36:1 ; foncer le texte jusqu'à
   4,5:1 au moins.
6. **F3 · contenu** — audit : 51 phrases répétées. Sur les pages des matières, chaque question figure deux fois
   (chapitre et sommaire) : sortir le sommaire de l'arbre d'accessibilité ou le raccourcir à des intitulés courts.

## Mesures

LCP mobile bridé 1004 ms (accueil) et 1248 ms (`avocats/`), CLS 0, pas d'écran de chargement, 60 FPS au défilement.
Une violation axe sérieuse par page (`label-content-name-mismatch`), plus un contraste sur la 404. Aucun débordement
(`overflowX` false ; aucun élément de `main` hors écran à 360 et 390 px sur 8 pages). `noHoverChange` : 1 (le chapitre
actif). `colorOnly` : 3. `idleMotion` false. Audit : 0 FAIL, 53 WARN (51 phrases répétées, 2 sur robots et sitemap à la
racine de l'hôte).

Non noté : ce que des images fixes ne montrent pas (le ressenti de l'écriture au défilement).

## Verdict : **ACCEPTE**

Estimation jury 8,46 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Sur les quatre corrections de la revue de collection,
trois sont faites ; la quatrième (écrans de passage) est partielle et reste en F2 facultatif.
