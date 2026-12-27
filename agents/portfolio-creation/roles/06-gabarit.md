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
socle `gabarits/_socle-<slug>/`, **`data/portfolio-<slug>/DECISIONS.md`** (décisions du propriétaire : elles
l'emportent sur toute règle générale et sur le cahier ; lis-le avant chaque phase). Sortie : `gabarits/<slug>-<id>/`
puis `dist/gabarits/<slug>-<id>/`.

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
`code_M` : `mouvement/M1`, `mouvement/M2`, M3 = M2 + Lenis), et depuis la v3 `Services.astro` (R1),
`RangeeRealisations.astro` (R7), `Sequence.astro` et `Deroule.astro` (R5), les pages `services/[id]` et
`realisations/[slug]` (R6). Le formulaire ne simule jamais une réception (brouillon d'e-mail du socle).
On restyle ces composants par leurs props, slots et tokens ; on ne les remplace pas par une version maison et on ne
recopie pas leur logique. **v5 (H02) : on ne modifie jamais le fichier d'un composant commun** (`Deroule`, `EnTete`,
`Services`, `services.astro`, `realisations/index.astro`, `RangeeRealisations`, `Sequence`, `AppelFinal`, `Photo` :
liste au README du socle) ; on l'habille depuis la feuille du gabarit (classe doublée, jetons, slots). Une
modification indispensable porte en tête `// habillage local : <raison>` (sinon `propager-socle.mjs --appliquer`
l'écrase) et se signale dans `RAPPORT.md` comme candidate au socle. Pas de loader, de rideau ni de ClientRouter sauf si le cahier le demande (loader : accueil,
une fois par session, ≤ 1,5 s).

## Charte de véracité (s'applique à chaque phase)

1. **Un champ `null` n'est jamais remplacé** : le composant qui l'affiche disparaît ou se recompose sans lui. Pas de
   valeur plausible, pas de pastille « exemple », pas de case vide.
2. **Ne s'inventent jamais** : chiffres, dates, années, communes, surfaces, durées, budgets, délais de réponse,
   gratuités, frais, prix, garanties, certifications, avis, citations ou parcours de personnes réelles, noms de
   personnes, de clients ou de fournisseurs, logos de clients, chiffres d'impact, études de cas, e-mails, coordonnées
   géographiques, offres ou services absents du dossier.
3. **Aucun méta-discours visible** : aucun texte ne parle du site, de la maquette, de la vérification ou des données,
   ni de l'origine d'un chiffre ou d'une photo (« chiffre déclaré par », « sur son site », « d'après les photos »,
   « N photos », « même type », « sans photo publiée ») ; le champ `source` d'un chiffre ne s'affiche jamais ; aucune
   formule de communiqué (« a eu le plaisir », « est fier de ») : un cas se raconte avec ses données.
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
   **État d'une photo** : une seule fonction du gabarit le dérive du sujet d'`actifs.json` (avant travaux / pendant le
   chantier / finitions en cours / travail fini), sert à toutes les pages et au tri ; `phase` seule ne suffit pas, une
   photo `en_cours` n'est jamais « travail fini ». Couverture d'une réalisation, vitrine et photo d'un service : la vue
   la plus aboutie (finie et nette d'abord). **Avant/après** : seulement une série vérifiée à l'œil (même ouvrage, même
   point de vue), déclarée par nom de fichier dans le code ; sinon pas de comparaison. Aucune étiquette de position ou
   de matière déduite d'un sujet par mot-clé (table vérifiée photo par photo, sinon pas d'étiquette). Légende affichée :
   courte, de métier (35 caractères au plus), la description complète en `alt`. Chaque photo une fois par page.
7. **Comptes** : tout compteur affiché se calcule sur ce que la page montre réellement (éléments rendus), jamais sur
   une source parallèle ; un compte du dossier (« trois ouvriers ») se lit au mot près dans `donnees.json`.
8. **Fiches peu documentées** : jamais complétées par un bloc générique commun à toutes les fiches (méthode recopiée,
   « nos atouts ») ; on développe les données réelles déjà au dossier et on inscrit les champs manquants dans
   `client/a-demander-au-client.md`. Une ligne commune au plus par fiche.

## Garanties R, G et H (`agents/portfolio-creation/REGLES.md`), vérifiables à chaque phase

Les règles H (revue complète EG v3) absorbent G01–G03, G06, G08–G12 ; leurs seuils (colonne de droite) sont ceux qui
font foi. Les contrôles marqués FAIL bloquent la livraison (mode strict de `controle-gabarit.mjs`, H01).

| Règle | Seuil ou preuve |
| --- | --- |
| R1 | Services du métier (bloc `Services.astro` ou variante) dans les deux premiers écrans à 1440×900 ; nom du service = plus grand texte du bloc, une ligne secondaire au plus ; un lien de l'accueil vers chaque page service (contrôle `accueil-liens-services`) ; « Services » dans la navigation. Le concept retombe sur cette liste (`v3.services.presentation` du cahier). |
| R2 | Premier écran à 1440×900 : ≤ 3 images, ≤ 2 niveaux de titre, un seul h1 (le plus grand texte visible à 1440 et 390), 1 CTA primaire + ≤ 1 secondaire ; corps ≥ 16 px, aucun texte < 14 px au premier écran hors pied KYW et mentions ; aucun numéro de carte (01, 02…) ni compteur décoratif ; le nom de l'entreprise ou du dirigeant une fois par écran ; chaque phrase apprend quelque chose. |
| R3 | La signature en majeur à la seule place `v3.signature.majeure`, ailleurs des échos ; aucun titre qui énonce le procédé ; un procédé interactif ≤ 2 fois par page. |
| R4 | Chaque interaction de `v3.interactions` révèle son information (jamais un simple surlignage). Déclencheur et visuel visibles ensemble à 1440×900 ET 1366×768 (visuel collant à côté, ou déclencheurs sur le visuel), prouvé par capture à ces deux tailles. Sélecteur de besoin : avance auto toutes les 4 à 6 s, pause au survol et au focus, arrêt en mouvement réduit. Schéma interactif : né de la photo au défilement, zones actives sur le schéma. |
| R5 | Progression d'un chantier : `Sequence.astro` (ou variante : cadre collant ≥ 900 px, une annotation par étape) ; déroulé : `Deroule.astro`, CTA sur l'étape de premier échange ; jamais de grille 2×2 de phases. |
| R6 | Pages service et réalisation dans l'ordre des sections du socle (06b). |
| R7 | Réalisations de l'accueil : ligne défilante ou grille régulière de 3 à 6, nom seul (service et commune en petit) ; en bureau, aucune carte coupée au bord ; registre à colonnes nommées et filtre par service. |
| R8 | Au moins deux plans de fond et une alternance claire/foncée ou matière sur l'accueil ; chaque section se distingue de la suivante ; schéma ou illustration de qualité professionnelle ou absent (jamais de croquis à main levée sur photo, de pictogramme naïf) ; chaque section aussi finie que le héros. |
| R9 | Téléphone sur une ligne (`white-space: nowrap`, groupes accolés, corps calé par unités de conteneur s'il est en titre), jamais en grille de groupes ; contrôle `tel-coupe` en FAIL. |
| R10 | Héros et réalisations mises en avant couvrent les `v3.segments_montres` (≥ 2 segments) ; aucun segment ne domine la page. |
| R11 | Aucune annotation technique sans valeur pour le client, aucune étiquette qui décrit l'image ; sinon on omet. |
| H03 (G01) | La signature se voit en grand au repos, à 1440×900 et à 390, à la place `v3.signature.premier_ecran` ; jamais seulement après un clic, un survol ou un défilement ; rien de `DECISIONS.md` n'est défait. |
| H07 (G02) | Chaque procédé qui révèle montre un état ouvert au chargement ; capture avant, capture après, information apparue (absente au repos) nommée dans `RAPPORT.md` ; effet signature joué pendant que sa scène est entière à l'écran ; une commande a l'allure d'une commande, un élément non cliquable jamais celle d'un bouton. |
| H10 (G03) | h1 ≥ 1,5 × plus grand h2 à 1440 et 390, **sur l'accueil et chaque type de page** (`echelle-titres`, FAIL) ; intertitre plus grand que son texte ; paragraphes ≥ 16 px (`paragraphe-sous-16px`) ; police de caractère pour les étiquettes seulement ; logotype sans logo fourni ; titre cliquable : flèche séparée (`.fleche`) et survol, pas de soulignement permanent. |
| G04 | Pas de section sans intertitre ni deux lignes de contenu (`section-creuse`, FAIL) ; déroulé d'une page service seulement avec des étapes propres au service (`service.etapes`), jamais générique (`deroule-generique`, FAIL). |
| H04 (G08) | Un fait une fois par page (`phrase-double`, FAIL) ; commune, nom et métier une fois chacun au premier écran ; sous-titre qui ne répète pas le titre ; ni BCE/TVA en contenu, ni engagement interchangeable, ni promesse absente des données ; nom de service exact, forme courte constante (`Service.court`) ; page service : deux courts paragraphes au plus en plus des travaux. |
| H05 (G06) | Photo affichée en grand = ouvrage terminé et net ; facteur > 1,15 interdit (`image-agrandie`, FAIL, `sizes` sur la largeur peinte en cover) ; une photo une fois par page (`photo-repetee`, FAIL) ; vue floue jamais en grand ; galerie dans l'ordre des travaux, finissant sur l'ouvrage terminé. |
| G07 | Aucun ornement répété sur plus de 3 blocs (`motif-repete`) : ni aplat décalé derrière chaque photo, ni ombre floue sur des cartes au trait, ni double filet partout. |
| H06 (G09) | Premier écran = maquette du cahier (photo, disposition) ; blocs alignés sur la grille de l'en-tête (8 px près) ; colonnes de poids comparable (hauteurs à un tiers près) ; aucun vide continu > 120 px au premier écran ; héros entier à 1440×900 **et 1366×768** ; sous-titre sur sa ligne, appels sur leur rangée ; aucune interaction qui fait sauter la mise en page. |
| H09 (G10) | À 390 : en-tête sur une ligne, deux commandes au plus (`entete-mobile-deux-lignes`, FAIL) ; titre, appel et début des services au premier écran ; galerie de plus de 3 éléments en ligne défilante ; section d'accueil ≤ 2 écrans (`section-mobile-longue`, FAIL) ; signature lisible. |
| H08 (G11, G12) | Page Services en sommaire (deux écrans) ; filtres sur une ligne, 6 options courtes au plus (`filtres-multiligne`, FAIL) ; carte à deux niveaux de texte ; rangée prévue pour 1, 2 et N ; séquence à 3 vraies étapes illustrées de 15 mots, sinon rangée légendée : garanties du socle, à ne pas défaire. |
| H11 | Bouton principal vers une page avec formulaire et téléphone (`appel-sans-action`, FAIL) ; chaque page finit par `AppelFinal` (titre, phrase, bouton, téléphone), rien après sauf le pied ; formulaire dans un écran de bureau. Formulaire sur l'accueil permis (G05 refusée). |
| G13 | Horaires sur une ligne ; 404 du gabarit avec le nom (`404-sans-nom`, testée sur une vraie adresse inexistante). |
| G14 | Le premier écran est beau et structuré (composition, équilibre, hiérarchie, photo, finition) : un héros bancal se recompose, il ne se retouche pas. |

## Phase 1 · Structure, contenu et voix (sonnet, high)

1. Lis le cahier en entier et la section de la critique ; regarde la planche des captures des 3 références et de
   l'étalon. Lis `.claude/skills/awwwards/SKILL.md` puis `references/quality-bar.md`, `art-direction.md`,
   `typography.md`, `layout.md`, `content.md`.
2. `DESIGN.md` : Concept Card, système (palette, typo avec sources, grille, radius, motion language selon `code_M`),
   wireframes ASCII de l'accueil ET de chaque type de page intérieure (d'après `pages_interieures`), test de généricité,
   la liste des `consignes_construction` avec la façon dont chacune sera tenue, et un tableau R1 à R11 : où est tenue
   chaque règle (écran, composant, seuil). Quand une consigne contredit une règle v3, la règle l'emporte (écris-le).
3. `cp -r gabarits/_socle-<slug> gabarits/<slug>-<id>` ; `name` = `gabarit-<slug>-<id>` ; base `/gabarits/<slug>-<id>/` ;
   `scripts/q.sh <slug>-<id>-install pnpm install` à la racine. Dans `src/data/client/fiche.json`, `motion` = `code_M`
   du cahier. Liens et images par `u()` / `asset()` de `src/lib/url.ts`.
   Polices via `node .claude/skills/awwwards/scripts/font.mjs … --dir <gabarit>/public/fonts`, une graisse par
   fichier, `font-display: swap`. Teste la police de texte sur les chiffres (zéro barré interdit) et un prix.
4. **Voix de la direction** : chaque texte affiché qui n'est pas une donnée factuelle (accroche, chapôs, intertitres,
   textes de section, boutons, microcopie, FAQ venue d'`exemples.json`) est réécrit dans la voix du cahier (ton `C`).
   Tout texte écrit en dur dans un `.astro` ou un `.ts` du gabarit passe par `fr('…')` ; un nom dans une phrase par
   `de(nom)`, `du(nom)`, `a(nom)`, jamais `de ${nom}`. `site.ts` applique déjà `fr()` aux données.
   **Aucune promesse absente des données** (« vous rappelle », délai de réponse, visite avant devis) ; chaque phrase
   écrite à la main (légende, étape, FAQ, travaux) se relit contre `realisations[]` et le `sujet` de la photo.
   Les données factuelles (noms, services, adresses, horaires, prix, dates) sont reprises telles quelles de `site.ts`,
   sans retouche : elles ont été vérifiées en amont. Aucune phrase de plus de 40 caractères copiée d'un autre gabarit
   de la collection ni répétée entre l'accueil et une page intérieure.
5. **Premier écran** : le `premier_ecran` du cahier exactement (h1 visible, plus grand titre, métier et ville ; action
   principale ; téléphone en en-tête si V1/V3 essentiel), dans les seuils R2 ; une photo d'ouvrage **terminé** sur au
   moins la moitié de la largeur à 1440 (dans la limite de `largeur_max` : boîte bornée collée à un bord, jamais une
   vignette). Les services (R1) suivent dans le deuxième écran au plus tard. Aucun cliché de `fiche-metier.json`
   (« Devis gratuit » et consorts), dans aucune page. L'appel de fin de page se décline selon le service de la page
   (et le transmet au formulaire) ; neutre sur les pages sans service. Page entreprise : ouvre sur la personne et un
   chantier photographié, registre (BCE, TVA) en petit bloc final en langage de client.
   **Fin de phase 1 (G09)** : capture 1440×900 et 390 du haut de l'accueil, posée à côté de la maquette du cahier
   (`premier_ecran`, wireframe de `DESIGN.md`) : même photo, même disposition, colonnes équilibrées avec le contenu
   réel. Un écart se corrige avant la phase 2. **v5 (H06)** : capture aussi à 1366×768 (héros entier), et mesure dans
   le navigateur le bord gauche des blocs contre celui du logo, les hauteurs des colonnes côte à côte et le plus grand
   vide continu du premier écran ; les valeurs vont dans `RAPPORT.md`.
6. Toutes les pages de l'arborescence, mise en page statique fidèle aux wireframes, conversion en un clic depuis
   chaque page. Build : `scripts/q.sh <slug>-<id>-build node scripts/build-site.mjs gabarits/<slug>-<id>` puis
   `bash scripts/elaguer-dist.sh dist/gabarits/<slug>-<id>` (retire les originaux de photos qu'Astro copie dans
   `_astro/`, ~8 Mo par gabarit). Le contrôle lit `dist/gabarits/` : jamais de `pnpm build` du paquet seul.

## Phase 2 · Signature, art direction et mouvement (opus, high)

C'est la phase qui fait le niveau. Lis `references/engine.md`, `astro.md`, `motion.md`, `patterns.md`, `quality.md`
(et `webgl.md` seulement si le cahier l'exige).
1. Le moment mémorable du cahier, exactement, à 1440 et à 390 (chorégraphie tactile propre à 390, pas un empilement) ;
   puis entrées, transitions, états hover/focus/actif par rôle, mouvement au repos (ou décision écrite de s'en passer).
   Le mouvement se déclare par `data-motion` sur les sections qui animent ; rien d'autre n'est chargé (code M).
2. **La signature se lit sur une image fixe** à 0 %, 50 % et 100 % de sa course et au repos : aucun texte coupé, aucun
   titre barré, aucun état décoratif résiduel, aucun élément d'aperçu affiché sans son déclencheur. Une section épinglée
   dure au plus 150 vh (250 vh si chaque 50 vh change visiblement le contenu) ; pas de défilement détourné quand
   l'information ne change pas ; un widget manipulable ne capte jamais la molette verticale. Une scène scrubée posée
   au premier écran part du défilement 0 (jamais un déclencheur « top 85 % » déjà dépassé au chargement) et ne
   s'épingle pas si sa course est courte ; un objet collant (anneau, schéma à côté d'une liste) ne colle qu'à partir de
   900 px ; tout texte SVG reste ≥ 12 px une fois l'échelle appliquée ; une entrée au défilement ne cache jamais un
   contenu par la seule classe `html.motion` (l'état caché dépend d'une classe posée par le script qui le révèle).
   Mesure aussi aux hauteurs de portable 1366×768 et 1280×720 (texte de chaque bloc au-dessus du bas de l'écran,
   déclencheur et visuel ensemble). Au repos, chaque photo est entière (aucune pièce rapportée posée sur une image).
   Prouve-le par
   `scripts/q.sh <slug>-<id>-cap node scripts/capture-gabarit.mjs <slug>-<id> --port <port> --out <dossier>
   --pages accueil` et regarde les positions d'épinglage.
3. **Anti-générique** : pas de cartes blanches arrondies à ombre portée, de pilules partout, de grille 3×3 de cartes
   identiques, d'icônes génériques, de cartes à onglets « Excellence / Exigence », sauf justification écrite dans le
   cahier. Display jamais sous 24 px ; mono jamais en paragraphe de plus de deux lignes ; capitales condensées jamais
   sur une phrase longue ; `text-transform: capitalize` interdit.
4. Mets le gabarit à côté de la capture étalon (planche à deux) : composition, typographie, soin du détail ; corrige
   avant de finir. Dernière passe : « retire un accessoire ».
5. Reduced motion complet (même contenu, aucune image masquée). Build qui passe. Dernier regard R8 : chaque section
   est-elle aussi finie que le héros (fond, relief, cadrage) ? Une section « crue » se reprend avant de rendre.
6. **Regard G14 sur le premier écran** : à 1440×900 et 390, est-il beau ? composition tenue, équilibre des masses,
   hiérarchie franche (G03), photo finie et nette, aucun ornement générique (G07). Si la réponse hésite, recompose la
   structure (pas des détails), en gardant palette, direction artistique et idée. Écris le verdict dans `RAPPORT.md`.
7. **Garde-fous techniques des runs EG v3** (`REGLES.md`, « Garde-fous de méthode ») : état actif à la position, pas à
   une bande d'IntersectionObserver ; deux objets collants côte à côte au même `top` et à la même hauteur ; `sizes`
   calculé sur la largeur peinte ; restylage d'un composant du socle par classe doublée, prouvé par mesure ; mots
   coupés réglés par la taille.

## Phase 2b · Pages intérieures

Rôle distinct : `roles/06b-pages-interieures.md` (opus, high).

## Phase 3 · QA (sonnet, medium)

1. `scripts/q.sh <slug>-<id>-cap node scripts/capture-gabarit.mjs <slug>-<id> --port <port> --out
   gabarits/<slug>-<id>/qa/captures` puis `scripts/q.sh <slug>-<id>-ctl node scripts/controle-gabarit.mjs <slug>-<id>
   --port <port> --data data/portfolio-<slug>/ --json <fichier indiqué par le prompt>`.
2. Corrige chaque FAIL à sa cause (règle, page, largeur, preuve dans le JSON), rebuild, relance le contrôle **en mode
   strict** (jamais `--souple`). **Tu ne rends la main qu'à 0 FAIL**, ou après le plafond avec la liste exacte des FAIL restants dans `ETAT.md` et `fails`
   rendu tel quel. Les WARN se lisent : corrige ceux qui coûtent peu, justifie les autres dans `RAPPORT.md`. Les WARN
   restants (`premier-ecran-*`, `h1-multiple`, `numeros-decoratifs`, `compteur-decoratif`, `accueil-liens-services`,
   `nav-sans-services`, `meta-discours`, `formule-communique`, `motif-repete`, `filtres-options`, `404-sans-nom`)
   se corrigent toujours, sauf faux positif prouvé. **Preuve obligatoire (H01)** : chaque correction annoncée dans
   `RAPPORT.md` ou `ETAT.md` cite sa preuve sur le build servi : la ligne du JSON de contrôle qui a disparu, une valeur
   mesurée dans le navigateur (taille, rapport, lignes, facteur) ou le chemin d'une capture ciblée avant / après ;
   sans preuve, elle n'est pas faite. Une
   exclusion de la règle « valeurs absentes des données » (numéro d'ordre, compteur) se justifie dans `FICHE.md`.
3. Regarde les planches de `captures.json` (une lecture par planche) pour ce que le script ne voit pas : composition
   cassée à 768 ou 1024, état de signature à mi-course, photo qui contredit sa légende.
4. Aperçu : `apercu.png` = capture 1440×900 du haut de l'accueil (fichier de capture-gabarit), recopiée après la
   dernière modification. `FICHE.md` : pour qui (profil, segments démontrables, parcours), sections, composants,
   limites, données consommées, champs `null` qui masquent un bloc, structures prêtes pour un segment non démontrable.
   `RAPPORT.md` : concept en une ligne, résultat du contrôle (FAIL 0, WARN justifiés), leçons structurelles.

## Obligations de marque (adapter si le paquet est extrait)

`KywFooter` (`packages/kyw-footer`) en bas de chaque page, à 17 px (le paquet l'écrit ; jamais de surcharge dans la
feuille du gabarit), une seule mention « Maquette KYW, certaines données sont illustratives » (celle du composant), `<meta name="robots" content="noindex">`, `lang="fr"`, copy en français,
vouvoiement, sans tiret cadratin ni remplissage. Tout cela est dans `Base.astro` du socle : ne le retire pas.

Pièges techniques connus (GSAP, grilles, formulaires, sélecteurs Astro) : `agents/lecons/portfolio-gabarit.md`.
