# Revue awwwards · Rive Avocats · passe 1

Verdict : **BLOQUANT** (1 F0, 3 F1, 5 F2, 4 F3)

Lecture en une ligne (avant DESIGN.md) : un cabinet « entre deux rives » : la ligne d'eau sépare la situation du visiteur de la réponse, trois arches forment un pont pour le premier contact.

Contrôles : 7 pages à 1440 et 390 px : axe 0 violation, 0 erreur console, 0 débordement, 19 liens internes et 0 mort, noindex et pied KYW présents, grep déontologique du § 9 sans occurrence. Menu mobile (ouverture, Échap), lien d'évitement et mouvement réduit conformes. QA : CLS 0, LCP mobile 2,16 s. La violation de contraste notée par le QA vient de la 404 racine, pas de ce site.

## Scores /10
- Design : 7. Palette du logo, Gambetta en grand, filets sobres ; la vague est cassée à droite sur toutes les pages.
- Usabilité : 7. Adresse et deux numéros dès le premier écran à 390 px ; la troisième arche reste tronquée quand la section est centrée.
- Créativité : 7. Concept rive, eau et pont propre à ce cabinet ; les autres sections sont des listes à deux colonnes.
- Contenu : 6,5. Faits fidèles au site du cabinet, mais une identification de personnes non prouvée et des blocs répétés.
- Technique : 7. Vitals et axe bons ; deux défauts d'animation visibles.

## Findings

### F0
- **F0-1 · deontologie / T-invente** · `src/pages/index.astro:21` (et `public/og.jpg` montre la même photo) : `alt="Maîtres Juliette Richir et Violaine Velle, côte à côte"`. `photos/index.json` dit pour `03-duo-richir-velle.jpg` : `personne: null`, « non légendées par le site », « ne pas légender ». La ressemblance ne vaut pas preuve. Correction : alt neutre, par exemple « Deux femmes debout devant un fond clair ».

### F1
- **F1-1 · vague (signature) coupée** · `src/styles/site.css:33-34`, écrasé par `src/styles/engine.css:23` (`svg { max-width: 100% }`). Le SVG de `.eau` mesure 1440 px au lieu de 2880 ; la dérive de `rive.ts` le décale de 38 à 165 px à 1440 (environ 40 px à 390) et laisse une marche rectangulaire à droite. Preuve : planches `home`, `matieres`, et mesure (rect gauche -159, droite 1281). Correction : `.eau svg { max-width: none; }`, puis revérifier 390, 1440 et 1920 px.
- **F1-2 · arches inachevées** · `src/motion/rive.ts:59` (`start: 'top 85%', end: 'bottom 55%'`). Section entièrement visible et centrée, la 3e arche reste rognée (`inset` 39 % à 1440×900, 45 % à 1280×720, 29 % à 1920×1080) : dôme absent, tablier arrêté à 80 %. Accueil et Rendez-vous. Preuve : capture à 1440×900 au défilement. Correction : terminer le scrub au plus tard quand le bas des arches entre dans l'écran (par exemple `end: 'bottom 92%'`, `start: 'top 95%'`).
- **F1-3 · crédit photo non prouvé** · `src/data/site.ts:11`, `src/layouts/Base.astro:88` : « Photos : Rive Avocats » sur l'accueil et Rendez-vous, qui montrent la vue aérienne de Namur. Le dossier la dit d'auteur inconnu, « jamais attribuée au cabinet », droits à vérifier. Correction : retirer le crédit, ou le limiter aux portraits (page Cabinet).

### F2
- **F2-1 · portrait Gribomont** · `src/pages/cabinet.astro:36` : « Portrait de Hélène Gribomont » (écrire « d'Hélène »). Le dossier signale deux visages différents pour ce nom, identité à confirmer : afficher les initiales « HG » comme pour les autres.
- **F2-2 · liens officiels vers la racine** · `src/pages/mentions.astro:16` : « avocats.be » au lieu du code de déontologie (déontologie § 7). `src/pages/honoraires.astro:15` : à pointer vers https://avocats.be/aide-juridique (§ 6).
- **F2-3 · cibles sous 44 px** (§ 8) : liens de matières de l'accueil à 390 px (34 px), e-mails de Cabinet et Mentions (39 à 42 px), « Mentions légales et confidentialité » du talon (41 px). Correction : `min-height: 44px` avec `inline-flex`.
- **F2-4 · coordonnées en 14 px** · `src/styles/tokens.css:20` (`--t-s: .875rem`) : numéros dans les boutons d'appel (`site.css:28`), e-mails des boutons « Écrire », libellés de fiche. Public en stress ou âgé : passer ces informations à 17 px au moins.
- **F2-5 · répétitions** : les trois engagements et la phrase « né de la volonté de deux avocates » sont mot pour mot sur l'accueil et sur Cabinet ; la liste « Votre situation » de l'accueil est identique à la page Matières. Correction : sur l'accueil, réduire à la phrase et au lien « Rencontrer l'équipe », ou ne garder les engagements que sur Cabinet.

### F3
- **F3-1** `src/pages/index.astro:15` : « à Namur, Rue Patenier 52 » : « rue » en minuscule dans la phrase (`data/site.ts:4` fournit la majuscule).
- **F3-2** `src/pages/index.astro:44` : « Deux avocates, l'humain au centre » alors que l'équipe en compte davantage ; préciser « Né de deux avocates » ou titrer « L'humain au centre ».
- **F3-3** `src/pages/matieres.astro:9` : « Sur l'autre rive, la matière et les avocates » est obscur (surtout à 390 px, sans « autre rive » visible) ; écrire « Pour chaque situation, la matière et les avocates qui la pratiquent ».
- **F3-4** mise en page : à 390 px, le h1 « Matières » touche son chapeau ; sur Honoraires à 1440, « Prendre rendez-vous » flotte seul en haut à droite ; sur Rendez-vous à 390, les boutons de Me Velle passent à la ligne et pas ceux de Me Richir.

## Ce qui est bien (à garder)
1. Premier écran mobile : matières, adresse, deux boutons d'appel nommés, puis la photo.
2. Honoraires, premier rendez-vous et aide juridique repris fidèlement, sans montant ni promesse ; mise en garde de confidentialité présente, aucun formulaire.
3. Menu mobile et mouvement réduit propres : contenu entièrement visible, numéros d'appel dans le menu.

## Hypothèses
- La photo duo est traitée comme non identifiée, conformément à `photos/index.json`.
- Composition de l'équipe (Signore, Biernaux, Gilloteaux, absence de Velle sur la page Richir) : désaccord interne au site du cabinet, à confirmer par le client ; non compté comme finding.
