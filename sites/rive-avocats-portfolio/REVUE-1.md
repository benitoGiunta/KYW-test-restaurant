# Revue portfolio · Rive Avocats · passe 1

Verdict : A_CORRIGER (0 F0, 2 F1, 6 F2, 5 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : le visiteur se reconnaît dans une phrase à la première personne (« Je dois régler l'hébergement de mes enfants »), et l'avocate qui répond apparaît dans une arche, puis le déroulé du premier contact.

Scores /10 :
- design 7 : typographie et arche cohérentes (`home/d-01-hero.png`), mais le même hero turquoise, les deux mêmes portraits et le même bloc en 3 étapes reviennent partout ; vides à 768 px.
- usabilité 6 : entrée par situation claire et téléphones visibles sur mobile, mais navigation superposée au texte à 360 et 375 px, et ni téléphone ni adresse au premier écran bureau.
- créativité 7 : la phrase découpée autour du portrait est propre au site et se lit ligne par ligne à 1440 et 1024 px.
- contenu 6,5 : aucun fait inventé trouvé, mais matières tronquées sur les cartes et parcours des deux associées réduit aux diplômes.
- technique 7,5 : 0 erreur console, 0 requête en échec, 0 débordement horizontal sur 14 pages à 6 largeurs, 0 violation axe serious/critical (1440 et 390), LCP mobile 980 ms, CLS ≤ 0,01.

Contrôles : grep déontologie § 9 sur `dist/` = seules occurrences `%20` / `%2C` de l'URL d'itinéraire (contact). Aucun avis, chiffre commercial, promesse, comparaison, « spécialiste » ni tarif ; formulaire avec mise en garde et sans envoi ; BCE, noindex, mention et logo KYW présents sur les pages mesurées. Le `color-contrast` de la 404 signalé par le QA ne se reproduit pas sur `/404.html` (il vient de la réponse brute de `serve.mjs`), de même que les WARN robots/sitemap.

## Findings

### F1

**R1 · En-tête mobile replié, « Contact » imprimé sur le texte (toutes les pages).**
`src/styles/base.css:32`, `:182-184`, `:36`.
Preuve : à 320, 360 et 375 px la nav passe sur 2 lignes (en-tête de 153 px au lieu de 109) et « Contact » recouvre « Rive Avocats, à Namur : famille… » (accroche à y=112, bas de la nav à y=145). Après défilement, l'en-tête « caché » reste en partie visible (bas de la nav à y=29), « Contact » flotte sur le contenu. À 390 et 412 px : correct.
Correction : faire tenir les 4 liens sur une ligne dès 320 px (gap et corps réduits, ou répartition `space-between`) ou prévoir un vrai menu ; masquer l'en-tête par sa hauteur réelle (`translate: 0 -100%`) et non par `--h-entete`. Vérifier à 320, 360, 375.

**R2 · Cartes d'équipe : matières coupées aux deux premières.**
`src/components/Equipe.astro:19` (`a.matieres.slice(0, 2)`).
Preuve : la carte de Me Richir affiche « Droit des étrangers · Droit de la jeunesse » alors que le hero de l'accueil la présente comme celle qui répond en droit de la famille (`donnees.json` : étrangers, MENA, jeunesse, famille). Me Velle : « Droit pénal · Droit de la jeunesse », sans famille ni étrangers.
Correction : afficher toutes les matières de chaque avocate.

### F2

**R3 · Ni téléphone ni adresse au premier écran bureau.**
`src/styles/base.css:59` (`.phrase__joindre { display: none }`, affiché seulement en mobile, `:194`).
Preuve : `home/d-01-hero.png` ; à 768, 1024, 1440 et 1920 px le premier lien `tel:` du `main` n'est pas rendu dans le hero. Le parcours prioritaire « appeler » n'existe qu'après défilement ou via Contact.
Correction : bloc adresse et deux numéros nommés aussi au bureau (sous la phrase ou sous l'arche).

**R4 · Formulaire : « Peu importe » envoie toujours à Me Richir, y compris en droit pénal.**
`src/pages/rendez-vous.astro:19` et `:65` (`data-email={site.lignes[0].email}`).
Preuve : le repli est `j.richir@avocat.be` ; le pénal n'est pas dans ses matières (seule Me Velle).
Correction : choisir le destinataire de repli selon la matière (pénal : Me Velle) et l'annoncer avant le bouton.

**R5 · Fiches des associées : le parcours publié par le cabinet est absent.**
`src/data/site.ts`, `/avocats/juliette-richir/`, `/avocats/violaine-velle/`.
Preuve : « Moria », « Lesbos », « haute école » : 0 occurrence dans `dist/`. Les fiches ne donnent que diplômes, langues et matières, alors que `donnees.json` a un champ `bio` pour les deux (formations données, bénévolat à Lesbos, ASBL Parents and Co'M, assistanat à l'UNamur ; plaidoiries, enseignement du droit des étrangers).
Correction : un paragraphe par fiche, repris de `bio`, sans ajout ni mise en argument chiffré.

**R6 · Mentions : « Code de déontologie » mène à l'accueil d'avocats.be.**
`src/pages/mentions.astro:20` (`href="https://avocats.be"`).
Correction : lien direct vers la page du code (URL à vérifier, ne pas la deviner), ou libellé qui dit « Site d'AVOCATS.BE ».

**R7 · Le bouton « Rendez-vous » fixe du bureau recouvre le contenu quand l'en-tête est masqué.**
`src/styles/base.css:38` et `:36`.
Preuve : `home/d-04-scroll.png` (le bouton chevauche la colonne des libellés de matière à droite) ; `/avocats/juliette-richir/` défilé à 400 px, le bouton touche la pastille « ENFANTS ».
Correction : réserver sa bande (fond d'en-tête conservé) ou le masquer avec l'en-tête.

**R8 · Répétitions.**
Preuve : le même bloc « Voici ce qui se passe ensuite / Le déroulé » (3 étapes identiques) sur l'accueil, les 4 matières, les 2 fiches et le rendez-vous ; sur l'accueil « Je dois régler l'hébergement de mes enfants » apparaît 3 fois (h1, citation, liste) ; « Le cabinet » redit sur `/avocats/` les textes de l'accueil.
Correction : retirer la phrase courante de la liste « Ou bien une autre phrase » de l'accueil ; version courte du déroulé avec lien vers le rendez-vous sur les fiches et matières.

### F3

- **R9** À 768 px, le portrait est détaché de la phrase (phrase au milieu, arche en bas, petits corps, grands vides) : capture `/` à 768 × 1024. Composition tablette à resserrer.
- **R10** `/mentions/` : les liens e-mail font 36 à 40 px de haut (cible demandée 44 px).
- **R11** axe (moderate) : `landmark-no-duplicate-contentinfo` (`.pied` + pied KYW, toutes les pages) et `region` (`.barre-rdv` hors repère, mobile).
- **R12** Meta description identique sur l'accueil, `/mentions/` et la 404.
- **R13** « Une formation continue : … nourris par une formation continue » (redite) ; champs obligatoires du formulaire non signalés avant l'envoi.

## Ce qui est bien (à ne pas casser)

1. Entrée par phrases à la première personne, reliées à la bonne matière et à la bonne avocate, reprises jusque dans la 404.
2. Formulaire honnête et complet : préremplissage par l'URL, mise en garde au-dessus du bouton, e-mail préparé avec message de repli ; barre mobile retirée sur la page de rendez-vous.
3. Sobriété déontologique et solidité : aucun contenu inventé relevé, initiales à la place des portraits manquants, contenu complet sans JavaScript et en mouvement réduit (0 texte invisible sur l'accueil et le rendez-vous).
