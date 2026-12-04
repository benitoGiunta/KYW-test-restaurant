# Revue awwwards · De Vous à Nous · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le nom du restaurant devient le mécanisme, une pile « vous / nous » dont la lettre « v » roule en « n » (hero, pied de page, rideau de transition, 404), posée sur une palette verdure et bois sombre avec les vraies photos du client.

Hypothèses : captures et audit de `QA-revue1.md` réutilisés (dist 10:59, captures 11:05, aucun fichier de `src/` plus récent). Histoire, réservation et vraie `404.html` ne figuraient pas dans les captures : mesurées par script maison (serveur 127.0.0.1:4811, PID 25265, arrêté), 5 pages x 1440, 768 et 390 px, plus captures de défilement. La « 404 » de la planche du QA est la réponse brute de `serve.mjs` (faux défaut). Le `prompt` de production impose `noindex, nofollow` : pas un écart.

Scores /10
- Design 8 : pile typographique Sentient + Instrument Sans, alternance fond vert-gris / bois sombre cohérente (`d-01-hero`, `d-04-scroll`), photos du client bien cadrées ; quelques grandes zones vides sur desktop (`d-02-scroll`, `d-03-scroll`).
- Usabilité 7 : en-tête simple, menu mobile fonctionnel (aria-expanded true puis false après Échap, focus sur « Accueil »), Tab propre (lien d'évitement en premier, 0 piège), mais réservation réduite au téléphone et à un e-mail sans outil, ce que le dossier n'établit pas (voir F1-1).
- Créativité 8 : une idée propre au nom du restaurant, tenue sur 5 pages, y compris les titres (« Vous choisissez, nous dressons. », « Ni à vous, ni à nous. »).
- Contenu 6 : faits de carte et de contact exacts (prix, plats, téléphone, e-mail, adresse, Facebook, horaires illustratifs marqués), mais une procédure de réservation inventée, un « quatre services » faux pour le menu à 45 € et plusieurs formulations non prouvées.
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 violation axe, 0 débordement (scrollWidth = fenêtre à 1440, 768, 390 sur 5 pages), 0 cible < 24 px, liens internes 0 mort, un seul `contentinfo`, CLS 0 à 0,016 ; LCP mobile de l'histoire à 2,7 s (F2-1).

## Findings

### F1 (majeurs)
- **F1-1 · T-invente · procédure de réservation.** `src/pages/reservation.astro:11` « Le plus simple : le téléphone. Sinon, un e-mail. », `:25` « Indiquez la date, l'heure et le nombre de personnes. », `:6` meta description « par téléphone au 071 47 47 03 ou par e-mail » ; `src/pages/index.astro:8` « Réservez par téléphone ». Preuve : `dossier.md` § Pratique et `donnees.json` > `reservation` donnent RestoBookings (« temps réel », sans URL) et le téléphone ; l'e-mail est une coordonnée du bureau, pas un canal de réservation établi. Règle `commun.md` : une procédure déduite est une invention. Correction : chapô « Pour réserver : 071 47 47 03. » ; garder l'e-mail dans « Contact » sans consigne ; retirer « ou par e-mail » de la description ; ne pas nommer RestoBookings sans URL (ou le citer avec la mention « à confirmer »).
- **F1-2 · T-faux · nombre de services.** `src/pages/carte.astro:12` « Un menu dégustation en quatre services ». Preuve : `donnees.json` > `menus` : 45 € = une entrée, un plat, un dessert (trois services), 52 € = deux entrées (quatre). Même confusion à l'origine dans `src/data/site.ts:46`. Correction : « Un menu dégustation, et des suggestions selon les arrivages. » (ou « en trois ou quatre services »).

### F2 (mineurs)
- **F2-1 · LCP mobile de l'histoire.** CPU x4, 1,6 Mbit/s, 150 ms, 2 passes : 2724 et 2672 ms (élément `01-facade…_1oagQY.avif`, 99 Ko) ; accueil 1,1 s, carte 1,0 à 2,1 s, réservation 2,3 s. Sans animation (`reducedMotion`) 2184 ms : la révélation `data-reveal="clip" data-intro` du cadre (`histoire.astro:14`) ajoute ~0,5 s. Correction : démarrer la révélation sans délai (`data-delay` 0) ou ne pas masquer l'image LCP ; viser < 2,5 s.
- **F2-2 · Photo anonyme sous « Le chef ».** `histoire.astro` : la photo noir et blanc d'une main qui dresse une assiette est placée sous « Le chef, François Duvivier » (`desktop` histoire-1440-s1). `dossier.md` § Photos : « personne non identifiée ». Légende neutre, mais le placement l'attribue au chef. Correction : déplacer la photo hors du bloc « Le chef » (ou la rattacher à « La cuisine ») et laisser le bloc sans image.
- **F2-3 · Formulations non prouvées par le dossier.** (a) `histoire.astro:23` « François Duvivier y cuisine depuis 2005 » et `site.ts:94` « 2005 Installation à Montigny-le-Tilleul, rue de Grand Bry » : le dossier dit installé à Montigny-le-Tilleul depuis 2005, pas dans cette villa ni cette rue ; (b) `histoire.astro:24` « Le nom dit le chemin : de vous, qui poussez la porte… » et `:55` « Poussez le portail » (un portail n'apparaît nulle part) ; (c) `index.astro:43` « En été, la terrasse prend le relais » ; (d) `carte.astro:47` « Prix par personne ». Correction : (a) « depuis 2005 à Montigny-le-Tilleul », (b) supprimer l'exégèse du nom, « Poussez la porte » ou équivalent sans objet inventé, (c) « La terrasse pavée, sous les parasols, complète la salle », (d) retirer.
- **F2-4 · Répétitions.** Page réservation : horaires, adresse, téléphone et lien « Ouvrir le plan » en double (bloc de page + pied), d'où les WARN « Phrase répétée » de l'audit (« Samedi 19 h à 21 h », « Dimanche 12 h à 14 h ») ; « Villa entourée de verdure » revient dans le pied de chaque page, deux fois sur la réservation et trois sur l'histoire ; « Photos : De Vous à Nous. » sous chaque légende et dans le pied. Correction : retirer le bloc « Horaires » ou « Venir » de la page réservation (le pied les porte), une seule fois « villa entourée de verdure » par page, crédit photo uniquement au pied.
- **F2-5 · `aria-label` sur un `span`.** `index.astro:65`, `carte.astro:34` : `<span class="choix__ou" aria-label="ou">ou</span>`. axe : `aria-prohibited-attr` (serious, 4 nœuds, classé « incomplete » sur accueil et carte). Correction : retirer `aria-label` (le texte est déjà « ou »).

### F3 (finitions)
- **F3-1 · JSON-LD sans `telephone`** (5 pages) alors que `+3271474703` est affiché. Ajouter `"telephone": "+32 71 47 47 03"`.
- **F3-2 · `og.png`** : capture de l'accueil avec « De Vous àNous » sans espace dans la marque et les boutons coupés en bas du cadre (1200 x 630). Recadrer au-dessus des CTA ou régénérer depuis un visuel dédié.
- **F3-3 · Poids** : `01-facade` jpg 332 Ko, webp 310 Ko (> 300 Ko) ; recompresser (le jpg est un repli).
- **F3-4 · Hover absent** sur la marque « De Vous à Nous » (accueil, carte) et le numéro « 071 47 47 03 » du pied (carte) selon `report.json` (`noHoverChange`). Ajouter un soulignement ou un changement de couleur.
- **F3-5 · Chiffres décoratifs 01 à 04** devant les entrées du menu mobile (slop mineur) ; garder ou retirer, aucun contenu perdu.
- **F3-6 · `idleMotion` non prouvé** : `report.json` de l'accueil ne porte ni `idleMotion` ni `idleAt` (null), alors que `idle.ts` existe. À mesurer à la revue 2 (deux captures du hero à 3 s sans interaction).
- **F3-7 · Horaires** : « Horaires à confirmer par téléphone » (5 occurrences) déduit une procédure ; « Horaires à confirmer » suffit.

### Faux positifs écartés (ne pas corriger)
`robots.txt` / sitemap « absents » de l'audit (sitemap-index.xml présent dans dist, base `/de-vous-a-nous/awwwards/`), « 404 sans h1 » et contraste de la 404 brute de `serve.mjs` (la vraie `404.html` : lang, title, h1, mention, logo, noindex), `color-contrast` « incomplete » du `.cta--petit > .cta__txt` (fond en pseudo-élément `::before`, couleurs du jeu de jetons à 8 à 9,4:1), `Tab` qui boucle sur le lien d'évitement en fin de page.

## Mesures (pour la révision)
- 5 pages x 3 largeurs : h1 = 1, `lang="fr"`, `noindex, nofollow`, logo KYW = 1, mention « Maquette KYW… » présente, `contentinfo` = 1, polices < 12 px = 0, éléments hors fenêtre = 0, cibles < 24 px = 0, console = 0, 4xx/5xx = 0.
- Reduced motion (390 px, 5 pages) : 0 texte à opacité < 0,9 après défilement.
- Titres et descriptions uniques sur les 5 pages, OG complet, favicon, JSON-LD `Restaurant` avec adresse, géo, horaires, `sameAs` Facebook (menu `hasMenu`).
- Carte : 5 entrées, 5 plats, 5 formules de menu et vins confrontés à `donnees.json` à l'œil sur le texte extrait du dist : 0 écart de nom, de prix ni de description (compte : 10 plats suggérés, 45 / 52 €, 22 / 27 €, +4 €, 12 € / 16 €).

## Ce qui est bien (à ne pas casser)
1. La pile « vous / nous » et la lettre qui roule, tenue du hero au pied, au rideau et à la 404 (`d-90-transition-*`), sans loader ni effet gratuit.
2. L'honnêteté des données : aucun avis, aucune récompense, aucun chiffre inventé ; Michelin et Gault&Millau écartés ; horaires marqués illustratifs.
3. La carte : menu dégustation en lignes « ou », suggestions en deux colonnes, prix tabulaires, légible à 390 px (`m-02` à `m-04` de la carte).
