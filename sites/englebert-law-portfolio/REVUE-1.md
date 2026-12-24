# Revue portfolio · Englebert · passe 1

Verdict : BLOQUANT (1 F0, 1 F1, 7 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un aplat orange et la phrase du cabinet en très grands mots, qui s'écartent pour laisser entrer les explications ; le reste est un dossier typographique sobre, avec les photos du cabinet.

Scores /10 :
- Design : 7. L'ouverture à 1440 x 900 est forte et propre au cabinet ; les têtes de pages intérieures coupent leur titre par un chapô flottant (R4).
- Usabilité : 7. Appeler et écrire sont visibles dès le premier écran (CTA à 482 px sur 844 au mobile) ; sur portable, le titre passe sous l'en-tête (R2).
- Créativité : 7. La signature des mots qui s'écartent est nette au bureau et disparaît au mobile (R9).
- Contenu : 6. Aucun fait faux relevé, mais un chiffre interdit (R1) et des redites (R3, R5, R6).
- Technique : 9. axe : 0 violation sur les 12 pages à 1440 et 390 ; `scrollWidth` égal à la fenêtre ; 0 erreur console ; 0 lien interne mort ; CLS 0 (QA).

## Contrôles faits

- Build : exit 0, 12 pages (QA-revue1). `noindex, nofollow`, un seul `h1`, mention et logo KYW sur chaque page ; JSON-LD `LegalService` sans horaires inventés.
- Grep déontologique : « spécialisé » et « Spécialisation » prouvés (`donnees.json`, CV) ; « 5 % » publié dans les conditions générales ; « engagé » vient du site ; « 20 ans » voir R1. Aucune trace d'Élodie De Backer ni d'Audrey Adam.
- Formulaire : mise en garde présente au-dessus du bouton, `mailto:` seul. Menu mobile : se ferme avec Échap. Reduced motion : textes visibles.
- Faux positifs du QA : la violation de contraste de la « 404 » vient de l'URL inexistante servie par `serve.mjs` (`/404.html` du site : 0 violation) ; `robots.txt` est présent dans `public/`.

## Findings

### R1 · F0 · deontologie · chiffre d'expérience
`src/data/site.ts:60`, page `/matieres/procedure-civile/` : « Jacques Englebert a enseigné la procédure civile à l'Université Libre de Bruxelles **pendant plus de 20 ans**. »
La phrase est dans le site du cabinet (`textes/droit-procedure-civile.txt:26`), mais la déontologie § 2.3 interdit « X ans » comme argument chiffré, et le § 9 ne laisse passer que les dates sourcées et le titre de spécialiste prouvé. Ici, la durée sert d'argument sur une page de matière.
Correction : « Jacques Englebert a enseigné la procédure civile à l'Université Libre de Bruxelles. Il a dirigé jusqu'en 2021… »

### R2 · F1 · le titre d'ouverture passe sous l'en-tête sur les écrans de portable
Au chargement, sans défilement :
- 1024 x 700 : haut du bloc « DERRIÈRE » à 26 px, bas de l'en-tête à 72 px ; la moitié haute du mot est masquée.
- 1366 x 768 et 1280 x 720 : l'accent du È est coupé par l'en-tête.
- 1440 x 900 : correct.
Cause probable : `src/motion/empile.ts`, `recaler()` pose un `--decal` négatif quand la pile dépasse l'écran ; `.empile__mot` a `line-height: 0.85` (`base.css:55`).
Correction : borner le corps des mots par la hauteur (`svh`) ou n'appliquer le décalage qu'après le début du défilement ; vérifier à 1024 x 700, 1280 x 720 et 1366 x 768.

### R3 · F2 · pages de matière : titre redit et rubrique vide de sens
- Le grand titre (« Liberté d'expression ») est suivi d'un `h2` qui le redit en entier (« Liberté d'expression et droit de l'information ») sur les trois pages ; `audit.mjs` le signale (3 WARN).
- « Ce que cela recouvre » ne liste que « Droit d'auteur / Droits voisins » et « Droit de la procédure civile / Exécution » : ce sont les mots du titre.
Correction : retirer le `h2` redondant (ou le remplacer par la phrase d'accroche) ; supprimer la rubrique sur ces deux pages.

### R4 · F2 · têtes de pages : le chapô coupe le titre
Cabinet, avocat, publications, honoraires à 1440 : une petite ligne flotte entre les deux mots (« Le temps · Sauf accord particulier écrit. · consacré » ; « La · citation · doctrine » ; « Jacques · Un avocat engagé. · Englebert »). On la lit comme un accident de mise en page. Sur honoraires, « Sauf accord particulier écrit » est en plus répété à la première phrase du corps.
Correction : au-delà de l'accueil, placer le chapô sous le titre ; honoraires : un autre chapô ou aucun.

### R5 · F2 · redites sur l'accueil
- « Derrière chaque cas, une cause » (`h1`) puis la citation « Derrière chaque cas, il y a une cause… » dans le même écran (visible ensemble au mobile).
- « La procédure n'est jamais une fin en soi… » dans l'ouverture, puis de nouveau dans la liste des matières juste dessous, avec une formulation un peu différente.
Correction : garder une occurrence de chaque.

### R6 · F2 · page Cabinet : voix « je » non attribuée
`src/data/site.ts:83-85` : « Toute mon activité… », « je suis à tout moment… connecté à mes dossiers » sous des titres à la troisième personne (« Un cabinet virtuel ») et sans guillemets ni signature. Le `h1` « Virtuel, réel, rationnel » est aussitôt redit par les trois sous-titres.
Correction : citer (guillemets et « Jacques Englebert ») ou passer à la troisième personne.

### R7 · F2 · contact : consigne contradictoire
`src/pages/contact.astro:18` : « La communication se fait par e-mail uniquement. », sous deux numéros de téléphone et à côté de « Par téléphone ou par e-mail » sur les autres pages. La source (conditions générales, art. 1.6) vise la correspondance : aucune version papier.
Correction : « Les correspondances se font par e-mail, sans courrier papier. »

### R8 · F2 · honoraires incomplets
La page présente le calcul au temps consacré et omet l'honoraire de résultat complémentaire prévu à l'art. 3.2 des conditions générales (`donnees.json`, `honoraires.methode`). La déontologie § 2 demande une information sincère sur la façon de facturer. Le dossier déconseille de le mettre en avant : une phrase neutre en fin de page suffit (« Les conditions générales prévoient aussi un honoraire complémentaire lié au résultat, fixé en concertation avec le client. »). Jamais dans un titre.

### R9 · F2 · mobile : la signature disparaît
À 390, l'ouverture devient un bloc orange : titre à 58 px, puis quatre paragraphes et deux boutons empilés, sans l'écartement des mots (`m-01-hero.png`). L'écran est dense et la troisième et la quatrième phrase redisent les deux premières.
Correction : au mobile, garder titre, identité et deux boutons ; déplacer ou retirer les phrases annexes (lié à R5), et si possible reprendre un écartement entre les mots.

### F3
- R10 · `src/pages/honoraires.astro:15` : « TVA : BE 0836.707.647 » en page Honoraires se lit comme une information tarifaire ; il est déjà dans les Mentions.
- R11 · contact : la note « Le bouton ouvre votre messagerie… » est à 14 px (déontologie § 8 : corps d'au moins 17 px).
- R12 · contact, envoi vide : bulle native du navigateur sur « Nom » et messages maison sur les autres champs ; garder un seul mode (`novalidate`).
- R13 · `src/data/site.ts:38` : « Chiens de garde de la démocratie » dans « Ce que cela recouvre » est une image, pas une matière (mot-clé du site d'origine).
- R14 · mentions : « Les avocats du cabinet » alors qu'un seul est présenté ; accueil : « Toutes les publications reprises ici » mène à un « Choix de publications ».

## Ce qui est bien

1. Les faits tiennent : adresse, téléphones, e-mails, parcours, titres de spécialiste, publications et barème des frais se retrouvent dans le dossier ; aucune personne douteuse présentée.
2. L'ouverture orange au bureau (1440 x 900) : la phrase du cabinet, l'identité, les deux actions ; rien de générique, aucun cliché du métier.
3. Le formulaire et les appels : mise en garde visible, aucun envoi simulé, message clair après le clic, CTA et téléphone présents sur chaque page.
