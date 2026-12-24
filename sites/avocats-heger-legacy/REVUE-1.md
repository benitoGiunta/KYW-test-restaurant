# Revue legacy · Heger Association · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 2 · F2 : 5 · F3 : 6)
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un index sobre, tout en texte, qui fait entrer par les six matières et par les situations écrites à la première personne par le cabinet.

## Scores /10
- Design : 6. Hiérarchie nette, filets et portraits tenus ; pages matières et cabinet très nues, peu d'identité hors du logo (`d1.png`, `d2.png`).
- Usabilité : 8. Téléphone au premier écran, menu (ouverture, Échap, navigation), formulaire avec erreurs et mise en garde vérifiés ; 39 liens internes, 0 mort.
- Créativité : 4. Le registre des situations est la seule idée propre ; le reste est une mise en page de document.
- Contenu : 6. Faits conformes au dossier, aucune invention relevée ; casse fautive visible et passage « protection juridique » qui perd son sens.
- Technique : 7. 14 pages à 390 et 1440 : 0 violation axe, 0 erreur console, 0 débordement (aussi à 320 et 900), LCP mobile 848 ms, CLS 0,009 ; métadonnées de partage et JSON-LD absents.

Preuves : `QA-revue1.md` (3 pages) et ses planches, complétés par un passage Playwright sur les 14 pages (`.logs/heger-check.log`, `.logs/heger-inter.log`). Build non relancé (`dist/` postérieur à `src/`). Grep du § 9 de la déontologie : occurrences restantes légitimes (« expertise » = expertise médicale ou judiciaire, « 5 ans » = conservation des données, « 4% » = encodage d'URL).

## Findings

### F1 (majeur)

**F1-1 · Listes de sous-matières avec majuscule après chaque virgule.**
`src/pages/index.astro:21`, `src/pages/matieres/[slug].astro:9-10`.
Preuve : « Infractions de roulage, Accidents de la circulation, Indemnisation des victimes, Assurance protection juridique. » (chapô des six pages matières, registre du héros d'accueil, meta description ; `home/planche.png` m-01).
Attendu : minuscule après la première entrée (les sigles RC restent), ou une liste sans virgules ; corriger aussi la description (celle de 174 caractères signalée par l'audit passe sous 160).

**F1-2 · Honoraires, assurance protection juridique : le sens s'est inversé à la réécriture.**
`src/pages/honoraires.astro:51`.
Preuve : « Elle n'est pas obligatoire. Si vous introduisez une procédure ou devez vous défendre, des frais restent à supporter : … ». Le lecteur comprend que des frais restent à sa charge malgré l'assurance. L'original (`site-actuel/textes/honoraires.txt`) dit l'inverse : sans récupération intégrale possible même en cas de gain, l'assurance peut épargner ces frais.
Attendu : dire que la procédure entraîne des frais qui ne sont pas récupérés intégralement, même en cas de gain, et qu'une assurance protection juridique peut les prendre en charge selon les conditions de la police. Ne pas reprendre « rien à débourser ».

### F2 (mineur)

**F2-1 · Affirmation fiscale inexacte reprise telle quelle.** `src/pages/honoraires.astro:13` : « Pour les personnes morales, la TVA de 21 % sur les honoraires peut être déduite ». Toutes les personnes morales ne sont pas assujetties avec droit à déduction (ASBL, pouvoirs publics). Attendu : « les entreprises assujetties à la TVA peuvent en principe la déduire », ou retirer la phrase.

**F2-2 · Politique de vie privée « complète » renvoyant à une page périmée.** `src/pages/mentions.astro` (lien défini dans `src/data/site.ts:20`). Le dossier note que la page du cabinet cite l'ancienne adresse et l'ancienne forme (SPRL) ; le site maquette la présente comme la politique complète, et elle disparaîtra avec l'ancien site. Attendu : retirer « complète » et préciser que c'est la politique de l'ancien site, ou ajouter sur la page Mentions les droits de la personne concernée et la réclamation à l'Autorité de protection des données.

**F2-3 · Pages matières maigres, sous-pages de l'ancien site écartées sans le dire.** Les six pages se réduisent à une liste répétée (chapô), des citations et des noms (`d2.png` : pénal). Les sous-pages des pôles (`site-actuel/textes/` : détention préventive, successions, divorces, litiges locatifs, etc.) ne sont ni reprises ni déclarées `dropped` dans `RAPPORT.md`, alors que la variante legacy garde contenu et routes. Attendu : reprendre par sous-matière une phrase factuelle tirée de ces textes et vérifiée en droit (sans « expertise » ni promesse), ou à défaut inscrire la ligne `dropped` au rapport.

**F2-4 · Portraits inégaux.** `src/styles/page.css:80` (`.portrait--petit { max-width: 172px }`). À 1440, Me van Helleputte a une vignette d'environ 55 px sur la planche contre 86 px pour ses confrères (`d1.png`, avocats) : hiérarchie involontaire entre avocats. À 390 et 320, l'image de 172 px est agrandie à 200 px. Attendu : même cadre pour tous, plafonné à 172 px.

**F2-5 · Métadonnées absentes.** `src/layouts/Base.astro:17`. Pas d'Open Graph ni d'image de partage, pas de canonical, pas de JSON-LD `LegalService` (0 bloc `ld+json`) ; le favicon est le logo entier (716 × 143), illisible à 16 px. Attendu : OG + image, JSON-LD avec la seule adresse et le téléphone publiés, favicon carré tiré du monogramme.

### F3 (finition)

- **F3-1** `src/pages/avocats.astro:12` et `src/components/Equipe.astro:10` : alt « Portrait de Emmanuelle van Helleputte » ; élision « d'Emmanuelle ».
- **F3-2** Parcours, diplômes (`.discret`) et aides de champ à 15 px alors que la déontologie § 8 demande un corps d'au moins 17 px ; ce sont des informations de fond sur les avocats.
- **F3-3** « Avocat collaborateur » sous quatre femmes, à côté de « Collaboratrice du cabinet depuis… » sur les mêmes fiches. Choisir « Avocate collaboratrice » ou garder partout les mots du cabinet.
- **F3-4** `src/pages/matieres/[slug].astro:21` : à 1440, le titre « En parler » colle à la dernière ligne « Avocats concernés » (`d2.png`, immobilier).
- **F3-5** Jargon et filler : « Le mandat se matérialise dans une convention d'honoraires » (préférer « Les honoraires sont fixés dans une convention ») ; « Outils et organisation » (cabinet) n'apporte rien au justiciable ; « ce formulaire n'est pas encore relié » après envoi.
- **F3-6** Héros d'accueil : « Appeler le cabinet » puis le numéro en lien juste dessous, en plus du numéro d'en-tête (trois fois le même appel, `home/planche.png` d-01).

Hors périmètre du site : le contraste 4,36:1 de la « 404 » de `QA-revue1.md` concerne la 404 racine de `dist/`, pas `avocats-heger/legacy/404.html` (contrôlée : 0 violation).

## Ce qui est bien
1. Déontologie propre : ni chiffre d'expérience, ni « excellence », ni avis, ni promesse ; les situations affichées viennent des textes du cabinet ; mise en garde de confidentialité au-dessus du bouton ; Mentions avec BCE et barreaux.
2. Parcours de contact solide : téléphone et adresse au premier écran mobile, bouton « Appeler » persistant, menu et formulaire fonctionnels (erreurs en français, `mailto:` prérempli, matière présélectionnée depuis la page matière).
3. Accessibilité et légèreté : 0 violation axe sur les 14 pages, lien d'évitement au premier Tab, aucun débordement de 320 à 1440, page Honoraires complète et lisible sur mobile.
