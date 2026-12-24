# Jury 2 — gabarits/installation-electrique-d02 (direction d02 « Tas de chantiers »), passe 2

Estimation, sans lien avec Awwwards. 23/12/2026. Serveur local `serve.mjs dist --port 4503` (arrêté en fin).

**Méthode et limite d'indépendance.** Je n'ai pas d'outil de sous-agent dans cette session : la note est une
**note propre (self-score)**, faite sous le critic brief de `references/quality-bar.md`, uniquement sur les captures et
les mesures. Je n'ai lu ni le code source, ni DESIGN.md, ni JURY-1, ni REVISION-1. J'ai lu le pitch et le
`reference_etalon` de la direction (pour la lecture étalon), ce qu'un critique aveugle n'aurait pas lu.

Preuves : `.shots-installation-electrique-d02-jury2/` (home, realisations `gabarits-item`, 404 du QA ; ajoutées ici, page
par page, parce que le parcours V2 et la conformité manquaient : `devis/`, `conformite-rgie/`, `situations-conformite/`),
audit `.logs/installation-electrique-d02-jury2-audit.log`, mesure de débordement à 360 et 390 (`.logs/jury2-ovf.log`).
6 pages captées sur 24.

**L'idée, telle que lue à l'écran :** un électricien de Boninne qui dit tout faire en une phrase monumentale sur un aplat
cuivre, avec ses propres chantiers en tas de tirages, puis une liste de situations où chacun trouve la sienne.

**Note stricte du critique : 7,37** (0,4 × 7,4 + 0,3 × 7,5 + 0,2 × 7,3 + 0,1 × 7,0)
**Estimation jury : environ 8,5** (note stricte + 1,1)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,4 | `home/d-01-hero` : aplat cuivre plein, grotesque étendue en capitales sur 4 lignes, tas de 16 tirages dans la moitié basse droite, hiérarchie nette (2 CTA, nav, Devis plein / Appeler en filet). `home/d-03`, `d-04` : verbes de chapitre (CÂBLER) posés sur la photo, bande brun profond. Survols réels (`hover.png` : remplissage inversé sur tous les boutons, tirage qui se redresse avec légende sur carte cuivre). Retenu : légende écrasée sous « CONTRÔLER » (`conformite-rgie/d-03`), double titre répétitif en tête des pages intérieures (RÉALISATIONS + MONTRER, VOTRE DEVIS + DÉCRIRE, MISE EN CONFORMITÉ + CONTRÔLER), formulaire de devis sur un tiers de largeur dans une bande crème vide (`devis/d-04`), libellés de 2e colonne minuscules dans la liste des situations (`home/d-02`), photos de chantier de qualité inégale (dominantes, bruit). |
| Usabilité (30 %) | 7,5 | Devis et Appeler dans l'en-tête sur chaque page, bureau et mobile (`*/m-01-hero`), lien « Aller au contenu » en premier arrêt clavier (`keyboard.stops[0]`), focus visible (`k-01..04`), formulaire en 3 étapes qualifiant (`devis/m-02..04`), filtres de réalisations (`gabarits-item/d-01`), FAQ dépliable (`home/d-06`). Retenu : sur mobile la page Devis montre ~1,5 écran de photos avant le premier champ (`devis/m-01`, `m-02`) ; champ date en `mm/dd/yyyy` (`devis/m-04`). |
| Créativité (20 %) | 7,3 | Le tas de tirages est une signature propre au métier (vrais chantiers, pas d'images génériques) et se répète en vignette dans chaque en-tête (`gabarits-item/d-01`, `devis/d-01`) ; verbes d'action monumentaux sur photo. Le rangement du tas dans la liste ne se juge pas sur images fixes (non noté). Les pages intérieures reprennent toutes la même formule titre + verbe + tas réduit. |
| Contenu (10 %) | 7,0 | Données réelles et sourcées : adresse, TVA, horaires, communes (`home/m-06`), tarifs « à partir de 55 / 150 € HTVA » (repris du site actuel du client), témoignage attribué et dit « publié sur le site de l'entreprise » (`home/d-06`), pastilles « illustratif » là où c'est supposé (délai de réponse `devis/m-02`, certifications `home/m-04`). Retenu : fiches réalisations sans commune ni année ni puissance sauf Annevoie (`gabarits-item/d-02..06`) ; la page conformité liste trois prestations au lieu du parcours PV négatif → visite favorable (`conformite-rgie/d-03`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | titres de page propres (`Devis | Dyvelec`, `Mise en conformité RGIE | Dyvelec`) ; les WARN robots/sitemap de l'audit sont un faux positif d'hébergement (robots.txt et sitemap présents dans `dist/gabarits/installation-electrique-d02/`) |
| Animations/Transitions | 7 | survols réels sur toutes les cibles primaires, `noHoverChange` 0, curseur suiveur, rideau brun en transition (`home/d-90-transition-b`) ; pas de mouvement au repos |
| Accessibilité | 8 | axe 0 violation sur les 5 pages du gabarit, lien d'évitement, focus visible, cibles tactiles OK |
| WPO | 7,5 | LCP mobile 1,6 s, CLS mobile 0,045, FPS mobile 46 (home) ; home ~1,2 Mo dont 1,09 Mo d'images |
| Responsive | 7,5 | aucun débordement de page à 360/390 ; seuls hors cadre : la rangée de filtres « Copropriété » (conteneur `overflow-x: auto`, voulu) et deux tirages du tas sur réalisations (voulu) |
| Markup/Méta | 7 | noindex et mention « Maquette KYW, certaines données sont illustratives » présents ; pied KYW sur chaque page |

## Lecture étalon (breakthroughenergy, `captures/breakthroughenergy/desktop-frame-1.png`)

Planche à trois : `home/d-01-hero` / étalon / `home/d-04-scroll`. **Réponse : `proche`.**
Le gabarit tient l'essentiel : un seul aplat saturé, des photos nettes posées sans grille, une phrase qui porte la page,
et une typographie plus affirmée que l'étalon. Il reste en dessous sur le soin : l'étalon laisse respirer chaque image dans
le vide coloré, alors que le tas d02 est dense et ses tirages (photos de chantier du client) inégaux en lumière ; le quart
bas gauche du hero reste vide sous les deux CTA. La fluidité du rangement demandée par le cahier ne se vérifie pas sur
images fixes.

## Lecture métier

- **Parcours principal V2 (devis)** : bouton « Devis » plein dans l'en-tête de chaque page captée, bureau et mobile, à 1
  clic ; trouvable en 3 s. Formulaire qualifiant : type de travaux, type et année du bâtiment, commune, échéance, étape 2
  documents (photo du tableau). Point faible : sur mobile le premier champ arrive après ~1,5 écran de photos.
- **V3 (appeler)** : « Appeler » visible sans défiler sur mobile, numéro cliquable dans chaque en-tête de page intérieure.
- **Contenus obligatoires** : services par besoin (14 situations, `home/d-02`) ✔ ; réalisations filtrables ✔ mais fiches
  incomplètes ; conformité RGIE ✔ partiel (18 mois et documents présents, étapes du parcours et rôle de l'organisme
  agréé absents des captures) ; urgence et contact direct ✔ ; zone ✔ (pied de page, page /zone) ; certifications ✔ marquées
  « illustratif, à confirmer » ; devis qualifiant ✔ ; FAQ ✔.
- **Données d'exemple marquées là où elles s'affichent** : oui (pastilles « illustratif » ; mention de maquette en pied).
- Hors gabarit : la 404 captée est la 404 racine du dépôt (texte « maquettes de restaurants namurois », axe
  color-contrast ×2), pas `404.html` du gabarit.

## Corrections, les plus rentables d'abord

1. `F2` · design — `conformite-rgie/d-03` (et `d-01`) : la légende « Tableaux domotique et électrique, chantiers Dyvelec. »
   passe sous les lettres de « CONTRÔLER » et devient illisible. Placer la légende sous le tirage ou sous la ligne de base
   du verbe ; vérifier le même cas sur toutes les pages à verbe (MONTRER, DÉCRIRE, VÉRIFIER).
2. `F2` · usabilite — `devis/m-01`, `m-02` : sur la page de conversion, le tas occupe ~1,5 écran avant le premier champ.
   Sur mobile, réduire le tas à une bande de 160 px ou le passer après le formulaire. `devis/d-04` : le formulaire occupe
   un tiers d'une bande crème vide ; ajouter une seconde colonne utile (ce qui se passe après l'envoi, délai, visite
   technique, exemple de photo de tableau).
3. `F2` · contenu — `gabarits-item/d-02..06` : fiches réalisations sans commune, année, type ni puissance (seule Annevoie
   est localisée). Ajouter ces champs ou une pastille « illustratif » là où ils sont supposés.
4. `F2` · contenu — `conformite-rgie/d-03` : « Trois étapes » liste trois prestations. Remplacer par le parcours numéroté
   du PV négatif à la visite favorable (lecture du PV, devis, travaux, schémas, visite de l'organisme agréé), en disant ce
   que fait l'électricien et ce que fait l'organisme.
5. `F3` · design — pages intérieures : le verbe monumental (MONTRER, DÉCRIRE, CONTRÔLER) écrase le vrai titre placé au-dessus
   et la formule se répète à l'identique ; garder un seul titre dominant par page.
6. `F3` · design — `home/d-02` : libellés de service de la 2e colonne de la liste des situations trop petits à 1440 ; les
   passer à 14 px au moins.
7. `F3` · usabilite — `devis/m-04` : champ « Échéance » affiché `mm/dd/yyyy` ; forcer l'affichage jj/mm/aaaa.
8. `F3` · design — `hover.png` h-05/h-06 : le logo ne fait que pâlir au survol, seul traitement purement chromatique.

## Mesuré

LCP mobile 1624 ms (home), 1088 ms (réalisations) ; CLS mobile 0,045 / 0,002 ; FPS mobile 46 / 56 ; pas de loader ;
axe sérieux 0 sur les pages du gabarit (1 sur la 404 racine, hors gabarit) ; débordement de page 0 à 360 et 390 ;
`noHoverChange` 0, `colorOnly` 0 (home) et 1 (réalisations, filtre en couleur plus fond) ; pas de mouvement au repos ;
audit 0 FAIL, 6 WARN (2 faux positifs robots/sitemap, 4 phrases répétées voulues : prix et titre de réalisation).
Non noté : le ressenti du mouvement (rangement du tas, transitions), invisible sur images fixes.

## Verdict

Estimation jury 8,5 ≥ seuil 8 ; étalon `proche` ; 0 F0 ; 0 F1. **ACCEPTE.** Les quatre F2 restent à traiter en
finition s'il y a une passe de correction.
