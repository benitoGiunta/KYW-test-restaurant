# Revue awwwards · Pizzeria Napoli Jambes · passe 1
Verdict : A_CORRIGER (0 F0, 2 F1, 4 F2, 6 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une pizzeria qui se choisit par son diamètre, « Trente ou cinquante », avec un disque 30/50 cm qui grandit au défilement et oppose le prix (x 1,9) à la surface (x 2,8), en beige carton, vert sapin, rouge tomate et corail, titres condensés.

Scores /10 (preuves) :
- Design 8 : système cohérent et reconnaissable (pl-home-d d-01 à d-07), hiérarchie nette, mobile pensé (pl-home-m : CTA empilés, menu, disque recadré). Retenu : photo unique générique, vides en mobile.
- Usabilité 7 : commander en deux clics partout, horaires lisibles, carte à onglets ; mais téléphone non confirmé affiché partout et faux article dans la carte (F1-1, F2-2).
- Créativité 8 : le concept 30/50 cm tient sans WebGL (SVG + GSAP), idée spécifique à cette maison ; hover des CTA (inversion pleine) correct (pl-hov).
- Contenu 6 : faits et 144 prix exacts (0 écart sur 144 plats, script), mais une ligne de panier prise pour un produit, une locution inventée et des procédures de commande non documentées.
- Technique 8 : build OK, console 0, requêtes en échec 0, 0 lien mort (liens internes confrontés à `dist/`), LCP mobile 1 828 à 1 920 ms, CLS <= 0,002, 0 débordement (5 pages x 1440/390), reduced-motion sans texte caché, un seul h1 par page, JSON-LD Restaurant complet (adresse, géo, 12 plages d'horaires conformes à donnees.json), noindex + mention + un seul logo KYW sur chaque page.

Méthode et fraîcheur : `find -newer` sur `src/` et `public/` vide par rapport à `dist/` (22:57) ; captures du constructeur (22:46-22:54, `.shots/`, 4 pages) et du QA (23:02, accueil, carte, 404 brute) lues par planches ; le QA ne couvre pas a-propos ni reservation (couvertes par `.shots/`). Mesures propres (port 4761/4762, serveurs tués) : axe-core complet 5 pages x 2 largeurs, contraste canvas sur tous les nœuds texte (4 pages, après défilement), débordement, console, balises, liens, carte ligne à ligne contre `donnees.json`.

## Findings

### F1 (majeurs)
- **F1-1 · T-faux · Faux article « Votre commande 0,00 € » dans les boissons.** `src/data/carte.json:614` : la ligne du panier Takeaway (scrapée) est rendue comme une boisson à la fin de la section Boissons (carte, dernière ligne avant la note de prix). Elle fausse aussi les compteurs : « 21 références » (Boissons), « 144 références » (accueil, carte, a-propos) alors qu'il y a 143 articles réels. Preuve : texte extrait de `dist/carte/index.html` ; `donnees.json`, catégorie Boissons, 21e entrée. Correction : retirer l'entrée de `carte.json`, passer les compteurs à 143 et 20 (ou les calculer), noter l'écart avec `donnees.json` dans RAPPORT.
- **F1-2 · T-invente · Locution et procédures absentes du dossier.** (a) `src/pages/a-propos.astro:10` : « depuis la porte de Namur jusqu'à la vôtre » : aucune « porte de Namur » dans `dossier.md` ni `donnees.json` (grep vide) ; reformuler sur l'adresse (« Avenue du Bourgmestre Jean Materne, à Jambes : à emporter ou livrée, le midi comme le soir »). (b) Commande par téléphone présentée comme un mode de commande : `reservation.astro:6` (méta description « par téléphone »), `:16` (« Par téléphone : Appelez la pizzeria aux heures d'ouverture, midi ou soir »), chapeau « en ligne, au téléphone, ou à emporter », `a-propos.astro:31` (« ou en appelant la pizzeria »). Le dossier documente la commande en ligne Takeaway.com, la livraison et l'emporter ; il ne documente aucune prise de commande téléphonique et le numéro est contradictoire (3 numéros). (c) `reservation.astro` : « La carte complète et le paiement sont sur la page de commande » et « Paiement et zone de livraison : précisés sur la page de commande en ligne au moment de valider » (procédure de paiement inconnue). Correction : ne garder que commande en ligne, livraison, emporter ; remplacer la carte « Par téléphone » par « Téléphone (à confirmer) » sans verbe d'action, ou la retirer.

### F2 (mineurs)
- **F2-1 · Accessibilité · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages, 1440 et 390 px.** Le pied du site (`.pied`, un `<footer>`) et `packages/kyw-footer` sont deux `contentinfo` de premier niveau. Preuve : axe-core complet, 10 occurrences sur 10 cas (le shoot/QA ne l'affiche pas : « Violations axe 0 »). Correction : transformer `.pied` en `<div>`/`<section aria-label>` dans `src/components/Footer.astro` ; ne pas toucher au paquet kyw-footer.
- **F2-2 · T-invente (frontière) · Téléphone non confirmé affiché partout sans réserve.** 081 30 45 51 est dans l'en-tête de menu (« Appeler le 081 30 45 51 »), le CTA du hero, le bloc « Commander » et le pied de chaque page ; seule la page reservation précise « Numéro relevé dans les annuaires publics ». `donnees.json` : `telephone_note` « à confirmer », le site client n'en affiche aucun. Correction : ajouter la même réserve (courte) près du CTA du hero ou au pied de page ; garder le `tel:`.
- **F2-3 · Contenu · Noms de boissons bruts du scrape, en anglais et en désordre.** Carte, Boissons : « Coca-Cola Coke Soft drink 330 ml », « FANTA ORANGE Lemonade SLEEKCAN 330ML », « Fuze Tea Black Tea Peach Hibiscus Iced Tea 400 ml », « Sprite Lemon Lime Lemonade 1,5 L » à côté de « Sprite 1 L », cinq descriptions « Boisson rafraîchissante aux extraits végétaux » (texte réglementaire répété). Correction : normaliser les libellés (casse, « Coca-Cola 33 cl », « Fanta orange 1 L »…), supprimer les mots « Soft drink », « SLEEKCAN », « Lemonade », sans changer prix ni contenances ; retirer les descriptions répétitives.
- **F2-4 · Typographie · Espace sécable avant « : » : le deux-points passe en début de ligne.** Capture mobile (`pl-pages.png`, m-01) : carte « …par leur rond / : 30 cm ou 50 cm… », a-propos « …jusqu'à la / vôtre : emporter… ». 92 « 30 cm : x € » de la carte utilisent aussi une espace normale. Correction : `&nbsp;` (U+00A0) avant `:` dans les textes et les gabarits de lignes de prix (`carte.astro`).

### F3 (finitions)
- **F3-1** Avis de l'accueil : cartes de hauteur inégale, « LIVRÉ TRÈS VITE » à moitié vide (`pl-home-d.png`, d-05) ; aligner les hauteurs (grille `align-items: stretch`) ou en équilibrer le texte.
- **F3-2** Accueil mobile : vides d'environ 200 à 250 px sous « Tous les soirs » et avant le panneau sombre (`pl-home-m.png`, m-02/m-03) ; probablement des états de reveal et du sticky, à resserrer ou à confirmer par capture après repos.
- **F3-3** a-propos desktop : bas du hero vide (déjà connu du constructeur) ; peu gênant.
- **F3-4** Fautes d'origine du client conservées et visibles : « Moeleux au chocolat », « carpaccio de boeufs », « lardons oignons » (virgule). Décision documentée dans RAPPORT, mais « Moelleux » et « bœuf » se corrigent sans risque (la carte garde les prix).
- **F3-5** Image OG (`og.png`, 1200 x 630) : capture du haut de l'accueil coupée au milieu de la phrase « Le rond de 30 cm pour » ; recadrer sur le titre et le disque.
- **F3-6** Logo « Napoli » de l'en-tête : survol couleur seule (`pl-hov.png`, h-04) ; les CTA inversent leur fond (correct). Hero : une seule photo générique Takeaway, déclarée « illustrative » en légende (honnête, à remplacer par une vraie photo du client).

### Faux positifs écartés
- QA « 404 : color-contrast serious (#6b787d sur #fbfaf8) » : capture de la réponse brute de `serve.mjs` (« Page introuvable · KYW »), pas du site. Le vrai `404.html` (Boîte vide) : axe 0 contraste à 1440 et 390 px, h1, lang, noindex, mention présents.
- « needs review » 90 / 364 (accueil / carte) : contraste canvas sur tous les nœuds texte, 0 sous le seuil sur carte, a-propos, reservation ; 2 « 1,00 » sur le disque de l'accueil (texte sur fond corail piloté par le scroll, visible sur d-03/d-04).
- `skipLinkFirst: false` (Aller au contenu est bien le premier arrêt), WARN « phrase répétée » sur la carte (lignes de prix identiques, données réelles), WARN robots/sitemap sous `base` (variante noindex).
- Le disque affiche « 49 cm · surface x 2,7 » en milieu de défilement (d-04) : état animé, pas un défaut.

## Ce qui est bien (à ne pas casser à la révision)
1. Le concept 30/50 cm : titre, disque SVG, bloc sombre « Pour 1,9 fois le prix, 2,8 fois la pizza » ; chiffres vérifiables (21,00 / 11,00 = 1,9 ; (50/30)² = 2,8).
2. Exactitude de la carte : 143 articles réels, 0 écart de nom ou de prix contre `donnees.json`, deux colonnes 30/50 cm lisibles ; horaires et JSON-LD conformes ; avis cités fidèles avec source et date.
3. Honnêteté et robustesse : hero marqué « illustratif », a-propos qui dit ce qui n'est pas publié, 0 console, 0 lien mort, 0 débordement, reduced-motion propre, un seul logo KYW et la mention sur chaque page.
