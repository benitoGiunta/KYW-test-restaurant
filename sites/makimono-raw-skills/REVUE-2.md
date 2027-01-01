# Revue raw-skills · Makimono · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : le maki coupé en deux sert de système graphique (anneaux, nori, compteurs de pièces, couches du roll) pour un comptoir namurois rapide et joueur.

Preuves : `QA-revue2.md` et ses 3 planches (dist 20:22, captures 20:29, aucun source plus récent que le dist), plus des scripts ciblés : 5 pages (dont `404.html` réel) à 320, 360, 390, 768, 1024, 1440 et 1920 px (axe complet, console, réponses HTTP, débordement, balises), ancres et index de la carte, filtre, largeurs 767 à 1024.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 horaires | tient | « Tous les soirs, et le midi du lundi au samedi », conforme au tableau et à `donnees.json` |
| F0-2 prix protéine | tient | « 3,00 à 6,00 € » ; 51 prix distincts de la carte servie, tous présents dans `donnees.json` |
| F1-1 ancre depuis l'accueil | tient | clic, accès direct et `hashchange` à 320, 360, 390, 768, 1024, 1440 : `open=true`, titre visible (haut 169 px sous l'index mobile, 111 px en bureau) |
| F1-2 index sous l'en-tête | tient | 11 liens touchables à 10, 50 et 90 % de leur hauteur, aucune cible masquée après clic, aux 6 largeurs |
| F1-3 marques absentes | tient | 0 « signalée », 0 « recommandation du chef » dans le dist |
| F1-4 h1 La maison | tient | « Fait avec amour, rue Saint-Loup » |
| F2-1 logo | tient | logo détouré, `mix-blend-mode: normal`, aucun carré blanc ; sur la 404, coins à 0,93 du rayon du disque (390 et 1440) |
| F2-2 boxes | tient | entre Desserts et Softs, dans l'index ; le filtre les trouve (« fast box » : 1 plat) |
| F2-3 « € » | tient | toutes les protéines suivies de « € », 0 « (€) » |
| F2-4 compteurs | tient, mais casse la tablette | voir F1-1 ci-dessous |
| F2-5 sélection mobile | tient | `tabindex="0"`, nom accessible, flèche droite défile de 226 px, axe sans violation sérieuse |
| F2-6 plan | tient | « Schéma, non à l'échelle » à l'écran |
| F2-7 commande | tient | « à emporter » et « en livraison », aucun « Ordering » ni « Uber » ; lien livraison 200 (lien retrait : voir Non vérifié) |

## Scores /10

- **Design : 8.** Identité tenue sur les 4 pages et la 404 ; le logo détouré règle l'en-tête.
- **Usabilité : 7.** Ancres, index et filtre marchent à toutes les largeurs, mais la carte déborde sur tablette en portrait.
- **Créativité : 8.** Compteur de pièces et anneaux de couches viennent du produit.
- **Contenu : 8.** Aucun fait faux relevé : horaires et prix concordent avec le dossier.
- **Technique : 7.** 0 erreur console, 0 réponse 4xx, 0 violation axe sérieuse sur 35 cas, CLS 0 et LCP mobile 1,36 s (QA) ; 51 px de débordement à 768 px.

## Findings

### F1 majeur

- **F1-1 · La carte déborde à 768 et 800 px (régression de F2-4)** · `src/styles/global.css:195`, libellé dans `src/pages/carte/index.astro` (`unites`). `scrollWidth` dépasse la fenêtre de 51 px à 768 et de 23 px à 800, dès l'ouverture de la page et quelle que soit la famille ouverte ; 0 à 767 et à partir de 834. Les prix de la colonne de droite sont coupés (« dès 8,2… »). Capture : `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue2/preuve-carte-768.png`. Cause : le résumé « Accompagnements » + « 8 accompagnements » ne passe pas à la ligne (min-content 477 px pour une colonne de 387 px). En remettant « 8 lignes », le débordement tombe à 0. Correction essayée dans la page : `.famille > summary { flex-wrap: wrap; }` hors de la media query mobile, qui donne 0 px à 768 et 800. Revérifier à 768, 800 et 834. Le « R22 tenu à 768 et 800 » de `CONTROLE.md` date d'avant la révision.

### F2 mineurs

Aucun.

### F3 finitions

- **F3-1** · `global.css:189` : le `mask` de fondu porte sur tout l'index mobile, fond compris ; le contenu qui défile dessous transparaît à droite (rond de « summary » par-dessus « Boissons chaudes »). Capture : `.shots-makimono-raw-skills-revue2/preuve-index-390.png`. Correction : fondu par un dégradé posé par-dessus, index opaque.
- **F3-2** · Depuis F2-5, `.selection` reste un arrêt clavier en bureau, où elle ne défile pas et où l'indice est masqué.
- **F3-3** · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 35 cas : `.pied` et `kyw-footer` (F3-1 de la passe 1).
- **F3-4** · Accueil bureau : la virgule de « Makimono, » touche toujours l'anneau corail (planche accueil, `d-01-hero`).
- **F3-5** · En-tête mobile toujours sur deux rangées (113 px).
- **F3-6** · « Exceptionnel. » toujours sans auteur.
- **F3-7** · Carte mobile à l'ouverture : Nigiri reste la seule famille ouverte.

## Ce qui est bien

1. Le système du maki coupé, cohérent et propre au restaurant.
2. La carte en HTML avec filtre, message vide et ancres qui ouvrent la bonne famille.
3. Contenu recadré sur le dossier : plus d'affirmation sans preuve relevée, mention, logo KYW et `noindex` partout.

## Non vérifié, hypothèses

- `https://pickup.deliverect.com/makimono/` (action principale de tous les boutons « Commander ») : pas de réponse depuis le bac à sable. À ouvrir dans un navigateur avant publication.
- `makimono.be/online_order` = livraison : hypothèse de la révision (bloc « Livraison » du site actuel), non prouvée.
- Téléphone, note Google et prix « à confirmer » au dossier : inchangés.
- La « 404 » du QA (contraste 4,36:1) est la 404 racine partagée du dépôt, pas celle du site : non retenue. Les WARN de tirets sont des plages horaires.
