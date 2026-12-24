# Revue legacy · Yvon Brion · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 1 · F2 : 8 · F3 : 8)

Idée du site, lue avant DESIGN.md : un registre sobre et gris où les dix matières tiennent dans un tableau, avec le téléphone toujours à portée.

## Scores /10

- Design : 6. Hiérarchie nette et registre lisible, mais aplats gris partout et pages de matière aux deux tiers vides à 1440 px.
- Usabilité : 7. Téléphone au premier écran, menu et formulaire fonctionnels, mais un même libellé « Écrire au cabinet » mène à deux destinations.
- Créativité : 5. Le registre des matières est la seule signature, le reste est une suite de bandes titre et texte.
- Contenu : 6. Aucun fait inventé, mais les mêmes paragraphes reviennent d'une page à l'autre.
- Technique : 8. 0 erreur console, 0 requête en échec, 0 lien interne mort, 0 débordement de 320 à 1440 px ; polices chargées chez un tiers, SEO incomplet.

## Contrôles faits

- Build : exit 0, 10 pages (QA-revue1.md) ; aucun fichier de `src/` plus récent que `dist/`.
- Grep déontologie § 9 : deux occurrences (`3%`, `63%` dans l'URL encodée de l'itinéraire), aucune vraie. Aucun avis, chiffre, promesse, comparaison, « spécialiste », tarif ni cas client.
- Formulaire : mise en garde exacte au-dessus du bouton, erreurs par champ, aucun envoi (« Rien n'a été envoyé », puis lien `mailto:`).
- Mentions : BCE, TVA, barreau, Ordre et protection des données présents.
- `noindex`, mention maquette et logo KYW sur les 10 pages. Focus visible au clavier (2 px), lien d'évitement au premier Tab, menu fermé par Échap.
- 10 pages × 5 largeurs (320, 390, 768, 1024, 1440) par script ciblé, les captures QA ne couvrant que 3 pages.

## Findings

### F1

- **F1-1 · Répétitions entre pages** (`src/pages/le-cabinet.astro`, `matieres.astro`, `droit-de-la-famille.astro`, `droit-du-divorce.astro`, `index.astro`).
  Preuve, texte extrait de `dist/` :
  - « Votre avocat » reprend mot pour mot de l'accueil « Au fil des années… », « C'est en 1971… » et « Le cabinet ne dispose d'aucune limite géographique… ». Seuls la protection juridique et la fiche diplôme, barreau et langue sont nouveaux.
  - « Compétences » recopie en entier les deux paragraphes famille et divorce. Les pages `droit-de-la-famille` et `droit-du-divorce` n'apportent donc rien de plus.
  - « La conduite de votre dossier » est identique sur 4 pages (accueil, Votre avocat, famille, divorce).

  Correction, sans rien inventer : retirer les deux paragraphes de « Compétences » (les liens du registre suffisent) ; raccourcir sur l'accueil la biographie et la limite géographique ; garder « La conduite de votre dossier » sur deux pages au plus.

### F2

- **F2-1 · Même libellé, deux destinations.** « Écrire au cabinet » ouvre la page formulaire dans le héros (`src/pages/index.astro:14`) et un `mailto:` dans le bloc rendez-vous (`src/components/Joindre.astro:12`), à côté de « Ouvrir le formulaire ». Correction : « Envoyer un e-mail » pour le `mailto:`, et un seul libellé pour le formulaire.
- **F2-2 · Polices chez Google** (`src/layouts/Base.astro:17-19`). Chaque visiteur d'un cabinet d'avocat contacte `fonts.googleapis.com` et `fonts.gstatic.com`, et la page Mentions n'en dit rien (RGPD). Correction : héberger les woff2 (Hanken Grotesk, Newsreader, IBM Plex Mono) dans `public/` avec `preload`. Cela traite aussi les WARN ttf de l'audit.
- **F2-3 · Lien vers le code de déontologie** (`src/pages/mentions.astro:20`, `deontologie.astro:29`). `https://avocats.be` mène à l'accueil, pas au code (déontologie § 7). Correction : lien direct vers la page officielle du code, URL à vérifier avant de la poser.
- **F2-4 · Terme français de France.** « Juges aux affaires familiales » (page famille et « Compétences ») n'existe pas en droit belge ; le texte vient du site du cabinet. Correction : « les juges de la famille » (déontologie § 1, textes exacts en droit belge).
- **F2-5 · Deux repères `contentinfo`.** axe `landmark-no-duplicate-contentinfo` sur les 10 pages, à toutes les largeurs (`.pied` et pied KYW). Correction : faire de `.pied` un `<div>`, sans toucher au paquet KYW.
- **F2-6 · Pages famille et divorce vides à 1440 px.** Un bandeau gris ne porte que le `h1`, puis un paragraphe de quatre à cinq lignes occupe une colonne étroite, le reste étant vide (capture ciblée de la page famille ; le waive 77 de `page.css` explique la minceur, pas la composition). Correction : placer le paragraphe dans la tête de page et enchaîner sur la conduite du dossier, sans ajouter de contenu.
- **F2-7 · Champs qui semblent désactivés** (`src/styles/page.css:170`). Les champs prennent le gris moyen `oklch(0.84 …)` sur un fond gris clair `oklch(0.935 …)` (capture de `/contact/` à 1440). Correction : fond de champ clair (environ `oklch(0.98 …)`), bordure conservée.
- **F2-8 · SEO et partage.** Aucune balise `og:*`, aucun JSON-LD, aucun `canonical` sur l'accueil. Correction : titre, description et image Open Graph (photo de Namur) ; `LegalService` avec nom, adresse BCE, téléphone et e-mail, sans horaires ni coordonnées géographiques.

### F3

- **F3-1** · Le registre répète « Également traitée » sept fois sous « Place dans la pratique ». Grouper les lignes sous deux intertitres allégerait le tableau.
- **F3-2** · Libellés à 14 px : « Prédilection » (mobile), adresse d'en-tête, en-tête de tableau, « (obligatoire) », numéro d'entreprise. Le public visé justifie 15 à 16 px.
- **F3-3** · Le menu mobile ouvert recouvre le nom et le téléphone et ne propose pas d'appeler. Ajouter le numéro dans le panneau.
- **F3-4** · « Plan d'accès » ne montre aucun plan. Renommer « Accès », ou dessiner un schéma sans les anciennes coordonnées.
- **F3-5** · Texte client à polir : « diplôme de Docteur » (minuscule), « Tribunal de la Famille et de la jeunesse » (casse incohérente), « obtint » puis « intègre » (temps mêlés), « ne dispose d'aucune limite géographique » (tournure lourde).
- **F3-6** · « La correspondance […] entre l'avocat et son client […] ne peut être produite en justice » (`deontologie.astro`) : texte du cabinet, mais trop général puisqu'il ne dit pas que le client peut disposer de ses courriers. À vérifier, ou limiter à la correspondance entre avocats.
- **F3-7** · sloplint, règle 58 : 118 mots sur un écran de l'accueil (à partir de y = 2200, 1440 px). La correction F1-1 le règle probablement.
- **F3-8** · Avant toute mise en ligne réelle : adresse à confirmer par le cabinet (le site actuel donne rue des Quatre Maisons, la maquette suit la BCE) et licence de la photo de Namur inconnue (`photos/index.json`). Aucune mention visible à ajouter.

## Ce qui est bien

1. Le registre des dix matières : clair, fidèle à la liste du cabinet, lisible à 390 px sans défilement horizontal.
2. La discipline sur les faits : widget parisien, lorem ipsum, « spécialiste » et ancienne adresse écartés.
3. Le téléphone au premier écran mobile et desktop, avec un formulaire honnête qui ne prétend pas avoir envoyé.
