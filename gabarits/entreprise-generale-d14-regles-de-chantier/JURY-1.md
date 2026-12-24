# Jury 1 : entreprise-generale-d14-regles-de-chantier (« Règles de chantier »)

Estimation, sans lien avec Awwwards. **Auto-notation** (aucun outil Agent dans cette session : pas de sous-agent
critique neuf). Le juge n'a pas construit le site et n'a pas lu son code source, mais il a lu le pitch de la direction :
la note n'est donc pas strictement aveugle. 5 pages, le 22/12/2026, build du 22/12 21:22 (captures postérieures au
build, vérifié par les dates).

Preuves : `.shots-entreprise-generale-d14-regles-de-chantier-jury1/` (`home/`, `gabarits-item/` = chantiers, et
ajoutées par ce jury : `devis/`, `services/`, `404-site/` = vraie 404 du gabarit, `planche-etalon.png`). Le dossier
`404/` de la QA est la 404 générique du dépôt (« restaurants namurois »), pas celle du gabarit : sa violation axe
`color-contrast` n'est pas imputée au gabarit.

**L'idée, telle que lue :** un manifeste d'affiche en capitales condensées noires sur blanc, cinq engagements numérotés
en rouge qui remplissent la largeur, un par écran, et le numéro du patron en bandeau rouge pour finir.

**Note pondérée du critique : 6,9** (0,4 × 7,0 + 0,3 × 7,0 + 0,2 × 6,5 + 0,1 × 7,0)
**Estimation jury : environ 8,0** (critique + 1,1, décalage de `calibration.md`)
**Bande (estimation) :** zone Site of the Day (7,2 et plus), au seuil bas.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : « CINQ RÈGLES » en League Gothic sur toute la largeur, la page tient comme affiche ; `home/d-03`, `d-04` : multi-corps (TRANSPARENCE / DU DEVIS / À LA FIN DE / CHANTIER) calé au pixel, numéro rouge en colonne 1, filet rouge ; `home/d-07` : bandeau rouge 0479 25 26 16 ; `404-site/d-01` : « Règle 0 : cette page n'existe pas. » Retenu sous 8 : les filets verticaux de la grille traversent le texte courant (`services/d-01` « envergure à », « nivellement », « pierre bleue » ; `services/d-03` « bardage » ; `devis/d-04` « 5020 » ; `gabarits-item/d-01` « confirmer ») ; cellules mortes (`services/d-06` bande vide sous « Aides » et filet doublé sous l'en-tête ; `home/m-05` bloc vide sous « Le détail des services ») ; l'accent de « RÈGLE » mord le « 00 » rouge (`404-site/d-01`) ; formulaire de devis générique (`devis/d-02`). |
| Usabilité (30 %) | 7,0 | Nav à 4 entrées et numéro dans l'en-tête sur chaque page ; barre mobile « Appeler / Devis » collante (`home/m-01`) ; LCP mobile throttlé 1084 ms (accueil), 996 (chantiers), 872 (devis), 1016 (services) ; CLS 0 ; 60 i/s ; axe 0 violation sur les 4 pages du gabarit ; lien d'évitement ; focus visibles. Retenu sous 8 : toutes les cibles principales répondent par une couleur seule (`hover.colorOnly` 6 sur l'accueil, 6 sur devis, 4 sur chantiers ; `noHoverChange` : le logo) sauf les lignes de services qui s'inversent en noir (`home/h-05-hover`) ; changement de page sec ; photos de chantiers en vignettes de 240 px sans agrandissement visible (`gabarits-item/d-02`). |
| Créativité (20 %) | 6,5 | L'idée est propre au client (ses cinq engagements publiés, numérotés, la « règle 0 » en 404) et pilote la mise en page de l'accueil. Mais le langage (grandes capitales condensées, grille suisse, rouge et noir) est un registre connu ; il n'irrigue pas chantiers, services ni devis, qui redeviennent des listes et un formulaire standards (`gabarits-item/d-02`, `services/d-03`, `devis/d-02`). Pas de moment signature au-delà du remplissage typographique. |
| Contenu (10 %) | 7,0 | Copie sourcée du site client (cinq engagements, « travail contrôlé étape après étape », « présent chaque jour sur le chantier », 08:00-19:00, devis gratuit, BCE) ; prestations détaillées (`services/d-01`) ; chantiers marqués « exemple » un par un. Manquent la méthode de chantier et une zone d'intervention visible (voir lecture métier). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Un h1 par page, h2 ordonnés, titres et descriptions uniques, vraie 404 du gabarit ; robots.txt et sitemap présents dans `dist/` (WARN de l'audit = faux positifs sous `base`). |
| Animations/Transitions | 5 | Immobile assumé par la direction (M0) : aucune transition entre pages (`d-90` identiques), survols en couleur seule hors lignes de services. |
| Accessibilité | 8 | axe 0 violation sur accueil, chantiers, services, devis ; lien d'évitement ; focus visibles ; `hiddenText` 0 en mouvement réduit. |
| WPO | 8 | LCP mobile throttlé ≤ 1,1 s, CLS 0, pas de loader ; page la plus lourde `/chantiers/` ~1,5 Mo. |
| Responsive | 8 | Pas de débordement, 0 petite cible sur les pages du gabarit, mobile recomposé (`home/m-01`, `devis/m-02`) ; défaut : paragraphe gris collé au premier libellé (`devis/m-02`). |
| Markup/Méta | 8 | OG propre au gabarit (`public/og.jpg` = affiche « CINQ RÈGLES »), noindex, favicon, viewport. |

## Lecture étalon (elicyon.com, `captures/elicyon/desktop-frame-1.png`)

Planche : `.shots-entreprise-generale-d14-regles-de-chantier-jury1/planche-etalon.png` (hero, frame « 04
TRANSPARENCE », étalon). **`proche`.** Le gabarit tient la comparaison sur le point demandé : des mots seuls, à des
corps très différents (TRANSPARENCE pleine largeur, DU DEVIS / À LA FIN DE au tiers, CHANTIER aux deux tiers), qui
portent l'écran sans image ni effet (`home/d-04`, `d-03`). Il reste en dessous sur le soin du détail : elicyon décale
ses lignes et joue sur la valeur (gris / noir) pour rythmer la lecture ; ici chaque règle est justifiée à gauche sur la
même colonne, et les filets de grille qui traversent le texte ailleurs dans le site trahissent un système moins fini.

## Lecture métier

- **Parcours V2 (devis)** : trouvable en moins de 3 s et à 1 clic depuis chaque page (entrée « Devis » de la nav,
  numéro dans l'en-tête, barre mobile « Appeler / Devis », bouton « Demander un devis » dans le hero et sur services,
  lien dans le pied, bouton sur la 404). Formulaire : type de travaux, commune, surface, budget, échéance, projet, nom,
  téléphone ; marqué « formulaire de démonstration » ; photos à joindre à l'e-mail. Pas de délai de réponse (non
  prouvé, ne pas l'inventer).
- **Parcours V5 (réalisations)** : page Chantiers à 1 clic, 7 chantiers avec type, photo, « Autres photos (n) »,
  chacun marqué « exemple » et un chapeau « Titres descriptifs d'exemple, à confirmer ». Ni filtre par type ni
  commune/année (données absentes : à juste titre non inventées).
- **Contenus obligatoires** : services (oui, 6 prestations détaillées) ; réalisations (oui) ; demande de devis
  (oui) ; garanties (oui, BCE) ; **méthode de chantier : absente** de toutes les pages alors que `donnees.json`
  contient `methode` (étapes 2 et 4 prouvées, 1, 3, 5 marquées illustratives) ; **zone d'intervention : seulement
  dans une question repliée du devis** (« Où intervenez-vous ? ») et dans le JSON-LD, invisible ailleurs.
- **Marquage des données d'exemple** : présent là où elles s'affichent (badges « exemple » sur chantiers et TVA 6 %,
  mention du formulaire, mention KYW du pied).

## Corrections, les plus rentables d'abord

1. **F1 · contenu** · Méthode de chantier absente (contenu obligatoire). Ajouter une section courte sur l'accueil
   (après la règle 05 ou dans la section devis) : étapes de `donnees.methode`, numérotées comme les règles, étapes 1,
   3, 5 marquées « exemple », sans durée.
2. **F2 · design** · Les filets verticaux de la grille traversent le texte courant (`services/d-01`, `d-03`,
   `devis/d-04`, `gabarits-item/d-01`). Les masquer derrière les blocs de texte (fond blanc sur le bloc) ou les
   arrêter aux sections de titre.
3. **F2 · contenu** · Zone d'intervention invisible : la sortir de la FAQ repliée en une ligne visible (accueil, bloc
   devis ou pied : « Province de Namur, Hainaut, Brabant wallon »).
4. **F2 · usabilite** · Survols en couleur seule sur les cibles principales (`colorOnly` 4 à 6 par page). Étendre
   à tous les liens principaux l'inversion noire des lignes de services (`home/h-05-hover`), qui reste immobile et
   tient la direction.
5. **F2 · design** · Cellules et bandes mortes : bande vide sous « Aides » et filet doublé sous l'en-tête
   (`services/d-06`), bloc vide sous « Le détail des services » en mobile (`home/m-05`). Resserrer.
6. **F2 · creativite** · Le manifeste s'arrête à l'accueil : chantiers, services et devis sont des listes et un
   formulaire standards. Porter la composition multi-corps aux titres de chantiers ou numéroter les blocs du devis
   comme des règles.
7. **F2 · design** · `404-site/d-01` : l'accent de « RÈGLE » touche le bas du « 00 » rouge ; ajouter l'interligne.
8. **F3 · usabilite** · Vignettes de chantiers à 240 px sur bureau (`gabarits-item/d-02`) : agrandir la photo
   principale (2 colonnes) puisque c'est la seule preuve visuelle du site.
9. **F3 · design** · Zéros barrés d'Atkinson Hyperlegible dans l'adresse, les heures et la TVA (« 5Ø2Ø »,
   « Ø8:ØØ ») : composer ces chiffres en League Gothic ou désactiver la variante (`font-feature-settings`).
10. **F3 · responsive** · `devis/m-02` : paragraphe gris collé au libellé « Type de travaux » ; ajouter l'espace.

## Mesures

LCP mobile throttlé 872 à 1084 ms, CLS 0, pas de loader, 60 i/s ; axe 0 violation sur les 4 pages du gabarit ;
débordement 0 ; petites cibles 0 ; `noHoverChange` 1 par page (logo) ; `colorOnly` 4 à 6 ; aucun mouvement au repos ;
audit 0 FAIL, 2 WARN (robots, sitemap : faux positifs sous `base`, fichiers présents dans `dist/`).
Non noté : ce que des images fixes ne montrent pas.

## Verdict

**A_REVISER** : note pondérée du critique 6,9 < seuil 8 ; une F1 (méthode de chantier absente). Étalon `proche` ;
0 F0.
