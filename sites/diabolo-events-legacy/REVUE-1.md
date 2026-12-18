# Revue legacy · Diabolo Events (enseigne publique : La Piste Mettet) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une affiche de course automobile pour un restaurant éphémère de raclette (bleu cobalt, caractère condensé très gras, classement P3/P2/pole position, « virages » pour les rubriques de la carte), où chaque table est une « écurie ».
Phase : test (agents figés). Sources : QA-revue1.md et ses planches, ciblées en plus : `404.html` réelle (desktop et 390 px), axe, CLS avec sources, liens et ancres sur `dist/`. Serveur de contrôle sur le port 4513, arrêté par `kill` du PID noté.

Scores /10 :
- Design 7 : hero « À table. Prêts. Raclez. » plein cadre et photo bien cadrée (home/d-01-hero), bloc Qualifs cobalt lisible (d-05-scroll) ; mais quatre grilles de trois colonnes égales et des numéros décoratifs affaiblissent la signature.
- Usabilité 7 : skip link en premier, focus visible (0 invisible), 12 arrêts de tabulation, menu burger fonctionnel (m-01), 0 débordement horizontal ; le formulaire de devis dit honnêtement « Rien n'a été envoyé » (page.js:98).
- Créativité 7 : lexique de course tenu jusqu'au bout (Virage 1 à 4, Arrêt au stand, Hors piste.) ; la mise en page reste sage.
- Contenu 8 : 0 fait faux (voir B), texte propre à ce restaurant, vouvoiement, aucun tiret cadratin, typographie française correcte.
- Technique 6 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort ; CLS mobile 0,331 sur les trois pages et 0,161 sur la home en desktop ; pas de JSON-LD.

## B. Texte (contrôle fait, rien à signaler)
Adresse, téléphone (0499 47 94 95), e-mail (info@lapiste-bistro.be), saison (19/11/2026 au 07/02/2027, jeudi au dimanche dès 18 h), les 15 plats et leurs prix, les trois formules (44, 65, 95 €), Qualifs (15 € / 20 €), Instagram et fournisseurs sont identiques à `donnees.json`. Les éléments hors `donnees.json` (commissaires de piste, directeur de course, lien de paiement, créneau Sim-Area confirmé par e-mail, villes de la FAQ, types d'événement et besoins du formulaire) figurent dans `site-actuel/infos.json` : aucun `T-invente`. Aucun avis, aucune équipe, aucune note affichés. Mention « Maquette KYW, certaines données sont illustratives », logo KYW et `meta robots noindex` présents sur les 3 pages ; 1 seul `h1` par page, `lang="fr"`.
Remarque de cadrage (hors site, à signaler à l'orchestrateur) : le dossier indique un établissement à Mettet, pas à Namur ; le site reprend très fidèlement le texte du site actuel, donc la valeur ajoutée tient à la mise en page.

## Findings

### F1 (majeur)
**F1-1 · CLS mobile 0,331 sur toutes les pages, 0,161 sur la home en desktop.**
Preuve : mesure ciblée sur `/404.html` à 390 px : un seul décalage de 0,331, sources `MAIN`, `FOOTER.pied`, `BUTTON.menu__btn` ; même valeur sur `/entreprises/` (QA-revue1.md, tableau) ; home desktop : 0,161, sources `DIV.container`, `DIV.actions`, `NAV`, `A.banner__cta`, `A.strip__tel`. Polices chargées : Barlow 400/500 et Barlow Condensed 800 depuis Google Fonts avec `display=swap`, sans préchargement ni police de repli ajustée. Le décalage vient du remplacement de la police des titres (h1 de 3 lignes, très grande taille). Seuil du prompt : CLS > 0,05.
Correction attendue : `Base.astro`, `<head>` : précharger le woff2 de Barlow Condensed 800 (ou l'auto-héberger dans `public/`), déclarer un `@font-face` de repli avec `size-adjust`, `ascent-override` et `descent-override` calés sur Barlow Condensed (Arial Narrow ou Arial en base), et réserver la hauteur du hero (`min-height` sur `.hero h1`) ; remesurer : cible CLS < 0,1 mobile et desktop.

### F2 (mineur)
**F2-1 · Pas de JSON-LD `Restaurant`.** Preuve : `application/ld+json` absent des 3 pages (grep sur `dist/`). Correction : ajouter dans `Base.astro` un bloc `Restaurant` (nom, adresse Rue Saint-Donat 6, 5640 Mettet, téléphone, `openingHoursSpecification` jeudi à dimanche dès 18:00 avec `validFrom` 2026-11-19 et `validThrough` 2027-02-07, `servesCuisine`), alimenté par `site.ts`.

**F2-2 · Pied de page desktop : la colonne « Adresse » tombe sous « Contact » et reste décalée.** Preuve : home/d-07-scroll.png et rev1 404 desktop : « Contact » à x = 512, « Adresse » une rangée plus bas à x = 624, grande zone vide à droite. Cause probable : `page.css:173` `.pied__col:first-of-type { grid-column: 6 / 9; }` ; `:first-of-type` porte sur le type d'élément, et c'est le bloc Adresse (premier `<address>` ou `<div>` de son type) qui reçoit la règle. Correction : remplacer par une classe (`.pied__col--contact { grid-column: 5 / 8; }`, `.pied__col--adresse { grid-column: 8 / 11; }`) et vérifier à 1440 et 1024.

**F2-3 · Signes d'« AI slop » : chiffres 01/02/03 décoratifs et grilles de trois colonnes égales répétées.** Preuve : `src/data/site.ts:88-90` (critères 01/02/03), `site.ts:245-247` (Q1/Q2/Q3, d-05-scroll), `site.ts:253-255` (étapes 01/02/03, « La grille de départ »), trois formules P3/P2/pole position, trois atouts sur `/entreprises/` : cinq blocs de trois items équivalents sur deux pages. Seule la numérotation des étapes (ordre réel) est justifiée. Correction : retirer la numérotation des trois critères et des Qualifs (garder les titres), faire varier un bloc (critères en liste verticale à deux largeurs, ou les formules en colonnes de hauteurs différentes comme un podium réel : P2 à gauche, P1 au centre, P3 à droite).

### F3 (finition)
- **F3-1 · Axe `landmark-no-duplicate-contentinfo` (moderate)** sur les 3 pages (mesure ciblée) : `footer.pied` et le pied KYW sont tous deux `contentinfo`. Correction : donner `role="presentation"` n'est pas possible sur `footer` ; passer `.pied` en `<div>` ou `<section aria-label="Coordonnées">` et laisser le composant `kyw-footer` en `contentinfo`. Le tableau de QA-revue1.md indique 0 violation sur home/entreprises : c'est l'audit des règles par défaut ; la règle de bonne pratique n'y est pas comptée.
- **F3-2 · Crédit qui casse la ligne avant les deux-points** : « Typographie / : Barlow. » (`Pied.astro:22`, d-07-scroll). Correction : espace insécable avant `:` (`Typographie&nbsp;: Barlow`). Le colophon de `site.ts:287` annonce « Archivo », le pied affiche « Barlow » : aligner (champ `colophon` non rendu, à corriger ou supprimer).
- **F3-3 · `og:image` = logo PNG 19 Ko, pas une image de partage 1200 × 630** ; `og:image` relatif (`/diabolo-events/legacy/photos/logo.png`) au lieu d'une URL absolue. Déjà noté comme placeholder dans RAPPORT.md ; à corriger à la publication.
- **F3-4 · Cibles tactiles < 24 px** : desktop 1 (home), 3 (entreprises), 1 (404), mobile 1 (404) selon QA-revue1.md ; le détail n'est pas relevé. À identifier (probablement liens du pied ou lien « Instagram ») et passer à 24 px minimum.
- **F3-5 · Polices servies en `.ttf` par Google Fonts** (WARN audit, 3 fichiers, 246 Ko) : auto-héberger en woff2 règle en même temps F1-1.
- **F3-6 · Hover** : 5 cibles à changement de couleur seule sur la home, 2 sans changement visible (QA-revue1.md, ligne Survol). À vérifier sur h-01 à h-02 ; ajouter soulignement ou décalage sur les liens du pied.

### Faux positifs écartés (leçon commun.md)
- 404 « sans h1, title ni lang », violation `color-contrast` 2 nœuds et `skipLinkFirst: false` : la 404 capturée par `shoot.mjs --crawl` est la réponse brute de `serve.mjs`, pas `404.html`. La vraie page (« Hors piste. », bouton Retour à l'accueil) a 1 `h1`, `lang="fr"`, titre « Page introuvable · La Piste Mettet », mention et noindex ; axe : seulement F3-1.
- WARN `robots.txt` et sitemap : site noindex ; `sitemap-index.xml` existe dans `dist/` (HTTP 200).

## Mesures de contrôle
- Liens : `/`, `/entreprises/`, `/404.html`, `/photos/logo.png`, `/sitemap-index.xml` : 200 ; tous les liens internes et ancres (`#reglement`, `#carte`, `#qualifs`, `#inscription`, `#devis`, `#contenu`) ont une cible ; `/kyw/` sans index : 404 attendu (dossier d'assets).
- Console 0 erreur, requêtes en échec 0, débordement horizontal 0, reduced-motion : rien ne bouge, 0 texte caché (QA-revue1.md).
- Poids : home ~577 Ko (images 317 Ko, polices 246 Ko) ; photos WebP de 76, 162 et 218 Ko, toutes sous 300 Ko.
- LCP mobile : home 988 ms, entreprises 1700 ms (< 2,5 s).

## Ce qui est bien (à ne pas casser à la révision)
1. Le hero : titre en trois lignes sur la photo de raclette, deux CTA nets, bandeau « Ouvert ce soir dès 18 h » calculé selon le jour (home/d-01-hero, m-01-hero), cohérent avec la saison.
2. La carte lisible comme un menu d'affiche : rubriques en « virages », prix alignés à droite, « Arrêt au stand » pour les suppléments (d-03-scroll), sans surcharge sur mobile (m-03 à m-04).
3. L'honnêteté fonctionnelle : formulaire de devis validé champ par champ, message explicite quand rien n'est envoyé, aucun avis ni chiffre inventé, mention et pied KYW conformes.

## Pour la révision (liste ciblée)
F1-1 (CLS), F2-1 (JSON-LD), F2-2 (pied), F2-3 (numéros et grilles), puis F3-1 à F3-6 si le budget le permet. Verdict attendu après correction de F1-1 et F2 : PUBLIABLE.
