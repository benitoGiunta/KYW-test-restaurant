# Revue legacy · CITALEX · passe 1

Verdict : A_CORRIGER (0 F0, 2 F1, 5 F2, 7 F3)

Lecture en une ligne de l'idée du site : les deux associées face à la Meuse, puis les matières en index sur un champ bleu outremer.

Scores /10 :
- Design 6 : hiérarchie nette et vraies photos (planche 1440), mais deux photos de groupe empilées à l'accueil et identité du client perdue.
- Usabilité 7 : téléphone et adresse au premier écran à 390 et 320 px, menu et formulaire fonctionnels ; aucun lien matière vers l'avocate.
- Créativité 5 : l'index outremer tient la page ; les pages intérieures répètent un même gabarit liste + bloc rendez-vous.
- Contenu 7 : aucun fait inventé trouvé (21 pages confrontées au dossier) ; une phrase bancale sur la liquidation.
- Technique 8 : 0 erreur console, 0 lien interne mort, 0 débordement à 1440/1024/768/390/320 ; une violation axe « serious » sur toutes les pages.

## Mesures (21 pages, serveur propre port 4791, arrêté)

- Grep déontologie § 9 : 5 occurrences (« Garanties », « Expertise », « sans pouvoir garantir »), toutes légitimes.
- Mention, logo KYW et noindex sur les 21 pages ; BCE et barreau sur Mentions ; formulaire sans envoi avec mise en garde exacte.
- LCP/CLS mobile bridé (CPU x4, réseau lent) : accueil 700 ms / 0,034 ; cabinet 1712 ms / 0 ; contact 628 ms / 0.
- Formulaire vide : 4 champs signalés, focus sur le premier ; rempli : « Rien n'a été envoyé ». Menu : ouverture, Échap, sans JS.
- Sloplint `--url` (10 pages) : 4 FAIL (règle 58, mots par écran sur les pages de texte : non retenus, couper retirerait des faits), 28 REFLEX, 4 WARN. En `--url`, les waivers de `page.css` ne sont pas lus. Sur les fichiers de `dist/`, les CSS ne chargent pas : résultat sans valeur.

## Findings

### F1

- **R1 · F1 · français · `src/data/site.ts:81`** : chapô de `/matieres/liquidation-de-societes/` : « Lorsque les associés mettent fin à l'activité ou que le tribunal l'ordonne. Le cabinet assume aussi des mandats de liquidateur judiciaire. » La première phrase n'a pas de proposition principale et « aussi » ne renvoie à rien (la source dit « La liquidation de société intervient lorsque… »). Correction : « La liquidation intervient lorsque les associés décident de mettre fin à l'activité ou lorsque le tribunal l'ordonne. Le cabinet assume aussi des mandats de liquidateur judiciaire. »
- **R2 · F1 · identité · `src/layouts/Base.astro:42`, `public/favicon.svg`, `src/styles/tokens.css:17`** : le logo du cabinet (arc bleu et nom en serif, `data/avocats/citalex-avocat/photos/01-logo.png`, visible sur `site-actuel/desktop-haut.png`) est remplacé par un carré rouge et « CITALEX » en grotesque. Le rouge n'existe pas dans la marque (marine, bleu vif, blanc) et passe aussi au favicon, à l'onglet actif et au jour courant. Correction : reprendre le logo (arc + nom) dans l'en-tête et le pied, avec une version encre pour fond clair ou sur fond sombre tel quel ; favicon tiré de l'arc ; `--color-mark` en bleu du client.

### F2

- **R3 · F2 · accessibilité · `Base.astro:42`** : axe `label-content-name-mismatch` (serious) sur `.mot`, toutes les pages à 1440 et 390. Correction : retirer `aria-label`, ajouter une espace entre les deux lignes et un « , accueil » en texte masqué.
- **R4 · F2 · design · `src/pages/index.astro:22-24`, `citalex.astro:10`** : à l'accueil, la photo du muret est suivie sans marge du panorama (même ciel, mêmes personnes). Le ciel blanc et les branches font une bande qui paraît vide à 390 et 768 px (`m-01-hero`, planche), et à 1920 px les deux images se soudent. La quatrième personne du panorama est coupée au bord droit (défaut de la photo source). Correction : retirer la bande de l'accueil ; sur `/citalex/`, recadrer (haut et droite) ou choisir `14-equipe-administrative` / `11-avocates-muret`.
- **R5 · F2 · usabilité · `src/pages/matieres/[slug].astro`** : une page matière ne dit pas quelle associée la pratique et ne renvoie pas à sa fiche, alors que les matières préférentielles de l'annuaire le prouvent (famille : Me Dancot ; construction, biens, baux : Me Ledoux ; sociétés : les deux). Correction : une ligne « Matière préférentielle de Me … » liée à `/avocates/#id`, seulement quand l'annuaire la cite ; rien sinon.
- **R6 · F2 · parcours · `Base.astro:73`** : sur `/contact/` au téléphone, le bouton « Prendre rendez-vous » de la barre collante recharge la page en cours. Correction : sur cette page, ancre vers `#formulaire` avec le libellé « Écrire ».
- **R7 · F2 · exactitude · `site.ts:75`** : le chapô « Administrations provisoires » ne parle que de la personne qui ne peut plus gérer ses affaires, alors que la liste contient « Gestion de sociétés en difficulté temporaire ». Correction : ajouter « ou une société en difficulté ».

### F3

- **R8 · F3 · axe** : `landmark-no-duplicate-contentinfo` (`footer.pied` + pied KYW, toutes les pages) et `region` (`.barre`, mobile). Correction dans le site (pas dans `packages/`) : `.pied` en `div`, `.barre` en `nav aria-label`.
- **R9 · F3 · `site.ts:54`** : le rôle de Madyson Hallin est « Administrations de biens et/ou de la personne » (dossier) ; le site écrit « et de la personne ». « Au cabinet dans cette fonction depuis 2021 » : écrire « Responsable de ce service depuis 2021 ».
- **R10 · F3 · `src/pages/mentions.astro`** : le lien « code de déontologie » mène à la racine d'avocats.be ; « Vos données » ne dit pas à quoi servent les données du formulaire.
- **R11 · F3** : `public/photos/logo.webp` est inutilisé mais publié dans `dist/` (à utiliser avec R2 ou à supprimer).
- **R12 · F3 · `Base.astro:9-13`** : JSON-LD `LegalService` sans `openingHoursSpecification` alors que les horaires sont publiés.
- **R13 · F3 · `src/components/Appel.astro`** : la même photo de Me Dancot à son bureau clôt presque toutes les pages, dont `/avocates/` (Me Ledoux absente). Correction : alterner avec `ledoux-bureau`, ou `muret` sur la page des deux avocates.
- **R14 · F3 · `src/pages/contact.astro:25`** : à 390 px, l'option « Demande d'informations ou de rendez-vous » est tronquée ; « rien ne sera envoyé » n'apparaît qu'après la saisie complète. Correction : libellé plus court à l'affichage, mention visible au-dessus du bouton.

## Ce qui est bien

1. Texte sobre et fidèle : superlatifs, cas chiffrés, « 25 ans d'expérience » et pourcentage au résultat du site d'origine sont retirés ; tarifs repris poste par poste.
2. Premier écran mobile : titre, noms des associées, adresse et téléphone, puis barre « Appeler / Prendre rendez-vous » qui ne masque pas le pied KYW.
3. Tenue technique : index des matières lisible sans JS, formulaire validé et honnête, vraies photos légères avec `srcset`, aucun débordement.
