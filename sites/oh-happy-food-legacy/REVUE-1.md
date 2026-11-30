# Revue legacy · Oh Happy Food · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : site d'une animatrice culinaire (pas un restaurant), fond crème et jaune pomme, titres ronds Chillax, photos aux bords déchirés, un bandeau sombre pour la philosophie, ton à la première personne (« je », Gwen) et un appel à la prise de contact sur chaque page.

Scores /10 :
- Design 7 : hero plein écran propre (`d-01-hero.png`), jaune et encre sombre cohérents, bords déchirés tenus sur toutes les pages (planche 1440 des 7 pages non captures par le QA) ; pages intérieures un peu vides (agenda, contact).
- Usabilité 7 : menu mobile OK (aria-expanded passe à true, 4 liens visibles, Échap ferme), formulaire par `name` réels, mais cibles de liens de 21 px au pointeur fin et liens de pied à 4,49:1 de contraste.
- Créativité 6 : signature lisible (déchirure + jaune) mais structure standard (rangées, bloc « On cuisine ensemble ? » identique partout, photo identique).
- Contenu 8 : tout recoupé avec `donnees.json`, `dossier.md` et `site-actuel/pages/*` : 75 € HTVA, 65 € parent-enfant, 25 € 2e enfant, 21 et 22 décembre 2026, dès 8 personnes, 6 à 12 ans, adresse, téléphone, e-mail, tout y est ; 0 fait faux, 0 invention ; notes de chantier laissées visibles (F2-1).
- Technique 7 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort (23 liens uniques testés), 0 débordement (10 pages x 390 et 1440), 0 violation axe serious ou critical ; LCP mobile à 2,5 s et pas de JSON-LD.

## Contrôles faits (preuves)
- Pages : 10 pages x 2 largeurs, script maison `axe.run` complet (axe-core de node_modules), console, requêtes, débordement, cibles, images cassées, texte caché ; journal `.logs/oh-happy-food-legacy-revue1-check.log` et `…-check2.log`. QA-revue1.md n'avait capturé que 3 pages (home, about-us, 404 brute) : les 7 autres lues sur planches PIL (`ohf-r1-planche-1440.png`, `-390.png`).
- Texte : extraction du HTML servi des 10 pages confrontée ligne à ligne au dossier et au site actuel ; « meilleurs délais », « cadre bucolique », « selon le nombre de participants », « prix variables selon les recettes », « maman de deux jeunes enfants, chef traiteur », « j'adapte le menu » existent dans `site-actuel/pages`.
- Reste prouvé : `noindex` sur 10 pages sur 10, mention « Maquette KYW, certaines données sont illustratives » 10 sur 10, un seul `kyw-footer__logo` par page, `lang="fr"`, 1 seul `h1` par page, titres et descriptions uniques, 404.html réel (h1, title, lang, noindex, mention). `robots.txt` absent mais `sitemap-index.xml` présent : faux positif connu du QA, la variante est noindex.
- Mobile 390 px : composition pensée (menu pastille, boutons pleine largeur, photos en pleine colonne), signature conservée, reduced-motion : 0 texte caché, focus clavier : premier arrêt = « Aller au contenu » (le `skipLinkFirst: false` du QA est un faux positif).
- Contraste : script canvas sur chaque nœud texte (10 pages x 2 largeurs) : seul écart = liens de pied à 4,49:1 (voir F3-4) ; les 37 à 74 « à vérifier » d'axe sont des textes sur fond crème, aucun écart réel mesuré.
- Perf mobile (CPU x4, 4G lente, 2 passes) : LCP 2504 et 2508 ms (élément IMG du hero), CLS 0,000. Polices Fontshare chargées (2 sur 2) sans bascule.

## Findings (triés par gravité)
Aucun F0, aucun F1.

### F2 majeurs légers
- **F2-1 · Notes de chantier visibles au public.** `src/components/Footer.astro:26` affiche « Réseaux sociaux : à renseigner par Gwen. » sur les 10 pages ; `src/pages/contactus.astro:26` affiche dans une boîte pointillée « Horaires de réponse : à préciser par Gwen. ». Preuve : `ohf-r1-planche-390.png` (colonne contact), texte extrait de chaque page. Correction : supprimer ces deux phrases (donnée inconnue = le composant ne rend rien) ; garder seulement « Les photos viennent du site d'Oh Happy Food ».
- **F2-2 · Aucun JSON-LD.** `grep -c ld+json` = 0 sur les 10 pages ; le prompt § C l'exige (adresse, horaires). Correction : un `LocalBusiness` (le dossier dit « pas un restaurant ») par page avec `name`, `address` (Chemin de la Sablonnière 8, 5100 Wépion), `telephone`, `email`, `url`, sans `openingHours` (inconnu, ne pas inventer).
- **F2-3 · LCP mobile à 2,5 s (limite dépassée de 4 à 8 ms) à cause de l'image du hero.** `<img src=30-assiette-legumes-varies.webp width=1280 height=1920 sizes="(min-width: 60rem) 36vw, 80vw">` : 326 Ko, `sizes` sans `srcset`, donc le mobile télécharge le fichier complet ; aucune `preload` de police. Mesure : 2504 / 2508 ms (CDP x4 + 4G lente, 2 passes) ; le QA donnait 2420 ms. Correction : produire des variantes 640 et 960 px (`srcset`), viser < 2,3 s ; `26-biscuits.webp` (313 Ko) et `28-biscuits-coeur.webp` (322 Ko) dépassent aussi 300 Ko, à recompresser s'ils servent.
- **F2-4 · Même bloc de clôture sur chaque page, avec la même photo.** `src/components/Contact.astro:5` (`ph.salade` par défaut) : le bloc « On cuisine ensemble ? Dites-moi votre groupe, votre date et vos envies : je vous réponds dans les meilleurs délais. » avec la salade composée apparaît sur les 9 pages hors contact, plus l'adresse en dessous (`ohf-r1-planche-1440.png`, bas de chaque colonne) ; la phrase est répétée mot pour mot 9 fois. Correction : une photo différente par page (galette, muffins, cake pops, atelier enfants, tajine, déjà dans `ph`) et une phrase propre à la page (teambuilding : « Votre équipe, votre date ? », stages : « Une question sur le stage ? »).
- **F2-5 · Cibles de liens de 21 px (nav de pied, 11 liens par page à 1440 px) et lien e-mail de 19 px sur /contactus/.** Mesure `getBoundingClientRect` : 138x21, 107x21, 167x21, 120x21, 172x19 ; seuil 24 px (WCAG 2.5.8) ; à 390 px : 0 sauf le lien e-mail du contact (172x19). La règle `pointer: coarse` du RAPPORT ne couvre pas le pointeur fin. Correction : `min-height: 24px` (padding vertical) sur `.foot a` et le lien e-mail.

### F3 finition
- **F3-1** `src/pages/index.astro:66` : titre « Les tarifs affichés » (vocabulaire de chantier) : « Tarifs » ou « Combien ça coûte ? ».
- **F3-2** `src/pages/ateliers-extrascolaires.astro:17` : « Suivre sur Facebook » mène à la page de l'asbl Les Epicurieux, pas à Oh Happy Food ; libellé : « Suivre Les Epicurieux sur Facebook ».
- **F3-3** Accueil, « Mes services » : chiffres verts 1, 2, 3, 4 décoratifs devant quatre rangées égales (marqueur d'AI slop du prompt § C) ; les retirer ou les remplacer par un pictogramme de plat.
- **F3-4** Liens de pied à 4,49:1 sur fond beige (seuil 4,5) sur les 10 pages et 2 largeurs ; assombrir le bleu d'un cran.
- **F3-5** axe `region` (moderate) sur les 10 pages : `<footer class="foot" role="group">` hors point de repère ; passer à `<section aria-label="Pied de page">` ou `role="region"`.
- **F3-6** Hypothèse notée : la baseline « Cuisine douce, saine et gourmande » (H1 de l'accueil, pied de page) vient du logo, marquée « à confirmer » dans le dossier ; à valider par Gwen, non bloquant.

## Ce qui est bien (à ne pas casser)
1. Contenu fidèle : chaque prix, date, chiffre et formule vérifiés contre le dossier et le site actuel, 0 invention, ton cohérent en « je » de Gwen, vouvoiement tenu, pas de tiret cadratin.
2. Hero et signature visuelle : bords déchirés, jaune pomme, bandeau sombre « Ma philosophie », identique à 1440 et 390 px, 0 débordement, CLS 0.
3. Robustesse : menu popover mobile avec Échap, formulaire à validation et message honnête « Rien n'a été envoyé », reduced-motion sans texte caché, 0 lien mort, 404.html réelle complète.

## Non vérifié
Survols « sans changement » du QA (2 à 3 par page) : non rejoués ; trou à signaler seulement, aucun défaut établi. Sloplint complet et jury : hors passe.
