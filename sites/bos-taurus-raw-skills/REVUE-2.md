# Revue raw-skills · Bos Taurus · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 8 F3)

Lecture en une ligne de l'idée du site : le mur de carreaux en cubes de la salle devient le motif de tout le site (fonds, puces, hexagones, losanges de prix), autour d'une carte de viandes maturées.

Méthode : `QA-revue2.md` et ses planches (accueil, carte), puis script Playwright sur 5 pages (dont la vraie `404.html`) à 320, 390, 768, 1024 et 1440 px, axe à 390, 768 et 1440, texte du `dist/` confronté au dossier.

## Scores /10
- Design : 7. Motif cuivre et ardoise tenu sur les 5 pages ; les carreaux typographiques remplacent proprement les photos manquantes.
- Usabilité : 8. 0 débordement de 320 à 1440 px, ancres 8 à 20 px sous les barres collantes ; reste le saut de page au clavier dans l'en-tête.
- Créativité : 7. Géométrie tirée du décor ; titres de relance convenus.
- Contenu : 8. 24 plats et 24 prix affichés, conformes à `donnees.json` ; règles de la carte, paiements et bons cadeaux présents.
- Technique : 8. 0 erreur console, 0 violation axe, 21 adresses internes sans lien mort, CLS 0, LCP mobile 1,0 à 1,1 s (QA).

## Corrections de REVISION-1 (vérifiées)
| id | constat | preuve |
|---|---|---|
| F1-1 côtes à 768 | corrigé | aucun chevauchement, capture pleine page carte 768 |
| F1-2 débordement 320 | corrigé | `scrollWidth` 320 sur les 5 pages |
| F1-3 règles de la carte | corrigé | encart de 6 règles conforme à `carte-1.txt` ; paiements sur `/infos/` |
| F1-4 bons cadeaux | corrigé | pied et infos ; `/bons-d-achats/` répond 200 après 2 redirections (boutique Zenchef) |
| F1-5 burger et tagliata | corrigé | carreaux typographiques, plus d'emplacement vide (320, 768) |
| F2-6 chapeau maison | corrigé | deux phrases sur la salle |
| F2-7 « Ce site… » | corrigé | absent du texte servi |
| F2-8 rubriques homonymes | corrigé | « Suggestions du moment » > « Charcuteries et entrées » |
| F2-9 carte à 768 | corrigé | index horizontal, deux colonnes lisibles |
| F2-10 plan | corrigé | une seule rue, « Plan schématique, sans échelle. » visible |
| F2-11 en-têtes mobiles | corrigé | 104 px en haut de page ; collé : 56 px + index, 107 px (réserve : F3-1) |
| F2-12 provenances 1440 | corrigé | 4 + 4 hexagones |

Le recadrage du plan et la marge d'ancre tablette, posés après les captures de la révision, sont bons.

## Findings

### F2 mineur
1. **La page remonte à chaque Tab dans l'en-tête** (`src/styles/site.css:18` et `:64`, `scroll-padding-top` avec en-tête `sticky` ; défaut non vu en passe 1). Sur `/carte/` à `scrollY` 2500, le focus sur le logo puis 4 Tab donne 2046, 1594, 1142, 690, 236 à 390 px et 2074, 1648, 1222, 796, 370 à 1440 px. Au clavier (retour par Maj+Tab depuis le contenu), la position de lecture est perdue. Attendu : retirer `scroll-padding-top` de `html` et poser `scroll-margin-top` sur les seules cibles d'ancre (`#contenu`, rubriques), puis vérifier que `scrollY` ne bouge pas.

### F3 finition
1. En-tête mobile : la navigation est au-dessus de la marque, à l'inverse de l'ordre de tabulation (`site.css:62`, `order: -1` ; `home/m-01-hero.png`).
2. « Restaurant de viande, Rue du Lombard 50 » : « Rue » avec majuscule au milieu de la phrase (héros d'accueil).
3. `og.png` : le « r » de « Namur » touche toujours la photo.
4. Noms de plats en `<p>` (accueil et carte, `Rubrique.astro:14`) : les passer en `h3`.
5. Formules convenues (« Votre pièce vous attend », « À votre tour de passer ») et surtitre au-dessus de chaque `h1` ; `h1` « Le mur signé » obscur.
6. Carte : « Sélection du chef » sert au bloc des côtes à l'os (surtitre) et à la rubrique du filet de Wagyu ; l'index mène seulement à la seconde et ne propose pas les côtes à l'os.
7. Accueil : le prix des croquettes est sous le descriptif, ceux du burger et de la tagliata dans le carreau au-dessus du nom ; à 390 px le rattachement est moins immédiat (`home/m-02-scroll.png`, `m-03-scroll.png`).
8. Carte à 768 px : la photo sous les côtes à l'os fait environ 630 × 545 px et repousse la carte ; borner sa largeur vers 24rem.

## À confirmer avec le client (pas des défauts du site)
- Départ éventuel de la rue du Lombard après un 15 août (non confirmé) ; date des prix de la carte inconnue.

## Note sur `QA-revue2.md`
La violation de contraste et la cible de 20 px relevées sur « 404 » viennent de la 404 racine `dist/404.html` servie par `serve.mjs`, pas de celle du site : `404.html` du site a 0 violation axe à 390, 768 et 1440.

## Ce qui est bien
1. Le motif en cubes du mur, présent sans gêner la lecture (textes sur cartons pleins).
2. La carte complète en HTML avec les règles « Avant de commander », lisible dès 320 px.
3. Photos du client en hexagones ; rien de masqué en reduced-motion (accueil, carte, maison, infos).
