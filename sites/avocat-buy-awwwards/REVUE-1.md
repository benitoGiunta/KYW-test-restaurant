# Revue awwwards · Julien Buy, avocat fiscaliste · passe 1

Verdict : BLOQUANT (1 F0, simple à corriger ; 4 F1, 7 F2, 3 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : le cabinet fiscal se lit comme un registre, une règle jaune surligne la ligne en cours.

Base : `QA-revue1.md` et ses planches (accueil, matières), plus des captures ciblées des 7 pages (1440 et 390 px ; contrôles aussi à 320 et 768 px, sans JS, mouvement réduit, ancres). Texte des 7 pages du `dist/` confronté à `donnees.json`, `dossier.md` et `site-actuel/textes/`. Pas de rebuild : `dist/` tel que capturé.

## Scores /10
- Design : 7. Palette sapin et jaune sans cliché, registres cohérents, photos réelles ; au premier écran l'accueil n'est qu'un nom et une photo, le registre n'apparaît qu'après défilement.
- Usabilité : 6. Téléphone et rendez-vous immédiats, aucune cible sous 44 px à 390 ; mais les trois entrées « Trouver votre matière » n'arrivent pas à leur matière.
- Créativité : 6. La règle de lecture et le volet surligneur tiennent l'idée, discrètement.
- Contenu : 7. Faits exacts, aucune invention trouvée ; redites entre pages et citation coupée sans le signaler.
- Technique : 8. 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 0,9 s, ~280 Ko ; rognage à 320 px, ancres, repère `contentinfo` en double.

## Findings

### F0
**F0-1 · deontologie · tarif présenté isolé** (§ 2.7 : un tarif est repris « avec les services qu'il couvre et la façon dont les frais sont facturés »)
- `src/pages/index.astro:40` et `src/pages/rendez-vous.astro` (§ « La première réunion ») : « Elle coûte 125 € HTVA » sans un mot sur les frais et débours ni sur la TVA de 21 %.
- `src/pages/honoraires.astro:10-13` : « 125 € HTVA » en corps géant, plus gros que le h1, seul dans sa section (captures `d-honoraires`, `m-honoraires`) : effet de prix d'appel.
- Correction : à côté de chaque mention, « TVA de 21 % en sus. Les frais et débours sont comptés séparément. » (fait général publié par le cabinet). Sur Honoraires, supprimer le bloc géant (le registre donne déjà le montant) ou le ramener au corps du texte, avec ces deux phrases.

### F1
**F1-1 · Ancres depuis l'accueil cassées** (`src/engine/index.ts:99`, `resetScroll()` dans `enter()`). Clic sur « Droit fiscal », « Entreprises… » ou « Autres matières » : l'URL prend `#difficulte` mais la page reste en haut (mesure à 1440 et 390 : `scrollY=0`, cible à 1241 px et 1522 px, stable après 5 s). En chargement direct, l'ancre fonctionne. Correction : ne pas remonter quand `location.hash` existe (ou défiler vers la cible après `initPage()`), puis vérifier les trois ancres par clic.

**F1-2 · Adresse absente du premier écran mobile** (§ 8). Accueil 390 × 844 : le téléphone est dans l'en-tête, la première adresse est à y = 3101 px (2869 px à 360). Correction : sous les boutons du hero, « Rue Henri Lemaître 53, 5000 Namur (Salzinnes) ».

**F1-3 · h1 rogné à 320 px** sur `/cabinet/` : « personnellement » dépasse (bord du texte à 331 px pour 320, largeur de page 331 ; capture `x-cab320`). Échec du reflow WCAG 1.4.10. Correction : corps minimal du h1 plus petit sous 22 rem (ou `hyphens: auto`) ; revérifier à 320.

**F1-4 · Liens invisibles** (`src/styles/engine.css:27`, `text-decoration: none`, couleur héritée). « Voir sur la carte (OpenStreetMap) » (rendez-vous), « Code de déontologie de l'avocat, sur avocats.be » et l'e-mail (mentions) sont identiques au texte voisin : ni soulignement, ni fond, ni couleur (styles calculés ; captures `d-mentions`, `d-rendez-vous`). Correction : souligner les liens dans `main p a, dd a, .ligne div a`.

### F2
**F2-1 · Citation modifiée entre guillemets** (`src/pages/index.astro:33`). La source dit « bureau d'avocats spécialisés … votre dossier avec toute l'efficacité requise et dans les meilleurs délais » ; les coupes (justifiées) ne sont pas signalées. Correction : retirer les « » et la signature de citation, ou marquer « […] ».

**F2-2 · Texte sous 17 px** (§ 8) : descriptions du registre de l'accueil, détail « Impôts sur les revenus… », « Y compris le bail commercial. » en 14 px gris (`src/styles/site.css:17`, `.meta`) ; signature de la citation et liens du talon 14 px ; boutons 16 px ; navigation mobile 15 px (`site.css:33`). Correction : `.meta` et navigation au moins à 16 px, descriptions de matières à 17 px.

**F2-3 · Redites.** Le même paragraphe sur l'accueil et le cabinet ; « Je suis actif principalement… » sur cabinet et matières ; sur `/cabinet/`, le chapeau « Avocat au barreau de Namur, associé du cabinet Walter… » est répété à la phrase suivante ; « Master en gestion fiscale (ULB, Solvay) » figure dans la liste et dans la chronologie 2016 (`src/data/site.ts:29` et `:33`). Correction : une seule occurrence par page, retirer le master de la liste, chapeau différent ou supprimé.

**F2-4 · Deux `contentinfo` de premier niveau** (axe `landmark-no-duplicate-contentinfo`, 7 pages ; le QA ne l'avait pas). `src/layouts/Base.astro:65` `<footer class="talon">` + pied KYW. Correction : `.talon` en `<section>` ou `<aside>` ; sur l'accueil, `blockquote > footer` en `<p>` ou `figcaption`.

**F2-5 · Photo avec une personne non identifiée sous « La première réunion »** (`src/pages/index.astro:45`) : la juxtaposition la fait lire comme une cliente en consultation, ce que le dossier demande d'éviter (alt neutre, correct). Correction : mettre ici la photo au téléphone, ou déplacer la photo d'entretien hors de ce bloc.

**F2-6 · Mentions : « Cette maquette n'envoie… »** (`src/pages/mentions.astro:22`) : seconde étiquette maquette visible dans le corps (§ 1 : seule la mention du pied). Correction : « Ce site n'envoie et n'enregistre aucune donnée : … ».

**F2-7 · Le concept n'est pas au premier écran** (captures `d-01-hero`, `m-01-hero`) : seul un soulignement jaune sous « Avocat fiscaliste à Namur ». Correction : faire entrer la première ligne surlignée du registre dans le premier écran bureau (hero moins haut).

### F3
- F3-1 · `/rendez-vous/` à 1440 : en haut de page, la règle surligne « Appeler le GSM » et non « Appeler » (capture `d-rendez-vous`). Faire partir la règle de la première ligne.
- F3-2 · `src/pages/mentions.astro:16` : le lien du code de déontologie mène à la racine d'avocats.be ; pointer la page du code si son URL est vérifiée.
- F3-3 · `src/pages/honoraires.astro:11` : un `h2` en 14 px sert d'étiquette au montant ; disparaît avec F0-1.

## Contrôles conformes
- Grep § 9 : seules occurrences « % » dans les URL encodées de `/rendez-vous/` (faux positifs). Pas d'avis, résultat, comparaison, « spécialiste », agenda, aide juridique ni cas client.
- Coordonnées, horaires, e-mail, BCE, TVA, taux 2025, formation, parcours, publications, matières : conformes au dossier. DLU omise volontairement (RAPPORT), non comptée.
- Formulaire `mailto:` étiqueté avec la mise en garde exacte ; mention et logo KYW, `noindex`, `lang="fr"`, un seul h1 sur les 7 pages ; alts fidèles ; JSON-LD `LegalService` sans donnée inventée.
- Aucun débordement à 390, 768 et 1440 ; contenu visible en mouvement réduit et sans JS.
- La violation de contraste du QA sur « 404 » ne se reproduit pas sur `/avocat-buy/awwwards/404.html` (ce n'était pas la page du site).

## Ce qui est bien (à ne pas casser)
1. Le registre surligné au jaune : matières, honoraires et publications se lisent d'un coup d'œil, à 390 px comme à 1440.
2. Uniquement des photos réelles du cabinet et ses propres mots : rien de générique, aucun cliché du métier.
3. Parcours appeler / écrire court : numéro en tête, deux boutons, talon à deux adresses sur chaque page.
