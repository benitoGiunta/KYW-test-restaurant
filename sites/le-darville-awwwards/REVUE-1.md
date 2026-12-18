# Revue awwwards · Le D'Arville · passe 1
Verdict : A_CORRIGER
(0 F0, 3 F1, 3 F2, 4 F3. Aucun défaut bloquant ; la publication attend la correction des 3 F1.)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un sentier vertical écarlate qui se trace au fil du défilement, avec un marcheur et un compteur de mètres (0 m à la porte, 200 m à la Villa Barabas), sur fond vert forêt et chaux, pour « cheminer » de la ferme à la table ; sobre, éditorial, calme.

Scores /10
- Design 8 : un seul gros titre Zodiak crème sur vert sombre, un accent écarlate, section chaux pour les horaires, hiérarchie nette (`home/d-01-hero.png`) ; photos clients (HDR 2018) inégales mais bien cadrées.
- Usabilité 8 : CTA « Réserver » persistant, téléphone et e-mail en un clic, menu mobile « Menu », 0 cible < 24 px, 0 débordement à 1440 et 390 px (scrollWidth = fenêtre, mesuré sur 5 pages).
- Créativité 7,5 : signature (sentier + bornes + rideau avec nom de station) cohérente et sobre, mais le sentier reste un filet de côté ; peu de surprise après le hero, pas d'interaction sur la carte.
- Contenu 7 : fidèle au dossier (20 plats et 4 menus confrontés à `donnees.json`, 0 écart de prix), mais une procédure inventée sur la page réservation (F1-2) et du jargon interne exposé (F2-2).
- Technique 7,5 : build OK, 0 erreur console, 0 requête en échec, 0 violation axe complète (5 pages x 2 largeurs, après défilement), 0 problème de contraste (canvas sur chaque nœud texte), LCP mobile 2364 ms (limite 2,5 s), mais 4 cadres de photos vides sur l'accueil et l'histoire et une liste d'équipe cassée en mobile.

Mesures de base (script maison, 5 pages x 1440/390 px) : 1 seul `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives » et un logo `.kyw-footer__logo` par page, title et description uniques, OG et favicon présents, JSON-LD `Restaurant` (adresse, géo, téléphone), liens internes tous préfixés `/le-darville/awwwards/` (0 mort), `/404.html` réelle conçue (h1, lang, title). La « 404 » de QA-revue1 est la réponse brute de `serve.mjs` ; la violation `color-contrast` qu'elle y relève (`.kyw-footer__note`, 4,36:1) n'est reproduite ni par axe ni par le contraste canvas sur `/404.html` : non retenue. Les WARN robots/sitemap de l'audit sont des faux positifs sous `base` (`sitemap-index.xml` existe).

## Findings

### F1 (majeurs)
- **F1-1 · Liste d'équipe écrasée en tablette et mobile** (`src/styles/site.css:156`, `src/pages/histoire.astro:42`). `.equipe li` est en `grid-template-columns: minmax(0, 1fr) auto` ; la colonne `auto` prend tout le libellé « Chef pâtissier (à confirmer, source secondaire) » (293 px), le nom « Julien Bouillé » tombe à 26 px à 768, 23 px à 390 et 0 px à 360 : lettres empilées et rôle posé par-dessus (capture mobile d'`/histoire/`, planche `rv1-m-mobile` : « Julien » recouvert par « Chef pâtissier »). Correction : passer à une seule colonne sous 900 px (`grid-template-columns: 1fr`, rôle sous le nom) ou `flex-wrap`, et vérifier à 768, 390 et 360 px.
- **F1-2 · Cadres de photos non remplis (bande vert sombre sous l'image)** (`src/styles/site.css:23-25`, `src/components/Photo.astro`). `.fig` impose `aspect-ratio: 3/2` et `.fig img { height: 100% }`, mais l'`img` est dans une `<picture>` sans hauteur : l'image fait 650x366 dans un cadre de 650x433 (histoire, 2 `etape__fig`), 764x508 dans 764x557 (`mur__1` accueil et histoire), 536x357 dans 536x366, 332x221 dans 332x249 (piscine, accueil mobile), 332x222 dans 332x249 (assiette, carte mobile), 332x187 dans 332x222 (histoire mobile). Visible sur `home/m-05-scroll.png`, `le-darville-item/m-05-scroll.png`, façade et Villa d'`/histoire/`. Correction : `.fig picture { display: block; height: 100%; }` (ou `.fig img` en `position: absolute; inset: 0`) ; remesurer `img` contre cadre à 390 et 1440 px sur les 4 pages.
- **F1-3 · Procédure de réservation inventée** (`src/pages/reservation.astro:13`). « Par téléphone, du jeudi au dimanche : » présente les jours d'ouverture comme des plages de prise d'appel ; le dossier ne donne que « Réservation Zenchef ; téléphone ou e-mail pour plus de 6 personnes », sans horaire de téléphone (leçon commune : une procédure déduite est une invention). Correction : « Par téléphone : » seul, ou « Pour réserver : » ; le reste de la page (plus de six personnes, e-mail, ledarville.be) est conforme.

### F2 (mineurs)
- **F2-1 · Images lourdes** : accueil ≈ 2018 Ko d'images (audit), dont 9 fichiers WebP/JPG de 400 à 520 Ko dans `dist/_astro/` (`09-terrasse-etang` 523 Ko, `01-facade` 461 Ko, `10-terrasse-voile-rouge` 457 Ko, `13-terrasse-tables` 452 Ko, `11-terrasse-jardin` 416 Ko). Le LCP mobile de l'accueil (2364 ms, élément `img`) frôle le seuil. Correction : qualité WebP/AVIF plus basse ou largeurs 480/800 seulement sur les murs de terrasse, cible < 300 Ko, LCP mobile < 2 s.
- **F2-2 · Jargon interne exposé au public** (`src/data/site.ts:78`, `histoire.astro:42`) : « Chef pâtissier (à confirmer, source secondaire) » sur la page. Correction : garder l'incertitude hors du texte visible (retirer Julien Bouillé, ou « Chef pâtissier » avec la mention « illustratif » standard) ; cela rend aussi F1-1 caduc pour cette ligne.
- **F2-3 · Date d'actualité qui expire dans 2 jours** : carte, « Menu d'actualité jusqu'au 20 décembre 2026 » (Tendance de saison) et « En décembre 2026 : Le bon plan de fêtes » ; au 18/12/2026 ces lignes seront fausses d'ici peu. Correction : conserver puisque le dossier le dit, mais ajouter « carte relevée en décembre 2026 » au niveau du menu (déjà présent en chapô) et prévoir sa mise à jour ; ne pas ajouter d'autre date en dur.

### F3 (finitions)
- **F3-1** JSON-LD `Restaurant` sans `openingHoursSpecification` (le prompt § C attend adresse et horaires) : les services sont connus par jour (jeudi soir, vendredi et samedi midi et soir, dimanche midi) mais pas les heures ; ajouter `dayOfWeek` seulement si un format sans `opens/closes` est jugé acceptable, sinon documenter l'absence.
- **F3-2** Les horaires apparaissent deux fois sur l'accueil (bloc « Quand venir » + pied « Ouvert ») et trois fois sur `/reservation/` (« Jours et services » + pied + congés) ; le titre de pied `h2` « Ouvert » se lit comme un état « ouvert maintenant ». Renommer « Horaires ».
- **F3-3** Chapô de la carte « Quatre menus, un seul parcours : la Balade. » : la formule ne dit rien de précis (trois menus à prix et un menu enfant ; Balade n'est pas « le seul parcours ») ; préférer « Quatre menus, de 28 à 90 € ».
- **F3-4** Photo du chef (`/histoire/`) : crédit « © Morgane Bail… » incrusté dans l'image, coupé par le cadre (visible `histoire-m-2`) ; recadrer ou noter le crédit en légende.

## Ce qui est bien (à ne pas casser à la révision)
1. Hero 1440 x 900 : titre, accroche, deux CTA et façade tiennent dans l'écran ; mobile 390 px pensé pour lui (menu « Menu », sentier conservé, CTA pleine largeur).
2. Section horaires sur fond chaux avec congés 2027 en clair, et cartes de menus à prix lisibles ; 0 faute de français relevée, ponctuation et espaces insécables corrects, vouvoiement constant, aucun tiret cadratin.
3. Hygiène technique : 0 erreur console, 0 violation axe complète, contraste mesuré sur chaque nœud texte sans écart, formulaire honnête (« Rien n'est transmis depuis cette page », `mailto:`, 4 champs étiquetés), `/404.html` dessinée avec retour à la porte.

## Couverture
QA-revue1 (accueil, carte, 404 brute) lu avec ses 2 planches de 19 images ; captures plein format de `d-01`, `d-02`, `d-04`, `d-05` de l'accueil ; accueil, carte, histoire, réservation, 404 mesurés à 1440 et 390 px (axe complet, console, requêtes, liens, balises, contraste canvas, cadres, équipe à 768/390/360) et captures d'histoire, réservation et 404 hors crawl ; texte extrait de chaque page confronté à `donnees.json` et `dossier.md`. Non refait : LCP/CLS (repris du QA : CLS 0, LCP mobile 2364 ms), reduced-motion et clavier (repris du QA : 0 anomalie).
