# Revue portfolio · Dumont Bouge · passe 1
Verdict : A_CORRIGER (0 F0, 3 F1, 5 F2, 4 F3)
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une journée de boulangerie-tea-room en six moments (7h à 17h30) dont la couleur du ciel, un soleil rose sur une frise et le moment « en cours » suivent l'heure réelle, avec la carte complète et les prix.

Scores /10 :
- Design 8 : hero 1440 posé et lisible (capture p1-hero-1440.png : titre massif, disque photo de la tarte, soleil rose, ciel qui vire au rose le soir) ; identité rose du client reprise ; carte en deux colonnes à titres collants.
- Usabilité 7 : 8 liens internes OK, clics d'en-tête OK (QA), mais la 404 déborde en mobile (F1-1) et le loader dure 2,8 s (desktop) à 5,8 s (mobile bridé) avant d'afficher le contenu.
- Créativité 8 : signature claire (heure réelle pilotant frise, ciel, astre), non générique ; transitions rose.
- Contenu 7 : 211 plats, 0 prix faux (script : 211 lignes de donnees.json confrontées, 0 prix non retrouvé, 0 prix du site absent des données), mais un « dès 3,20 € » trompeur (F1-2) et une phrase d'archivage visible (F2-1).
- Technique 7 : build OK, 0 erreur console et 0 requête en échec sur 12 cas (6 pages x 1440/390), mais axe serious aria-prohibited-attr x7 sur l'accueil et landmark dupliqué sur 6 pages ; CLS desktop 0,052.

Méthode : `QA-revue1.md` absent ; `.shots-dumont-bouge-portfolio-revue1` (10:07) antérieur au dernier build de `dist/` (10:16) et sans carte ni 404 (`shootFailed`). Planches de `.shots-dumont-bouge-portfolio-build` lues (accueil et carte), puis mesures maison sur `dist/` servi sur 127.0.0.1:4781 (arrêté) : 6 pages x 2 largeurs (console, requêtes, débordement, axe-core complet, h1, footers, logo, robots, lang), liens internes, reduced-motion, texte extrait du HTML confronté à donnees.json. Les « 404 tarte-900.webp » et « disque vide » du shoot de revue1 sont périmés : le fichier existe dans `dist/` et le disque affiche la tarte (p1-hero-1440.png).

## Findings
### F1 (majeurs)
- **F1-1 · 404 : débordement horizontal en mobile.** Mesure à 390 px tactile sur `/404.html` : `scrollWidth` 529 (519 viewport layout, visualViewport 390). Cause : `.frise__disque` à `left: 488px` car la 404 fixe `--heure: 23`, hors de la plage 7-18 de la frise (`src/styles/base.css:93,101,106`). Les 5 autres pages sont à 390/390. Preuve : mesure, `p1-404-390.png`. Correction : borner `--heure` à 7-18 dans la formule (clamp) ou positionner le disque en bout de frise sur la 404, et ajouter `overflow-x: clip` sur `.frise`/l'en-tête.
- **F1-2 · Accueil : « Les méli-mélo … dès 3,20 € » (T-faux trompeur).** 3,20 € est la « Portion de frites » (donnees.json, catégorie méli-mélo) ; les plats vont de 18,00 € (Pêche au thon) à 29,70 €. Le calcul du « dès » (`src/data/site.ts:186`, famille méli-mélo) doit exclure la portion de frites : afficher « dès 18,00 € ».
- **F1-3 · axe `aria-prohibited-attr` serious x7 sur l'accueil (1440 et 390).** `<p class="moment__heure num" data-split="chars" aria-label="7h">` : aria-label interdit sur un `<p>` sans rôle (SplitText). Correction : option `aria: 'none'`/retirer l'`aria-label` et laisser le texte lisible, ou donner `role="text"` ; refaire axe sans `runOnly`.

### F2 (mineurs)
- **F2-1 · `src/pages/maison.astro:65`** : « Second point de vente listé par le site actuel. » est une note de méthode visible sur le site. À supprimer (garder « Du lundi au samedi de 7h à 17h, fermé le dimanche »).
- **F2-2 · `landmark-no-duplicate-contentinfo` (moderate) sur les 6 pages** : deux `<footer>` de premier niveau (pied du site + `packages/kyw-footer`). Passer le pied du site en `<div>`/`<section>` avec titre, ou garder un seul `<footer>`.
- **F2-3 · Incohérence « Formule Français »** : accueil « 2 croissants ou 2 pistolets » (issu de `menus`) contre carte « 2 sandwichs ou 2 pistolets » (site client, `site-actuel/embeds/menu.html:94`). Aligner l'accueil sur la carte du client. (La formule Dumont à 13,80 € est juste : donnees.json carte et embed ; le dossier dit 13,50 € à tort.)
- **F2-4 · Loader trop long** : `loaderMs` 2821 desktop, 5828 mobile bridé (report.json de l'accueil) pour un site dont le contenu est prêt à `lcpMs` 140 (desktop) / 1440 (mobile). Réduire à ≤ 2,6 s ou court-circuiter hors première visite.
- **F2-5 · Contraste du texte secondaire `.t-s.muted`** : 3,94:1 (1440) et 3,69:1 (390) sur la page maison (« Petit-déjeuner, brunch, gaufres… », script canvas 1x1 sur les nœuds texte). Seuil 4,5:1 : foncer `--muted`. À confirmer par axe après le correctif (axe classe 12 à 39 contrastes « à vérifier » par page sans trancher ; les 45 valeurs à 1,28 de l'accueil sont l'en-tête masqué, faux positifs).

### F3 (finition)
- **F3-1** : « Toasts Sur Pain De Froment » (majuscules abusives) sur l'accueil, brunch ; écrire « Toasts sur pain de froment » (la mise en forme du titre est produite par le code, pas par la donnée).
- **F3-2** : « Formules (7h00 – 11h00) » avec demi-cadratin dans la carte ; préférer « de 7h à 11h » (cohérent avec le reste du site).
- **F3-3** : CLS desktop 0,052 (seuil 0,05) sur l'accueil.
- **F3-4** : à 1440 px, la frise verticale fixe (libellés 14h, 15h30) frôle la colonne des prix de la carte (6 px d'écart, capture p1-carte-1730.png). Texte « de vrais repas » (brunch) et « lieu de rencontre et de partage » (maison, phrase du client) restent génériques ; la photo du tea-room (capture vidéo 1800x864) est floue en portrait (déjà notée dans ETAT.md).

## Vérifié sans écart
Build OK ; 0 erreur console, 0 requête en échec, 0 image cassée (12 cas) ; 8 liens internes 200 ; `lang="fr"`, un seul `h1`, un `main`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives » et logo KYW (1 par page) sur les 6 pages ; JSON-LD Bakery avec adresse et horaires ; title, description, OG uniques ; reduced-motion : 0 texte à l'opacité 0, loader absent ; aucune invention (pas d'avis, d'histoire, de chiffre ; « Formulaire de démonstration sans envoi » est annoncé) ; adresse, téléphone, e-mail, horaires Bouge et Namur conformes à donnees.json.

## Ce qui est bien
1. La signature « heure réelle » (ciel, frise, soleil, moment courant) est cohérente de la home à la 404 et ne gêne pas la lecture.
2. La carte complète (211 lignes) est exacte au centime et bien structurée (deux colonnes à titres collants, brunch séparé).
3. Honnêteté des données : formulaire marqué démonstration, prix des gâteaux « non publiés », alt tirés du champ `sujet` des photos.
