# avocats-d13 « Lamelles des matières » : jury, passe finale (23/12/2026)

Estimation, sans lien avec Awwwards. **Auto-évaluation** : l'outil Agent n'est pas disponible dans ce run, donc pas de
critique neuf en sous-agent. Le jury n'a pas construit le site et n'a lu ni `src/` ni `DESIGN.md` ni `JURY-1.md`.
En revanche, il a lu `REVUE-COLLECTION.md` et `REVISION-collection.md`, qu'on lui demandait de vérifier : la note
n'est donc pas indépendante au sens de la skill.
Preuves :
- `QA-final.md` et les captures `.shots-avocats-d13-final/` (accueil, `avocats/`, 404), prises après le build de 05:18 ;
- l'audit `.logs/avocats-d13-final-audit.log` (16 pages) ;
- des captures ciblées de ce jury dans `/tmp/claude-0/s/467410499116/scratchpad/j13/` : `c-1..9` pour les 9 chapitres
  à 1440 via la barre des matières, `mv-120/300/450/700` pour la bascule à 390, `av-390` et `home-eq-390` ;
- des mesures Playwright à 360 et 390 sur 6 pages, servies depuis le `dist/` racine, port 4525.

**L'idée, telle que lue :** un cabinet présenté comme un panneau plein écran à lamelles. Chaque cran de défilement
bascule vers la matière suivante, en alternant chartreuse et noir, avec un numéro géant, l'avocat référent détouré et
la question du client.

**Note stricte du critique : 7,49** (0,4 × 7,6 + 0,3 × 7,4 + 0,2 × 7,5 + 0,1 × 7,3)
**Estimation jury : environ 8,6** (note stricte + 1,1)
**Tranche :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,6 | `c-1..9` : système franc, sans couleur parasite. Cabinet Grotesk 900 en numéros géants, trois compositions en cycle (chiffre à gauche c-1/c-7, chiffre à droite c-2/c-5, partage c-3/c-6/c-9), chartreuse et noir alternés, portraits détourés posés devant le chiffre (contour chartreuse sur noir, c-2, c-4, c-8). Points retirés : seulement deux visages en rotation (Bayet sur 01, 03 et 07, de Fauconval sur 02, 04, 06 et 08) ; sur `avocats/`, les personnes sans photo se réduisent à des initiales nues « IP » et « PC » flottant dans un grand vide (`gabarits-item/d-03`, `m-03`) ; la page `avocats/` est un empilement de texte courant moins tenu que l'accueil (`d-05`). |
| Usabilité (30 %) | 7,4 | La pastille « Rendez-vous » est fixe sur chaque frame et « Rendez-vous » occupe la barre basse en mobile (`m-01..06`). La barre des 9 matières sert de sommaire cliquable (ancres `#a-01..09`). Lien d'évitement en premier (`keyboard.stops[0]` « Aller au contenu »), focus visible partout (`k-01..04`). LCP mobile 1068 ms, CLS 0,002, 0 débordement à 360 et 390 (éléments de `main` mesurés). Points retirés : le premier écran ne dit pas qu'il s'agit d'un cabinet d'avocats namurois (« 01 Obligations professionnelles » et un HEGER de 20 px, `d-01-hero`) ; 8 étiquettes de matière à 21 px de haut sur `avocats/` (`smallTargets: 8`). |
| Créativité (20 %) | 7,5 | Le panneau à lamelles reste l'idée qui porte. La transition de page (`d-90-transition-a..c`) fait tomber les lamelles et reconstruit « Me » en tranches, et la bascule mobile en vol (`mv-450`) montre les lamelles en déphasage. Lisible et propre au métier : la matière est l'objet. |
| Contenu (10 %) | 7,3 | Contenus réels du client : questions publiées en citation, rubriques, FAQ, mémos, équipe, horaires, déontologie. Le premier rendez-vous indique « à préciser par le cabinet » 4 fois (`rendez-vous/`, `honoraires/`) et les documents à apporter sont marqués « (exemple) ». Points retirés : les femmes de l'équipe sont étiquetées « collaborateur » alors que leur bio dit « Collaboratrice » ; restent 6 WARN de phrases répétées (« Rendez-vous pour cette matière · Lire la matière » × 9). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,0 | Audit : 0 FAIL ; un titre de 85 caractères (`matieres/entreprises/`). Les WARN robots et sitemap sont de faux positifs sous `base` : `robots.txt` et `sitemap-index.xml` sont bien présents dans `dist/`. |
| Animations/Transitions | 7,5 | `d-90..92`, `mv-120..700` : un seul texte pendant la bascule (le sortant s'efface d'abord). À 700 ms, quelques joints de lamelles coupent encore des lettres (« constructi tion », `mv-700`). Hover : le CTA se remplit de noir (`h-01`), les onglets et les noms se soulignent (`h-02`, `h-03`), le logo HEGER ne change pas (`h-04`). |
| Accessibilité | 7,5 | 0 violation axe serious sur l'accueil et `avocats/`. Sur la 404, le texte du pied KYW (`.kyw-footer__note`, 4,36:1) est un composant commun. |
| WPO | 8,0 | Page la plus lourde : ~304 Ko (JS 62 Ko gz). FPS 56 à 60 et LCP desktop 108 ms. |
| Responsive | 7,5 | 360 × 640 et 390 × 844 : 0 élément hors écran sur 6 pages. Grands vides sur `avocats/` en mobile (`m-03`). |
| Markup/Méta | 7,5 | Chaque page porte `noindex, nofollow`, la mention « Maquette KYW, certaines données sont illustratives » et `kyw-signature` (17/17). |

## Lecture étalon (ario.law, `captures/ario/desktop-frame-2.png`) : **proche**
Planche : `d-01-hero` et `c-2` (frame la plus forte, noir plein, « 02 » chartreuse, portrait détouré cerné) contre
ario frame-2.
- **Composition :** même franchise. Un seul objet occupe l'écran et change d'état à chaque cran, sans couleur
  parasite. Ario met ses faces en volume avec un vrai jeu de profondeur ; d13 reste à plat, mais le basculement
  pleine largeur et l'alternance chartreuse/noir tiennent la comparaison.
- **Typographie :** les numéros géants de d13 (≈ 45 % de la hauteur) valent ceux d'ario, en plus massifs. Le texte
  courant est plus petit et plus dense qu'ario dans les compositions « partage » (c-3, c-9).
- **Soin du détail :** les filets d'appui Avocats / Situations / Mémos (c-3, c-6, c-9) répondent aux lignes
  Head of Practice / Team d'ario. En dessous de l'étalon : la répétition de deux visages, et des portraits en niveaux
  de gris alors que le cahier excluait les « portraits N/B ».

## Lecture métier
- **Parcours principal V1 (rendez-vous) :** trouvable en 3 s et à 1 clic depuis chaque page capturée. Pastille fixe au
  bureau, barre basse en mobile, « Prendre rendez-vous » dans l'en-tête de `avocats/`, « Rendez-vous pour cette
  matière » dans chaque chapitre.
- **Contenus obligatoires présents :** matières (9 pages), équipe, honoraires (premier rendez-vous et honoraires
  proportionnels), contact (adresse, téléphone, courriel, horaires, mercredi bureau fermé), mentions, Barreau de
  Namur, TVA, déontologie.
- **Données d'exemple marquées là où elles s'affichent :** « (exemple) » sur les documents à apporter, « à préciser
  par le cabinet » sur durée, coût, visio et délai. 0 occurrence de « Finacier », 0 de « 30 ans » ou « 90 années ».

## Vérification des corrections de la revue de collection (d13)
| # | Correction demandée | Constat | Preuve |
|---|---|---|---|
| 1 | F2 design : neuf chapitres à composition unique ; alterner 3 compositions, une lamelle sur deux en noir à chiffre lime (P5), portrait détouré (I3) | **fait** | `c-1..9` : 3 compositions en cycle ; 01, 03, 05, 07, 09 sur chartreuse (03 et 09 avec un panneau noir à chiffre chartreuse), 02, 04, 06 (partagé) et 08 en noir plein à chiffre chartreuse ; 7 chapitres portent un portrait détouré (aucun sur 05 et 09). Réserve F3 : deux visages seulement. |
| 2 | F2 usabilité : textes de deux chapitres superposés pendant la bascule mobile | **fait** | `mv-120` : le texte sortant s'efface seul ; `mv-300` : lamelles sans texte ; `mv-450` et `mv-700` : seul le texte entrant (« Droit de la construction »). Reste un détail F3 : des joints coupent les lettres à 700 ms. |
| 3 | F2 contenu : intro du pénal recopiée ; « 05 » sur `avocats/` | **fait** | `matieres/penal/` : citation, puis « Quatre rubriques publiées par le cabinet : … », puis les sous-rubriques, sans doublon. `avocats/` affiche le glyphe « Me » (`gabarits-item/d-01-hero`). |
| 4 | F2 contenu : premier rendez-vous (durée, coût, visio `null`) | **fait** | `rendez-vous/` : Lieu « au cabinet », Durée, Coût, Visioconférence et Délai à « à préciser par le cabinet » ; `honoraires/` : « Durée à préciser par le cabinet, coût à préciser par le cabinet. » |
| C2 | Défaut commun 2 : « Finacier » | **fait** | 0 occurrence dans `dist/`. Le pénal affiche « Droit Pénal Financier ». |
| C3 | Défaut commun 3 : aucune valeur nue au premier rendez-vous | **fait** | Voir 4. |

## Corrections, les plus rentables d'abord
1. **F2 · design** — `avocats/` (`gabarits-item/d-03`, `m-03`) : les initiales « IP » et « PC » flottent sans cadre dans
   un vide de la taille d'un portrait. Reprendre la tuile de l'accueil (carré noir à initiales chartreuse,
   `home-eq-390`) à la taille des portraits, ou passer ces fiches en ligne compacte sans bloc image.
2. **F2 · usabilite** — `d-01-hero`, `m-01-hero` : rien ne dit « cabinet d'avocats, Namur » au premier écran. Ajouter
   une ligne d'appui sous l'en-tête ou dans le panneau 01 (« HEGER, association d'avocats au barreau de Namur »).
3. **F3 · design** — Rotation des portraits limitée à Bayet et de Fauconval (`c-1..8`). Faire entrer van Helleputte
   (photo présente sur `home-eq-390`) sur les chapitres où elle est citée (assurances, médical, corporel).
4. **F3 · contenu** — « collaborateur » sous Marie-Luce Bayet, Emmanuelle van Helleputte, Perrine Colot et Inès
   Pierard : accorder en « collaboratrice », comme dans leurs bios.
5. **F3 · usabilite** — `avocats/` : étiquettes de matière à 21 px de haut. Porter la zone cliquable à 24 px au moins.
6. **F3 · creativite** — `mv-700` : les joints de lamelles coupent encore les lettres en fin de bascule. Effacer les
   joints dès l'arrivée des lamelles.
7. **F3 · design** — `h-04` : le logo HEGER ne réagit pas au survol. Lui donner un soulignement ou une inversion,
   comme le CTA.
8. **F3 · technique** — `matieres/entreprises/` : titre de 85 caractères, à ramener sous 70.

## Mesures
- LCP mobile 1068 / 1116 ms, CLS 0,002, FPS 56 à 60.
- 0 violation axe serious, sauf sur la 404 commune (pied KYW, 4,36:1).
- 0 débordement à 360 et 390 sur 6 pages ; `noHoverChange` 1 (logo) ; `colorOnly` 2 (soulignés, vérifiés) ; pas de
  mouvement au repos ; mouvement réduit respecté.
- Audit : 0 FAIL, 8 WARN (dont robots et sitemap, faux positifs sous `base`).

Non noté : le ressenti du mouvement entre deux captures.

## Verdict : **ACCEPTE**
Estimation jury 8,6 ≥ 8 ; étalon `proche` ; 0 F0 ; 0 F1. Les 4 corrections de la revue de collection et les défauts
communs 2 et 3 sont faits et vérifiés. Restent 2 F2 et 6 F3, non bloquants.
