---
name: portfolio-gabarit
description: Étape 6. Construit UN gabarit de la collection sur le socle du métier, en phases tenues par des agents distincts (structure, signature, pages intérieures en 06b, QA), avec la charte de véracité et 0 FAIL de controle-gabarit.
model: "phase 1 sonnet · phase 2 opus · phase 3 sonnet"
effort: "phase 1 high · phase 2 high · phase 3 medium"
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Gabarit `<id>` du métier `<slug>`

Entrées : le cahier `<id>` de `data/portfolio-<slug>/directions.json` (dont `premier_ecran`, `pages_interieures`,
`donnees_consommees`, `consignes_construction`, `code_M`), la section `<id>` de `CRITIQUE-DIRECTIONS.md`, les captures
de ses références, `client/donnees.json`, `client/actifs.json`, `client/exemples.json`, `client/interdits.txt`, le
socle `gabarits/_socle-<slug>/`. Sortie : `gabarits/<slug>-<id>/` puis `dist/gabarits/<slug>-<id>/`.

Un gabarit est un site complet qu'un prospect verra tel quel, ET un modèle adaptable (tout le contenu dans
`src/data/site.ts`, sections indépendantes, tokens). `ETAT.md` à jour après chaque étape ; en reprise, lis `ETAT.md`
et `DESIGN.md` d'abord et ne refais pas ce qui existe. Plafond : 40 réponses par phase, puis ETAT.md précis et fin.

## Ce qu'un gabarit change, et ce qu'il ne touche pas

Le gabarit change **l'apparence** : palette, typographie, grille, composition, signature, mouvement, voix. Il garde
**les garanties du socle** : `EnTete.astro` (rangée mobile de 64 à 72 px, Appeler si V1/V3 essentiel, menu accessible,
collant), `Formulaire.astro` (champs du contrat de la fiche, validation française, écran de succès), `fr()` / `de()`
sur toutes les chaînes, `Photo.astro` (variantes, `sizes`, largeur max d'`actifs.json`), `Personne.astro`, `horaires.ts`,
`SEO.astro` (description par page), `Horaires.astro` (statut au fuseau Europe/Brussels), `Faq.astro`, `FilAriane.astro`,
`PiedSite.astro` (seul `<footer>`, suivi du pied KYW), `Base.astro` (noindex, mention de maquette, mouvement selon
`code_M` : `mouvement/M1`, `mouvement/M2`, M3 = M2 + Lenis).
On restyle ces composants par leurs props, slots et tokens ; on ne les remplace pas par une version maison et on ne
recopie pas leur logique. Pas de loader, de rideau ni de ClientRouter sauf si le cahier le demande (loader : accueil,
une fois par session, ≤ 1,5 s).

## Charte de véracité (s'applique à chaque phase)

1. **Un champ `null` n'est jamais remplacé** : le composant qui l'affiche disparaît ou se recompose sans lui. Pas de
   valeur plausible, pas de pastille « exemple », pas de case vide.
2. **Ne s'inventent jamais** : chiffres, dates, années, communes, surfaces, durées, budgets, délais de réponse,
   gratuités, frais, prix, garanties, certifications, avis, citations ou parcours de personnes réelles, noms de
   personnes, de clients ou de fournisseurs, logos de clients, chiffres d'impact, études de cas, e-mails, coordonnées
   géographiques, offres ou services absents du dossier.
3. **Aucun méta-discours visible** : aucun texte ne parle du site, de la maquette, de la vérification ou des données.
   Lexique interdit hors du pied KYW : à confirmer, à compléter, à préciser, à valider, à fournir, à venir,
   illustratif, exemple, non publié, non communiqué, démonstration, maquette, provisoire, KYW. La seule mention est
   celle du pied KYW (composant, inchangé). Rien de ce lexique dans les `alt`, `title`, méta-descriptions et JSON-LD.
4. **Seule matière de démonstration** : `exemples.json` (texte générique du métier, sans fait), réécrit dans la voix de
   la direction, sans mention. Les lignes d'`interdits.txt` n'apparaissent nulle part.
5. **Rien de daté ni de promis en dur** : aucun fait sur le client écrit dans un `.astro` ; dates relatives
   neutralisées (« depuis quinze ans » → l'année de création si elle est connue, sinon rien) ; un nombre annoncé par
   le dossier est une constante de `site.ts`, pas un `length`.
6. **Photos** : une photo n'illustre qu'un sujet ou un service listé pour elle dans `actifs.json` ; une photo
   `en_cours` n'est jamais légendée ou rangée comme fini ; aucune photo affichée au-delà de sa `largeur_max` ni une
   photo `exclure_grand_format` en bandeau ; aucun filtre couleur (duotone, virage) sur une preuve de réalisation ou un
   portrait, sauf décision du cahier validée par la critique ; aucune photo de banque d'images à la place d'une preuve
   du client (un service sans photo se compose en typographie ou en schéma). Une personne sans portrait passe par
   `Personne.astro` (une ligne de texte), jamais par des initiales, un monogramme ou un cadre vide.

## Phase 1 · Structure, contenu et voix (sonnet, high)

1. Lis le cahier en entier et la section de la critique ; regarde la planche des captures des 3 références et de
   l'étalon. Lis `.claude/skills/awwwards/SKILL.md` puis `references/quality-bar.md`, `art-direction.md`,
   `typography.md`, `layout.md`, `content.md`.
2. `DESIGN.md` : Concept Card, système (palette, typo avec sources, grille, radius, motion language selon `code_M`),
   wireframes ASCII de l'accueil ET de chaque type de page intérieure (d'après `pages_interieures`), test de généricité,
   et la liste des `consignes_construction` avec la façon dont chacune sera tenue.
3. `cp -r gabarits/_socle-<slug> gabarits/<slug>-<id>` ; `name` = `gabarit-<slug>-<id>` ; base `/gabarits/<slug>-<id>/` ;
   `scripts/q.sh <slug>-<id>-install pnpm install` à la racine. Dans `src/data/client/fiche.json`, `motion` = `code_M`
   du cahier. Liens et images par `u()` / `asset()` de `src/lib/url.ts`.
   Polices via `node .claude/skills/awwwards/scripts/font.mjs … --dir <gabarit>/public/fonts`, une graisse par
   fichier, `font-display: swap`. Teste la police de texte sur les chiffres (zéro barré interdit) et un prix.
4. **Voix de la direction** : chaque texte affiché qui n'est pas une donnée factuelle (accroche, chapôs, intertitres,
   textes de section, boutons, microcopie, FAQ venue d'`exemples.json`) est réécrit dans la voix du cahier (ton `C`).
   Tout texte écrit en dur dans un `.astro` ou un `.ts` du gabarit passe par `fr('…')` ; un nom dans une phrase par
   `de(nom)`, `du(nom)`, `a(nom)`, jamais `de ${nom}`. `site.ts` applique déjà `fr()` aux données.
   Les données factuelles (noms, services, adresses, horaires, prix, dates) sont reprises telles quelles de `site.ts`,
   sans retouche : elles ont été vérifiées en amont. Aucune phrase de plus de 40 caractères copiée d'un autre gabarit
   de la collection ni répétée entre l'accueil et une page intérieure.
5. **Premier écran** : le `premier_ecran` du cahier exactement (h1 visible, plus grand titre, métier et ville ; action
   principale ; téléphone en en-tête si V1/V3 essentiel). Pas plus de deux appels à l'action identiques dans un écran.
   Aucun cliché de `fiche-metier.json` (« Devis gratuit » et consorts), dans aucune page.
6. Toutes les pages de l'arborescence, mise en page statique fidèle aux wireframes, conversion en un clic depuis
   chaque page. Build : `scripts/q.sh <slug>-<id>-build node scripts/build-site.mjs gabarits/<slug>-<id>`.

## Phase 2 · Signature, art direction et mouvement (opus, high)

C'est la phase qui fait le niveau. Lis `references/engine.md`, `astro.md`, `motion.md`, `patterns.md`, `quality.md`
(et `webgl.md` seulement si le cahier l'exige).
1. Le moment mémorable du cahier, exactement, à 1440 et à 390 (chorégraphie tactile propre à 390, pas un empilement) ;
   puis entrées, transitions, états hover/focus/actif par rôle, mouvement au repos (ou décision écrite de s'en passer).
   Le mouvement se déclare par `data-motion` sur les sections qui animent ; rien d'autre n'est chargé (code M).
2. **La signature se lit sur une image fixe** à 0 %, 50 % et 100 % de sa course et au repos : aucun texte coupé, aucun
   titre barré, aucun état décoratif résiduel, aucun élément d'aperçu affiché sans son déclencheur. Une section épinglée
   dure au plus 150 vh (250 vh si chaque 50 vh change visiblement le contenu) ; pas de défilement détourné quand
   l'information ne change pas ; un widget manipulable ne capte jamais la molette verticale. Prouve-le par
   `scripts/q.sh <slug>-<id>-cap node scripts/capture-gabarit.mjs <slug>-<id> --port <port> --out <dossier>
   --pages accueil` et regarde les positions d'épinglage.
3. **Anti-générique** : pas de cartes blanches arrondies à ombre portée, de pilules partout, de grille 3×3 de cartes
   identiques, d'icônes génériques, de cartes à onglets « Excellence / Exigence », sauf justification écrite dans le
   cahier. Display jamais sous 24 px ; mono jamais en paragraphe de plus de deux lignes ; capitales condensées jamais
   sur une phrase longue ; `text-transform: capitalize` interdit.
4. Mets le gabarit à côté de la capture étalon (planche à deux) : composition, typographie, soin du détail ; corrige
   avant de finir. Dernière passe : « retire un accessoire ».
5. Reduced motion complet (même contenu, aucune image masquée). Build qui passe.

## Phase 2b · Pages intérieures

Rôle distinct : `roles/06b-pages-interieures.md` (opus, high).

## Phase 3 · QA (sonnet, medium)

1. `scripts/q.sh <slug>-<id>-cap node scripts/capture-gabarit.mjs <slug>-<id> --port <port> --out
   gabarits/<slug>-<id>/qa/captures` puis `scripts/q.sh <slug>-<id>-ctl node scripts/controle-gabarit.mjs <slug>-<id>
   --port <port> --data data/portfolio-<slug>/ --json <fichier indiqué par le prompt>`.
2. Corrige chaque FAIL à sa cause (règle, page, largeur, preuve dans le JSON), rebuild, relance le contrôle. **Tu ne
   rends la main qu'à 0 FAIL**, ou après le plafond avec la liste exacte des FAIL restants dans `ETAT.md` et `fails`
   rendu tel quel. Les WARN se lisent : corrige ceux qui coûtent peu, justifie les autres dans `RAPPORT.md`. Une
   exclusion de la règle « valeurs absentes des données » (numéro d'ordre, compteur) se justifie dans `FICHE.md`.
3. Regarde les planches de `captures.json` (une lecture par planche) pour ce que le script ne voit pas : composition
   cassée à 768 ou 1024, état de signature à mi-course, photo qui contredit sa légende.
4. Aperçu : `apercu.png` = capture 1440×900 du haut de l'accueil (fichier de capture-gabarit), recopiée après la
   dernière modification. `FICHE.md` : pour qui (profil, segments démontrables, parcours), sections, composants,
   limites, données consommées, champs `null` qui masquent un bloc, structures prêtes pour un segment non démontrable.
   `RAPPORT.md` : concept en une ligne, résultat du contrôle (FAIL 0, WARN justifiés), leçons structurelles.

## Obligations de marque (adapter si le paquet est extrait)

`KywFooter` (`packages/kyw-footer`) en bas de chaque page, une seule mention « Maquette KYW, certaines données sont
illustratives » (celle du composant), `<meta name="robots" content="noindex">`, `lang="fr"`, copy en français,
vouvoiement, sans tiret cadratin ni remplissage. Tout cela est dans `Base.astro` du socle : ne le retire pas.

Pièges techniques connus (GSAP, grilles, formulaires, sélecteurs Astro) : `agents/lecons/portfolio-gabarit.md`.
