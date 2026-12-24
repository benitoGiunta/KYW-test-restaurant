# Revue awwwards · Cabinet d'avocats Humblet · passe 1 (24/12/2026)

Verdict : BLOQUANT (un seul F0, correction d'une phrase)

Idée lue sans DESIGN.md : « la quatrième chaise » ; les trois personnes du cabinet sont assises sur des chaises blanches, la quatrième est celle du visiteur.

Mesures : QA-revue1.md et ses planches, plus un script ciblé sur 7 pages (dont la vraie `404.html`) à 1440, 390 et 360 px : 0 erreur console, 0 requête en échec, 26 liens internes et leurs ancres sans lien mort, pas de défilement horizontal, noindex + mention + logo KYW partout, un seul h1 par page. Menu mobile (piège de focus, Échap, navigation), navigation entre pages, mouvement réduit et sans JS : contenu visible. Grep déontologie : « prime de réussite » (mots du cabinet, précisée comme complément), « expert » (débours d'expert), « 21 % » (TVA, tarifs publiés), « % » des URL : légitimes. La violation de contraste du QA sur la 404 vient de la réponse brute de `serve.mjs`, pas de `404.html`.

## Scores /10
- Design : 7. Typographie et noir et blanc tenus, mais la chaise de signature est cassée sur bureau et la photo d'accueil ne s'aligne sur aucune colonne.
- Usabilité : 8. Téléphone au premier écran à 390 px, rendez-vous, agendas et horaires clairs, formulaire avec mise en garde.
- Créativité : 7. L'idée des chaises tient (accueil, survol qui isole une personne, 404, appel final) ; les pages honoraires et mentions sont ordinaires.
- Contenu : 7. Fidèle au dossier, sauf la phrase sur les matières de B. Humblet.
- Technique : 8. CLS 0, LCP mobile 1,28 s (QA), axe propre hors un défaut de repère répété.

## Findings

### F0
- **R1** (`deontologie`, T-faux) `src/pages/cabinet.astro:21` : « Sa pratique porte aussi sur la famille, les contrats, les assurances, les biens, les sociétés, le droit fiscal et le droit pénal. » La source (`site-actuel/textes/equipe_benedicte-humblet.txt`) dit que, formée dans un cabinet pluraliste et un cabinet fiscaliste, elle « a abordé de nombreuses matières », dont le droit public, le droit fiscal ou encore le droit pénal. Le site transforme un parcours passé en pratique actuelle, et annonce un droit fiscal absent des listes de matières du cabinet (accueil, expertises) : déontologie § 1 et § 3.
  Correction : « Formée dans un cabinet pluraliste et dans un cabinet fiscaliste, elle a abordé de nombreuses matières, notamment le droit de la famille, des contrats, des assurances, des biens et des sociétés. » Ne pas présenter « droit fiscal » comme une matière pratiquée.

### F1
- **R2** La chaise au trait, signature du site, reste **incomplète** avec l'animation active dès qu'elle est agrandie : à 1440 px le montant gauche du dossier et une partie de l'assise manquent (accueil, matières, cabinet, `404.html`), 6 s après l'affichage. Elle est entière à 390 px et en mouvement réduit. Preuve : captures d'élément (`stroke-dasharray: 1px, 1.1px`, `vector-effect: non-scaling-stroke`), planche 1440 et QA `home/planche.png` (d-07). Cause : `src/styles/site.css:115` (`non-scaling-stroke`) combiné au tracé `pathLength="1"` (l. 154).
  Correction : retirer `vector-effect: non-scaling-stroke` (et fixer `stroke-width` en unités du viewBox), ou retirer le dasharray à la fin du tracé. Vérifier aussi la chaise du rideau de transition et du menu.

### F2
- **R3** axe `landmark-no-duplicate-contentinfo` sur les 7 pages aux 3 largeurs : `footer.pied` et le pied KYW sont deux repères `contentinfo`. Correction : `.pied` en `div` (dans `src/layouts/Base.astro`), sans toucher au paquet KYW.
- **R4** `src/pages/index.astro:36` : alt « Bénédicte Humblet, assis… » et « Noémie Mura, assis… ». Correction : accord « assise » pour les deux.
- **R5** `src/pages/rendez-vous.astro:21` : les boutons « Agenda de Bois-de-Villers » et « Plan » sont collés à l'adresse (0 px d'écart, 390 et 1440 px), à la différence du bloc Saint-Servais. Correction : marge haute sur `.actions` dans les blocs de lieu.

### F3
- **R6** Accueil 1440 px : photo d'équipe d'environ 1000 px centrée (marges d'environ 220 px), alignée ni sur le titre ni sur la colonne de texte. L'aligner sur la grille ou l'élargir, sans pousser les noms hors du premier écran.
- **R7** Logo : « avocats » en or fin quasi illisible sur fond clair (hauts de page 390 px). Utiliser une variante plus contrastée du tracé, sans redessiner le logo.
- **R8** Cibles sous les 44 px de la déontologie § 8 (conformes au 24 px AA) : téléphone du pied 101x30, numéro dans le chapeau des matières 119x26, lien « X » de 32 px de large.
- **R9** Matières : huit liens identiques « Prendre rendez-vous à ce sujet » qui ouvrent tous la même page sans sujet, et placés avant la liste des sous-matières à 390 px. Les placer après la liste et nommer la matière (au moins pour les lecteurs d'écran).
- **R10** Mentions : « Cette maquette n'enregistre rien » ; écrire « Ce site n'enregistre rien » (seule la mention du pied parle de maquette).
- **R11** Accueil 390 px : la troisième personne et « Votre place » ne se découvrent que par un défilement horizontal, avec pour seul indice la deuxième carte coupée. Envisager un repère de défilement.

## Ce qui est bien (à ne pas casser)
1. La photo des trois chaises en ouverture, « Prenez place. », et le survol qui assombrit les deux autres personnes.
2. Honoraires publiés en entier (taux, trois méthodes, barème, TVA, mise au point sur la prime de réussite).
3. Rendez-vous complet et vrai : deux adresses, deux agendas, horaires du secrétariat, parking, formulaire `mailto:` avec mise en garde.
