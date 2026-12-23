# Revue legacy · SVS Avocats · passe 1

Verdict : **BLOQUANT** (1 F0, correction d'une ligne ; aucun contenu inventé, aucun bug fonctionnel)
Findings : F0 = 1 · F1 = 0 · F2 = 5 · F3 = 3

Idée du site, lue sur les captures : un accueil de cabinet (nom, numéro, adresse, trois avocats) sous le trait carmin du logo, puis matières, équipe, honoraires et contact sur une seule page.

## Scores /10
- Design : 6. Hiérarchie nette et marque conservée, mais composition très dépouillée, logo illisible dans sa partie basse et grand trait qui ne dit pas grand-chose (`home/d-01-hero.png`).
- Usabilité : 8. Numéro présent à chaque largeur dans la barre, ancres et menu fonctionnels, aussi sans script ; l'adresse passe sous le pli sur les petits téléphones (R6).
- Créativité : 4. Un seul geste propre au cabinet (le trait du logo) ; le reste est une suite de listes et de colonnes (`home/planche.png`).
- Contenu : 6,5. Faits tous rattachés au dossier et revérifiés à l'annuaire ; deux liens imprécis et deux tournures maladroites.
- Technique : 9. 0 erreur console, 0 lien interne mort, 0 débordement de 320 à 1920 px, 0 violation axe (QA : accueil, mentions ; contrôle propre : 3 pages à 320/390/1440), CLS 0, LCP mobile 688 ms.

## Findings

### F0
**R1 · deontologie · le lien vers le code de déontologie mène à l'accueil d'AVOCATS.BE** · `src/pages/mentions.astro:20`
- Preuve : « Règles professionnelles sur avocats.be » a pour `href="https://avocats.be/"`. La déontologie § 7 exige un lien vers le code de déontologie ; par le § 9, tout manquement aux § 1 à 7 est un F0.
- Correction : `href="https://avocats.be/deontologie"` (HTTP 200 le 23/12/2026, titre « Déontologie | AVOCATS.BE »).

### F1
Aucun.

### F2
**R2 · le lien « Aide juridique sur avocats.be » mène à l'accueil** · `src/pages/index.astro:82`
- Preuve : `href="https://avocats.be/"`, alors que le libellé promet la page sur l'aide juridique.
- Correction : `https://avocats.be/aide-juridique` (HTTP 200 le 23/12/2026).

**R3 · phrase bancale sur la deuxième ligne** · `src/pages/index.astro:80`
- Preuve : « Un avocat désigné par le Bureau d'aide juridique (BAJ) de Namur, gratuitement ou partiellement gratuitement selon vos revenus. » La gratuité se rapporte ici à la désignation.
- Correction : « Un avocat désigné par le Bureau d'aide juridique (BAJ) de Namur. Son intervention est gratuite ou partiellement gratuite selon vos revenus. »

**R4 · le chapeau des matières parle de la fabrication du site** · `src/pages/index.astro:33`
- Preuve : « Les matières déclarées par les avocats du cabinet à l'annuaire AVOCATS.BE, avec une explication générale de chacune. » Un visiteur attend ce que fait le cabinet, pas la méthode de collecte (`home/d-02-scroll.png`).
- Correction : « Les matières pratiquées par les avocats du cabinet. Les explications sont des informations générales. » La source reste dans `dossier.md`.

**R5 · logo : « AVOCATS » illisible** · `src/styles/page.css:28` et `:138`
- Preuve : `logo-svs.png` (141 × 99) affiché à 88 × 62 au bureau, 80 px sous 60rem et 64 px sous 22.5rem ; le mot « AVOCATS » fait quelques pixels de haut, gris pâle (`home/d-01-hero.png`, `m-01-hero.png`).
- Correction : afficher le logo plus grand, à sa taille native au plus (par exemple 110 px au bureau, 96 px sur mobile), en ajustant la hauteur de barre dont dépendent `.hero` et `.nav__menu` (73 et 79 px). Ne pas redessiner la marque.

**R6 · le grand trait repousse l'adresse sous le pli et se lit comme une courbe de résultats** · `src/pages/index.astro:17`, `src/styles/page.css:139`
- Preuve : sous 60rem, le trait occupe 81 à 107 px entre les boutons et l'adresse. Bas de l'adresse mesuré à 675 px pour un écran 320 × 568, 660 pour 360 × 640, 677 pour 375 × 667 (visible à 390 × 844). La déontologie § 8 demande l'adresse dès le premier écran mobile. Au bureau, isolé du logo, il ressemble à un graphique en hausse sur un tiers de l'écran (`home/d-01-hero.png`).
- Correction : sous 60rem, placer le trait après l'adresse ou le réduire à environ 40 px de haut ; au bureau, réduire sa hauteur pour qu'il reste un rappel du logo.

### F3
**R7** · `src/pages/index.astro:51` : « Les trois avocats travaillent en français. » fait un chapeau de section creux. Correction : supprimer, ou le dire dans chaque fiche.
**R8** · `src/pages/index.astro:100` : le compte tiers (IBAN) figure dans « Prendre contact » ; il n'aide pas à contacter le cabinet et est déjà dans les mentions. Correction : le retirer de l'accueil.
**R9** · `src/pages/mentions.astro` (données personnelles) : « Le responsable du traitement est le cabinet. » Correction : nommer « SVS AVOCATS, société civile d'avocats » ; l'Autorité de protection des données peut recevoir un lien.

## Points à confirmer par le cabinet (pas des findings)
- « Avocate » pour Aurélie Caruso et Manon Willems : déduit du prénom.
- Aide juridique : le site du cabinet n'en parle pas ; la mention vient des fiches de l'annuaire AVOCATS.BE des trois avocats (« Accepte l'aide juridique », revérifié le 23/12/2026). Jugé conforme au § 1 (source officielle) ; le § 6 lu strictement demande l'accord du cabinet.
- Fiche de Me Willems sans matière : conforme à l'annuaire, ne rien ajouter.
- Pied KYW (paquet partagé, hors périmètre) : texte à 12 px et lien de 24 px de haut.

## Vérifications faites
- Faits (noms, barreau, matières, spécialisation de Me Versailles, adresse, téléphone, fax, e-mail, BCE, compte tiers) : conformes à `dossier.md`, au site actuel et à l'annuaire.
- Grep § 9 : seules occurrences « spécialiste » (Me Versailles, prouvé) et `%20` d'une URL. Aucun tarif, avis, chiffre ou promesse ; aucun formulaire.
- Mention maquette, logo KYW, `noindex`, `lang`, un seul `h1`, JSON-LD `LegalService` : présents.
- Mouvement réduit : trait sans animation. Sans script : menu ouvrable.
- sloplint (`src` + URL servies, genre editorial) : 0 FAIL, 14 REFLEX (surtout le blanc pur de la marque), 0 WARN.
- Build non relancé (OK dans `QA-revue1.md`).

## Ce qui est bien (à ne pas casser)
1. Contact immédiat : numéro dans la barre fixe à toutes les largeurs, bouton « Appeler » au premier écran.
2. Sobriété factuelle : aucune section inventée, spécialisation réservée à Me Versailles, mise en garde de confidentialité sous le contact.
3. Accessibilité : corps d'au moins 17 px hors pied KYW, cibles de 44 px, contrastes propres, `:target` visible sur les fiches depuis les noms et les matières.
