# Revue awwwards · Brasserie Entre Nous · passe 1
Verdict : A_CORRIGER (0 F0, 0 F1, 3 F2, 5 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : un menu de brasserie en deux voix, « ENTRE » à gauche et « NOUS » à droite d'un axe, sur fond ardoise et crème, avec un rideau à deux battants entre les pages ; direct, lisible, tourné vers le téléphone.

Méthode : captures du QA-revue1 (dist 22:52, captures 22:54, `src/` non modifié depuis : réutilisées), lecture des planches accueil et carte ; texte extrait du `dist/` et confronté à `donnees.json` et `dossier.md` ; script maison axe-core complet + console + requêtes + débordement + cibles + h1, 5 pages (dont le vrai `404.html`) x 1440, 1024, 768, 390, 320 px, après défilement par 300 px ; script ciblé (404 réel, menu mobile, rail de la carte, reduced-motion, LCP/CLS sous CPU x4 + 4G, 2 passes) ; captures dans `.shots-brasserie-entre-nous-awwwards-revue1/relecteur/` (planche `planche-cibles.png`). Serveur propre sur le port 4871, arrêté en fin de revue.

## Scores /10
- Design 8 : hero scindé ENTRE | NOUS en capitales Archivo sur ardoise, jaune-crème et corail, hiérarchie nette sur les planches `home/` et `carte/`, mobile pensé (hero recomposé, menu plein écran avec « Appeler » en grand, `home-m-menu.png`) ; le seul visuel est une photo de banque d'images, signalée.
- Usabilité 8 : le téléphone et « Réserver » sont partout, horaires et adresse en pied de chaque page, menu mobile fonctionnel (`aria-expanded` true puis false après Échap), rail de rubriques de la carte à liens de 38 px de haut ; trois liens à 23 px de haut à 768 px (F2-2).
- Créativité 8 : signature « se pencher » (largeur d'ENTRE et NOUS pilotée par le pointeur et le défilement) et rideau « Entre | nous » entre les pages (`d-90-transition-*.png`) cohérents avec le nom ; sobre, pas de GL ni de loader.
- Contenu 7 : 46 plats, prix et noms conformes à `donnees.json` (0 écart de prix), coordonnées et horaires exacts ; mais une phrase d'ambiance non fondée et des notes internes visibles (F2-1, F3-3).
- Technique 9 : 0 erreur console, 0 requête en échec, 0 débordement sur 25 cas, 0 violation axe sur 20 cas hors 404, LCP mobile 1,05 s (accueil) et 2,14 s (carte) en deux passes sous CPU x4 + 4G, CLS 0,000, 265 Ko pour la page la plus lourde, reduced-motion : 0 texte masqué.

## Findings

### F2 (majeurs à corriger avant publication)
- **F2-1 · T-invente (ambiance)** · `src/pages/a-propos.astro:10` (chapeau) et la phrase « Le nom dit le reste : une table où l'on parle bas, entre nous » (même page, aussi le chapeau « des tables où l'on peut parler bas »). Preuve : texte extrait de `a-propos/index.html` ; `dossier.md` ne dit rien du niveau sonore ni de l'ambiance de la salle (« histoire, équipe, baseline : inconnus »). C'est un fait d'ambiance affirmé sur le restaurant, non marqué illustratif. Correction : reformuler sans affirmation sur la salle (jouer sur le nom seulement : « Entre Nous : une brasserie de Namur, une carte lisible, ouverte du lundi au samedi ») ou le marquer « illustratif ». La variante 404 « dite à voix trop basse » est un jeu de mots sur le nom, pas un fait : à garder.
- **F2-2 · Cibles tactiles < 24 px à 768 px** · mesure du script (1 px sous le seuil WCAG 2.5.8) : « Voir tout le coin du boucher » 239 x 23 sur l'accueil ; « Ouvrir le plan » 118 x 23 et le lien du téléphone 116 x 23 sur `a-propos/`. À 390, 1024 et 1440 : 0. Correction : `min-height: 24px` (ou `padding-block: 0.15em`) sur les liens texte en ligne `.lien`/`.plan` à cette largeur, vérifier par `getBoundingClientRect` à 768.
- **F2-3 · Titraille du pied sur la 404 (axe `heading-order`, moderate)** · `/brasserie-entre-nous/awwwards/404.html` aux 5 largeurs : `.pied__col:nth-child(1) > h3` (Adresse) suit le `h1` sans `h2`. Les 4 autres pages passent (le pied suit un `h2`). Correction : faire du pied un `h2` visuellement identique, ou y poser `aria-label` sans titre, sur toutes les pages pour rester cohérent.

### F3 (finitions)
- **F3-1 · Ponctuation** : espace simple (et non insécable) avant « : » à 8 endroits : accueil (« couverts : le plus simple », « Photo : visuel illustratif »), `a-propos` (« six chapitres : », « le reste : », « Photo : »), `reservation` (« Le plus simple : », « Photo : »), 404 et carte (« Photo : »). Le DESIGN.md prévoit des insécables ; elles marchent sur la carte (47) mais pas dans ces chaînes qui ne passent pas par `lib/typo.ts` (la constante `credit` de `site.ts:19` en premier). Correction : passer ces chaînes par `t()` ou saisir U+00A0.
- **F3-2 · Carte, penne Tartufatta** : « …copeaux de parmesan Prix à confirmer. » sans ponctuation ni saut entre la description et la note (`carte.astro:29`). Correction : séparer par un point ou un `<span>` distinct.
- **F3-3 · Notes internes visibles** : « Prix à confirmer. » sous l'entrecôte irlandaise (23,00 €, donnée à confirmer dans le dossier) et « prix à confirmer » pour les tagliatelles au pesto : honnête, mais ce sont des notes de production, pas du texte client ; acceptable en maquette si la mention KYW suffit, sinon à retirer à la livraison.
- **F3-4 · Hero mobile (390 x 844)** : 164 px de vide entre le bas du h1 (454) et l'accroche (618) ; intentionnel (`min-height: 100svh`, ETAT.md le relevait) mais un peu large (`home-m-hero.png`). À resserrer d'environ 60 px si possible.
- **F3-5 · Rail de la carte à 390 px** : les rubriques défilent (scrollWidth 811 pour 390) sans indice visuel de suite (le 3e libellé est coupé au bord, c'est le seul indice) et le premier libellé colle au bord gauche (`carte-m-0.png`, pas de gutter). Correction : `padding-inline: var(--gutter)` sur `.cats` et un fondu au bord droit.
- Non tranché (axe « à vérifier », 6 nœuds `color-contrast` sur l'accueil, 1 à 5 ailleurs, 0 violation) : à mesurer par contraste canvas si la correction touche aux couleurs ; aucun défaut visible sur les captures.

## Écarts du QA-revue1 réfutés (ne rien corriger)
- « 404 : color-contrast serious (`.kyw-footer__note`) » et « cible 128 x 20 la page d'accueil » : mesures de la page d'erreur brute de `serve.mjs` (planche `404/` : « Page introuvable », police Inter, fond clair), pas de `404.html` du site. Le vrai `404.html` (capture `relecteur/404-d.png`, `404-m.png`) : 0 violation sérieuse, 0 cible < 24 px à 1440, 390 et 320.
- « Pas de robots.txt ni sitemap » : faux positif connu sous `base` ; la page est `noindex, nofollow` conformément au prompt § 3.3.
- Doublons d'audit « 9 h à 15 h 30 » répétés : ce sont les horaires du bloc et du pied de page, voulus.

## Contrôles passés
Build OK (QA), 5 pages, `lang="fr"`, un seul `h1` par page, `noindex, nofollow` et mention « Maquette KYW, certaines données sont illustratives » sur les 5 pages, un seul logo KYW (`kyw-footer`) par page, `<title>` et description uniques, canonical, OG image (`og.png` : capture de la page), favicons, JSON-LD `Restaurant` avec adresse, téléphone, e-mail, géolocalisation et horaires (lundi à samedi, dimanche omis), liens internes 0 mort (37 cibles), liens externes conformes au dossier (Facebook, Instagram, mailto, tel, plan Google Maps, formulaire du site actuel), alt de la photo « Pièce de viande grillée sur planche… » descriptif et crédit « visuel illustratif, banque d'images » présent. Aucun tiret cadratin, aucune apostrophe droite, vouvoiement respecté. Faits : adresse, téléphone, e-mail, horaires (donnée du site client ; la contradiction Rankeat n'est pas reprise), paiements et services conformes.

## Ce qui est bien (à ne pas casser à la révision)
1. Le hero scindé ENTRE | NOUS et son comportement « se pencher », identique dans l'og.png, le pied (ENTRE NOUS qui se rejoignent) et le rideau de transition : une seule idée tenue sur toutes les pages.
2. La carte : 46 plats sans écart, prix en chiffres tabulaires, rail de rubriques collant, descriptions limitées à ce que donne le dossier, incertitudes marquées plutôt que cachées.
3. La performance et la sobriété : 265 Ko, LCP 1,05 s, CLS nul, aucun loader, reduced-motion entièrement lisible, menu mobile accessible (focus rendu, Échap).
