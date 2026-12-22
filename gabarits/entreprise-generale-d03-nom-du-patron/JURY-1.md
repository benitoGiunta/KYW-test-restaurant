# JURY 1 : entreprise-generale-d03-nom-du-patron (direction d03, « Nom du patron »), passe 1

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, donc pas de
sous-agent critique ; notation faite sur les seules preuves (captures et mesures), sans lire le code source, le
DESIGN.md ni les jurys précédents. Ce jury n'a pas construit le site. 22/12/2026, 7 types de page.

Preuves : `.shots-entreprise-generale-d03-nom-du-patron-jury1/` (home, gabarits-item = fiche chantier, 404 brute, plus
les captures ciblées ajoutées par ce jury : `services/`, `devis/`, `a-propos/`, `realisations/`, `404-gabarit/`),
audit `.logs/entreprise-generale-d03-nom-du-patron-jury1-audit.log` (0 FAIL, 4 WARN). Serveur port 4505 lancé et
arrêté par ce jury. Captures postérieures au build (`dist` 21:13:30, captures 21:13:39 et suivantes).

## Score card

**L'idée, lue sur les captures :** un plan d'architecte dont le cartouche (nom, patron, BCE, accès à la profession,
téléphone, devis) est la page d'accueil ; chaque page est une « feuille n/5 » qui se déplie en bandes depuis la grille.

**Note critique : 7.1** (0,4 × 7,0 + 0,3 × 7,0 + 0,2 × 7,5 + 0,1 × 7,0, échelle stricte)
**Estimation jury : environ 8.2** (critique + 1,1, `calibration.md`)
**Bande, sur l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : vraie affiche, filets nets, « Depasse » en display serré, numéro géant, bloc devis terracotta, rangée de petites colonnes (responsable, BCE, accès, zone) ; système tenu sur toutes les feuilles (`services/d-01`, `devis/d-01`, `a-propos/d-01` : colonne « Feuille 2/5 » + titre). Perd l'excellence sous le pli : `home/d-05`/`d-06` grille chantiers trouée (une photo portrait laisse ~600 px de cellule vide à gauche), `gabarits-item/d-01`…`d-04` simple pile de photos pleine largeur avec bandes vides, `devis/d-04` champ fichier natif « Choose Files / No file chosen », `404-gabarit/d-01` deux cellules vides, coupure « de-vis » (`home/d-07`). |
| Usabilité (30 %) | 7,0 | Orientation immédiate : téléphone et devis au premier écran (`home/d-01`, `home/m-01` ouvre sur le numéro), barre fixe Feuilles / Téléphone / Devis sur mobile, nav 1 à 5 + coordonnées fixes sur bureau. 60 i/s partout (56 sur home mobile), CLS 0, axe 0 violation sur les 6 vraies pages, focus visible (`home/k-02`, `devis/k-03`). Mais LCP mobile 3 568 ms (`services`) et 4 232 ms (`realisations`), CTA « Demander un devis pour un projet proche » et « Voir la feuille du patron » sans retour au survol (`gabarits-item/h-01`, `home/h-04`), cellules de nav et coordonnées en simple changement de fond (`colorOnly` sur 5 pages). |
| Créativité (20 %) | 7,5 | Concept propre au métier et lisible sans légende : numérotation « Feuille n/5 », cartouche permanent, transition en bandes qui déplie la feuille suivante (`home/d-90-transition-a`, `-b`, `d-91`), 404 « Cette feuille n'existe pas ». Le concept ne pilote plus la mise en page sous le premier écran (listes et grilles ordinaires, `home/d-03`…`d-06`). |
| Contenu (10 %) | 7,0 | Données réelles et vérifiables : BCE, TVA, accès à la profession, « Vérifiable — source KBO » (`a-propos/d-04`), services détaillés poste par poste (`services/d-0x`), méthode en 5 étapes, TVA 6 % avec source. Fiches chantier sans faits (commune, année, durée : `null` dans les données, donc rien n'est affiché, correct) et puce « description d'exemple » sans texte sur chaque carte (`home/d-04`, `realisations/d-02`) : sensation de gabarit. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | audit 0 FAIL ; un h1 par page (`report.json desktop.h1`), titres uniques, `lang=fr`, 404 dédiée avec titre et h1 (`404-gabarit`) ; WARN robots/sitemap = faux positif sous `base` (fichiers présents dans `dist`). |
| Animations/Transitions | 7 | transition continue entre feuilles (`d-90`…`d-92`), lignes de services inversées au survol (`home/h-05`) ; deux CTA principaux sans changement, 5 cibles `colorOnly`, `idleMotion: false`. |
| Accessibilité | 7 | 0 violation axe sur les vraies pages (la violation de la 404 brute vient de `serve.mjs`), lien d'évitement premier arrêt, focus visible ; `reduced.hiddenText: 3` sur l'accueil ; `keyboard.stuck` sur le formulaire devis (vraisemblable faux positif sur les champs, à vérifier). |
| WPO | 6 | LCP mobile 1 376 ms (accueil), 1 704 (fiche), 988 (devis), 996 (patron) mais 3 568 (services) et 4 232 (chantiers) ; pas de loader ; page la plus lourde ~1 Mo. |
| Responsive | 8 | aucun débordement, 0 petite cible sur les vraies pages, mobile composé (numéro d'abord, barre au pouce, `home/m-01`, `devis/m-0x`). |
| Markup/Méta | 8 | audit 0 FAIL, `og.jpg`, favicon, `noindex, nofollow`, alt présents. |

## Lecture étalon (`reference_etalon` : unionconstruction.ca, 7,5)

Planche : `/tmp/claude-0/s/467410499116/scratchpad/d03-jury1-etalon-d.png` (hero et bas de page du gabarit / haut et bas
bureau de l'étalon) et `d03-jury1-etalon-m.png` (mobile).

À égaler : « coordonnées et métiers en petites colonnes nettes sur fond sombre, numéro sur toute la largeur sans perdre
sa lisibilité ; filets nets, autorité ». Le gabarit tient les petites colonnes (responsable, BCE, accès, zone, en
capitales espacées), les filets fins et le fond sombre ; il est même plus riche en information que l'étalon. Il perd sur
deux points : le numéro n'occupe pas toute la largeur (il s'arrête vers 760 px dans une cellule de 940 sur bureau, ~75 %
de la largeur sur mobile), alors que « 7139 » de l'étalon remplit l'écran ; et l'étalon joue un contraste d'échelle
plus extrême avec plus de vide, quand le gabarit remplit chaque cellule. Composition et typographie du premier écran au
niveau ; soin du détail en dessous sous l'étalon (grille trouée, champ fichier natif).

**Verdict étalon : `proche`.**

## Lecture métier (fiche-metier : parcours V2 devis, V5 réalisations)

- **Parcours principal (devis) en 3 s et à 1 clic de chaque page : oui.** Bloc terracotta « Demander un devis » au
  premier écran, « 5 Devis » dans la nav fixe bureau, bouton « Devis » dans la barre fixe mobile sur toutes les pages
  capturées ; le téléphone est fixe aussi.
- **Contenus obligatoires :**
  - Services par type de travaux : présents, 6 prestations avec « Comprend » et photo (`services/`).
  - Réalisations : 7 fiches, avant (« En cours de chantier ») / après ; **pas de filtre type ni commune** (exigé par la
    fiche ; le type existe : extension, construction neuve, rénovation).
  - Méthode de chantier : 5 étapes (visite, devis, préparation, chantier, réception), sans durées (données absentes).
  - Demande de devis : formulaire complet (type, commune, surface, budget, échéance, message, pièces jointes) +
    téléphone ; **pas en étapes** ; délai de réponse non affiché (`delai_reponse: null`, correct).
  - Zone d'intervention : liste (Malonne, provinces de Namur, Hainaut, Brabant wallon).
- **Données d'exemple marquées là où elles s'affichent : oui.** Étiquettes « exemple » (méthode, TVA 6 %),
  « description d'exemple » (cartes), « titre et description d'exemple, à confirmer » (fiche) ; mention « Maquette KYW,
  certaines données sont illustratives » dans le pied de chaque page. Faits vérifiés dans `client/donnees.json` :
  fondée 2010, 25 ans, équipe, horaires, engagements, accès à la profession, BCE/TVA.

## Corrections, les plus rentables d'abord

1. **F2 · design** — `home/d-05`, `d-06` : la carte « Transformation d'un bâtiment en pierre » (photo portrait) étire sa
   rangée et laisse ~600 px de cellule vide sous « Maison en brique à grande baie cintrée ». Imposer un même ratio aux
   images de cartes (4:3, `object-fit: cover`) ou une rangée à hauteur fixe.
2. **F2 · technique** — LCP mobile 3 568 ms (`services`) et 4 232 ms (`realisations`) : première image en
   `loading="eager"` + `fetchpriority="high"`, `srcset`/`sizes` qui servent ~400 px de large sur téléphone ; viser < 2,5 s.
3. **F2 · design** (interaction) — `gabarits-item/h-01` « Demander un devis pour un projet proche » et `home/h-04` « Voir
   la feuille du patron » ne changent pas au survol ; nav 1 à 5, téléphone et e-mail de la barre fixe n'ont qu'un léger
   changement de fond (`colorOnly` sur 5 pages). Leur donner le geste du cartouche (inversion de cellule comme les lignes
   de services `home/h-05`, ou filet terracotta qui se trace).
4. **F2 · contenu** — `home/d-04`, `realisations/d-02` : chaque carte n'affiche qu'une puce vide « description
   d'exemple ». Afficher le texte de `realisations[].texte` (il existe) avec la marque, ou retirer la puce et montrer type
   + nombre de photos.
5. **F2 · usabilité** — `realisations/` : ajouter le filtre par type (extension, construction neuve, rénovation) exigé
   par la fiche métier ; la commune peut rester absente (données `null`).
6. **F2 · design** — `devis/d-04`, `m-03` : champ fichier natif en anglais (« Choose Files / No file chosen ») sur un site
   français ; le styler en bouton « Joindre photos ou plans » dans la grille. Grouper le formulaire en 3 étapes numérotées
   (Travaux / Lieu, surface, budget, échéance / Coordonnées), comme demandé par la fiche.
7. **F2 · design** — `gabarits-item/d-01`…`d-04` : bandes vides de ~55 px au-dessus et sous chaque photo, photos
   empilées pleine largeur sans légende ; mettre les avant/après en vis-à-vis dans des cellules de cartouche légendées
   (`sujet` des photos) et resserrer.
8. **F3 · design** (étalon) — numéro du premier écran : l'étirer à la largeur de sa cellule (bureau et mobile) pour
   atteindre l'autorité de l'étalon.
9. **F3 · design** — « Transparence du de-vis » coupé (`home/d-07`, `a-propos/d-02`) : interdire la césure dans cette
   cellule.
10. **F3 · design** — `404-gabarit/d-01` : deux cellules vides à droite ; y mettre les 5 feuilles comme liens.
11. **F3 · contenu** — `a-propos/d-01` : colonne de droite de « L'équipe » redondante (« Deux ouvriers qualifiés —
    Ouvriers », « Un apprenti — Apprenti ») ; la supprimer ou y mettre le rôle utile.
12. **F3 · usabilité** — `home` : `reduced.hiddenText: 3` (texte masqué en mouvement réduit) ; l'afficher d'emblée.

## Mesures

LCP mobile : 1 376 (accueil), 1 704 (fiche), 3 568 (services), 988 (devis), 996 (patron), 4 232 (chantiers) ms ;
CLS 0 partout ; pas de loader ; 56 à 61 i/s ; axe 0 violation sérieuse sur les vraies pages ; débordement aucun ;
`noHoverChange` vide ; `colorOnly` 1 à 3 par page ; `idleMotion: false` ; audit 0 FAIL, 4 WARN (2 phrases répétées,
robots/sitemap faux positifs). Non noté : le ressenti des mouvements (images fixes seulement).

## Verdict

Note pondérée 7,1 < seuil 8 ; étalon `proche` ; 0 F0 ; 0 F1 ; 7 F2.

**A_REVISER**
