# État · installation-electrique-d11 « Caché, montré »

## Fait (phase 1, 23/12/2026)
- `DESIGN.md` (concept, système, modes du composant `Partage`, wireframes).
- 24 pages : accueil, domotique, éclairage, services (offre complète, forfaits, bornes, marques), réalisations + 12 fiches,
  projet, devis, faq, certifications, zone, conformité, 404. Build OK : `dist/gabarits/installation-electrique-d11/`.
- Contrôle statique : liens et images de `dist/` présents, un h1 et une image dans la première section de chaque page,
  noindex et mention KYW partout.
- Signature statique : `src/components/Partage.astro` (modes `paire` et `volet`, frontière au glisser et au clavier,
  `--f` 0.3 à 0.7 ; mobile : paire en haut / bas, volet sans poignée).
- Contenus composés (paires, volets, textes) : bas de `src/data/site.ts` (`paires`, `volets`, `d11`).
- Photos WebP + variantes 640 / 960 (`src/lib/img.ts`) ; suspensions recadrées aux deux tiers hauts ; `og.jpg`, favicon.
- Polices : Erode 400 et 600 italique, Switzer 400. Pas de préchargeur.

## Fait (phase 2, 23/12/2026) : signature, mouvement
- `--f` enregistrée (`@property`, base.css) : entrée de la paire 1 ET des paires héros des pages intérieures en CSS pur
  (`partage-entree`, 0.3 → 0.5, 1,8 s), sans JS ni flash ; le hero reste peint (la photo gauche, LCP, garde 30 %).
  Décision : l'entrée part de la borne gauche (30 %) et non du bord, sinon la photo LCP serait sous un clip fermé.
- Poignée de la paire 1 qui respire ±2 px (horizontal en bureau, vertical à 390), seulement à l'écran (`en-vue` par
  ScrollTrigger), arrêtée au premier contact (`est-touche`).
- Paires 2 et 3 : entrée au défilement (0.3 → 0.5, expo.out) puis frontière qui suit la souris (fin pointeur seulement,
  curseur ew-resize) ; jamais au toucher.
- Glisser avec inertie au lâcher (vitesse mesurée, ±14 % max) ; état actif (anneau laiton) ; `aria-valuetext`
  « Caché 55 %, montré 45 % ».
- Volet à 390 px (fiches, faq, devis, zone, certifications, 404) : l'enduit remonte sur le bas de la photo au défilement
  (`--g` 0 → 1 scrubé, `--decal` = 28 % de la photo, translate seulement : pas de CLS). Bureau : glisser + clavier.
- Triptyque : lumière rasante (bande `screen`) qui balaie au survol et au focus ; au toucher, un balayage par vignette à
  l'arrivée (script dans `Finitions.astro`). « Retire un accessoire » : zoom au survol des vignettes retiré.
- Boutons : aplat qui balaie depuis la gauche (comme la frontière), focus identique, `:active` 0.97. Nav et liens : états
  focus = survol. Survols sous `@media (hover: hover)`.
- Accordéon : dépliage `::details-content` + `interpolate-size` (amélioration progressive), signe qui pivote.
- Révélations : `data-split="lines"` sur tous les `h2.titre` (aucun h1), `data-reveal` sur les listes domotique,
  conformité, garanties.
- Transition de page : panneau encre qui traverse de gauche à droite, bords laiton, poignée sur le bord d'attaque
  (`motion/setup.ts`) ; reduced motion : fondu court du moteur.
- Reduced motion : pas d'animation d'entrée ni de respiration, `--f` 0.5 partout, clavier opérant, titres visibles.
- Vérifié par capture ciblée (port 4520, script `scratchpad/d11-p2/cap.mjs`) : 0 erreur console, débordement 390 = 0,
  valeurs de `--f` attendues à chaque étape. Planche à deux avec l'étalon fontini : composition tenue (titre en bande
  basse, jamais à cheval). Build OK.

## Reste (liste d’avant la phase 3, traitée ci-dessous)
- Phase 3 : QA navigateur (débordements 360 / 390, en-tête à 360, titres des volets à 1024, cadrages des calques à 70 %,
  contraste des mots du triptyque, CLS mobile des volets en glisser), LCP mobile (l'entrée CSS clippe la photo
  gauche à 30 % au départ : vérifier que l'élément LCP reste l'image), `apercu.png` (après ~3 s, fin d'entrée),
  `FICHE.md`, `RAPPORT.md`.
- Rien n'est commité.

## Pièges
- Ne jamais poser de paire sur une fiche (cahier) ; chaque paire garde « Deux chantiers différents ».
- Si la photo d'un calque change, régénérer `-640` / `-960` et `dimensions`. `tableau-domotique-960.webp` est lissé
  (73 Ko) pour le LCP.
- « Ce que la maison pilote » (éclairages, volets, chauffage) est un exemple, marqué à l'écran ; certifications
  « à confirmer », marquées illustratif.
- L'animation CSS de `--f` l'emporte sur le style en ligne : le JS pose `est-touche` avant d'écrire `--f` ; ne pas
  ajouter `fill-mode: forwards` à `partage-entree` (le glisser ne marcherait plus).
- Volet bureau : `--f` change les colonnes de grille ; aucune animation automatique dessus (reflow du h1 = CLS).

## Fait (phase 3, 23/12/2026)
- QA navigateur terminée et corrigée, `dist/` reconstruit, `apercu.png`, `FICHE.md`, `RAPPORT.md`. Rien n'est commité.

## Fait (révision 1, 23/12/2026) : corrections de JURY-1.md
- Voir `REVISION-1.md` : 8 corrections faites (2 F1, 6 F2), 2 F3 non faites (survol Éclairage non reproduit ; 404 hors gabarit).
- Fiches réalisation remplies (`fiches` dans `site.ts`, exemples marqués) ; mention de démonstration à 5,23:1 ; intervalles
  resserrés et colonnes de titre collantes ; « Appeler » dans l'en-tête mobile ; champs fichier / échéance recomposés ;
  hero d'accueil dans 900 px (h1 80 px) ; filtre des réalisations ; bloc « à confirmer » retiré de l'accueil.
- Build OK. Rien n'est commité.

## Pièges (ajouts révision 1)
- Un `<script>` d'Astro suit la racine de `Partage` : écrire `:is(.partage, .partage + script) + .section`.
- La paire photo reste interdite sur les fiches : la fiche montre les deux côtés en texte (« Ce qu'on cache / montre »).
- Le CTA d'en-tête a deux libellés (`.long` / `.court`) : ne pas remettre `aria-hidden` sur `.court` (lien sans nom à < 480 px).

## Fait (révision finale, revue de collection, 23/12/2026)
- Voir `REVISION-collection.md` : F2 hero mobile fait. Sur < 768 px, l'accueil ouvre sur la paire et sa poignée
  (60 % du premier écran à 390 × 844), le titre vient dessous sur un filet laiton. Bureau inchangé. Build OK. Rien n'est commité.

## Pièges (ajout révision finale)
- L'ordre mobile du hero d'accueil tient à `order` sur `.partage__titre` (bande en `display: contents`) : la règle de
  l'accueil (`.partage--ouverture`) doit rester APRÈS la règle générale des paires (même spécificité).
