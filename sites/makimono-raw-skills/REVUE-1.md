# Revue raw-skills · Makimono · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le maki coupé en deux sert de système graphique (photos en anneaux, bandes de nori, compteurs de pièces, couches du roll) pour un comptoir namurois rapide et joueur.

Preuves : `QA-revue1.md` et ses planches, plus des mesures ciblées (5 pages dont `404.html` réel, à 360, 390, 768, 1440 et 1920 px : axe complet, console, débordement, filtre, ancres, reduced-motion, sans JS ; 73 lignes de carte confrontées à `donnees.json`).

## Scores /10

- **Design : 7.** Identité tenue sur les 4 pages (anneaux, nori, bords festonnés) et photos fortes. Le logo en carré blanc casse l'en-tête et la 404.
- **Usabilité : 5.** Le lien « Composer à partir de la carte » n'aboutit pas et l'index mobile de la carte passe sous l'en-tête.
- **Créativité : 8.** Le compteur de pièces et les anneaux de couches viennent du produit, pas d'un gabarit.
- **Contenu : 5.** Les noms et prix des plats concordent avec le dossier (seul écart : le Korean Futo, « à confirmer » à la source, affiché à 11,00 €), mais deux affirmations écrites par le site sont fausses et une troisième renvoie à des marques absentes.
- **Technique : 8.** 0 erreur console, 0 débordement de page, CLS 0 et LCP mobile 1,3 s (QA), rien de masqué sans JS ni en reduced-motion. Reste une violation axe sérieuse à 360 et 390 px.

## Findings

### F0 bloquants

- **F0-1 · Horaires faux (T-faux)** · `src/pages/infos/index.astro:21`. Le titre dit « Midi et soir, sept jours sur sept ». Le tableau juste en dessous et le dossier disent dimanche midi fermé. Correction : « Tous les soirs, et le midi du lundi au samedi ».
- **F0-2 · Prix faux (T-faux)** · `src/pages/carte/index.astro:27`. La légende Create.Your.Roll annonce « Protéine 3,00 à 4,00 € ». La liste dessous et `donnees.json` donnent Foie Gras 6,00 €. Correction : « 3,00 à 6,00 € ». Calculer la borne depuis les données. Le « dès 3,00 € » de l'accueil est juste.

### F1 majeurs

- **F1-1 · « Composer à partir de la carte » n'aboutit pas** · `src/pages/index.astro:63`, `src/pages/carte/index.astro:124-128`. À 390 et 1440 px, on arrive sur `#create-your-roll` avec le `<details>` fermé (`open=false`). Son haut est à 96 px, sous l'en-tête (99 px en bureau, 119 px en mobile) : à 390, le premier bloc lisible est « Poké Bowls ». Le script n'ouvre que sur clic dans `.index`. Correction : au chargement et sur `hashchange`, ouvrir le `details` ciblé puis le faire défiler sous l'en-tête et l'index.
- **F1-2 · Index des familles coupé par l'en-tête en mobile** · `src/styles/global.css:188` (`top: 5.6rem`, soit 90 px, pour un en-tête de 119 px) et `:22` (`scroll-padding-top: 6rem`). À 390, `elementFromPoint` sur le lien « Nigiri » renvoie l'en-tête à 25 % et 50 % de sa hauteur : la moitié haute, centre compris, n'est pas touchable et les libellés sont tranchés. Correction : `top` et `scroll-padding` égaux à la hauteur réelle de l'en-tête (variable CSS), ou en-tête mobile sur une rangée. Vérifier ensuite qu'une ancre n'est pas masquée par l'en-tête ni par l'index.
- **F1-3 · Des marques annoncées qui n'existent pas** · `src/data.js:29`, affiché sur La maison. « La recommandation du chef est signalée sur la carte » et « Options végé signalées à la carte ». La page carte du site ne porte aucune étoile ni marque V (0 occurrence), et le filtre « végé » ne rend que la Creative Box. Cela vient de la carte papier. Correction : reporter les marques plat par plat depuis `site-actuel/menu.pdf` (ne pas les deviner), ou retirer les deux phrases.
- **F1-4 · Titre qui ne veut rien dire** · `src/pages/la-maison/index.astro:22`. Le h1 « Rue Saint-Loup, fait avec amour » accorde au masculin ce qui suit « Rue ». Correction : « Fait avec amour, rue Saint-Loup ».

### F2 mineurs

- **F2-1 · Logo en carré blanc** · `global.css:67` et `:384` ; `404.astro`. Le carré blanc se voit sur le fond crème de l'en-tête de toutes les pages. Sur la 404, ses quatre angles recouvrent l'anneau. Cause probable : `view-transition-name` isole l'image et annule `mix-blend-mode: multiply`. Correction : logo détouré (PNG ou WebP transparent), et dans l'anneau de la 404 un logo contenu entièrement dans le disque.
- **F2-2 · Les boxes enterrées** · `carte/index.astro:102`. Fast Box et Creative Box, mises en avant sur l'accueil, arrivent après « Boissons chaudes » et ne sont pas dans l'index. Correction : les placer avant les boissons et les ajouter à l'index.
- **F2-3 · Listes Create.Your illisibles** · carte, familles ouvertes. Les prix sont sans « € » (« Saumon 3,00 · Saumon Snacké 3,50 ») et la liste finit par « Foie Gras 6,00 (€) ». Correction : « € » après chaque prix, ou « Prix en euros » en tête, et supprimer « (€) ».
- **F2-4 · Jargon « lignes »** · `carte/index.astro:78`. « 21 lignes », « 2 lignes » sur chaque famille. Correction : « 21 rolls », « 2 nigiri », « 5 bowls », ou « choix ».
- **F2-5 · Sélection « À goûter d'abord » en mobile** · `global.css:177`. axe `scrollable-region-focusable` (serious) sur `.selection` à 360 et 390 px. La troisième carte est invisible sans indice. Correction : `tabindex="0"` avec un nom accessible, ou empiler les trois cartes.
- **F2-6 · Plan inventé** · `infos/index.astro:64-72`. Des rues dessinées au hasard autour du repère, sans mention à l'écran : un visiteur les prend pour le quartier. « Plan stylisé » n'existe que dans l'`aria-label`. Correction : légender « Schéma, non à l'échelle » ou retirer les rues et garder le repère avec le lien.
- **F2-7 · Bloc « Commander en ligne »** · `infos/index.astro` (autour de la ligne 47). « Deliverect », « Ordering Club : commande en ligne », « Commande du site : makimono.be » exposent des noms de prestataires sans dire la différence (retrait ou livraison). « Aussi sur Uber Eats » n'a pas de lien. Correction : un bouton principal, des libellés par usage établis au dossier, et retirer ou lier Uber Eats.

### F3 finitions

- **F3-1** · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages : le pied du restaurant et `kyw-footer` sont deux `contentinfo`. Passer `.pied` en `div`.
- **F3-2** · Accueil à 1024, 1280 et 1920 px : la virgule de « Makimono, » mord sur l'anneau corail et se confond avec lui. Réduire le chevauchement ou retirer la virgule du rendu visuel.
- **F3-3** · En mobile, l'en-tête collant occupe 119 px sur 844 (14 %), plus l'index sur la carte. Une rangée suffirait (à traiter avec F1-2).
- **F3-4** · « Exceptionnel. » : un mot sans auteur. Ajouter « avis Google » avec le nom donné au dossier, ou ne garder que la note.
- **F3-5** · Carte mobile à l'ouverture : Sushi Rolls fermée mais Nigiri (2 plats) seule ouverte. Fermer les deux, ou ouvrir Poké Bowls.

## Ce qui est bien

1. Le système du maki coupé (anneaux, bandes de nori, compteur de pièces, couches) : spécifique au restaurant, cohérent partout, à ne pas diluer.
2. La carte complète en HTML avec prix par protéine, filtre sans accents avec message vide, et les 73 lignes présentes.
3. La base technique : aucune erreur console ni débordement de 360 à 1920 px, liens internes valides, mention, logo KYW, `noindex`, JSON-LD d'horaires juste, contenu visible sans JS et en reduced-motion.

## Non vérifié, hypothèses

- `https://pickup.deliverect.com/makimono/` (action principale) : délai dépassé depuis le bac à sable, alors que les deux autres liens de commande répondent 200. À ouvrir dans un navigateur avant publication.
- Téléphone, prix du Korean Futo et note Google restent « à confirmer » au dossier. La mention du pied couvre la maquette.
- Transition de page jugée sur les seules images du QA.
- Les tirets signalés par `audit.mjs` sont des plages horaires : non retenus.
