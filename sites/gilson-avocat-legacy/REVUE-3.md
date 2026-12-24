# Revue legacy · Van de Laer, Gilson & Associés · passe 3

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 9 F3)

Lecture en une ligne de l'idée du site : un cabinet qu'on joint par deux portes, « nouveau client » (un numéro) ou « dossier ouvert » (la ligne directe de son avocat), les portraits servant d'annuaire.

## Scores /10

- Design : 7. Planches des 18 pages homogènes à 390 et 1440 ; le repli reste lisible et ordonné polices bloquées (`planche-repli.png`).
- Usabilité : 8. Téléphone, adresse et `h1` au premier écran sur 6 pages à 11 formats (320x568 à 1366x768, dont 844x390) : 0 manque.
- Créativité : 5,5. Les « deux portes » structurent l'accueil ; les pages intérieures restent des listes à filets.
- Contenu : 8. Rattachements avocat et matière conformes à `donnees.json` ; les 7 `tel:` et 7 `mailto:` du site sont aux Mentions.
- Technique : 9. CLS 0,000 sous CPU x4, axe 0, 0 erreur console, 43 liens et ancres internes, 0 mort.

## Corrections de la révision 2

| Finding | État | Preuve |
|---|---|---|
| F1-1 boutons à 11,9 px en police de repli | **tenu** | woff2 bloqués, 18 pages à 320, 390, 768, 1024, 1440 : 0 texte sous 17 px (chasse du repli comptée), hors pied KYW (F3-9) ; 0 débordement |
| Deux instances sous-ensemblées, préchargées | **tenu** | 17 268 et 17 792 octets, 2 `preload` (`Base.astro:27-28`) ; sur les titres et boutons contrôlés, aucun glyphe pris hors police |
| Police du site au premier chargement sur réseau lent | **tenu** | 150 ms et 1,6 Mbit/s puis 70 ms et 9 Mbit/s, CPU x4, 5 pages à 320, 390, 1440 : `h1`, boutons, nav et sommaire en Bricolage ; à 1,6 Mbit/s le corps reste en Liberation Serif à 17 px (repli prévu par `font-display: optional`) |
| CLS 0, aucun débordement | **tenu** | 0,000 sur les 30 cas ralentis |
| Nom du cabinet à 24 px minimum en mobile | **tenu** | aucun débordement à 320 px |

Menu contrôlé après le changement de police (320x568, 390x844 en repli, 844x390, sans JS) : 5 liens visibles, dernier atteignable, Échap ferme.

## Contrôles faits

- **Contrôle métier** (`QA-revue3.md`) : aucune ALERTE, aucun « à juger », aucun montant. Les 9 lignes « §9 » sont des titres de publications, une matière de sécurité sociale (« garantie de revenus aux personnes âgées ») et un diplôme : rien à retirer.
- **Socle** : 18 pages avec un seul `h1`, `noindex`, mention, logo KYW (1), `lang="fr"`, titres et descriptions uniques, `og:image`, JSON-LD `LegalService` ; aucun formulaire ni `placeholder`.
- **Liens externes** : contrôle métier pour avocats.be (200) ; ULB, ICHEC, UCLouvain et itinéraire en 200. `kyngroup.be` (lien du paquet KYW) : connexion coupée depuis ce conteneur, non vérifiable ici.
- **Sloplint** (sources, 9 URL rendues) : 0 FAIL, 12 WARN, 11 WAIVED.
- **Équipe** : Justine Nienhaus, présentée par le site actuel, est absente de la maquette par décision documentée (BCE arrêtée, `donnees.json` `a_verifier`).

## Findings

### F3 (finition)

- F3-1 : intertitre « Liste » sur les deux pages de conférences (`src/pages/publications/[liste].astro:18`) : le masquer visuellement ou écrire « Conférences ».
- F3-2 : `publications-steve-gilson`, longue liste sans accès par période au téléphone : ajouter un sommaire d'ancres en tête.
- F3-3 : espace sécable avant « ; » sur les fiches (`src/pages/avocats/[slug].astro:23`, `join(' ; ')`).
- F3-4 : « Liens utiles » omet « Barreau de Namur », publié par le cabinet (`site-actuel/textes/liens.txt:20`).
- F3-5 : accueil, « Un avocat vous oriente… » sans « Au téléphone, », auquel la source lie la promesse (`src/pages/index.astro:11`).
- F3-6 : accueil à 1440, le filet de la huitième case se lit comme un soulignement du 4e portrait (`src/styles/page.css:65`).
- F3-7 (`a_verifier`) : assureur ETHIAS publié dans les fiches légales de 2014 et 2017, absent des Mentions ; à confirmer avec le cabinet avant ajout.
- F3-8 (nouveau) : à 390 px, le « · » reste pendu en fin de ligne entre « Fiche et ligne directe » et « Toutes les publications » (`[liste].astro:13`, `planche-390.png`) : remplacer par un `p` en flex avec `gap`, sans point médian.
- F3-9 (socle, commun aux sites) : la mention « Maquette KYW… » du pied est à 12 px (`packages/kyw-footer/kyw-footer.css:2`, `font-size: .75rem`), sous les 17 px de la déontologie § 8 ; une surcharge `.kyw-footer` dans `page.css` suffit, ou corriger le paquet.

## Ce qui est bien (à ne pas casser)

1. Les deux portes « nouveau client / dossier déjà ouvert » et les sept lignes directes, présentes au premier écran des fiches.
2. Mise en page stable : CLS 0,000, aucun débordement, axe 0 sur les 18 pages à 390 et 1440.
3. La pile d'interface sans `size-adjust`, distincte de celle des titres : ne pas les refondre.

## Preuves

- Captures QA : `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue3/`.
- Mesures : `.logs/gilson-avocat-legacy-r3-{mesure,cls,menu,reste,sloplint,police}.log`.
- Planches des pages hors crawl : `/tmp/claude-0/s/637628118786/scratchpad/gilson-avocat-legacy-r3/planche-{1440,390,repli,menu}.png`.
