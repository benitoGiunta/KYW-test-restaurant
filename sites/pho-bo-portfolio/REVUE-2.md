# Revue portfolio · Phở Bo (Phobo) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : une affiche de rue vietnamienne en rouge, jaune et vert, aplats, ombre dure, titres géants et signature « Ça s'empile » (les plats tombent au défilement) ; identité inchangée depuis la passe 1.

Méthode : `QA-revue2.md` (build exit 0, 6 pages ; captures de l'accueil de 21:35, postérieures au `dist/` de 21:32 et à `src/`, donc valables ; carte, À emporter, Commander, La maison, 404 non capturées par l'agent captures). Mesures propres sur serveur 127.0.0.1:4742 (PID 18859, arrêté par `kill`) : 6 pages x 1920, 1440, 1280 et 390 px, défilement par la molette, axe-core (wcag2a/aa, 21aa, best-practice), console, réponses >= 400, débordement horizontal, un seul h1, `lang`, robots, mention ; 9 liens internes testés par curl ; planches lues : accueil (QA), sous-pages desktop et mobile (`.shots-pho-bo-portfolio-revue2/m2/planche-d-sous-pages.png`, `planche-m-sous-pages.png`), capture ciblée de `/commander/` à 1440 et 390 px après 4 s. Limite : LCP non remesuré par moi (chiffres QA).

Scores /10
- Design 8 : identité tenue, COMMANDER (1226 px dans 1440) et AU MENU tiennent, cartes d'horaires 4 + 3 entières (`d-04-scroll.png`).
- Usabilité 8 : 0 lien mort sur 9, 0 débordement horizontal sur 24 combinaisons page x largeur, boutons lisibles (crème sur rouge 4,9:1 mesuré, `pbp2-cmd-d.png`).
- Créativité 8 : « Ça s'empile », définition de dictionnaire, 404 « Affiche arrachée » conservés.
- Contenu 7 : plus d'invention (épicé, téléphone, phrases de définition retirés), mais deux fautes restent à la carte et les notes d'agence de La maison subsistent.
- Technique 6 : 0 erreur console, 0 réponse >= 400, 0 violation critique ou sérieuse stable ; LCP mobile accueil 5236 ms (QA, était 5820 ms) pour 2,5 s visés ; 1 règle axe moderate nouvelle.

## Vérification des corrections annoncées (REVISION-1)
- F1-1 horaires : confirmé. 0 `.horaires__jour` hors fenêtre à 1920, 1440, 1280, 390 ; `d-04-scroll.png` montre 4 + 3 cartes entières.
- F1-2 mots coupés : confirmé. Aucun h1/h2 hors fenêtre (mesure `getBoundingClientRect`), planches : COMMANDER, À EMPORTER, LA MAISON sur une ligne à 1440 ; la section « Nos incontournables » de À emporter est supprimée (grep dist : 0). Les « h2 tronqués » signalés par mon script (« Définition », « Les plats ») sont des `.sr-only` : faux positifs.
- F1-3 épicé : confirmé. grep dist : 0.
- F1-4 téléphone : confirmé. « par téléphone » 0 occurrence ; descriptions de `/commander/` et `/a-emporter/` propres ; le numéro reste en bouton « Une question ? ».
- F2-1 fautes : **partiel**, voir F2-A. 14 corrections vérifiées dans le build (Soupe Wan Tan aux crevettes, Pâtes de riz sautées x4, basilic thaï, galettes salées, concombre frais, etc.) ; deux « au légumes » restent.
- F2-2 : confirmé (« Bobun, wok de bœuf et citronnelle » dans carte.json, 0 « Wok de bœuf au sauté » dans dist).
- F2-3 : confirmé. Définition ramenée à la phrase du dossier, prononciation vide et non rendue (`{prononciation && …}`), « rouleaux et sauces » en place ; 0 « bouillon parfumé », 0 « [fə̌] ».
- F2-4 contraste : confirmé pour les trois cas ciblés (axe 0 `color-contrast` sur les 5 pages à 1440, 1280, 390 ; boutons primaires crème/rouge). Voir F3-A pour un faux positif en cours d'animation sur la carte.
- F2-5 aria : confirmé. 0 `aria-prohibited-attr`, 0 `landmark-no-duplicate-contentinfo`. Mais la conversion de `.footer` en `<div>` a créé une règle `region` : F2-B.
- F2-6 redites : confirmé. « En trois gestes » ne reste que sur l'accueil et À emporter (« À emporter, en trois gestes ») ; `/commander/` devient « On paie comment ? ». Reste une répétition légère accueil / À emporter, acceptable.
- F2-7 LCP : **annoncé corrigé en code, effet insuffisant**, voir F2-C. `srcset` 640/1080 px, `loading="eager"`, `fetchpriority="high"` présents dans `dist/index.html`.

## Findings

### F0
Aucun. Build OK, mention « Maquette KYW, certaines données sont illustratives » + `kyw-footer` « Réalisé par » + `noindex, nofollow` + `lang="fr"` + un seul h1 sur les 6 pages.

### F1
Aucun.

### F2
- **F2-A Deux fautes de la carte non corrigées** (le dossier demande de les corriger à la copie). « Nem au légumes » (h3 de la carte) et « Raviolis poulet au légumes crispy » : grep `dist/pho-bo/portfolio/carte/index.html`. Correction : « Nem aux légumes », « Raviolis poulet aux légumes crispy » dans `src/data/carte.json` (le revisionnaire n'a traité que « Nem poulet au légumes »).
- **F2-B Nouvelle règle axe `region` (moderate) sur les 6 pages et 4 largeurs.** `.footer__adieu` (« Bon appétit ! ») et `.footer__cols` ne sont plus dans un landmark depuis le passage de `<footer>` à `<div>` (`src/components/Footer.astro`). Correction : `<div class="footer" role="region" aria-label="Horaires et contact">` (pas de second `contentinfo`).
- **F2-C LCP mobile accueil toujours 5236 ms** (QA, `img.plat__img`, bridé), 2380 ms desktop, pour un seuil de 2,5 s ; gain de 10 % seulement sur la passe 1 (5820 ms). Le `sizes` à 60vw ne descend pas sous le fichier 640 px, le chargement mobile est à 2989 ms. Correction : version 320 à 400 px pour mobile, et vérifier que l'image `fetchpriority="high"` est bien celle qui devient le LCP (la scène « Ça s'empile » est plus bas que le hero) ; mesurer en deux passes en série.

### F3
- **F3-A Faux positif transitoire, à ne pas « corriger » aveuglément** : axe signale 3 à 5 `color-contrast` sur `/carte/` à 1920, 1440 et 1280 px (cartes 9 et 10, fond `#5c9e72` / `#eed2c9`, badge « végé » `#d8d2c5`) uniquement quand il tourne pendant la révélation des cartes ; rejoué à l'arrêt, 0. Vérifier que `reveal.ts` ne laisse pas d'état intermédiaire sans `reduced-motion`.
- **F3-B Non traités (hors liste de la passe 1)** : « Quarante articles en huit rubriques » alors que 39 lignes ; « 3,50 à 20 euros » ; description de la carte « La carte des Phở Bo » ; `/la-maison/` affiche encore « Texte illustratif, à écrire avec le restaurant » et « Aucune photo de salle : le restaurant ne fait que de la vente à emporter » (note d'agence lisible) ; carrés jaunes vides sur La maison, qui attendent une photo (`planche-d-sous-pages.png`) ; légendes « Bobun, visuel de catégorie ».
- Sous-pages mobiles : hero à 100 svh avec un titre de 30 à 37 px et grande zone vide (`planche-m-sous-pages.png`) ; non traité.
- Les URL canoniques de la 404 pointent vers `/404/` (page servie en `/404.html`) : à vérifier avant publication.

## Ce qui est bien (à ne pas casser)
1. Zéro régression fonctionnelle : 0 erreur console, 0 réponse >= 400, 0 débordement horizontal, 9 liens internes à 200, 0 violation critique ou sérieuse stable.
2. Les prix, horaires, adresse, paiements et le numéro restent conformes au dossier ; plus aucune invention non marquée repérée (épicé, téléphone, définition).
3. L'identité d'affiche et la signature « Ça s'empile » sont intactes ; les boutons crème sur rouge sont lisibles sur desktop et mobile.
