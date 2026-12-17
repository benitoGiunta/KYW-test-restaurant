# Revue portfolio · Le Méchoui · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une maison marocaine de Namur sans photo, racontée par des objets dessinés au trait (théière, tajine, brochette, citron, lanterne) sur fond lin, bleu majorelle et terre cuite, avec une « table » de 12 cartes-plats à attraper et déplacer à la souris, une carte complète (59 plats) et un seul appel à l'action : commander.

Scores /10
- Design 7 : palette terre cuite / majorelle / safran cohérente, hero typographique net (`d-01-hero`), table de cartes lisible à 1440 (mes captures de la scène) ; pages histoire et commander nues, sans image.
- Usabilité 7 : 0 erreur console, 0 lien mort (10 liens testés), clavier correct (lien d'évitement premier arrêt, anneaux 2 à 3 px), cibles >= 24 px sur 5 pages x 3 largeurs ; barre basse tronquée à 320 px.
- Créativité 8 : la table à glisser (souris, flèches, bouton de remise en place) donne une vraie signature, sans photo ; les cartes-plats portent les vrais noms et prix.
- Contenu 6 : faits exacts, mais notes de suivi d'agence visibles sur trois pages, « Horaires à confirmer » répété jusqu'à cinq fois par page, page La maison qui recopie la carte.
- Technique 7 : LCP mobile 1,1 s, CLS <= 0,005, 0 débordement de page à 1440/390/320 ; axe sans critique mais 2 violations modérées sur toutes les pages et 1 sérieuse à 320 px.

Méthode et fraîcheur : dist (20:31) postérieur à src, captures QA (20:37) postérieures au dist : réutilisées. La « 404 » de la planche QA est la réponse brute de serve.mjs (leçon commun) : mesuré à part sur `404.html` réel. Le QA n'a capturé ni histoire ni commander : mesurées par script maison (axe-core complet, console, requêtes, débordement, cibles, contraste canvas sur chaque nœud texte, 5 pages x 1440/390/320) et capturées une à une. Port 4871 déjà pris par un autre agent : serveur propre sur 4937.

## Findings (par gravité)
Aucun F0 : build OK (QA), 0 fait faux, 0 invention non marquée, mention « Maquette KYW » + logo + `noindex, nofollow` présents sur les 5 pages.

### F1 (majeur)
- **F1-1 · Barre de navigation basse tronquée à 320 px.** Le lien « Pratique » va de 253 à 333 px dans une fenêtre de 320 (capture `mechoui-p1-320c` : « Pratiq » coupé) ; mesuré sur les 5 pages à 320 px, absent à 390. PUBLIABLE exige 0 débordement. Correction : réduire padding et espacement des liens de la barre sous 340 px (ou police 0,9 rem) pour que les 4 liens tiennent dans 320 − 2 × gouttière.

### F2 (mineur)
- **F2-1 · axe `landmark-no-duplicate-contentinfo` (moderate) sur 5 pages x 3 largeurs.** `components/Footer.astro:7` (`<footer class="footer">`) + `kyw-footer`. Correction : le pied du site passe en `<div>` ou `<section aria-label="Coordonnées">`, `kyw-footer` reste le seul contentinfo (puis recontrôler qu'axe ne signale pas `region`).
- **F2-2 · axe `region` (moderate) sur `.marquee`, 5 pages x 3 largeurs.** `components/Marquee.astro:8` : le bandeau est hors de tout landmark. Correction : le placer dans `<header>` ou lui donner `role="region"` avec son `aria-label` existant.
- **F2-3 · Contraste du slogan du hero à 320 px : 4,38:1 pour 22,4 px (axe `color-contrast` serious, `.hero__slogan`).** `styles/base.css:95` (couleur `--c-corail-ink`) et `:257` (`clamp(1.4rem, 7vw, 2rem)` = 22,4 px à 320). Texte < 24 px donc seuil 4,5:1 ; OK à 390 et 1440. Correction : `font-size` minimum 1,5 rem (24 px) ou encre du slogan plus foncée sous 360 px.
- **F2-4 · Typographie française : espaces simples avant `%`, `€`, `:`, `;`, `!`, `?` (aucune U+00A0).** Effet mesuré par `Range` : « % » seul en début de ligne sur la carte à 320 px et 1440 px (« marocaine, 100 / % halal »), à 390 px et 768 px sur histoire (« 100 / % halal »), « : » en début de ligne sur l'accueil à 1440 px et sur commander à 390 px (« Fermé » / « : »). Correction : U+00A0 dans `site.ts`, `index.astro`, `carte.astro`, `histoire.astro`, `commander.astro` (et dans les gabarits de description), y compris à l'intérieur des « ».
- **F2-5 · Notes de suivi d'agence dans le texte du client.** `pages/commander.astro:33` « le restaurant doit nous communiquer les siens » ; `pages/index.astro:159` « Les horaires ne figurent pas sur le site actuel du restaurant (il affiche « Fermé » tous les jours) » ; `pages/histoire.astro:31` « ne sont pas encore documentées : à fournir par le restaurant ». Ce sont des notes pour KYW, pas du contenu de site ; elles sont vues par le prospect. Correction : une seule mention sobre « Horaires à confirmer » (marquée illustratif) et retirer les phrases sur le site actuel.
- **F2-6 · « Horaires à confirmer » répété 5 fois par page** (bandeau en deux copies, pied, section Pratique, étiquette « à confirmer illustratif » sur commander ; WARN « phrase répétée » de l'audit sur les 4 pages). Correction : garder le pied et la section Pratique, retirer l'état du bandeau (ou le remplacer par un fait stable : « Couscous, tajines, grillades »), et un seul libellé sur commander (« à confirmer », sans « illustratif » collé à côté).
- **F2-7 · Méta : « La carte du Le Méchoui ».** `pages/carte.astro:9` (`du ${site.nom}`, nom commençant par « Le »). Reformuler : « La carte du restaurant Le Méchoui à Namur… » ou « Carte de Le Méchoui ».
- **F2-8 · La page « La maison » n'apporte rien de neuf** (3 paragraphes qui répètent la carte et l'accueil, 4 pastilles qui redisent « cuisine marocaine / 100 % halal / couscous, tajines et grillades / emporter et livraison » ; l'avis « 5/5 sur 752 » apparaît sur accueil et histoire). Les faits manquent (histoire, équipe), donc ne rien inventer, mais réduire à un bloc court + adresse, ou fusionner avec Pratique ; « cuisine marocaine 100 % halal » revient 8 à 10 fois par page (bandeau x2, hero, chapeau, pied).

### F3 (finition)
- **F3-1 · JSON-LD** : `openingHoursSpecification: []` et `sameAs: []` vides (`layouts/Base.astro:60,63`) ; omettre les clés vides tant qu'il n'y a pas de donnée.
- **F3-2 · Citation modifiée** : l'avis de Vanmarsenille est corrigé (« bonne brochettes » → « bonnes brochettes », virgules ajoutées, « que des très bonne choses » → « bonnes ») alors que `donnees.json` le donne tel quel ; une citation se garde littérale ou se coupe avec « … ». Les noms de boissons sont simplifiés (« Fanta orange 33 cl » pour « FANTA ORANGE Lemonade SLEEKCAN 330ML ») : acceptable, à garder.
- **F3-3 · Libellé de bouton** « Commander sur Takeaway.com » pointe vers `https://www.le-mechoui.be` (page de commande hébergée par Takeaway.com, dossier) : écrire « Commander en ligne ».
- **F3-4 · « Bon appétit ! » géant du pied** rogné par le bandeau KYW (lisible « Bon app… » à 390 px) ; décor voulu, mais rogner moins ou le mettre en `aria-hidden`.
- **F3-5 · Avis (`d-05-scroll`)** : grand guillemet décoratif rouille coupé derrière les cartes 2 et 3 (forme illisible) ; 4 cartes jaunes égales (motif « trois cartes égales »).
- **F3-6 · Table de cartes** (mes captures `mechoui-p1-table-a/b`) : le bouton « Remettre la table » est en partie recouvert par les cartes dans la composition initiale (seul « …LE » dépasse) ; cliquable après défilement (`elementFromPoint` = le bouton), donc seulement un défaut de lisibilité.
- **F3-7 · Eyebrows** au-dessus de titres : « Le menu », « Ils en parlent », « Pratique », « Ce que l'on sait » (4 sur 4 sections de contenu) ; apostrophes mixtes (droites dans le texte du site, courbes dans les avis).
- **F3-8 · Légende « Le tajine, au trait : le restaurant n'a pas encore fourni de photos »** en voix d'agence ; préférer « Illustration » + la mention en pied.

## Vérifié sans défaut
- 59 plats : noms et prix identiques à `donnees.json` (4 noms de boissons simplifiés, 0 écart de prix) ; adresse, téléphone (+32 494 48 83 89, fixe 081 73 96 06 marqué à confirmer), Takeaway 5/5 sur 752, Tripadvisor 3,8/5 sur 46 : conformes ; horaires jamais inventés.
- `lang="fr"`, un seul `h1` par page, titres/descriptions uniques (hors F2-7), `og:image`, favicon, `robots.txt` (Disallow volontaire), sitemap présent dans `dist`, 404 conçue avec h1 et liens, liens `tel:`/OSM/le-mechoui.be corrects.
- Reduced motion : 0 élément de contenu à opacité < 0,3, loader `visibility: hidden`, 0 débordement. Contraste canvas sur tous les nœuds texte : 0 écart à 1440 et 390 sur 5 pages. Clic réel sur « Carte » en mobile tactile : URL changée.
- Les 26 et 14 « contraste à vérifier » d'axe du QA : 0 écart réel (mesure nœud par nœud), sauf le slogan à 320 px (F2-3).

## Ce qui est bien (à ne pas casser)
1. Le hero typographique (Couscous, tajines et grillades + slogan italique terre cuite) et la table de cartes-plats à glisser : signature nette sans photo, noms et prix exacts sur chaque carte.
2. La carte : deux colonnes lisibles à 1440, pastilles de prix, rubriques illustrées, compte « 59 plats : 14 couscous, 6 tajines… » exact ; mobile en une colonne à 390 px sans coupe.
3. L'honnêteté des données : horaires jamais inventés, aucune fausse photo, avis cités avec leur source, mention et logo KYW sur chaque page ; perf (LCP 1,1 s mobile, CLS ~ 0).
