# Revue portfolio · Les Coulisses (Floreffe) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une ardoise de restaurant sur fond bordeaux foncé, où la carte se lit comme des lignes écrites, avec onglets midi / soir, suggestion du jour et barre d'état « ouvert / fermé ».

Preuves : QA-revue1.md et ses planches (accueil, carte, 404 brute), plus deux scripts ciblés de cette passe (`.logs/relsite-coulisses-p1.log` et `-p1b.log` : 7 pages x 1440 et 390 px, axe-core complet, console, requêtes, débordement, cibles tactiles, alt, contraste canvas 1x1 ; captures `…/scratchpad/relsite-coulisses-p1-*.png`). Texte extrait du `dist/` et confronté à `donnees.json` et `dossier.md`.
Hypothèse retenue : slug « namur », restaurant à Floreffe (le site affiche Floreffe, cohérent avec le dossier).

## Scores /10
- Design : 6. Palette bordeaux/crème cohérente, hero typographique net (`d-01-hero`), mais aucune image au premier écran, logo calligraphique de la marque non utilisé, photos de 280 à 400 px montrées à leur taille native donc pages aérées voire vides (salle : 555 caractères).
- Usabilité : 7. Barre basse Réserver / Appeler / Itinéraire sur chaque page, 0 débordement, 0 cible < 24 px, clavier sans piège (QA), onglets midi/soir fonctionnels ; mais la carte, contenu clé, est sous la ligne de flottaison à 1440x900.
- Créativité : 6. Ligne « effacée » de la 404, suggestion du jour, mots géants : bon gabarit, peu d'identité propre au restaurant.
- Contenu : 6. 18 prix de la carte identiques à `donnees.json`, aucune invention non marquée, mais notes publiques non vérifiées, doublons de texte et pages minces (salle, maison).
- Technique : 8. Build OK, 0 erreur console, 0 requête en échec, 0 lien mort, LCP mobile 1,04 s, CLS 0, JSON-LD Restaurant avec adresse, géo et horaires sur les 7 pages.

## Findings (par gravité)
Aucun F0. Build OK (7 pages), 0 faux, 0 invention non marquée, mention « Maquette KYW » + logo KYW + `noindex, nofollow` présents sur les 7 pages (dont le vrai `404.html`).

### F1 majeur
- **F1-1 Contraste insuffisant sur la page Menus** (`/formules/`). `.formule__quand` et `.formule__desc` (14 px, `color: var(--c-muted)` du fond sombre : rgb(170,157,155)) posés sur la bande claire rgb(239,233,227) : ratio mesuré **2,18 : 1** (seuil 4,5). axe `color-contrast` serious, 6 nœuds (1440 et 390, après 2,5 s de repos, donc pas un reveal). Sont touchés : « Le midi, du mardi au samedi », les dates de Noël, toutes les descriptions de menus. Fichiers : `src/styles/base.css:138` (`.formule__quand`) et la règle `.formule__desc` ; `formules.astro:22,38`, `index.astro:46`. Correction : sur les surfaces claires, utiliser la valeur déjà employée pour `.muted` clair (rgb(103,87,85), 5,68 : 1) ; vérifier le même cas sur l'accueil (bande claire « Menus »).

### F2 mineur
- **F2-1 Notes publiques non vérifiées affichées** (`/histoire/`, section « Ils en parlent / Les notes publiques ») : Resto.be 9,1 (407 avis), Tablebooker 9,2 (162), Tripadvisor 4,3 (123), Restaurant Guru 4,6 (680). Ces chiffres viennent d'une synthèse WebSearch du dossier (« à confirmer », pages non lues) ; le site client n'en affiche aucun. Le marqueur « à confirmer » est présent, mais la règle commune met avis et notes à `null` sauf affichage par le site client, et le titre « Ils en parlent » évoque des témoignages. Correction : retirer la section (ou la remplacer par un lien vers la fiche Resto.be sans chiffre) et lier à la réservation.
- **F2-2 Phrase doublée sur `/reservation/`** : « En ligne via Resto.be, ou par téléphone. Réservation en ligne via Resto.be, ou par téléphone. » (chapeau puis paragraphe). Correction : garder une seule des deux.
- **F2-3 Carte dupliquée dans l'accueil** : les panneaux midi et soir contiennent les mêmes 18 lignes (`panneau-midi` 20 éléments, `panneau-soir` 18), et la page `/carte/` les redonne une troisième fois ; l'audit relève 27 WARN « phrase répétée » (« Détail et prix sur la page Facebook… » sur 3 pages, plats répétés sur l'accueil). La carte de l'énoncé est la même midi et soir : n'afficher sur l'accueil qu'un extrait (6 à 8 lignes) avec renvoi vers `/carte/`, ou faire du panneau midi la seule formule du midi.
- **F2-4 Identité visuelle générique** : le logo calligraphique rouge (point fort noté au dossier) et les photos de table dressée ne servent pas au premier écran (`relsite-coulisses-p1-hero.png`) ; l'en-tête est un simple texte « LES COULISSES ». Correction : placer le logo (WebP déjà dans le site) dans l'en-tête ou le hero ; au besoin une photo (`salle-murs-rouges`, 400 px) cadrée à sa taille native dans le hero.
- **F2-5 Pages minces** : `/salle/` 555 caractères, `/histoire/` 1 455 dont un bloc « à compléter » ; la page maison reprend mot pour mot le sous-titre de l'accueil (« Cuisine française de saison, à Floreffe. Midi et soir, du mardi au samedi. »). Correction : reformuler l'introduction de `/histoire/` (fait vérifié : ouvert depuis 2010 selon le visuel de Noël, déménagement à Floreffe) et fusionner la page salle avec la maison si le contenu n'augmente pas.
- **F2-6 Menus de Noël datés d'une année probable passée** (24 et 21 décembre, « année à confirmer ») : marqué, donc non faux, mais à 30/11/2026 le visiteur peut croire l'offre en cours. Correction : titre « Menus de Noël (à confirmer) » placé avant les prix, ou masquer les dates tant que non confirmées.

### F3 finition
- **F3-1** Mentions de travail visibles aux visiteurs : « à compléter », « cette page attend le récit du restaurant » (`/histoire/`), « Photos d'avant le déménagement à Floreffe, à remplacer » (`/salle/`), « (selon le visuel de Noël de la maison) » (`/histoire/`). Les passer en libellé « illustratif » / « à confirmer » courts, sans consigne de chantier.
- **F3-2** `tel:081/83.43.83` (accueil, pied, réservation) et `telephone` du JSON-LD au format local : utiliser `tel:+3281834383` et `+32 81 83 43 83` (le lien Noël `tel:0485488883` à normaliser de même, +32485488883).
- **F3-3** `h1` accueil : `textContent` = « LesCoulisses » (spans sans espace, `innerText` correct « LES COULISSES ») ; ajouter un espace ou un `aria-label="Les Coulisses"`.
- **F3-4** axe moderate sur toutes les pages : `landmark-no-duplicate-contentinfo` (`.footer` du site + `kyw-footer`), `region` (`.etat`, barre d'état hors landmark) ; accueil et carte : `heading-order` (`#panneau-soir` > « Les entrées »). Connus des gabarits, non bloquants ; `.etat` peut passer en `role="status"` ou dans le `header`.
- **F3-5** `/reservation/` : le sélecteur « Service » propose Soir avant Midi (ordre inversé par rapport aux horaires) ; remettre Midi en premier.
- **F3-6** Premier écran 1440x900 : seuls les onglets MIDI / SOIR apparaissent, la carte commence sous la barre basse (`d-01-hero`). Remonter l'ardoise de 80 à 100 px (réduire le mot géant) pour que la première ligne de la carte soit visible.

## Faux positifs écartés
- QA « 404 : color-contrast serious, 2 nœuds » : la capture 404 du QA est la réponse brute de `serve.mjs` (page d'index KYW). Le vrai `dist/.../404.html` : h1 « Effacé », lang fr, noindex, 0 erreur, 0 axe serious/critical, 0 débordement, aucune cible < 24 px.
- QA `skipLinkFirst: false` : le premier arrêt est bien « Aller au contenu ».
- QA « pas de robots.txt / sitemap » : présents dans `dist/…/portfolio/` (`robots.txt`, `sitemap-index.xml`).
- Tabs : `panneau-midi` est `hidden` quand SOIR est actif ; ce n'est pas du texte caché au sens reduced-motion (QA : 0 texte masqué).

## Ce qui est bien (à ne pas casser)
1. Exactitude de la carte : 18 plats et prix identiques à `donnees.json`, horaires, adresse, téléphone, URL Resto.be et Facebook corrects ; lundi et dimanche fermés réels ; aucune donnée inventée non marquée (suggestions « illustratives », Facebook non consulté assumé).
2. Technique : 0 erreur console, 0 requête en échec, 0 débordement à 390 et 1440 px, LCP mobile 1,04 s, CLS 0, clavier sans piège, JSON-LD complet, alt des 12 photos conformes aux `sujet` du dossier.
3. Mobile pensé : barre basse Réserver / Appeler / Itinéraire, onglets collants, 404 « Effacé » dans le ton de l'ardoise.
