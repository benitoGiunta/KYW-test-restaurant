# Jury 2 : installation-electrique-d15 « Vantaux ouverts »

Estimation seulement, sans lien avec Awwwards. **Note faite par le jury lui-même** (pas d'outil de sous-agent dans
cette session), en aveugle sur le code : ni source, ni DESIGN.md, ni JURY-1 ni REVISION-1 lus pour noter. Preuves :
7 types de pages, le 23/12/2026.

Preuves : `.shots-installation-electrique-d15-jury2/` (shoot complet de QA-jury2 pour home, neuf-extension, 404 ;
shoots ajoutés par le jury pour `realisations/`, `realisations/chapelle-strip-led/`, `projet/`, `conformite/` ; captures
`extra/` pour contact, certifications et le 404 propre au gabarit ; `etalon-d15.png`), `audit.txt` (copie de
`.logs/installation-electrique-d15-jury2-audit.log`), mesure de débordement à 360 et 390 px sur 11 pages
(`.logs/jury2-d15-ovf.log`). Serveur : port 4529, arrêté en fin.

**L'idée, lue sur les captures :** un électricien namurois qui se présente par ses chantiers d'éclairage, derrière un
grand vantail vert qui porte le titre, une photo de chantier en cadre portrait et une typographie très large.

**Note du critique (stricte) : 7,30** (0,4 × 7,3 + 0,3 × 7,6 + 0,2 × 6,9 + 0,1 × 7,2)
**Estimation jury : environ 8,4** (7,30 + 1,1)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | home/d-01 : trois bandes vert, noir, crème, cadre portrait centré, titre « Câbler, puis éclairer. » en capitale très large, bonne tension. Système tenu sur toutes les pages (palette, filets, boutons pleins). Mais les pages intérieures réutilisent la même tête avec une photo petite dans un grand panneau noir et le haut de la colonne droite vide (gabarits-item/d-01, projet/d-01, extra/d-contact). home/d-03 : la vignette ronde de la salle de bains rompt le système de cadres droits. Photos de chantier au téléphone, dominante chaude. |
| Usabilité (30 %) | 7,6 | Nav claire avec téléphone et bouton « Projet » sur chaque page (d-01 de toutes les pages) ; mobile : « Appeler / Projet / Menu » fixés en tête (m-01 à m-06). Filtres sur réalisations (realisations/d-01). Devis en 4 étapes avec délai annoncé (projet/d-02). 0 débordement à 360 et 390 sur 11 pages, CLS 0, lien d'évitement en premier (`keyboard.stops[0]` = « Aller au contenu »), pas de piège clavier. 8 cibles mobiles petites (liens du pied). |
| Créativité (20 %) | 6,9 | Transition de page en vantail vert qui balaie l'écran (home/d-90-a à c) : le motif tient l'idée. Hors tête et transition, sections classiques (listes à tirets, grilles de vignettes, accordéon). L'ouverture des vantaux au chargement n'est pas visible en image fixe (d-00 montre l'état final) : non notée. |
| Contenu (10 %) | 7,2 | Vraies photos du client, services par situation (« Une panne électrique ? », « Vente, raccordement ou contrôle négatif », home/d-02), parcours RGIE en 4 étapes avec 18 mois, documents et qui fait quoi (conformite/d-02 à d-04), consignes d'attente et tarif de dépannage (extra/d-contact-urgence), communes desservies, tarifs « à partir de » (gabarits-item/d-05). Fiches réalisations minces : commune, année, ampleur « à confirmer » (realisation-item/d-01). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,0 | audit : 0 FAIL, 2 WARN (robots.txt et sitemap introuvables à la racine du serveur local, alors que `robots.txt` et `sitemap-index.xml` sont dans `dist/` : artefact du préfixe). |
| Animations/Transitions | 6,5 | Transition vantail (d-90). Survol : bouton vert foncé vers presque noir seulement (h-01, h-02), vignette projet : titre souligné, image inchangée (h-04). |
| Accessibilité | 7,5 | 0 violation axe sérieuse sur les 6 pages du gabarit, 7 à 9 contrastes à vérifier par page, focus visible partout. |
| WPO | 8,0 | LCP mobile 1,7 s (home), 1,1 s (item), CLS 0, FPS 56 à 60 ; page réalisations la plus lourde ~1,8 Mo dont 1,7 Mo d'images. |
| Responsive | 7,5 | Mesure 360 et 390 px : aucun élément de `main` hors écran sur 11 pages ; tête mobile empilée lisible (m-01). |
| Markup/Méta | 7,0 | noindex, og.jpg, favicon, mention maquette et pied KYW sur toutes les pages vues. |

## Lecture étalon (havenconstructions, desktop-frame-1) : `proche`

Planche `.shots-installation-electrique-d15-jury2/etalon-d15.png`. Points communs : une seule photo du client en cadre
portrait au centre, le reste de l'écran laissé à la typographie, une marque d'entreprise solide. Ce qui manque pour
`egal` : Haven tient sur un seul fond et deux mots, quand d15 empile trois aplats (vert, noir, crème) et trois blocs de
texte. La photo de la chapelle est forte mais c'est une photo de téléphone à dominante chaude, loin du soin de prise de
vue de l'étalon. Typographie : plus de caractère chez d15 (capitale très large), autant de rigueur d'alignement.

## Lecture métier

- **Parcours principal** (V2 devis, puis V5 réalisations, V3 urgence) : « Projet » est un bouton plein dans la nav de
  chaque page et reste fixé en tête sur mobile avec « Appeler » : trouvable en moins de 3 s, à 1 clic partout.
  « Réalisations » est dans la nav desktop. Le téléphone est cliquable sans défiler sur mobile.
- **Contenus obligatoires** : services par besoin (home/d-02) présents ; parcours RGIE (conformite) complet ;
  réalisations filtrables (realisations/d-01) mais fiches sans commune, année ni ampleur pour la chapelle, sans
  avant/après ; urgence et consignes (contact) présentes ; zone d'intervention en communes (contact) ;
  certifications : « à confirmer, aucune publiée » (certifications, marqué Illustratif) ; devis en 4 étapes (projet ;
  seule l'étape 1 est visible en capture, les pièces jointes ne sont pas vérifiables en image fixe).
- **Données d'exemple marquées** là où elles s'affichent : étiquettes « Illustratif » (délai de réponse, contrainte de
  chantier, consignes, certifications), « à confirmer » en italique, « Texte de maquette, à valider par Dyvelec »
  sous les textes de fiche. Rien d'inventé non marqué n'a été relevé.

## Corrections, les plus rentables d'abord

1. **F2 · design.** Têtes des pages intérieures (gabarits-item/d-01, projet/d-01, extra/d-contact, extra/d-certifications) :
   la photo occupe ~370 px dans un panneau noir de 400 px, et le haut de la colonne droite reste vide sur 260 px. Donner
   à la photo toute la hauteur du panneau en cadre portrait, comme sur l'accueil, ou faire varier la tête selon la page.
2. **F2 · contenu.** Fiche chapelle (realisation-item/d-01) : 3 des 6 lignes disent « à confirmer ». Masquer les lignes
   vides plutôt que les afficher, renseigner commune et année là où la donnée du client existe (Annevoie est connu
   ailleurs), ajouter une deuxième photo ou un avant/après du tableau.
3. **F2 · design.** Survols (h-01, h-02, h-04) : le bouton passe du vert foncé au presque noir, la vignette ne bouge pas.
   Donner une vraie réponse : remplissage ou glissement en vantail sur les boutons, recadrage léger ou volet sur l'image
   des vignettes projet.
4. **F2 · créativité.** Section réalisations de l'accueil (home/d-03) : la vignette ronde de la salle de bains sort du
   système de cadres droits. Rester sur des cadres portrait et paysage, et reprendre le vantail (ouverture au survol ou
   à l'entrée) dans cette section, la seule où le motif peut vivre hors de la tête.
5. **F3 · usabilité.** 8 cibles tactiles petites sur mobile (liens du pied de page, ~17 px) : porter la zone à 44 px.
6. **F3 · design.** Accueil, colonne droite (home/d-01) : les deux tiers supérieurs vides entre la légende et la
   baseline. Acceptable par retenue, mais la légende y flotte ; l'aligner sur le haut du cadre photo.
7. **F3 · technique (collection, hors gabarit).** Sous préfixe, une adresse manquante sert le 404 global de la
   collection (« maquettes de sites de restaurants namurois », note du pied à 4,36:1 de contraste) au lieu du 404 du
   gabarit, qui est réussi (extra/d-404 : « Derrière cette porte, il n'y a rien. »). À traiter au niveau de `dist/`.

## Verdict : `ACCEPTE`

Estimation jury environ 8,4 (note stricte 7,30 + 1,1), seuil 8 atteint. Étalon `proche`. 0 F0, 0 F1. Les corrections
F2 et F3 ci-dessus restent utiles mais ne bloquent pas.
