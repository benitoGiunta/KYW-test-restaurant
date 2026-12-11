# Revue awwwards · L'Atelier Terroirs · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un moulin à poivre dont la manivelle fait tomber des grains et pilote l'en-tête, avec un grand serif de contraste (Boska) sur des bandes alternées crème, noir (poivre) et vert carrelage (sel), pour une carte de terroir belge lisible comme un menu imprimé.

Preuves utilisées : QA-revue1.md et ses planches (build 09:36, captures 09:42, `src/` non modifié depuis : réutilisées), puis un script maison sur serveur propre (port 4811, PID 26263, arrêté) : 5 pages x 1440 et 390 px (axe-core de `node_modules`, console, requêtes, débordement, cibles, h1, logo KYW), captures de fenêtre et pleine page de `a-propos`, `reservation` et du vrai `404.html` (non couverts par le QA, dont la « 404 » est la réponse brute de serve.mjs), Tab x6, reduced-motion. Texte confronté à `donnees.json`, `dossier.md` et `site-actuel/pages/` ; 32 lignes de la carte (noms, prix, descriptions) confrontées par script : 0 écart ; seule « Spécialité à la trancheuse » est omise, volontairement (illisible chez le client).

Scores /10
- Design 8 : hiérarchie typographique très forte, hero lisible (capture `home-hero.png`), bandes de couleur cohérentes, photos du client bien cadrées ; un tiers de colonne vide sous les galeries à 2 photos (`apropos-d.png`).
- Usabilité 7 : clavier propre (Tab 1 = « Aller au contenu », focus 2 px visible partout), 0 débordement, mais rails de photos mobiles non atteignables au clavier (axe serious) et liens autonomes de 20 à 22 px de haut.
- Créativité 8 : la manivelle, la transition en cercle noir, la frise des horaires en barres et la 404 « Le moulin est vide » tiennent le concept d'un bout à l'autre ; pages intérieures immobiles au repos (assumé par RAPPORT).
- Contenu 6 : carte exacte, mais trois affirmations sans source (« à la pression », « bouteilles à la carte et à emporter », provenance des photos de vins) et du remplissage sur la réservation ; Menu des Fêtes absent.
- Technique 7 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort (92 liens internes, 5 ancres vérifiés), LCP mobile 1,0 à 1,3 s, CLS 0, mais 2 violations axe serious et le doublon contentinfo sur toutes les pages.

Contrôles « PUBLIABLE » : build OK ; console 0 ; liens morts 0 ; faits faux 0 ; débordement 0 (scrollWidth = fenêtre sur 10 cas) ; mention « Maquette KYW, certaines données sont illustratives », logo KYW (1 par page, `.kyw-footer__logo`) et `noindex, nofollow` présents sur les 5 pages (conforme au prompt § 3.3, pas un écart) ; axe critique 0. Bloqueurs restants : inventions non marquées (F1-3, F1-4) et violations axe serious (F1-1, F1-2).

## Findings (par gravité)

Aucun F0.

**F1-1 · accessibilité · rails de photos non focusables (axe `scrollable-region-focusable`, serious, 4 nœuds)**
`src/styles/site.css:207` : sous le point de rupture mobile, `.chap__m` devient `display: flex; overflow-x: auto; scroll-snap-type` et le contenu défilant n'a aucun élément focusable. Preuve : axe à 390 px sur `/a-propos/`, nœuds `<div class="chap__m">` x4 (bar, vignerons, à emporter, salles) ; la seconde photo de chaque rail est coupée au bord (`apropos-m.png`). Le QA ne lance axe qu'à 1440 px et n'a pas capturé cette page ; le RAPPORT annonce à tort « 0 violation sérieuse ». Correction : `tabindex="0"`, `role="region"` et `aria-label` (« Photos du bar », etc.) sur chaque `.chap__m`, ou passer ces rails en grille de 2 colonnes sans défilement.

**F1-2 · accessibilité · `aria-label` interdit sur un `<span>` (axe `aria-prohibited-attr`, serious)**
Accueil, 1440 et 390 px : `<span aria-label="Terroirs">` dans le h1 `L'Atelier Terroirs` (`src/pages/index.astro:21`), posé par le découpage de texte (`src/engine/reveal.ts`, option `aria` de SplitText). Correction : `aria: 'none'` dans les options SplitText (ou retirer l'attribut) ; le texte reste lu normalement.

**F1-3 · T-invente · « La Blanche de Namur à la pression »**
`src/pages/index.astro:71`. Le dossier dit seulement « bières locales dont la Blanche de Namur » (dossier.md, Identité) ; rien sur la pression. Correction : « La Blanche de Namur » (comme sur `a-propos`, où la ligne est exacte).

**F1-4 · T-invente · « Quatre domaines, des bouteilles à la carte et à emporter »**
`src/pages/index.astro:12`. Le site client dit que L'Atelier est revendeur des cuvées et qu'on contacte Etienne Dricot « pour toutes commandes » ; aucune carte des vins ni vente à emporter n'est documentée. Correction : « Quatre domaines partenaires, dont les cuvées sont revendues par l'Atelier. »

**F1-5 · provenance des photos de vins**
`src/pages/a-propos.astro:44` (photos `alsace`, `bordeaux`) et crédit global « Photos : L'Atelier Terroirs » (`src/components/Footer.astro:29`). `photos/index.json` marque ces images « image fournisseur, à confirmer » : le crédit les attribue au restaurant. Correction : retirer ces deux photos ou les créditer « Visuels des domaines, à confirmer » (ligne distincte), sans changer le crédit des autres photos.

**F2-1 · Menu des Fêtes (46 € par personne) absent**
Présent dans `donnees.json` (`menus`, sous-domaine fetes.atelierterroirs.be) et dans « Matière à site » n° 10, daté de la semaine du 11 décembre, mais ni la carte ni l'accueil n'en parlent (grep `Fêtes|fetes|cadeau` dans `src` : 0). Correction : un bloc « Menu des Fêtes » dans `categories` / `plats.json` (46 € ; entrée, plat, bûche Pierret ; suppléments homard et Saint-Jacques +4 €, waterzooï +8 €), lien vers le site client.

**F2-2 · incertitudes du dossier non visibles**
Adresse (Floreffe d'après la BCE, alors que le site client dit « Namur (Suarlée) ») et horaires (« un extrait de recherche donnait d'autres plages ») sont à confirmer dans le dossier ; RAPPORT.md annonce « À vérifier avec le client » mais aucune page ne le dit. De plus `reservation.astro:38` déduit des services (« la cuisine sert le midi », « accueille le soir ») et `index.astro:92` « sans interruption » de simples plages d'ouverture. Correction : reformuler en heures d'ouverture (« Ouvert de 10 h à 16 h »), ajouter « horaires relevés le 11 décembre 2026 » près des horaires (réservation).

**F2-3 · remplissage et répétitions**
- « Le plus simple : un coup de fil. La table vous attend au bout de la ligne. » (`reservation.astro:19`) : image sans information.
- « Une terrasse dresse ses tables dehors » deux fois (`a-propos.astro:30`, `reservation.astro:38`) ; « du poivre sur la table » trois fois (`index.astro:25`, `404.astro`, pied « Sel & Poivre »).
- `index.astro:25` « Le sel et le poivre sont sur la table, une partie vient d'Annevoie, de Warnant et d'Upigny » : « le sel et le poivre » ne dit rien du restaurant et « une partie » est un chiffre implicite non sourcé. Correction : « Truite d'Annevoie, petits-gris de Warnant, foie gras d'Upigny : la carte nomme ses producteurs. »
- `reservation.astro:20` : « Pour une table de groupe […] appelez ou écrivez » est une procédure déduite (groupes : `inconnu` au dossier). Correction : retirer « table de groupe », garder « salle de réunion » (contact documenté).

**F2-4 · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages**
`src/components/Footer.astro:5` (`<footer class="pied">`) + `<footer>` de `@kyw/footer`. Correction : `<div class="pied">` avec `role="region"` et `aria-label="Coordonnées"` (ne pas toucher au composant KYW).

**F2-5 · cibles tactiles < 24 px**
À 390 px, liens autonomes de 20 à 22 px de haut : téléphone et e-mail du pied (78 x 20 et 142 x 20), « Voir le plan » (79 x 22), « Consulter la carte » (127 x 22) sur `/reservation/`. Correction : `min-height: 24px` (ou `padding-block: .25rem`) sur `.lien`.

**F3-1 · galeries à deux photos**
`site.css:133-135` : `.chap__m` en 3 colonnes ; vignerons, à emporter et salles n'ont que 2 photos, le tiers droit reste vide (`apropos-d.png`). Correction : photos en colonnes 1-6 et 7-12 quand il n'y en a que deux (ou ajouter `08-salle-reunion-theatre` / `11-plats-emporter-detail`, non utilisées).

**F3-2 · carte : photo d'un cocktail après la liste des Plats**
`src/pages/carte.astro:7` : `plats: photos.cocktail` illustre une liste de plats par une boisson. Correction : photo des barquettes ou de la table dressée, laisser le cocktail à la page La maison.

**F3-3 · espacements**
Accueil : « Appeler le  081 840 625 » (double espace visible, `index.astro:28`, `<span class="num">` précédé d'une espace plus une marge). Réservation à 390 px : la ligne « Dimanche » touche le titre « Avant de venir » (`resa-m.png`, aucun espace vertical entre les deux blocs).

## Faux positifs du QA, à ne pas corriger
- « Lien d'évitement en premier : non » : faux, Tab 1 = « Aller au contenu » (script maison, `outline: solid 2px`).
- « pas de robots.txt / sitemap » : présents dans `dist/atelier-terroirs/awwwards/` (`robots.txt`, `sitemap-index.xml`).
- « Page 404 : color-contrast, pas de h1 » : réponse brute de serve.mjs ; le vrai `404.html` a lang, title, h1, noindex, mention et logo KYW, 0 violation de contraste, 0 débordement (`404-d.png`).
- 12 WARN « phrase répétée » : horaires affichés à la fois sur la page et dans le pied (voulu).

## Ce qui est bien (à ne pas casser à la révision)
1. Le hero (`home-hero.png`) : nom en Boska géant avec « Terroirs » en terracotta, photo de table dressée du client, deux CTA clairs, adresse et horaire en pied de hero ; moulin à manivelle qui sert d'indicateur de défilement.
2. La carte : 32 lignes, prix et descriptions strictement conformes à `donnees.json`, prix en insécable, ancres par rubrique, menu du moment daté ; le bloc « Les noms du terroir » nomme des producteurs réels du dossier.
3. La frise des horaires (barres sur un axe 10 h-23 h) et la page 404 « Le moulin est vide. » : informatives et dans le concept, accessibles (texte réel, barres `aria-hidden`), sans débordement à 390 ni 1440 px.
