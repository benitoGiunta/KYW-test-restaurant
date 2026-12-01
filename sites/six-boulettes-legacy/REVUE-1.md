# Revue legacy · 6Boulettes · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un comptoir de plats à composer en quatre étapes (boulette, légume, féculent, sauce), en papier crème, encre brune et rouge vif, titres en slab très gras, catalogue de sept bols en grandes photos, appel téléphonique toujours à portée de pouce.

Scores /10
- Design 7 : hiérarchie nette, un seul bouton plein, bloc rouge du hero et trame de points (`d-01-hero.png`) ; zones d'air un peu vastes (`d-06-scroll.png`).
- Usabilité 8 : menu popover mobile ouvert et fermé à Escape, barre d'appel fixe, 14 Tab logiques avec contour, 0 cible < 24 px, 0 débordement (390, 768, 1440).
- Créativité 6 : idée des quatre étapes bien servie, mais composition classique (hero 2 colonnes, grille de photos, trois colonnes, tableau d'horaires).
- Contenu 8 : 44 lignes de carte confrontées à `donnees.json`, 0 écart ; faits, horaires, adresse, téléphone, Facebook conformes ; 0 invention ; alts identiques aux `sujet` de `photos/index.json`.
- Technique 7 : build OK, 0 erreur console ni requête en échec, CLS 0, axe sans critique ni serious ; LCP mobile accueil 2,9 s et deux violations modérées récurrentes.

## Findings (0 F0, 0 F1, 3 F2, 5 F3)

**F2-1 · LCP mobile de l'accueil à 2,9 s (> 2,5 s).** Preuve : CDP CPU x4, 1,6 Mbit/s, 150 ms, 2 passes : 2928 et 2944 ms (QA : 2936) ; l'élément LCP est `photos/01-bols-vue-dessus.jpg` (224 Ko, 1024 px, sans `srcset`) affiché à 356 px CSS ; deux polices `.ttf` (ultra 51 Ko, chivo 79 Ko) préchargées se disputent la bande passante. Correction : servir le hero en 720 px (≈ 80 Ko) via `srcset`/`sizes` (ou webp), convertir les polices en woff2 (WARN `audit.mjs` ttf), garder `fetchpriority="high"`. Fichiers : `src/pages/index.astro:19`, `src/layouts/Base.astro` (preload).

**F2-2 · Note interne affichée aux visiteurs dans le pied de page.** Preuve : texte visible sur les 3 pages : « Photographies : site 6boulettes.be, rendu probablement retouché ou généré (à confirmer). » (`dist/…/index.html`, `Pied.astro`). C'est une annotation de dossier, pas un texte de site, et elle jette le doute sur les photos du client. Correction : « Photographies : 6boulettes.be » (le doute reste dans le dossier et `RAPPORT.md`).

**F2-3 · Deux violations axe modérées récurrentes.** Preuve (axe-core complet, 3 pages x 390/768/1440) : `landmark-no-duplicate-contentinfo` partout (`footer#venir` + `footer` de `kyw-footer`) et `region` sur `.callbar` à 390 px (3 pages). Correction : transformer le `footer#venir` du site en `<section aria-labelledby>` (ou `div`) sans toucher à `packages/kyw-footer` ; envelopper la barre d'appel dans un landmark (`<aside aria-label="Appeler le comptoir">` ou `nav`) ; relancer axe, car un `div` peut faire apparaître `region`.

**F3-1 · « Trois colonnes égales » et grands vides (`d-06-scroll.png`).** « Vous êtes cinq ou plus ? / Livraison / Événements » : trois blocs identiques, dont le dernier tient en une ligne, avec environ 130 px de vide au-dessus et en dessous. Correction : hiérarchiser (groupes en bloc large avec l'heure limite, livraison et événements en lignes secondaires) et réduire le padding de la section (déjà noté 114 mots dans ETAT.md).

**F3-2 · Horaires répétés cinq fois.** `audit.mjs` : « 11:45 à 14:00 et 17:45 à 20:00 » x 5. Correction : une ligne « Lundi au vendredi » + « Samedi, dimanche : fermé », en gardant le repère « Aujourd'hui » ; le JSON-LD détaillé reste correct (`openingHoursSpecification` présent).

**F3-3 · Photo VG Bowl avec liseré blanc incorporé.** `rev-d-classiques.png` : la photo `05-vg-bowl.jpg` montre un cadre clair arrondi de 2 à 3 px à l'intérieur de la bordure ; absent des autres bols. Correction : recadrer de 1 % (`object-position`/`scale`) ou rogner le fichier.

**F3-4 · Survols sans retour visuel.** `report.json` : « 6Boulettes » (logo) et « Itinéraire » ne changent pas au survol sur les 3 pages. Correction : soulignement ou changement de couleur sous `(hover: hover)`, comme les liens de nav.

**F3-5 · Hero bureau : bande crème sous le bloc rouge.** À 1440 x 900 le bloc rouge s'arrête à ≈ 835 px (`d-01-hero.png`), laissant une bande crème de 65 px avant la section suivante ; léger flottement. Correction : `min-height` du hero à `100svh - hauteur d'en-tête` ou fond rouge jusqu'au bord.

## Points vérifiés sans écart (ne pas rouvrir)
- Faux positifs du QA : « pas de robots.txt/sitemap » (présents dans `dist/`, robots en `Disallow: /`, sitemap de 2 URL) ; « 404 » à contraste 4,36:1 et cible de 20 px = réponse brute de `serve.mjs` ; le vrai `404.html` est propre (h1, lang, title, 0 violation de contraste).
- Cadres de photos « à moitié vides » de la planche mobile (Fish, Sea, VG, Couscous) : images lazy en cours de décodage ; mesure après défilement : `img` 169 x 169 dans `figure` 171 x 171 sur les 7 classiques, 0 écart à 390, 768 et 1440.
- Méta : `noindex` et mention « Maquette KYW, certaines données sont illustratives » sur les 3 pages, un seul logo KYW (`kyw-footer__logo`), `lang="fr"`, un `h1`, ordre des titres correct, titres et descriptions uniques, OG complet, favicon, JSON-LD `Restaurant` (adresse, téléphone, e-mail, horaires), liens `tel:`, `mailto:`, Facebook et itinéraire conformes au dossier, tous les liens internes sous `/six-boulettes/legacy/`.
- Typographie : apostrophes courbes, « € » après espace, vouvoiement ; pas de tiret cadratin ni de filler repéré. Reduced-motion : site sans mouvement, contenu visible.

## Ce qui est bien (à ne pas casser)
1. Texte entièrement ancré dans le dossier : prix, sauces, légumes, féculents, horaires, règle des commandes de groupe, sous-vide, sans avis ni chiffre inventé.
2. Parcours mobile : menu popover, barre d'appel fixe de 56 px sans doublon du bouton principal, cibles de 56 px, 0 débordement.
3. Catalogue des classiques : grande photo Sun Bowl + grille, prix en rouge, cadres stables (CLS 0), alts fidèles aux sujets des photos.
