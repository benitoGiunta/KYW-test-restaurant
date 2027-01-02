# Revue raw-skills · La Dolce Vita (Wépion) · passe 1

Verdict : **A_CORRIGER** (0 F0, 6 F1, 5 F2, 6 F3)

Idée du site, sans avoir lu DESIGN.md : l'enseigne en drapeau bleu nuit devient le système graphique (potences, plaques suspendues, assiettes rondes).

## Scores /10
- Design : 7,5. Système d'enseigne cohérent sur les 5 pages ; détails à reprendre sur le titre du héros (virgule sur l'assiette).
- Usabilité : 6. Sur téléphone, l'index et les filtres de la carte mènent à des familles fermées.
- Créativité : 7,5. Potences, plaques et grille des horaires tiennent au lieu, pas à un gabarit.
- Contenu : 5,5. Deux descriptions de plats fausses, suppléments, allergènes et livraison absents.
- Technique : 7,5. 0 erreur console, CLS 0, LCP mobile 1,1 à 1,3 s ; débordement mobile après défilement.

## Vérifications faites
Captures et audit de QA-revue1 (accueil, carte, 404) ; script Playwright ciblé sur les 5 pages à 1440 et 390 (axe complet, console, débordement, filtres, ancres) et héros à 8 largeurs. Faits confrontés à donnees.json et à site-actuel/pages/*/texte.txt. Adresse, téléphones, e-mail, horaires (page et JSON-LD) et réseaux concordent. 0 erreur console, 0 requête en échec, liens internes des pages testés en 200 ; noindex, mention et logo KYW présents ; aucune violation axe sérieuse ni critique sur les 5 pages. Liens externes non suivis.

## Findings

### F1 · majeur
1. **F1-a · Deux descriptions de plats sont des intertitres du site client pris pour des descriptions.** « Crème brûlée maison : Meilleures qu'en vacances » (intertitre des glaces) et « Nuggets de poulet, frites : Le plaisir d'abord » (intertitre des desserts). Preuve : `site-actuel/pages/carte/texte.txt` (liste des intertitres) et texte de `dist/.../carte/`. Correction : ajouter les deux chaînes au filtre `parasites` de `src/data.js:33`.
2. **F1-b · Prix incomplets et mention allergènes absente.** Le site client affiche « Suppléments au choix 1 € · spéciaux 3 € · burrata 4 € » (pizzas), « Accompagnement au choix (suppl. 3 €) · sauce 3,5 € » (scaloppine, secondi) et l'avertissement allergènes. Aucun des trois n'est dans `dist/` (grep « supplément », « accompagnement », « allerg » : 0). Une Milanese à 25 € paraît garnie. Correction : notes sous les familles Pizze, Le preferite, Scaloppine et Secondi, mention allergènes en fin de carte (`src/pages/carte/index.astro`).
3. **F1-c · La livraison gratuite n'apparaît nulle part.** « Livraison gratuite à partir de 2 plats, entre 18h et 22h » (accueil et infos du client, dossier « Matière à site » n° 10) et la carte de fidélité sur demande manquent. Correction : bloc à emporter sur infos, une ligne sur la carte et l'accueil.
4. **F1-d · Mobile : l'index de la carte mène à une famille fermée.** À 390 px, toucher « Pizze » défile mais `details#pizze` reste fermé (ouvert : `ardoise` seul ; 3 plats visibles). Preuve : mesure Playwright. `src/pages/carte/index.astro:56` et `:77` (ouverture seulement à partir de 900 px). Correction : ouvrir la famille visée au clic et à l'arrivée par ancre (les trois tuiles « Sélection » comprises).
5. **F1-e · Mobile : un filtre n'affiche aucun plat.** « Épicé » à 390 px : 3 familles restantes, toutes fermées, 0 plat visible, compteurs inchangés (« 13 plats » pour 1 épicé). Correction : ouvrir les familles filtrées et mettre à jour ou masquer le compteur.
6. **F1-f · Débordement horizontal sur mobile après défilement.** Contexte mobile : `scrollWidth` passe de 390 à 427 (360 à 398 sur accueil, infos, maison, 404) quand la plaque du pied se balance à l'apparition (`.pied__plaque.pendu`, bord droit à 427 px) ; la fenêtre de mise en page reste élargie et les captures pleine page montrent une bande vide à droite. Absent en mouvement réduit et en viewport non mobile, d'où le « non » du QA. Le glissement au doigt n'a pas pu être simulé. Correction : `overflow-x: clip` sur `.pied` (`src/styles/global.css:74`), puis remesurer avec `isMobile`.

### F2 · mineur
1. **F2-a · « Une table ce soir ? On décroche du mercredi au lundi »** (`src/pages/index.astro:101`). Le client dit qu'on répond pendant le service (12 h à 14 h, 18 h à 22 h ; mercredi et samedi midi fermés). La phrase omet les heures et suggère un appel à toute heure. Correction : « Appelez pendant le service, du mercredi au lundi », avec les heures sur infos.
2. **F2-b · Titres creux ou non prouvés** : « Les habitués le disent en chiffres » (`index.astro:87` : les notes Google et Tripadvisor ne viennent pas d'habitués établis) ; « Ce qu'on commande en entrant » (`index.astro:38` : sens obscur, dessert compris, aucune donnée de commande). Correction : « Les notes en ligne », « Les plats de la maison ».
3. **F2-c · « Les desserts se font ici »** (`src/pages/maison/index.astro:60`) généralise à toute la carte, alors que quatre desserts seulement sont dits maison. La section est illustrée par un moelleux, non déclaré maison, et par des mains sur une pâte à pizza. Correction : « Quatre douceurs maison » et revoir les deux images ou leur rôle.
4. **F2-d · Mobile : en-tête et index collants prennent 31 % de l'écran** (92 px + 170 px sur 844) pendant la lecture de la carte (`carte/index.astro:132`). Correction : filtres sur une seule ligne défilante, ou filtres non collants.
5. **F2-e · La virgule de « La Dolce Vita, » passe sur le liseré clair de l'assiette** à 1280 (20 px de recouvrement) et 1440 (12 px), les deux largeurs de bureau courantes ; elle s'y perd. Preuve : mesure des mots contre le cercle, capture 1280. Correction : réduire le corps du h1 ou décaler l'assiette (`index.astro:25`).

### F3 · finition
1. Deux repères `contentinfo` (axe `landmark-no-duplicate-contentinfo`, 5 pages) : `.pied` et le pied KYW ; passer `.pied` en `div`.
2. Liens du pied (téléphone, e-mail, réseaux) hauts de 22 px ; viser 24 px.
3. La photo « Pasta » de la carte montre des pâtes aux palourdes, plat absent des 13 pâtes (`carte/index.astro:13`).
4. Redites et remplissage : « familial… accueil de famille » (`maison/index.astro:17`), « Dedans, dehors : la même table », « Le reste se goûte à table » ; la devise est annoncée deux fois au lecteur d'écran (h2 masqué et légende).
5. À 768 × 1024, environ un quart du héros reste vide sous le contenu, et la potence est rognée par l'en-tête.
6. « Tout se commande aussi à emporter » (`carte/index.astro:24`) : la page carte du client le laisse entendre, son accueil dit « une sélection ». À confirmer ou reformuler.

## Ce qui est bien
- La signature de l'enseigne (potences, plaques, assiettes) tient sur bureau et mobile, mouvement réduit respecté.
- La page infos : numéro géant, horaires en sept plaques, plan stylisé avec la Meuse du bon côté, horaires exacts.
- La carte : 86 plats avec prix alignés, filtre sans JavaScript, focus visible sur les filtres (le « focus invisible » de shoot.mjs est un faux positif).

## Hypothèses
- Les « F0 » sont réservés à la build, aux données inventées de type avis ou métrique, et à ce qui empêche l'usage : aucun cas relevé.
- Les scores sont une appréciation du relecteur.
