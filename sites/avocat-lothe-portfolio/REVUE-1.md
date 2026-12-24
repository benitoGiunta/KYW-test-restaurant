# Revue portfolio · Pierre Lothe, avocat · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : six affiches de matières, numérotées en géant sur deux bleus, qui basculent par lamelles au défilement, avec un sommaire en pied.

Base : QA-revue1.md et ses planches (accueil, L'avocat, 404), complétés par des captures ciblées des 14 pages (1440 et 390 ; débordement aussi à 1024 et 320) et de l'accueil en fenêtres basses. axe : 0 violation sur 14 pages x 2 largeurs. 51 liens, 0 mort (liens externes non testés). Aucun débordement horizontal ni erreur console. LCP mobile bridé de 916 à 944 ms, CLS maximal 0,021.

## Scores /10

- Design : 6,5. Deux bleus et une grotesque grasse tenus partout ; les marques géantes (5002, RDV, BAJ) pèsent plus que le contenu.
- Usabilité : 5. Parcours matière puis rendez-vous clair à 1440x900, mais l'accueil casse sous environ 600 px de haut.
- Créativité : 6,5. La bascule en lamelles et le sommaire forment une signature identifiable.
- Contenu : 7. Textes du cabinet, sans promesse ni chiffre inventé ; une liste de documents est altérée.
- Technique : 7,5. axe, liens et vitals sont bons ; la vue collante n'a pas de repli en hauteur réduite.

## Findings

### F0

**F0-1 · `deontologie` · le renvoi aux règles professionnelles pointe la racine d'avocats.be, pas le code de déontologie**
- Où : `src/data/site.ts:122` (`deontologie: 'https://avocats.be'`), affiché par `src/pages/mentions.astro:18` et `src/components/Footer.astro:21`.
- Règle : déontologie § 7, « lien vers le code de déontologie sur avocats.be » (classé F0 par le § 9).
- Correction : mettre l'URL de la page ou du PDF du code en vigueur, vérifiée avant de l'écrire. Le site actuel du cabinet pointe un PDF de 2015 : ne pas le reprendre.

### F1

**F1-1 · accueil illisible en fenêtre basse : iPhone SE, téléphone en paysage, zoom 200 %**
- Preuves (captures ciblées, `/tmp/claude-0/s/894656695170/scratchpad/lothe-r1/pl-s.png` et `pl-t.png`) :
  - 375x548 et 320x568 : « 01 » chevauche « Pierre Lothe » dans l'en-tête ; sur l'affiche 03, l'aplat du chiffre recouvre le début du texte.
  - 640x400 (zoom 200 % d'un 1280x800) : « Droit pénal » se superpose à l'en-tête ; sur l'affiche 06, titre et texte disparaissent sous l'aplat.
  - 844x390 : adresse et les deux boutons de l'affiche sont sous le sommaire ; aucun défilement ne les fait apparaître, la vue étant collante.
- Où : `src/styles/signature.css:5-13` (vue `100svh`, `overflow: hidden`), `:106-107` (`min-height: 12rem`), `:116-120` ; `src/styles/base.css:32` et `:99-101` ; `src/motion/panneau.ts`.
- Correction : sous environ 640 px de haut, revenir à des affiches empilées en flux (le rendu « motion réduite » fonctionne déjà) et ne pas activer le panneau ni son aimantation. Vérifier à 375x548, 320x568, 640x400, 844x390, puis que 1440x900 et 390x844 ne changent pas.

**F1-2 · `T-faux` · la liste des documents d'aide juridique déforme le texte du cabinet**
- Où : `src/data/site.ts:115`, page `/aide-juridique/`.
- Le site écrit : revenus des trois derniers mois « de toutes les personnes majeures figurant sur la composition de ménage », avertissements-extraits de rôle « de toutes les personnes majeures » ; en l'absence de revenu, « une attestation du CPAS **et** de l'ONEM » précisant que la personne ne perçoit ni revenu d'intégration ni chômage.
- La maquette omet les personnes majeures du ménage et écrit « CPAS **ou** de l'ONEM ». Un visiteur pourrait réunir un dossier incomplet.
- Correction : reprendre `site-actuel/textes/aide.txt` sur ces trois lignes.

### F2

**F2-1 · le premier écran montre un chiffre avant de dire qu'il s'agit d'un avocat**
- « 01 » est le plus gros élément ; l'identité tient dans une petite ligne de surtitre et l'en-tête dit seulement « Pierre Lothe ». Sur Contact, « 5002 » (code postal) occupe la moitié du héros et n'apprend rien.
- Correction : en-tête « Pierre Lothe, avocat » (`src/components/Header.astro`), surtitre plus lisible sur la première affiche, marque de Contact remplacée par un mot utile. Garder la signature.

**F2-2 · répétitions sur l'accueil**
- « Pierre Lothe, avocat au barreau de Namur » 7 fois et l'adresse 6 fois (audit, `src/pages/index.astro:16`).
- Correction : surtitre et adresse sur la première affiche seulement, ou surtitre propre à chaque matière tiré du dossier.

**F2-3 · métadonnées**
- Même `description` sur l'accueil, Mentions, Rendez-vous et 404.
- « Autres matières : À titre occasionnel : … » et « Droit de la famille : … succession : … » (deux deux-points) ; majuscule après le deux-points (`src/pages/matieres/[id].astro:12`).
- Correction : une description par page, séparateur sans deux-points dans les pages matières.

**F2-4 · « Trouver votre situation » liste surtout des tribunaux et des procédures**
- « Chambre du conseil… », « SAJ », « De la mise en demeure au procès » ne sont pas des situations de visiteur (`src/pages/index.astro:29`).
- Correction : intituler « Situations et juridictions », comme sur les pages matières.

### F3

- **F3-1** · aucune espace insécable dans le `dist/` : 35 signes « : ; ? ! » précédés d'une espace simple, 2 guillemets « » aussi (`src/data/site.ts` et pages).
- **F3-2** · intitulés officiels : « service **de l'**aide à la jeunesse », « service **de la** protection de la jeunesse » (`src/data/site.ts`, situations famille).
- **F3-3** · alt « Pierre Lothe, portrait » (`src/pages/avocat.astro:17`) : décrire la photo, « Pierre Lothe en robe à l'audience ». Une autre personne est visible à l'arrière-plan, sans visage.
- **F3-4** · données personnelles : « Responsable du traitement : le cabinet » ; nommer la SRL « LOTHE Pierre, avocat » (`src/pages/mentions.astro`).
- **F3-5** · survol faible : aucun changement sur la marque « Pierre Lothe », couleur seule sur « Rendez-vous » et « 01 Pénal » (QA-revue1).

## À trancher avant publication (hors révision)

- Aucun téléphone sur le site, à cause du conflit entre le site (0472/43.63.43) et la BCE (0472 43 16 06). Le parcours « appeler » et la mention légale du téléphone restent impossibles tant que le cabinet n'a pas confirmé.
- TVA « BE 0770.266.706 » : absente du site du cabinet, tirée de l'assujettissement BCE (`donnees.json`). Conservée comme fait de source officielle ; le § 7 dit « TVA s'il est publiée ».

## Vérifié sans écart

Grep du § 9 (« expertises », « 21 % » et encodages d'URL seulement) ; formulaire `mailto:` avec la mise en garde exacte et la matière présélectionnée ; mention KYW et `noindex` sur les 14 pages ; menu mobile et Échap ; focus clavier qui amène chaque affiche à l'écran ; motion réduite et sans JavaScript ; image OG.

## Ce qui est bien (à ne pas casser)

1. La signature (lamelles, sommaire en pied, deux bleus tirés du logo) à 1440x900 et 390x844.
2. Des textes à la première personne repris du cabinet, et un parcours daté complet sur la page L'avocat.
3. Un formulaire sobre et honnête : rien n'est envoyé, et le site le dit.
