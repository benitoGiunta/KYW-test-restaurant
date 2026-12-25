# Revue awwwards · Derenne & Associés · passe 1

Verdict : PUBLIABLE (0 F0, 0 F1, 4 F2, 8 F3)

Lecture en une ligne de l'idée du site (avant lecture de DESIGN.md) : un fil vermillon relie des noeuds, du titre « Accidents, responsabilité, assurances » à la faute, au lien et au dommage, puis aux matières.

## Scores /10

- Design : 8. Typographie et fil tenus d'un bout à l'autre, sans cliché du métier (planches accueil et 404).
- Usabilité : 7. Téléphone et adresse au premier écran à toutes les largeurs mesurées ; la page Le cabinet fait 12 371 px à 390 px sans accès direct aux personnes.
- Créativité : 7. Le lien causal sert le métier ; le rideau et les coudes sont propres, les pages intérieures sont plus sages.
- Contenu : 8. Phrases du cabinet, aucun fait inventé ; des libellés de matières se répètent.
- Technique : 9. 0 erreur console, 0 lien ou ressource morte sur 380, axe 0 violation, CLS 0, LCP mobile 0,9 à 1,0 s (QA).

## Contrôles faits

- Contrôle métier : aucune ALERTE. Lignes « § 9 » jugées conformes : diplômes (« spécialisation »), titre de spécialiste de Me Lefèvre et Me Cataldo (confirmé à l'annuaire AVOCATS.BE le 24/12, « Spécialisation : Responsabilité, assurances, circulation routière »), « expert » (frais d'expert, expertises), « succès » (frais récupérables), « à partir de 1998 » (date). Montants sur la seule page Honoraires, avec leurs conditions.
- Couples avocat / matière : chaque libellé de `qui` (site.ts) figure dans la fiche de la personne ; listes de Potelle et Vanhooland identiques à l'annuaire ; Tooth et Beine sans matière, comme à l'annuaire. Sens inverse : voir F2-3.
- Tarifs : 140, 120 à 160, 150 à 250, 60 €/h HTVA, 10 €/page, 10 à 15 %, TVA 21 % identiques à la page source ; le pourcentage des sommes récupérées est publié seulement comme complément.
- Mentions (§ 7) : SRL, adresse, BCE et TVA, BCE Tooth et Vanhooland, 7 avocats avec barreau, `tel:`, `mailto:`, Ordres, code (200), protection des données. RC non publiée.
- Aide juridique : « Accepte l'aide juridique » vérifié à l'annuaire pour les six personnes citées.
- Portraits : appariement nom / photo identique à la page Équipe d'origine.
- Formulaire : sans JS, bouton désactivé et aucune requête ; avec JS, `mailto:` encodé (« Zoé & fils » correct) ; mise en garde présente.
- Navigation : clic d'ancre puis retour et avant à 390 et 1440, position restaurée ; lien d'évitement, menu et Échap corrects.
- Maj+Tab et Tab sur 6 pages à 390, 900, 1440 : un seul écart (F3-2). Pied KYW 17 px, noindex sur 7 pages. Mouvement réduit : rien de caché (accueil, matières, cabinet).
- Premier écran à 320, 360, 390, 844x390, 900, 1024, 1100, 1280, 1366 : conforme, aucun débordement.

## Findings

### F0 et F1

Aucun.

### F2

1. **F2-1 · Matières, libellé égal au titre de section** (`src/pages/matieres.astro`, `src/data/site.ts:146-166`). Sous « Réparation du dommage » on lit « Me Lydie Potelle / Réparation du dommage / Me Macha Vanhooland / Réparation du dommage » ; même chose sous Assurances et Circulation routière (planche `derenne-associes-item`, m-04). Correction : n'afficher le libellé que s'il diffère du nom de la matière ; données inchangées.
2. **F2-2 · Le cabinet au téléphone** (`src/pages/cabinet.astro:15`, `src/styles/site.css:143-145`). 12 371 px à 390 px, sept portraits en pleine largeur d'environ 470 px de haut, aucune liste d'accès (planche m-cabinet). Correction : borner le portrait sous 64rem (environ 14 à 16rem) ou ajouter sous le titre des ancres vers les sept noms.
3. **F2-3 · Matières des fiches absentes de l'index.** « Droit de la famille » et « Droit social » (Me Lefèvre), « Droit de la jeunesse » (Me Vanhooland) n'apparaissent que sur Le cabinet, pas sur Matières (déontologie § 9 v3, sens inverse). Ce n'est pas un fait faux. Correction : une ligne en fin de page Matières avec ces trois libellés et la personne, liée à sa fiche, sans texte descriptif ajouté.
4. **F2-4 · Statut de Michel Derenne** (`src/data/site.ts:33-34`, à vérifier). Recherche « Derenne » à l'annuaire AVOCATS.BE le 24/12 : aucune fiche Michel Derenne en première page ; absent aussi des administrateurs BCE. Le site le présente « Avocat associé » et les Mentions « avocat », comme la page Équipe actuelle : conforme au § 3, mais le cabinet doit confirmer (avocat, honoraire ou retiré) avant toute mise en ligne réelle. Retouche possible : « au Barreau » en minuscule après le point médian (`Au Barreau de Namur depuis 1974`).

### F3

1. **Ancre vers une fiche 48 px trop haut.** Depuis un portrait de l'accueil ou un nom de Matières, le haut de la fiche arrive à 72 px pour un en-tête de 120 px (390) et à 28 px pour 76 px (1440) ; à 390, le portrait passe 8 px sous l'en-tête. Cause : `data-reveal="up"` (y 48) sur l'`article` porteur de l'`id` au moment de `jumpTo` (`cabinet.astro:15`). Correction : révéler les enfants, pas l'article ancré.
2. **Maj+Tab, champ « objet » de Rendez-vous** : haut à 104 px sous un en-tête de 120 (390) et 109 (900), environ 16 px masqués ; conforme 2.4.11 AA. Correction : `scroll-margin-top: 1rem` sur le textarea, puis remesurer.
3. **Fiche Potelle** : « Responsabilité, assurances, circulation routière » en fin d'une liste qui contient déjà ces trois matières (liste exacte de l'annuaire). La placer en tête, comme sur les fiches des associés, sans rien retirer.
4. **Méta description Honoraires** : « taux horaire publié » est une tournure de travail ; écrire « taux horaire ».
5. **Typographie** : aucune espace insécable sur le site (27 espaces simples avant « : » et dans « » ; montants « 140 € »). Ajouter U+00A0.
6. **Menu mobile** : le numéro n'a ni soulignement ni graisse, il ne se lit pas comme un lien (`Base.astro:79`, classe `seul` sans `lien`).
7. **Le lien causal** (accueil) : section plein écran sans sortie ; ajouter un lien vers `matieres/#responsabilite`.
8. **Voix et formule** : « Nous pratiquons… le cabinet travaille… » mêle deux voix (accueil) ; « La société a été cofondée en juin 1991 » sans cofondateur dans la phrase (Le cabinet) : la rattacher à Michel Derenne, comme la source.

## Ce qui est bien (à ne pas casser)

- Les libellés de matières par personne et la mise en garde du formulaire.
- L'en-tête avec adresse et téléphone à toutes les largeurs, et le retour arrière qui restaure la position.
- La page Honoraires : barème complet avec ses conditions, pourcentage en complément seulement.
