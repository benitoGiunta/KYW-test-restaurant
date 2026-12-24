# Revue awwwards · Cabinet d'avocat Yves Printz · passe 1

Verdict : **BLOQUANT** (1 F0, 4 F1, 6 F2, 4 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : un dossier unique dont les six matières sont des intercalaires qui s'empilent, suivi du début à la fin par le même avocat.

Base de la revue : build de `dist/yves-printz/awwwards/` (10:11), planches de QA-revue1, plus mesures ciblées (7 pages x 1440, 390 et 320 px avec axe, clavier, ancres, menu, sans JS, mouvement réduit).

## Scores /10
- Design : 7. Héros typographique net, photo réelle et palette verte hors clichés (`home/d-01-hero.png`) ; la pile d'intercalaires devient confuse en fin de course.
- Usabilité : 6. Téléphone partout et ancres justes ; focus clavier masqué (F1-1), mentions absentes de la page de contact (F1-2).
- Créativité : 7. La farde porte le contenu et reste lisible sans mouvement ; les autres pages sont des listes à filets.
- Contenu : 6. Faits traçables, aucune invention de chiffre ; condition tarifaire omise (F0), répétitions entre accueil et cabinet.
- Technique : 8. 0 violation axe, 0 erreur console, 0 requête en échec, 0 débordement, CLS 0, LCP mobile 880 ms.

## Findings

### F0
- **F0-1 · deontologie (§ 2.7, § 9) · honoraires incomplets.** `src/data/site.ts:72` (`honoraires.regles`), `src/pages/honoraires.astro:12`. Le site publie 100 €/h mais omet la majoration publiée par le cabinet : « En cas de demande de prestations urgentes, les tarifs honoraires mentionnés seront majorés de 25% » (délai de 48 h, sans que l'avocat soit à l'initiative de l'urgence ; `conditions-generales.txt` l. 104-105, `donnees.json` > `honoraires.majoration_urgence`). L'accueil annonce pourtant des conditions détaillées « avec leurs conditions » (`index.astro`, section honoraires). Correction : ajouter cette règle, avec sa définition, juste après le taux horaire.

### F1
- **F1-1 · accessibilité (WCAG 2.2 AA, 2.4.11) · focus clavier caché sous les intercalaires.** `src/styles/site.css:89`. En Maj+Tab à 1440x900, 5 liens sur 6 de la farde sont entièrement recouverts par l'intercalaire « Social et fiscal », sur l'accueil comme sur Matières ; à 1280x600, 2 sur 6 sont aussi cachés en Tab avant. Preuve : à 1440x900, après Maj+Tab jusqu'à « Droit commercial », le lien focalisé n'est visible nulle part (`elementFromPoint` rend `#social`). Correction : faire passer la feuille focalisée devant (`.intercalaire:has(:focus-visible) { z-index: 7 }`) ou défiler jusqu'à sa position de lecture sur `focusin`, puis revérifier dans les deux sens.
- **F1-2 · mentions inaccessibles là où l'on collecte des données.** `src/layouts/Base.astro` + `rendez-vous.astro` et `404.astro` (`appel={false}`). Le seul lien « Mentions légales » est dans le bloc `Appel` : Rendez-vous (formulaire nom, téléphone, objet) et la 404 n'en ont aucun, et l'en-tête non plus (mesure : `a[href*=mentions]` absent aux 3 largeurs). Correction : lien vers Mentions sous le formulaire (« comment vos données sont traitées ») et dans un pied présent sur toutes les pages.
- **F1-3 · fait non prouvé · « un seul avocat ».** `src/pages/index.astro` (h2 « Six matières, un seul avocat. »). La source n'affirme pas l'effectif : elle dit « nos avocats », « un avocat de notre cabinet » et « Avocat fondateur & associé » ; un seul avocat est présenté, ce qui ne prouve pas qu'il est seul. Correction : reprendre la phrase publiée, par exemple « Six matières, et l'avocat que vous choisissez garde votre dossier. » ; vérifier de même « suivis par le même avocat » (Matières).
- **F1-4 · adresse absente du premier écran mobile (déontologie § 8).** `index.astro`, héros. `home/m-01-hero.png` (390x844) : téléphone, texte, deux boutons et photo, mais ni rue ni code postal (la légende « rue Patenier » passe sous le pli). Correction : une ligne « Rue Patenier 57, Namur (Salzinnes) » sous le chapeau.

### F2
- **F2-1 · texte sous 17 px (§ 8).** `site.css:95` : les listes de situations font 15 px (mesuré à 390 et 1440), comme les onglets et la navigation de bureau. Correction : listes à 17 px au moins.
- **F2-2 · rideau de transition trop long.** 1,7 s mesurées entre le clic et la page lisible (390 px), à chaque navigation (`motion/transition.ts:37-41`). Correction : viser 0,8 s au total.
- **F2-3 · métaphore à la place d'un langage clair.** « Ouvrir l'intercalaire responsabilité » (6 liens de l'accueil, `Farde.astro`), « Les matières, intercalaire par intercalaire. », « Les honoraires sont écrits » (titre peu compréhensible). Correction : « Voir le droit de la famille », « Les six matières », « Honoraires et frais ».
- **F2-4 · répétitions.** Accueil : le h2 « Un cabinet « artisan »… » est suivi d'un intertitre « Un cabinet « artisan » » (`home/d-05-scroll.png`) ; les trois valeurs et les quatre jalons du parcours sont recopiés mot pour mot sur Le cabinet. Correction : sur l'accueil, une phrase et un lien ; garder le détail sur Le cabinet.
- **F2-5 · textes de matières bancals.** `src/data/site.ts` : Droit administratif est une définition sans verbe principal et sans ce que fait le cabinet (la source dit qu'il vous guide) ; Droit social et fiscal enchaîne une énumération, « ; ou difficultés avec… » sans verbe. Correction : deux phrases complètes, reprises de `donnees.json`, sans « expertise » ni promesse.
- **F2-6 · pile d'intercalaires confuse.** En fin de course (1440x900, Matières), les onglets se chevauchent à des hauteurs irrégulières (0, 44, 55, 69, 55 px) et un fragment de titre coupé « Droit administratif » reste visible sous « Social et fiscal » (`yves-printz-item/planche.png`, `d-05`, `d-06`). Correction : aligner les onglets sur un pas fixe (le `scale` de 4 % les décale) et masquer le corps des feuilles recouvertes.

### F3
- **F3-1 · typographie.** 83 apostrophes droites contre 2 typographiques dans le `dist/` ; espaces sécables avant « : » « ; » « ? » et dans « ». Correction : U+2019 et U+00A0 dans `site.ts` et les pages.
- **F3-2 · cibles un peu courtes.** Liens « Ouvrir l'intercalaire » et « Prendre rendez-vous » de la farde : 42 px (44 visés) ; téléphone d'en-tête : 39 px à 320 px.
- **F3-3 · 404 à 1440x900.** Bande vide sous le pied KYW, qui n'est pas collé en bas de l'écran (`404.html`). Correction : `main` qui occupe la hauteur restante.
- **F3-4 · doublon TVA.** Page Honoraires : « TVA à ajouter lorsqu'elle s'applique » (légende du tableau) puis la même phrase sous le tableau. Garder une seule.

## Écartés après contrôle (ne pas corriger)
- Requêtes `ERR_CONNECTION_REFUSED` et image remplacée par son texte alternatif (QA, `d-05-scroll`) : artefact du serveur de capture ; 0 échec et 0 image cassée sur 21 cas.
- Lien « Aller au contenu » au milieu des captures pleine page : artefact ; il est hors écran (bas à -16 px) sans focus.
- `keyboard.stuck` sur Matières : les six liens sont atteints au Tab. WARN robots/sitemap de `audit.mjs` : faux positif sous `base`.
- « expertise » et « 3 % » au grep § 9 : frais d'expertise (débours) et encodage de l'URL du PDF.

## Ce qui est bien (à ne pas casser)
1. Aucun avis, chiffre commercial, promesse ni « spécialiste » ; citation et valeurs viennent du site du cabinet ; BCE, barreau, ETHIAS et code de déontologie présents dans les Mentions.
2. Héros : titre fort, téléphone et rendez-vous immédiats, photo réelle du bureau correctement légendée et décrite ; formulaire `mailto` honnête avec la mise en garde exacte.
3. Robustesse : contenu entier sans JS et en mouvement réduit, ancres `matieres/#…` justes (clic et accès direct), menu mobile fermable par Échap, aucun débordement à 320 px.
