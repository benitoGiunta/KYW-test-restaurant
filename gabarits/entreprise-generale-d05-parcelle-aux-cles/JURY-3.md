# Jury 3 : entreprise-generale-d05-parcelle-aux-cles (Entreprise Depasse)

Estimation, sans lien avec Awwwards. Passe 3, 22/12/2026, seuil `seuil_jury` = 8.

**Mode de notation : auto-évaluation.** Cette session n'a pas d'outil de sous-agent (pas d'outil Agent ou Task) : la
note est donnée par le juré seul, sous le critic brief de `references/quality-bar.md`, à partir des captures et des
mesures uniquement. Le code source, `DESIGN.md` et les révisions n'ont pas été lus. Le juré a vu une ligne de
JURY-2 (note pondérée 7,1) en cherchant le gabarit : la note n'est donc pas strictement aveugle aux jurys précédents.

Preuves :
- Captures du workflow : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/` (`home`, `gabarits-item` = `/les-etapes/`,
  `404`), audit `.logs/entreprise-generale-d05-parcelle-aux-cles-jury3-audit.log` (0 FAIL, 3 WARN).
- Captures ciblées ajoutées (le crawl n'avait pris que 3 types de page sur 7) :
  `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3-cible/{realisations,services,devis,rendez-vous}/` (+ `planche.png`).
- Planche étalon : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/etalon-jury3.png` ; transitions, mouvement réduit,
  404, mobile : `.shots-…-jury3/trans-jury3.png`.

## Score card

**L'idée, telle que lue à l'écran :** un chantier de maison raconté en six étapes numérotées (terrassement → façade),
chacune posée sur son aplat de couleur et ouverte par un trait rouge granuleux tiré sur toute la largeur, avec les
vraies photos de chantier de l'entreprise et un appel « Rendez-vous » à chaque étape.

**Note pondérée du critique : 7,1** (0,4 × 7,0 + 0,3 × 7,3 + 0,2 × 6,8 + 0,1 × 7,3 = 7,08)
**Estimation jury : environ 8,2** (critique + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | Système tenu : slab display (Zilla Slab) + grotesque de texte, aplats qui changent par étape (grège, sable, gris, rose, vert : home d-02 à d-07), trait rouge granuleux plein cadre + plaquette numérotée rouge (d-03, d-04, m-02). Hiérarchie numéro / titre / image nette (d-04). Pertes : photos de téléphone basse définition étirées en grand format (d-01 hero, porte et briques floues à 860 px), vides morts (d-03 : bande vide de ~200 px sous la légende avant « 03 Dalle » ; d-06 : tiers droit vide, bouton « Toutes les réalisations » isolé en bas à droite), pages intérieures plus pauvres que la home (realisations d-01 : titres de fiches et descriptions très petits à 1440 ; services d-01 : pas de trait rouge sous le titre). |
| Usabilité (30 %) | 7,3 | Navigation fixe à 5 entrées + bouton « Rendez-vous » sur chaque page, desktop et mobile sans burger (m-01 de chaque page) ; sommaire des 6 étapes en ancres (d-01) ; CTA contextuel par étape (« Votre terrain attend la pelle ? », d-02) ; filtres de réalisations (realisations d-01) ; formulaires étiquetés, FAQ (devis m-05). Pertes : la home et `/les-etapes/` sont presque la même page (d-01 home vs gabarits-item d-01, d-91-after-nav : même hero, même sommaire, mêmes 6 étapes), le clic « Les étapes » n'apporte presque rien ; pas de lien d'évitement (QA k-) ; 404 = page générique de la collection, « maquettes de sites de restaurants namurois », sans navigation du site (404 d-01). |
| Créativité (20 %) | 6,8 | Le trait de cordeau rouge est une signature propre au métier et revient partout (home, étapes, devis, rendez-vous m-01). Mais il est identique à chaque occurrence (même épaisseur, même position, même grain : d-03, d-04, d-05), et le reste de la mise en page est une grille éditoriale classique 2 colonnes ; l'idée « claquer le cordeau » ne se lit pas sur les images fixes (r-01 identique à d-01). Mouvement non jugé sur images fixes. |
| Contenu (10 %) | 7,3 | Vraies photos légendées avec l'album d'origine, coordonnées, TVA, BCE, accès à la profession sourcés (services d-07), zone d'intervention, équipe sourcée, devis qualifiant (type, commune, surface, budget, échéance, fichiers), « Ce qui se passe après », pastilles « texte d'exemple » / « exemple » partout où c'est illustratif. Pertes : fiches de réalisation sans commune, année, surface, durée (realisations d-01 à d-06) ; phrase répétée « Type de travaux : Construction neuve » (audit WARN). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7,0 | `<title>` et `description` propres par page, un `h1` par page, `noindex` voulu ; pas de `robots.txt` ni `sitemap` (audit WARN, normal pour une maquette). |
| Animations / transitions | 6,5 | Survols : tous les CTA bougent (`transform`, remplissage du bouton), 0 `noHoverChange` hors 404 ; « Visite » (les-etapes) `pixels` sans changement listé. Transition de page par aplat plein (d-90-transition-b). Pas de mouvement au repos. |
| Accessibilité | 7,5 | 0 violation sur les 6 pages du site ; 404 : `color-contrast` serious 4,36:1 (note KYW sur #fbfaf8) ; focus visible partout ; pas de lien d'évitement. |
| WPO | 7,0 | LCP mobile throttlé 1,0 à 2,3 s (rendez-vous 1008 ms, services 2316 ms), CLS 0 partout, FPS 57 à 60. `/realisations/` ~2,7 Mo dont 2,6 Mo d'images : à 390 px les photos s'affichent à moitié décodées (realisations m-03 : trois aplats bruns sous des photos tronquées). |
| Responsive | 7,5 | Aucun débordement, 0 cible tactile trop petite sur le site ; mobile lisible, nav visible en deux lignes (m-01). |
| Markup / méta | 7,0 | Méta complètes, mention « Maquette KYW, certaines données sont illustratives » et signature KYW sur chaque page. |

## Lecture étalon

Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/etalon-jury3.png` (home d-01-hero, home d-04 « 04 Élévation »,
schaerholzbau `desktop-frame-2.png`).

**Verdict : `proche`.** La consigne « un trait unique et franc qui structure chaque étape sur un aplat de couleur
pleine, avec une hiérarchie nette entre numéro, titre et image » est tenue : sur d-04, aplat gris plein, « 04 » en
chiffres légers puis titre slab gras, trait rouge plein cadre, plaquette « 04 » qui accroche l'image, légende puis CTA ;
la lecture est aussi claire que l'étalon. Ce qui manque pour `egal` : l'étalon a des marges plus généreuses et des
visuels nets et homogènes (isométries au trait, photo N&B traitée), alors que le gabarit pose des photos de téléphone
de qualité inégale (d-01 flou à grande taille) et laisse des vides non composés (d-03, d-06).

## Lecture métier

- **Parcours principal V1 (rendez-vous)** : bouton « Rendez-vous » noir en haut à droite sur les 7 pages, desktop et
  mobile (m-01 de chaque page), plus CTA par étape et liens de pied de page : trouvable en moins de 3 s, à 1 clic de
  chaque page. V2 (devis) : entrée « Devis » dans la nav et lien sous les CTA (services d-01, rendez-vous d-05). OK.
- **Contenus obligatoires** (`fiche-metier.json`) :
  - Services par type de travaux : oui, 6 blocs avec sous-prestations (services d-01 à d-05).
  - Réalisations : oui, regroupées, filtres par type (Rénovation, Extension, Construction neuve, Intérieur) ; manquent
    commune, année, surface, durée et le filtre par commune (realisations d-01 à d-06). Partiel.
  - Méthode de chantier : oui, 6 étapes de gros œuvre + « Le chantier et la réception » (gabarits-item m-05) +
    « Ce qui se passe après » sur le devis (devis m-04). Visite, devis, permis, réception présents ; durées absentes.
  - Demande de devis : oui, formulaire qualifiant + téléphone + délai (marqué « exemple ») + pièces jointes (devis d-02 à d-04).
  - Zone d'intervention : oui, « Malonne, province de Namur, province de Hainaut, Brabant wallon » (services d-07).
  - Garanties et conformité : oui, BCE, TVA, accès à la profession avec source KBO ; pas de décennale affirmée (correct
    sans preuve).
- **Données d'exemple marquées** : oui partout où elles s'affichent (« texte d'exemple » sur les textes d'étapes et de
  fiches, « exemple » sur délai de réponse, créneaux, ordre des étapes, TVA 6 %). Équipe, ancienneté, BCE vérifiées
  dans `data/portfolio-entreprise-generale/client/` : sourcées.

## Corrections, les plus rentables d'abord

1. **F1 · usabilite** : home d-01 et `/les-etapes/` d-01 (et d-91-after-nav) montrent le même hero, le même sommaire
   et les mêmes six étapes : le clic « Les étapes » ne mène nulle part de neuf, et l'accueil ne dit pas ce que fait
   l'entreprise (construction, rénovation, extension) au-delà du gros œuvre. Faire de la home un accueil court
   (une phrase de métier, 3 étapes en aperçu avec lien vers `/les-etapes/`, 3 réalisations, services en une ligne,
   zone, rendez-vous) et garder le récit complet sur `/les-etapes/`.
2. **F2 · design** : vides non composés. d-03 : ~200 px de fond vide entre la légende « Album Garage et piscine » et
   « 03 Dalle » ; d-06 : tiers droit vide et bouton « Toutes les réalisations » perdu en bas à droite. Resserrer
   l'espacement entre étapes (≈ 120 px) et placer le bouton sous les photos, aligné sur la colonne de gauche, ou
   remplir le tiers droit par une troisième photo ou la fiche (commune, type, année).
3. **F2 · design** : photos basse définition agrandies. d-01 : la façade d'entrée, en 860 px de large, est floue
   (joints de briques et porte baveux). Réserver les grands formats aux photos les plus nettes et passer les photos
   faibles en vignette (≤ 410 px), comme la seconde colonne de d-04.
4. **F2 · creativite** : le cordeau est le même trait à chaque étape (d-03, d-04, d-05, devis d-01) ; varier son
   accroche selon l'étape (légère pente, longueur qui s'arrête sur la plaquette, poussière de craie plus marquée à
   l'impact) et le faire porter aussi sur les pages Services et Réalisations (services d-01 n'en a pas sous le titre).
5. **F2 · design** : pages intérieures sous-dimensionnées par rapport à la home. realisations d-01 : titres de fiche
   (« Annexe bardée de bois et terrasse ») petits et descriptions en ~13 px à 1440 ; services d-02 à d-05 : listes de
   prestations en ~12 px. Monter les titres de fiche au niveau des titres d'étape de la home et le texte à 16 px.
6. **F2 · technique** : `/realisations/` pèse ~2,7 Mo, et à 390 px throttlé les photos sont affichées à moitié
   décodées (realisations m-03). Servir des tailles adaptées (`srcset`, 800 px max sur mobile, AVIF/WebP) et un
   placeholder de couleur moyenne plutôt qu'un aplat brun.
7. **F2 · contenu** : fiches de réalisation sans commune, année, surface ni durée, et pas de filtre par commune
   (realisations d-01 à d-06), alors que la fiche métier en fait le cœur de V5. Ajouter une ligne de fiche par
   réalisation, marquée « exemple » quand la donnée n'est pas sourcée.
8. **F3 · usabilite** : 404 (404 d-01) = page générique de la collection (« maquettes de sites de restaurants
   namurois »), sans nav du site, liens sans survol (`noHoverChange` ×2), note KYW à 4,36:1. Servir la `404.html` du
   gabarit, avec la nav et le bouton Rendez-vous.
9. **F3 · usabilite** : pas de lien d'évitement en premier arrêt clavier (QA, home et les-etapes) ; en ajouter un.
10. **F3 · technique** : bouton « Visite » (les-etapes, `react: pixels`, `changed: []`) sans retour de survol visible ;
    lui donner le même traitement que les autres boutons.
11. **F3 · contenu** : phrase répétée « Type de travaux : Construction neuve » sur `/realisations/` (audit WARN) :
    varier ou supprimer la répétition.

## Mesures

- LCP mobile (throttlé) : home 2000 ms, les-etapes 1320 ms, realisations 2056 ms, services 2316 ms, devis 1248 ms,
  rendez-vous 1008 ms. CLS 0 partout. FPS scroll 57 à 60.
- Axe : 0 violation sur les 6 pages du site ; 404 : 1 serious (`color-contrast`, 2 nœuds).
- Débordement : aucun. `noHoverChange` : 404 seulement (2). Mouvement au repos : non.
- Audit : 0 FAIL, 3 WARN (phrase répétée, pas de robots.txt, pas de sitemap). Page la plus lourde : `/realisations/` ~2,7 Mo.
- Non noté : ce que des images fixes ne montrent pas (sensation du mouvement, claquement du cordeau).

## Verdict

**`A_REVISER`.** Note pondérée 7,1 < 8 (`seuil_jury`), un F1 (home et Les étapes en doublon). Étalon `proche`, 0 F0.
Passe 3 = `passes_max` : la décision de garder ou d'écarter le gabarit revient à l'orchestrateur.
