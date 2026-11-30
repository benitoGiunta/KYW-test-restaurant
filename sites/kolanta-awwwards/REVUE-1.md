# Revue awwwards · Ko Lanta · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : « Dites un chiffre » : la carte numérotée de 1 à 53a devient l'interface (ticket de commande dans l'en-tête, numéros qui comptent, rideau bordeaux « De 1 à 53a »), sur noir encre, crème, bordeaux et or.

Méthode : QA-revue1.md (home, carte, 404 brute) + planches home/carte lues en entier ; histoire et réservation ne sont pas dans le QA : planches `.shots/hist-p.png` et `res-p.png` du constructeur (21:26-21:27, postérieures à `src/`, dist 21:30 sans `src/` plus récent) puis script maison sur le `dist/` (axe-core de node_modules, 5 pages dont `404.html` réel, 1440 et 390 px, défilement par 300 px, console, requêtes, débordement, balises, JSON-LD, ancres, Tab, reduced-motion) ; 56 plats et prix confrontés à `donnees.json` par script (0 écart, voir F3-1). Le « 404 » du QA est la réponse brute de serve.mjs : ses 2 nœuds de contraste et sa cible 128 x 20 sont des faux positifs, la vraie `404.html` a 0 violation de contraste et aucune petite cible. Mesures sous `scripts/q.sh` (journaux `.logs/rev1-kolanta-*.log`), serveur propre sur le port 4766, arrêté par `kill`.

Scores /10
- Design 8 : concept tenu de bout en bout, typo condensée massive, palette à 3 tons, rythme noir / bordeaux / crème (`home/planche.png`, `d-04` à `d-06`) ; le hero montre un parking par la baie (`d-01-hero`), c'est la photo la moins flatteuse.
- Usabilité 8 : téléphone et réservation visibles dès le hero et au dernier clic, lien d'évitement premier à Tab (`Aller au contenu > Ko Lanta > Carte…`), 56 plats lisibles à 390 px (`m-04` à `m-06`) ; défaut : bandes de photos défilantes non atteignables au clavier (F1-1).
- Créativité 8 : le ticket qui feuillette la carte, la transition « De 1 à 53a » (`d-90-transition-b/c`) et la page 404 « Ce numéro n'est pas à la carte » sont propres à ce restaurant.
- Contenu 7 : faits et prix exacts (0 écart sur 56 plats, 2 menus, horaires, téléphone), mais trois affirmations non prouvées par le dossier (F2-1 à F2-3).
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort, 0 débordement (scrollWidth = 1440 et 390 sur 5 pages), CLS 0, LCP mobile 1988 ms (accueil, image) ; reste 2 violations axe, dont 1 sérieuse.

## Findings
Aucun F0. 0 F0 · 1 F1 · 3 F2 · 5 F3.

**F1-1 · Bande de photos défilante au clavier (axe `scrollable-region-focusable`, serious)**
`src/styles/site.css:135` : sous 720 px, `.bande` passe en `overflow-x: auto` (1111 px de contenu pour 390). Sans `tabindex`, ni nom, ni rôle : un utilisateur clavier ne peut pas la faire défiler. Mesuré par axe complet à 390 px sur `/histoire/` et `/reservation/` (le QA ne lance axe qu'à 1440 px). Correction : `tabindex="0"`, `role="region"` et `aria-label` (« Photos de la salle », « Photos de l'accès ») sur les `.bande` des deux pages, ou retirer le défilement et empiler les photos.

**F2-1 · Affirmation extérieure au dossier, page Histoire**
`src/pages/histoire.astro:13` (et description `histoire.astro:7`) : « En thaï, « ko » désigne une île. Ko Lanta est une île du sud de la Thaïlande. » Vrai dans le monde mais absent de `dossier.md` et `donnees.json` : à marquer illustratif ou sourcer ; c'est aussi le titre de la page (« Ko = île »). Correction : garder si la note « Maquette KYW, certaines données sont illustratives » est jugée suffisante, sinon ajouter la mention sur le chapeau ; ne pas écrire « du sud » sans source.

**F2-2 · « L'enseigne dorée est visible depuis la chaussée »**
`src/pages/reservation.astro:39` : le dossier dit seulement que l'enseigne dorée figure sur `ko7.jpg` ; la visibilité depuis la route n'est pas établie (la photo `panneaux` montre une enseigne parmi d'autres panneaux). Correction : « L'enseigne dorée signale l'entrée. » ou supprimer.

**F2-3 · Consigne de stationnement présentée comme un fait**
`src/pages/reservation.astro:40` : « Un panneau voisin réserve son parking aux membres du club nautique : ne vous y garez pas. » Le dossier note « parking du club nautique mentionné sur un panneau de rue, à confirmer » (rubrique Pratique : parking inconnu). Le site transforme un panneau photographié en consigne. Correction : retirer la phrase « ne vous y garez pas » et écrire « Parking : non précisé, nous appeler », ou marquer « à confirmer ».

**F3-1 · Fidélité à la carte du client**
`src/data/carte.json:208` (plat 31) : « Sauté aux bœuf basilic thaï » (faute du client, « aux » + singulier). Les autres écarts relevés par le script sont typographiques (boeuf devenu bœuf, apostrophes courbes), voulus. Correction : « Sauté au bœuf, basilic thaï, légumes, piments » ou garder et le signaler.

**F3-2 · Canonical de la 404**
`dist/kolanta/awwwards/404.html` : `<link rel="canonical">` pointe vers `/kolanta/awwwards/404/` qui n'existe pas (la page est `404.html`). Noindex déjà posé : sans effet réel, à corriger pour la propreté (omettre canonical sur la 404).

**F3-3 · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages**
`.pied` (pied du site) + `kyw-footer` : deux `contentinfo` de premier niveau ; récurrent, absent du QA. Correction : passer `.pied` en `<div>`/`<section aria-label="Contact">` sans toucher au paquet `kyw-footer`.

**F3-4 · En-tête transparent sur le texte (mobile)**
`m-06-scroll` (accueil et carte), `m-05-scroll` : le dégradé de l'en-tête laisse lire le texte du pied (« Derrière le centre médical, en face du club nautique ») sous « N° 10 » et « MENU ». Axe le classe « à vérifier » (`bgGradient`, 13 à 26 nœuds par page, 0 violation). Correction : fond de l'en-tête plus opaque en bas de dégradé (ou `backdrop-filter` + 85 % d'opacité).

**F3-5 · Photo d'enseigne sous-définie à 390 px**
`histoire/index.html` : `07-enseigne-ko-lanta` fait 389 x 487 px pour une boîte de 358 CSS px, donc floue à 2x ; cadrage voisin du panneau « Centre Paramédical » (la moitié de la photo est l'enseigne d'un autre commerce, `d-03-scroll` hist-p). Correction : recadrer sur l'enseigne dorée (`object-position: 50% 80%`) ; pas de source plus grande dans le dossier.

Notes de contrôle (non retenues comme défauts) : ticket de l'en-tête qui change toutes les 1,5 s (`aria-hidden`, 60 px, décoratif ; WCAG 2.2.2 discutable sans bouton pause, à surveiller) ; `robots.txt` et sitemap présents (le WARN d'audit est un faux positif connu) ; noindex, nofollow conforme au prompt § 3.3 ; reduced-motion : 0 élément à opacité < 0,5.

## Ce qui est bien (à ne pas casser)
1. Le concept « Dites un chiffre » traverse tout : ticket d'en-tête, numéros qui comptent, rideau « De 1 à 53a », 404 « Ce numéro n'est pas à la carte » ; 56 plats et 2 menus sans un écart de prix.
2. Mobile pensé, pas écrasé : hero à 390 px, carte en une colonne avec numéros dorés, menu `<dialog>`, boutons de réservation pleine largeur (`m-01` à `m-06`).
3. Technique propre : 0 erreur console, 0 lien ni ancre cassés (10 ancres, 7 cibles `#p…`), JSON-LD `Restaurant` avec adresse, téléphone et horaires sur chaque page, mention KYW + un seul logo + noindex partout, lien d'évitement en premier arrêt.
