# Jury 1 — installation-electrique-d15 « Vantaux ouverts »

Estimation seulement, sans lien avec Awwwards. **Note du critique faite par le jury lui-même, en aveugle sur le code**
(je n'ai pas d'outil Agent dans ce run et n'ai lu ni les sources, ni DESIGN.md, ni de jury précédent). Elle porte sur
8 types de page, le 23/12/2026 : home, neuf-extension, projet, contact, realisations, realisations/chapelle-strip-led,
conformite et la 404 globale. Les cinq pages intérieures ont été capturées par moi en complément (le crawl de
QA-jury1 n'avait rendu que home, item et 404). Serveur sur le port 4529.

Preuves : `.shots-installation-electrique-d15-jury1/<page>/`, audit dans `QA-jury1.md`, mesure de débordement 360/390
dans `.logs/d15j1-mes.log`.

**L'idée telle que le critique la lit :** l'électricien comme artisan de la lumière. Un bandeau vert et un cadre noir
encadrent une photo de chantier réelle en portrait (la chapelle éclairée), sous un titre en grotesque étendue,
« Câbler, puis éclairer. ».
**Note du critique (stricte) : 6,85** (0,4 × 7,0 + 0,3 × 7,0 + 0,2 × 6,5 + 0,1 × 6,5)
**Estimation jury : environ 7,9** (6,85 + 1,1 = 7,95, sous le seuil de 8)
**Fourchette :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | home/d-01-hero : composition en trois bandes (vert, cadre noir, ivoire) tenue, grotesque étendue, palette à trois tons. Mais les heros intérieurs sont identiques sur toutes les pages (projet, contact, realisations, chapelle, conformite : d-01-hero). Les listes de services de gabarits-item/d-03 et d-04 sont à ~12 px et denses. Les champs fichier sont natifs, non stylés (projet/d-03). La grille de realisations/d-02 et d-03 est éclatée, avec des vignettes petites et des légendes à ~11 px. |
| Usabilité (30 %) | 7,0 | Sur mobile, Appeler, Projet et Menu restent visibles (m-01, et `stickyCall` vrai de 360 à 390). Le lien d'évitement est le premier arrêt de focus (`keyboard.stops[0]` = « Aller au contenu »), le focus est visible (k-02, k-03), aucun débordement à 360 ni 390. En contrepartie : le devis est un long formulaire d'un seul tenant (projet/d-02, d-03), les réalisations n'ont pas de filtre et 8 cibles mobiles font 17 px de haut. |
| Créativité (20 %) | 6,5 | Le cadre portrait et le vantail vert sont une vraie signature en ouverture (home/d-01). Mais le même gabarit de hero se répète sur 22 pages et rien ne relaie l'idée plus bas : le reste est une mise en page éditoriale standard (d-03 à d-07). L'ouverture animée des vantaux ne se juge pas sur des images fixes. |
| Contenu (10 %) | 6,5 | Photos de chantier réelles, données du client (adresse, TVA, horaires, « à partir de 150 € HTVA », garantie de 5 ans). La fiche chapelle tient en une phrase et une ligne de matériel, sans commune, année ni contrainte. Pas de délai de réponse au devis, pas de consignes d'urgence. Les données d'exemple sont marquées (« Texte de maquette », « Illustratif », « Formulaire de démonstration »). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,0 | Titres hiérarchisés, pages titrées ; avertissements audit : ni robots.txt ni sitemap (sans enjeu pour une maquette en noindex) |
| Animations/Transitions | 6,5 | Survols réels (h-02 : le bouton passe au noir ; h-03, h-07 : soulignement animé), mais la carte photo ne réagit que par le soulignement du titre (h-04). Pas de mouvement au repos (`idleMotion: false`). |
| Accessibilité | 7,5 | 0 violation axe sur les pages du gabarit (9 contrastes à revoir), lien d'évitement, focus visible |
| WPO | 8,0 | LCP 260 ms en desktop et 1 808 ms sur mobile bridé, CLS 0 ; page realisations ~1,8 Mo dont 1,7 Mo d'images |
| Responsive | 7,5 | 0 élément de `main` hors écran à 360 et 390 sur 5 pages ; 8 petites cibles (17 px de haut) |
| Balisage/Métadonnées | 7,0 | « Phrase répétée » sur neuf-extension (« à partir de 55 € HTVA » deux fois) |

## Lecture étalon (havenconstructions, desktop-frame-1) : `proche`

Planche à deux : `home/d-01-hero.png` à côté de `captures/havenconstructions/desktop-frame-1.png`. Le gabarit tient la
retenue demandée : une seule photo du client, cadrée en portrait, et une typographie d'entreprise solide. Il perd sur
deux points :
- L'équilibre. L'étalon est symétrique et aéré autour de l'image. Ici, la colonne de droite est vide sur ses deux tiers
  supérieurs et le texte tombe au pied, ce qui fait lire le hero comme penché à gauche.
- Le soin du détail. L'étalon ne garde que trois mots en ouverture. Ici, la barre de navigation (5 liens, le téléphone,
  un bouton) rivalise avec la photo.

Sur la frame la plus forte (realisations/chapelle, d-01), la comparaison tient. Le gabarit est proche, pas égal.

## Lecture métier (parcours principal V5, puis V2 et V3)

- **Trouvable en 3 s, à 1 clic.** Oui. « Réalisations » est dans la navigation desktop de toutes les pages et dans le
  menu mobile. « Projet » (devis) et le téléphone sont visibles partout, y compris collés en haut sur mobile.
- **Contenus obligatoires de la fiche métier :**
  - Services par besoin : **absents**. Les services sont rangés par type de travaux (neuf, éclairage, autoconstruction),
    pas par situation du client (« PV négatif », « je veux une borne », « plus de courant »).
  - Parcours RGIE : **partiel**. Trois étapes, le délai de 18 mois et les documents sont là. Il manque l'étape de la
    visite par l'organisme agréé et le partage des rôles entre l'électricien et l'organisme.
  - Réalisations : **faibles pour un parcours principal**. Pas de filtre par type. Les fiches (chapelle) n'ont ni
    commune, ni année, ni puissance, ni contrainte, ni avant/après.
  - Urgence : **partiel**. Le bouton d'appel est persistant et les horaires sont donnés. Les plages et frais sont
    « à confirmer » (marqué). Il n'y a aucune consigne de sécurité (couper, ne pas réarmer).
  - Zone : **présente** (liste de communes), sans rayon en km.
  - Certifications : **présentes**, et marquées honnêtement « à confirmer, aucune publiée ».
  - Devis qualifiant : **partiel**. Les bons champs sont là (type de travaux, bâtiment, année, commune, PV, photo du
    tableau, plans, échéance), mais en une seule étape, sans délai de réponse ni option de visite technique.
  - FAQ : **présente**.
- **Marquage des données d'exemple :** bon là où elles s'affichent (textes de maquette, répartition illustrative,
  badge « Illustratif », formulaire de démonstration, mention en pied de page).

## Corrections, les plus rentables d'abord

1. **F1 · contenu.** Fiches réalisations (realisations/chapelle-strip-led, d-02 et d-03) : c'est le parcours principal
   V5, et chaque fiche tient en une phrase. Ajouter un bloc de données (commune, année, type, nombre de points ou
   puissance, matériel, contrainte), un texte de 3 à 4 lignes et, si les photos existent, un avant/après. Marquer
   « illustratif » ce qui n'est pas prouvé.
2. **F2 · créativité.** Le même hero à vantail se répète sur toutes les pages intérieures (projet, contact,
   realisations, conformite : d-01). Le réserver à l'accueil et donner aux pages intérieures une ouverture plus courte,
   propre au type de page : l'index d'abord pour les réalisations, une grande photo portrait avec la fiche de données
   en regard pour une réalisation.
3. **F2 · contenu.** Ajouter sur l'accueil une entrée « Services par besoin » rangée par situation du client, de 4 à 6
   cas, chacun avec ce qui est inclus et un lien.
4. **F2 · usabilité.** Réalisations (d-02, d-03) : ajouter des filtres par type (rénovation, bornes, photovoltaïque,
   domotique, tertiaire). Ranger la grille éclatée en rangées lisibles, avec des vignettes plus grandes et des légendes
   à 14 px au moins.
5. **F2 · usabilité.** Devis (projet, d-02 et d-03) : découper le formulaire en 2 à 4 étapes, annoncer un délai de
   réponse (marqué illustratif), proposer l'option de visite technique et styliser les champs fichier natifs
   (« Choose File »).
6. **F2 · contenu.** Urgence : ajouter les consignes en attendant l'électricien (couper au disjoncteur, ne pas
   réarmer), la zone de dépannage et les frais, marqués s'ils ne sont pas prouvés. Conformité : ajouter l'étape de la
   visite par l'organisme agréé et préciser qui fait quoi.
7. **F2 · design.** Listes de services (gabarits-item, d-03 et d-04) : corps de texte à ~12 px, sous-listes sur deux
   colonnes serrées. Passer à 16 px et donner une hiérarchie (titre, phrase, puces).
8. **F3 · design.** Hero de l'accueil (d-01) : les deux tiers supérieurs de la colonne droite sont vides. Y ancrer la
   légende de la photo (lieu, type, année) ou centrer le bloc pour rééquilibrer.
9. **F3 · usabilité.** 8 cibles mobiles de 17 px de haut (liens du pied de page) : les porter à 44 px de zone tactile.
10. **F3 · design.** Cartes photo (h-04) : seul le titre se souligne au survol. Faire aussi réagir l'image (léger zoom
    ou voile).
11. **F3 · technique.** Supprimer la phrase répétée « à partir de 55 € HTVA » sur neuf-extension.

Hors gabarit : la 404 capturée par le shoot est la 404 globale du dépôt (« maquettes de sites de restaurants
namurois »). Le gabarit a sa propre 404 (« Derrière cette porte, il n'y a rien. »).

## Verdict : `A_REVISER`

Estimation jury environ 7,9 (7,95), sous le seuil de 8. Étalon `proche`. 0 F0, mais 1 F1 (fiches réalisations du
parcours principal). Les corrections 1 à 5 sont celles qui font le plus monter la note.
