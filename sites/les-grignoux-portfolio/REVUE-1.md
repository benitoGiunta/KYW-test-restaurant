# Revue portfolio · Brasserie Sauvenière (Les Grignoux) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (avant DESIGN.md) : une brasserie de cinéma vert pomme et anthracite, où l'on « pose » des tirages photo sur une table (glisser-déposer) et où le menu s'affiche comme un ticket ; ton chaleureux, pictos au trait, bandeau d'état en direct.

Scores /10
- Design 7 : hero lisible et posé (`home/d-01-hero.png`), alternance vert pomme / crème / anthracite cohérente, pictos au trait ; mais eyebrows « LE MENU », « LES FORMULES » au-dessus des titres (`d-03`, `r-02-mid`) et peu de photos (2 vues de salle recadrées).
- Usabilité 8 : nav à 6 liens fonctionnelle desktop et barre basse mobile, 0 débordement à 390 et 1440 (sondes), 0 cible tactile trop petite hors 404, focus visible, 7 pages sans lien mort (6 liens internes, tous 200).
- Créativité 7 : la table de tirages déplaçables et le bandeau d'état calculé à l'heure de Bruxelles sont des signatures réelles ; le reste suit le gabarit guinguette.
- Contenu 6 : 41 plats et prix confrontés à `donnees.json` par script, 0 écart ; horaires et cuisine conformes au dossier ; mais phrases de travail laissées dans le texte public (F1) et photos d'un autre établissement.
- Technique 8 : build OK, 0 erreur console et 0 requête en échec sur 7 pages x 2 largeurs, 1,4 Mo au total, aucun fichier > 300 Ko, LCP mobile 1064 ms et CLS 0,003 (QA), axe : seulement `landmark-no-duplicate-contentinfo` et `region` (modérés).

## Findings

**F0 : aucun.** Build OK, mention « Maquette KYW, certaines données sont illustratives » + logo KYW + `noindex, nofollow` présents sur les 7 pages, 1 seul `h1` par page, `lang="fr"`, JSON-LD `Restaurant` avec adresse et horaires sur chaque page.

**F1-1 · Texte interne publié sur le site** — `src/pages/cinema.astro:32` : « Prix non communiqué dans le dossier. » (carte Ciné P'tit Dej, visible sur `/cinema/`, capture `cinema-1440-1.png` du scratchpad). Un visiteur lit le mot « dossier ». Correction : retirer la phrase (ne pas afficher de prix), ou « Prix sur place » seulement si le dossier le prouve ; sinon laisser la carte sans prix.

**F2-1 · Autres phrases de travail** — `src/pages/terrasse.astro:40` « Le programme n'est pas détaillé dans cette maquette » ; `src/data/site.ts:72` (page `/venir/`) « Horaires du site actuel, indiqués « du 1er avril au 31 décembre » (à confirmer…) ». Le second est une donnée incertaine du dossier à garder, mais à reformuler côté client (« Horaires valables du 1er avril au 31 décembre ; hors période, se renseigner par téléphone » est une invention : écrire seulement « Horaires du 1er avril au 31 décembre »). Le premier : remplacer par « Pour une date ou une question, écrivez à contact@grignoux.be. »

**F2-2 · Photos d'un autre établissement dans « La table de la brasserie »** — 3 tirages sur 8 viennent du Caféo (Namur) : `home/d-03-scroll.png` (« Caféo, à Namur », « Au comptoir, Caféo », « La salle du Caféo »). Légendés, donc pas faux, mais ils occupent la signature de la page d'accueil de la Brasserie Sauvenière. Correction : ne garder en signature que les vues de la Sauvenière (au besoin répéter les recadrages) et reléguer le Caféo à la section « Les autres maisons » de `/histoire/`.

**F2-3 · Page Terrasse sans photo de terrasse** — `terrasse-1440-*.png` : la galerie montre la plante, le comptoir et les banquettes (intérieur). Alt et légendes sont exacts, mais la page ne montre pas ce qu'elle annonce. Correction : s'en tenir à une seule photo d'ambiance ou marquer visiblement l'absence (photo placeholder de terrasse libre de droits, marquée « illustratif »).

**F2-4 · Titre de page « La maison et l'équipe »** — `<title>` de `/histoire/` ; la page ne parle d'aucune équipe (dossier : « équipe : inconnu »). Correction : « La maison » ou « Une brasserie de cinéma ».

**F2-5 · Bandeau d'état en désaccord avec la note de jours fériés** — sondes d'horloge Playwright : le 25/12/2026 à 12:30 le bandeau annonce « Ouvert jusqu'à 23:00 » et le jeudi 24/12 à 23:30 « Ouvert jusqu'à 00:00 » ; la page `/venir/` indique « Jours fériés : bar 12h à 23h, cuisine 12h à 21h ». Les jours fériés ne sont pas pris en compte (le 25/12 à 11:30 il annoncerait « Ouvert » alors que le bar ouvre à 12h). Correction : soit retirer la note de jours fériés du calcul avec un libellé « horaires habituels », soit coder la liste des fériés belges. Le même bandeau affiche « FERMÉ EN CE MOMENT, OUVERTURE À 11:00 » à côté de « OUVERT 7 JOURS SUR 7 » : reformuler la deuxième phrase (« Ouvert tous les jours »).

**F3-1 · Typographie française** : 0 espace insécable dans les 7 pages (`grep` du `dist/`). Conséquence visible sur mobile : « Un « brailleux » vous prévient… » coupé entre « et » (`venir`, `m-01`/`venir-390-0.png`). Remplacer l'espace avant « : », « ! », « ? » et à l'intérieur de « » par U+00A0 (aussi « À table ! »).

**F3-2 · Eyebrows** : « LE MENU » (`d-03-scroll.png`) et « LES FORMULES » (`r-02-mid.png`) au-dessus de leur titre ; « HORAIRES ET ADRESSE » sur `/venir/`. À supprimer ou à fondre dans le titre.

**F3-3 · Prix des formules minuscules** : « 15 € » et « 30 € » en ~12 px dans les cartes jaunes (`d-05-scroll.png`) alors que le prix est l'information clé ; sur `/cinema/` ils sont en pastille verte lisible. Aligner l'accueil sur la pastille.

**F3-4 · Notes d'outil du QA** : le contraste 4,36:1 de `.kyw-footer__note` sur la 404 n'est pas reproductible (la feuille du paquet donne #55646a, ratio > 5) ; mes sondes (canvas 1x1, nœud par nœud, après défilement) donnent 0 texte sous le seuil sur 7 pages x 2 largeurs. Le « 24 + 15 contrastes à vérifier » d'axe disparaît de même. Le `robots.txt` (Disallow: /) et le sitemap existent dans `dist/` (faux WARN de l'audit). `landmark-no-duplicate-contentinfo` et `region` (axe, modérés, 7 pages) : le pied du site et `kyw-footer` sont deux contentinfo ; faux positif récurrent du paquet, ne pas repeindre, mais le bandeau défilant est hors repère `region` (envelopper dans `role="region"` avec libellé ou `aria-hidden` si purement décoratif).

## Vérifications faites (preuves)
- Faits : adresse, téléphone, e-mail, Facebook, horaires bar et cuisine, formules 15 € et 30 €, Café Le Parc, Caféo, Ciné P'tit Dej : conformes à `donnees.json` / `dossier.md`. Aucun avis, équipe, histoire ni métrique inventés ; « brailleux », wifi, Duo2Change, label, Grignoux dorée viennent du dossier. 41 plats, 0 écart de nom ou de prix (script).
- Pages hors QA (histoire, terrasse, cinéma, venir) : captures 1440 et 390 px, axe complet, débordement, console, requêtes : rien de bloquant.
- Bandeau d'état : horloge simulée (7 instants) : états ouvert/fermé et prochain service corrects hors jours fériés ; « 24:00 » rendu « 00:00 ».
- Perf : aucun fichier de `dist/` > 300 Ko, 1,4 Mo en tout, 1 préchargement ; LCP/CLS du QA conformes (1064 ms, 0,003).
- Non vérifié : reduced-motion et survols au-delà des captures `r-*` / `h-*` du QA (aucun contenu caché relevé sur `r-02-mid.png`).

## Ce qui est bien (à ne pas casser)
1. Le hero typographique « Un plat, un verre, un film » avec ses pictos au trait : lisible, ancré dans le sujet (cinéma + brasserie), sans photo de plat inventée.
2. La signature « table » de tirages déplaçables, avec rail horizontal propre sur mobile et barre de navigation basse sur 390 px.
3. Intégrité des données : carte de 41 plats exacte, horaires bar/cuisine distincts, aucune donnée fictive ; le bandeau d'état suit l'heure de Bruxelles.
