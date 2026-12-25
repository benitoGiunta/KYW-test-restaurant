# Revue awwwards · Boplaw Avocats · passe 1

Verdict : **A_CORRIGER** (F0 0 · F1 2 · F2 3 · F3 4)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le nom BOPLAW est coupé par un trait horizontal, bleu au-dessus et blanc au-dessous, et ce trait sert de seuil à chaque grand bloc.

## Scores /10

- Design : 7,5. La coupe du nom est une signature nette et tenue (accueil, matières, pied, og.png) ; les pages intérieures sont sobres, presque documentaires.
- Usabilité : 8. Téléphone visible au premier écran à toutes les largeurs testées (bas à 98 px au téléphone, 54 px au bureau), ancres et navigation justes ; adresse sous la ligne de flottaison à 320x640.
- Créativité : 7. Une seule idée, bien exploitée ; la liste des matières et les fiches restent classiques.
- Contenu : 7,5. Faits rattachés aux sources, aucune invention relevée ; la première phrase de l'accueil est mal construite.
- Technique : 9. 7 pages à 320, 390, 768, 1024, 1440 : aucun débordement, aucun mot coupé, un seul h1, 0 violation axe (390, 1024, 1440), 221 liens internes sans mort.

## Vérifications faites

- Contrôle métier : aucune ligne ALERTE, « à juger » ni « montant sur » ; liens avocats.be en 200 ; polices tierces 0.
- Grep § 9 sur `dist/boplaw/awwwards/*.html` : aucune occurrence.
- Couples avocat ↔ matière : `site.ts` identique à `donnees.json` sur les 10 matières et les 4 fiches (voir F2-1 pour le pénal).
- Tarifs contre `les-honoraires-du-cabinet-davocats-boplaw-namur.txt` : 65, 90, 110 à 150 et 50 euros exacts ; critères, forfait, provisions, états de frais, encodage à la minute repris ; montants sur la seule page Honoraires.
- Mentions contre le § 7 : dénomination, forme, adresse, BCE, TVA, téléphone (`tel:`), e-mails (`mailto:`), 4 avocats avec barreau, deux Ordres, code de déontologie, RGPD. Assureur non publié, donc absent. Aucun stockage (sessionStorage, cookie) dans `src/`.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et Entrée ne change pas l'URL ; aucune valeur fictive.
- Photos : site du cabinet, aucune étiquette lisible sur les dossiers de `bureau.jpg` (recadrage agrandi), aucune légende par position.
- Mouvement : accueil immobile après 9 s ; réduit : 0 texte caché. Focus : aucun arrêt réellement masqué sur matières, cabinet, rendez-vous.
- Le lien « Aller au contenu » visible au milieu de certaines captures pleine page est un artefact (mesuré à top -68 px, hors écran).

## Findings

### F1

**F1-1 · contenu · `src/pages/index.astro:18`**
La première phrase de l'accueil, « Droit de la famille, des biens, de la construction, des sociétés, commercial, social, pénal, roulage, bail, responsabilité et assurances. », se lit « droit roulage », « droit bail », « droit responsabilité ».
Preuve : `ecran-1024`, `ecran-320`, planche accueil `m-01-hero`.
Correction attendue : « Droit de la famille, des biens, de la construction et des sociétés ; droit commercial, social et pénal ; roulage, bail, responsabilité et assurances. »

**F1-2 · deontologie (§ 2.7) · `src/pages/honoraires.astro:28-45`**
Le bloc « Les tarifs », qui porte les montants, ne dit pas à côté d'eux que les frais sont aussi calculés sur le barème ni que des provisions sont demandées : la première information est dans la section précédente, la seconde dans la suivante. La légende écrit aussi « varie » là où le cabinet écrit « peut varier ».
Jugement : pas classé F0, car toutes les conditions publiées figurent sur la même page, dans les sections voisines.
Preuve : `honoraires-1440` (trois sections séparées) et texte source.
Correction attendue : reprendre dans le bloc des montants « Les honoraires et les frais sont calculés sur la base d'un barème » et « Des provisions régulières sont demandées » (ou fusionner « Le calcul » et « Les tarifs »), et écrire « peut varier ». Ne rien ajouter sur la TVA (non publiée).

### F2

**F2-1 · contenu · `src/data/site.ts:42` et `:55`**
La section « Droit pénal » renvoie vers Me Dassonville, mais sa fiche ne cite pas le droit pénal : le visiteur qui suit le lien ne le retrouve pas. La source existe (annuaire, matière préférentielle « Droit pénal »).
Preuve : `donnees.json` (`annuaire_matieres_preferentielles`), `RAPPORT.md:34`.
Correction attendue : ajouter « Droit pénal » aux matières de sa fiche et garder le point en `a_verifier`.

**F2-2 · usabilité (§ 8) · hero de l'accueil**
À 320x640, l'adresse commence à 663 px : elle n'est pas lisible au premier écran. À 360x740 (628 px) et 390x844 (645 px) elle l'est, mais avec peu de marge sur un écran de 640 px de haut.
Preuve : mesure `ECRAN 320 640` (`adresseTop` 663), `ecran-320`.
Correction attendue : resserrer le haut du hero en écran étroit et bas (marges, corps de la phrase sans passer sous 17 px, boutons côte à côte si possible), puis remesurer à 320x640 et 360x640.

**F2-3 · accessibilité (§ 8, cibles 44 px) · `rendez-vous.astro:16`**
Le lien `info@boplaw.be`, seul sur sa ligne et voie de contact principale, mesure 24 à 27 px de haut ; les liens seuls de la page Mentions aussi (téléphone, e-mails). Le seuil WCAG 2.2 AA (24 px) est tenu, pas celui du projet.
Preuve : mesure des cibles à 320, 390, 768, 1024, 1440.
Correction attendue : `padding-block` sur les liens isolés (sans toucher aux liens de prose).

### F3

**F3-1 · SEO · `index.astro:14`** : la méta description de l'accueil omet « commercial » (9 matières sur 10).
**F3-2 · français · `mentions.astro:19`** : « Les responsables du traitement sont Maîtres …, pour le cabinet. » est bancal ; préférer « Pour le cabinet, les responsables du traitement sont Maîtres … ».
**F3-3 · survol · en-tête** : le numéro de téléphone de l'en-tête ne réagit pas au survol (`hover.noHoverChange` : `h-04 a "081 23 05 02"`).
**F3-4 · fraîcheur · `site.ts:53`** : « Les pratiques du commerce » est un intitulé ancien (mot du cabinet, noté dans `donnees.json`) : l'ajouter à `a_verifier`, sans changer le site.

### Hors périmètre du site (pour information)

Le pied partagé `packages/kyw-footer` affiche la mention en 12 px, sous les 17 px du § 8 : à traiter dans le paquet, pas dans ce site.

## Ce qui est bien (à ne pas casser)

1. La coupe BOPLAW : lisible sur les deux moitiés, identique sur le site et l'image de partage, immobile au repos.
2. La liste des matières avec les avocats en regard, et les ancres qui arrivent juste (cible à 16 px du haut, à 1280 et 390).
3. La retenue du contenu : rien d'inventé, « spécialisé » retiré partout, montants cantonnés aux honoraires, formulaire avec mise en garde qui n'envoie rien sans JavaScript.
