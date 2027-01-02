# Revue raw-skills · Le Zorba (Jambes) · passe 1

Verdict : **BLOQUANT**

Lecture en une ligne de l'idée du site (avant de lire DESIGN.md) : la façade aux néons bleus devient le site, avec des titres larges « allumés », des fenêtres et des frises en marches, sur fond nuit, crème et brique.

Périmètre vu : QA-revue1 (accueil, carte, 404 brute), puis captures ciblées des cinq pages (accueil, carte, infos, maison, `404.html`) à 1440 et 390 px, plus largeurs 360 à 1920, filtres, mouvement réduit et sans JS. Build exit 0, 0 erreur console, 0 violation axe sur les cinq pages aux deux largeurs (l'axe `color-contrast` de QA sur la « 404 » vient de la réponse brute du serveur), 20 liens sans lien interne mort, mention, logo et `noindex` présents, 82 plats et prix conformes à `donnees.json` (seules différences : format « 30 à 59 € » et orthographe « Tzatziki »).

## Scores /10
- Design : **7**. L'identité néon tirée de la façade tient sur les cinq pages ; certains recadrages ratent leur sujet et la vitrophanie d'une agence voisine reste dans le hero.
- Usabilité : **4**. Le filtre de la carte ne filtre pas et, au téléphone, sept familles sur neuf semblent vides.
- Créativité : **7**. Frise en marches, « fenêtres » et 404 « fenêtre éteinte » sont propres à ce lieu.
- Contenu : **6**. Carte complète et juste, mais trois phrases d'histoire non prouvées et un accord fautif répété.
- Technique : **6**. CLS 0, LCP mobile 1,0 s, 571 Ko ; défaut de spécificité CSS sur le filtre et images OG périmées.

## Findings

### F0 bloquant

**R1. Le filtre de la carte n'enlève aucun plat dans une famille qui a un résultat.**
- Où : `src/pages/carte.astro:176` (`.lignes li { display: grid }`, style scopé) l'emporte sur `src/styles/mouvement.css:127` (`.lignes li[hidden] { display: none }`).
- Preuve : saisie « moussaka », le statut dit « 2 plats trouvés » et la page montre les 15 plats (Mezze, Calamars, Scampis…). À 1440 et 390 px : 80 `li[hidden]`, dont 20 affichés en `display: grid`. « Végétarien seulement » annonce 8 plats et laisse donc la viande et le poisson des mêmes familles à l'écran, ce qui trompe un végétarien.
- Correction : dans le style scopé, `.lignes li[hidden] { display: none; }` ; vérifier ensuite que le nombre de lignes visibles égale le nombre annoncé.

### F1 majeur

**R2. Au téléphone, la carte semble vide à partir des « Plats ».**
- Où : `src/pages/carte.astro:108` (seules deux familles ouvertes) et `:169-170` (marqueur de `summary` supprimé, aucun remplaçant).
- Preuve : à 390 px, Plats, Juniors, Grillades, Suppléments, Desserts, Thés et Boissons ne montrent qu'un titre et « 15 choix » (`::before` et `::after` à `none`). Rien n'indique qu'on peut toucher. Les grillades au feu de bois, cœur de la maison, sont donc masquées.
- Correction : ajouter un signe d'ouverture visible (chevron ou « + », qui change à l'ouverture) ou un libellé « Voir les 15 plats ».

**R3. Au téléphone, plus aucun moyen d'appeler visible en milieu de page sur l'accueil et « Venir ».**
- Où : `src/styles/global.css:83-84` (`visibility: hidden` permanent sur `.entete__appel`).
- Preuve : à 390 px, lien `tel:` visible en haut, **aucun** à 35 % de défilement, puis de nouveau en bas. Carte et Maison gardent « Réserver » en permanence.
- Correction : ne masquer le bouton que tant que le CTA du hero est à l'écran (IntersectionObserver), ou le laisser toujours visible.

**R4. Publicité d'une agence voisine lisible dans le hero.**
- Où : `src/pages/index.astro:24, 84, 93` et `public/og/accueil.jpg`.
- Preuve : « le 7 juillet 2014 ouverture de votre agence IL&C Titres-Services » se lit à droite de la façade, à 1440, 1200 et 390 px, et dans l'image de partage. `photos/index.json` demandait de recadrer.
- Correction : recadrer le fichier source à gauche de la vitrine bleue (environ 68 % de la largeur), puis régénérer l'OG.

**R5. Histoire inventée, non marquée (T-invente).**
- Où : `src/pages/maison.astro:10-12`.
- Preuve : « 1972 : La maison ouvre sous l'enseigne du Zorba » (le dossier dit « maison existante depuis 1972 », rien sur l'enseigne d'alors) ; « 1982 : … reprennent la salle et les fourneaux » (le site client dit seulement qu'ils accueillent depuis 1982) ; « les brochettes à la grecque toujours en tête de carte » (aucune ancienneté prouvée).
- Correction : s'en tenir aux faits, par exemple « La maison existe depuis 1972 », « Depuis 1982, la famille Sopa Ekrem & Fils vous accueille », « Les brochettes à la grecque sont la spécialité de la maison ».

**R6. Accord fautif et article manquant, sur deux pages.**
- Où : `src/pages/index.astro:75`, `src/pages/maison.astro:11` et `:22`.
- Preuve : « Famille Sopa Ekrem & Fils vous accueillent depuis 1982 », « … accueillent les clients du Zorba », « … reprennent la salle ».
- Correction : « La famille Sopa Ekrem & Fils vous accueille depuis 1982. »

### F2 mineur

**R7. Les recadrages poussent le sujet au bord.** Accueil, « Ce qu'on commande » (portrait 484 × 605) : surtout salade, tomate et pain, scampis coupés en bas à droite, à côté d'une liste qui ne contient aucun scampi. Carte, vignettes « Scampis » et « Poisson » (290 × 318) : scampis et rougets coupés par le bord, saucière au centre. Correction : régler `object-position` vers le bas à droite, et sur l'accueil préférer la photo de grillades ou de mezze.

**R8. Images de partage périmées.** `public/og/carte.jpg` montre le paragraphe écrit par-dessus la photo (illisible) ; `public/og/infos.jpg` montre « Le Zorba » en minuscules Syncopate sur le plan. La page actuelle à 1200 px n'a plus ces défauts. Correction : régénérer les quatre OG après toutes les corrections.

**R9. « boeuf » ne trouve rien.** `src/pages/carte.astro:116` : la normalisation NFD ne décompose pas « œ ». « bœuf » donne 7 plats, « boeuf » 0. Correction : ajouter `.replace(/œ/g, 'oe')` au terme et au texte.

**R10. Le plan dessiné invente des rues.** `src/pages/infos.astro:21-28` : deux transversales et un emplacement que rien ne prouve, présentés comme « Plan stylisé ». Correction : ne garder que l'avenue et le repère, ou remplacer le dessin par l'adresse et le lien OpenStreetMap.

**R11. « Ce qu'on commande au Zorba »** (`src/pages/index.astro:39`) affirme une popularité non prouvée pour Mezze, Moussaka et Youvetsi. Correction : « À la carte » ou « Les classiques de la maison ».

**R12. En-tête mobile haut.** 100 px à 390 px, plus environ 65 px de barre de familles sur la carte, soit près d'un cinquième de l'écran ; le texte transparaît derrière l'en-tête pendant le défilement. Correction : une seule rangée, ou en-tête replié au défilement, et fond opaque.

### F3 finition

- **R13.** Typographie : apostrophes droites (7 sur l'accueil, 18 sur la carte) alors que `maison.astro` utilise « ’ » ; espaces ordinaires avant « : », et sur la carte à 1440 px une ligne commence par « : pâtes grecques ».
- **R14.** Infos pratiques absentes : moyens de paiement et « une table = une addition », table de 6 personnes au maximum le soir (flyer 2023, à marquer « à confirmer »).
- **R15.** Lien « Le Zorba, accueil » haut de 16 px (15 px au mobile), sous les 24 px. Meta description de l'accueil : 173 caractères.
- **R16.** 1 px de débordement horizontal sur l'accueil à 768, 1024 et 1920 px (`.scene__photo`, arrondi de sous-pixel).
- **R17.** Maison : le titre et le paragraphe mordent de 25 à 42 px sur la photo de salle et paraissent collés ; les trois « fenêtres » sont aux trois quarts vides au bureau.

## Ce qui est bien (à ne pas casser)
1. L'identité néon, frise et fenêtres, reprise de la façade et du flyer, y compris la 404.
2. La carte en texte complet : 82 lignes justes, familles avec compte, index, accompagnements expliqués.
3. La réservation assumée par téléphone, sans faux formulaire, avec le numéro en grand sur « Venir » ; contenu entièrement visible sans JS et en mouvement réduit.

## Hypothèses
- Le plafond de 6 personnes le soir vient d'un flyer de 2023 : signalé en F3 seulement.
- La « 404 » et l'absence de sitemap signalées par QA sont des faux positifs (`404.html` propre et `sitemap-0.xml` présents dans `dist/`).
