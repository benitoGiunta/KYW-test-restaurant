# Revue raw-skills · Brasserie Edgard · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le mur de bois sculpté de la salle sert de fil graphique (cernes en filigrane, volets en passe-plat, veines entre les sections) autour d'une carte longue et lisible.

Base de la revue : `QA-revue1.md` et ses planches, plus des mesures ciblées sur les 5 pages à 1440 et 390 px (dont `maison/`, `infos/` et `404.html`, absentes du QA). Preuves dans `.shots-brasserie-edgard-raw-skills-revue1/preuves/`.

## Scores /10

- Design : 7. Identité propre au lieu (bois, cernes, passe-plat), mais le panneau du hero masque l'enseigne photographiée (`hero-filtre-ancre.png`, 1280 px).
- Usabilité : 6. Réservation toujours visible et 0 lien mort, mais « Infos & accès » est hors écran à 390 px et le filtre de la carte laisse 6 liens d'index sur 8 sans cible.
- Créativité : 7. Volets en passe-plat et 404 « perdue dans le bois » liés au décor réel (`volets-carte.png`, `pages-1440.png`).
- Contenu : 5. 71 plats sur 71, 0 écart de nom ou de prix avec `donnees.json`, mais une photo présente un autre plat que celui qu'elle légende.
- Technique : 8. 0 erreur console, CLS 0, LCP mobile 1,1 à 1,5 s, 0 débordement ; une violation axe sérieuse à 390 px sur la carte.

## Findings

### F0 bloquant

**F0-1 · La photo « Al Giuseppe » montre un autre plat.** `src/pages/carte.astro:17` (import ligne 10).
Preuve : `24-plat-volaille-pates.jpg` (`preuves/photos-source.png`) montre une escalope panée, sauce tomate, aubergines grillées, tagliatelles et copeaux de parmesan. La carte la titre « Al Giuseppe, volaille basse température, crème tartufata, tomates séchées, parmesan, 21,90 € ». Ni crème, ni tomates séchées, ni cuisson basse température visibles. L'`alt` (« Volaille grillée et pâtes… ») est faux lui aussi : la pièce est panée.
Correction : retirer l'association. Garder dans « Trois assiettes » uniquement des photos dont le plat est certain (sinon deux ou zéro), ou montrer les photos sans nom ni prix ; `alt` descriptif (« Escalope panée, aubergines grillées et tagliatelles au parmesan »).

### F1 majeur

**F1-1 · « Burger du chef » : attribution non prouvée.** `carte.astro:16`. La photo 26 montre bacon, cheddar, tomate et salade ; la description annonce oignons frits et sauce cow-boy, non visibles. La carte compte aussi Crispy, Pepper et vegé burgers ; `photos/index.json` dit seulement « Burger et seau de frites ». Correction : même traitement que F0-1.

**F1-2 · Le bar présenté comme « bois sculpté » ne l'est pas sur la photo.** `maison.astro:21` (« Un long comptoir de bois sculpté ») avec `03-salle-bar.jpg` : le comptoir-bar est en lattes droites (`photos-source.png`). Le bois sculpté est le muret à passe-plat (photos 05 et 08), que `index.astro:77-78` appelle « comptoir » (« court du comptoir jusqu'aux murs »). Correction : « Un long comptoir en lattes de bois, verres suspendus au-dessus » ; à l'accueil et `maison.astro:40`, parler du mur ou muret sculpté et non du comptoir.

**F1-3 · Le panneau du hero masque l'enseigne.** `styles/global.css:86-88`. À 1280 × 720 on lit « DGARD », à 1440 le « Mr » est rasé par le bord du panneau, et toute la moitié gauche de la façade est cachée (`hero-filtre-ancre.png`, `pages-1440.png`). Correction : réduire la largeur du bloc texte ou du titre, ou décaler le cadrage (`.scene__photo`, `object-position`) pour que l'enseigne entière reste à droite du panneau à 1024, 1280, 1440 et 1920.

**F1-4 · Navigation mobile : « Infos & accès » hors écran.** `global.css:65-66`. À 390 px la liste mesure 431 px pour 350 visibles, le 4e lien finit à x = 451 ; on ne lit que « INFOS » estompé, y compris sur la page Infos où le soulignement de page courante est coupé (`pages-390.png`). Correction : faire tenir les 4 liens (corps, `letter-spacing`, `gap`) à 360 et 390 px.

**F1-5 · axe `scrollable-region-focusable` (sérieux) à 390 px sur la carte.** `.planche__liste` (`global.css:143`, `carte.astro:39`) : bande défilante inaccessible au clavier. Absent du QA (axe lancé en bureau). Correction : `tabindex="0"` et `aria-label`, ou empilement vertical en mobile.

### F2 mineur

**F2-1 · Filtre et index de la carte se contredisent.** `global.css:173-175`. Avec « Poissons » actif, les liens Entrées, Boucher, Pâtes, Salades, Enfants et Desserts pointent vers des rubriques en `display: none` (clic sans effet). Correction : masquer les liens correspondants par la même règle `:has`, ou revenir à « Tout » au clic.

**F2-2 · Index mobile : ancre sur une rubrique fermée et jour sous l'en-tête.** `global.css:178`, `Base.astro:100-103`. À 390 px, « Desserts » amène sur un accordéon fermé (second tap nécessaire) ; l'index collant est à 114 px alors que l'en-tête s'arrête à 96 px, et le titre « Enfants » défile dans ces 18 px (`hero-filtre-ancre.png`, dernière vignette). Correction : ouvrir le `details` visé au clic ; `top` égal à la hauteur réelle de l'en-tête mobile (6rem).

**F2-3 · Deux affirmations sans source.** `carte.astro:31` « Les prix sont ceux de la salle » (les prix viennent du site, relevés le 20/11) ; `index.astro:46` « Ce qu'on vient chercher chez Edgard » (aucune donnée de popularité). Correction : supprimer la première ; « Six plats de la carte » pour la seconde.

**F2-4 · Moules : « Prix du jour » et cinq prix fixes sur la même page.** Rubrique « Le coin du poissonnier » contre « À l'ardoise » (27,90 à 31,90 €). La contradiction vient des deux pages du client. Correction : renvoyer de la ligne « Prix du jour » vers les suggestions, ou dater celles-ci comme illustratives.

### F3 finition

- F3-1 · `maison.astro:53` : numéros 01/02/03 décoratifs sur les espaces.
- F3-2 · Casse incohérente : « plat + dessert », « entrée, plat, dessert » sans majuscule ; « à la Française », « à la Grecque » (repris du client).
- F3-3 · Liens de pied de page hauts de 16 px (cibles tactiles) ; « Lire la carte » 24 px.
- F3-4 · Plan stylisé de `infos/` : un trait en biais et des courbes, sans repère ; il se lit comme une carte sans en être une.
- F3-5 · Volets de l'accueil : écran brun sans texte à 150 ms, titre encore coupé à 500 ms, rejoués à chaque retour (`volets-carte.png`). Raccourcir ou ne les jouer qu'une fois par session.
- F3-6 · Formules creuses : « Les petites choses de la salle », « on retrouve vite son chemin ».

Non retenus : la violation de contraste du QA vient de la 404 racine servie par `serve.mjs`, pas de `404.html` du site (axe : 0) ; `robots.txt` hors périmètre d'un site sous `base` ; phrases répétées de l'audit (horaires, plats repris en sélection) légitimes.

## Contrôles passés

23 liens, 0 lien interne mort ; 0 erreur console et 0 réponse 4xx sur 5 pages × 2 largeurs ; un `h1` par page ; `noindex`, mention et logo KYW présents ; focus visible sur les 16 premiers arrêts clavier de la carte ; adresse, téléphone, horaires, réservation, Facebook, lunch et menus groupe conformes à `donnees.json`.

## Ce qui est bien

1. La carte complète et exacte (71 plats, descriptions, doubles prix « 1 pce / 2 pces »), avec index et filtre sans JS.
2. Le motif du bois tiré de la salle réelle, tenu de l'accueil à la 404 sans gêner la lecture.
3. La page Infos : téléphone en très grand, avertissement sur les réservations par e-mail, horaires de cuisine clairs.
