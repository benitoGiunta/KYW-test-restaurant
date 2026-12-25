# Revue awwwards · Helius Avocats · passe 1

Verdict : BLOQUANT (1 F0, 1 F1, 5 F2, 6 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : « Helius = soleil » ; titres et images portent une ombre, et les six matières sont posées sur l'arc d'une journée.

Scores /10 :
- design 7 : hiérarchie typographique nette et palette tenue ; l'astre du cadran au repos est décalé de son anneau (`cadran-1440.png`).
- usabilité 8 : téléphone et adresse au premier écran aux 13 tailles mesurées sur 7 routes ; cible téléphone de 32 px sur mobile.
- créativité 7 : l'ombre portée est cohérente du hero au pied ; hors titres et cadran, les pages intérieures sont des listes sobres.
- contenu 8 : textes rattachés au site du cabinet, couples avocat ↔ matière justes ; Mentions rédigées comme une note.
- technique 9 : axe 0 violation (7 pages x 1440, 390, 320), 0 erreur console, 180 liens internes sans mort, 0 débordement.

## Contrôles faits

- Contrôle métier : aucune ligne ALERTE. Grep § 9 : « expert » seulement dans « expertise » et « frais d'expert » ; les « % » viennent de l'URL OpenStreetMap. Rien à retenir.
- Couples avocat ↔ matière : 6 matières dans les deux sens contre `donnees.json` et `textes/notre-cabinet.txt` (accueil, page Matières, fiches, méta) : aucun écart. Aucun « préférentiel » affiché.
- Honoraires : les quatre blocs sont identiques à la FAQ ; aucun montant ; « résultat obtenu » reste dans la phrase de la base horaire.
- Mentions contre § 7 : structure, BCE, TVA, adresse, téléphone, e-mails, barreau, Ordres, code de déontologie, protection des données présents ; aucun stockage navigateur à décrire.
- Maj+Tab (6 routes x 390, 900, 1440) : aucun focus entièrement masqué. Ancres par clic réel depuis une autre page puis retour arrière (390 et 1440) : cible à la hauteur de l'en-tête, position restaurée.
- Formulaire JS coupé : bouton désactivé, URL inchangée, `noscript` présent. Mouvement réduit : aucun contenu caché. Menu mobile : focus piégé, Échap rend le focus.
- Pied KYW : 17 px mesurés ; mention, logo et noindex présents.

## Findings

### F0

**F0-1 · deontologie · Mentions : note de travail et provenance visibles** (`src/pages/mentions.astro:22`, `mentions-390.png`)
Le paragraphe publie « La politique de vie privée du cabinet (version du 01/07/2024) indique : « La présente Politique est établie par Gilles Vandermeeren […] « le responsable du traitement ». » ». C'est une provenance affichée (déontologie § 1 v2) : le site ne parle pas à la voix du cabinet, renvoie à « la présente Politique » qui n'est pas sur la page, et date de 2024 un numéro BCE d'une SRL créée en mars 2026. La ponctuation finale est doublée (« ». » »).
Correction : garder les mots exacts utiles (§ 7 v3), sans citation ni date : « Le responsable du traitement est Gilles Vandermeeren, dont les bureaux sont établis rue Henri Lemaître 86 à 5000 Namur et inscrit à la BCE sous le n° BE1035.286.146. » L'écart de date reste dans `a_verifier` (déjà noté).

### F1

**F1-1 · accessibilité · Téléphone de l'en-tête mobile : cible de 32 px** (`src/styles/site.css:80`)
`.tete__tel { min-height: 32px }` sous 60rem ; hauteur mesurée 32 px à 320 et 390 sur les 7 pages. C'est le parcours prioritaire « appeler » et la règle demande 44 px (§ 8).
Correction : `min-height: 44px`, ajuster `--header-h` (`tokens.css:62`), puis revérifier le premier écran à 320x568 et 844x390.

### F2

**F2-1 · contenu · Méta description du cabinet fausse** (`src/pages/cabinet.astro:7`)
« leurs matières et leur parcours au sein de Helius Avocats » : aucun parcours n'est publié pour Gilles Vandermeeren, et celui d'Eve Ramaekers (enseignement, recherche) précède le cabinet.
Correction : « … avocats au Barreau de Namur-Dinant : leurs matières chez Helius Avocats. »

**F2-2 · français · Accord faux dans le texte Environnement** (`src/data/site.ts:101`)
« Branche du droit qui régit […]. Il vise à prévenir […]. Il recouvre […] » : « Il » n'a pas d'antécédent masculin (coquille du site source).
Correction : « Le droit de l'environnement est la branche du droit qui régit […]. Il vise… »

**F2-3 · design · L'astre du Cadran ne se pose sur aucun anneau au repos** (`src/motion/ombre.ts:9` `A0 = 0.2`, `cadran-1120.png`, `cadran-1440.png`)
Après 8 s de repos, le disque jaune chevauche à moitié l'anneau de « Droit immobilier » : on lit une sélection ou un défaut de calage. La dérive de repos le décale aussi après un survol.
Correction : faire finir le repos sur un centre de colonne (`(i + 0,5) / 6`), ou n'afficher l'astre qu'au survol et au focus.

**F2-4 · contenu, à vérifier avec le cabinet · « nos relations »** (`src/data/site.ts:114`, bloc « Consultance »)
« Nous mettons en œuvre nos compétences, notre expérience et nos relations » (mot pour mot du site). « Relations » n'est pas un élément objectif et vérifiable (§ 2) et peut se lire comme une influence auprès des administrations.
Correction : « nos compétences et notre expérience », et noter la phrase source en `a_verifier`.

**F2-5 · responsive · Paysage bas : le premier écran ne dit que « Helius »** (`src/styles/site.css:99`, `fold-home-844.png`)
À 844x390, le h1 finit à 470 px ; à 640x400, à 407 px : « Avocats à Namur, droit administratif et droit immobilier » est sous le pli.
Correction : `font-size: min(calc((100vw - 2 * var(--gutter)) / 3.1), 30svh)` sur `.hero__mot` sous 60rem.

### F3

- **F3-1** Devise coupée devant le trait d'union (« Engagement - Innovation / - Intégrité ») au pied de chaque page à 320 et 390 : espace insécable avant chaque « - » (`site.ts:25`).
- **F3-2** Coquilles reprises : « en terme de » → « en termes de » (`rendez-vous.astro:43`) ; « copies, etc) » → « etc.) » (`site.ts:123`) ; « autorisations domaine public » → « du domaine public » (`site.ts:108`) ; « motivation rapport d'attribution » → « motivation du rapport » (`site.ts:90`).
- **F3-3** La bio de Gilles Vandermeeren commence par « Il intervient » (la phrase précédente a été retirée) : écrire son nom (`site.ts:64`).
- **F3-4** h1 « Mentions » au lieu de « Mentions légales » ; h1 de la 404 « À l'ombre » sans dire que la page est introuvable (seule la ligne suivante le dit).
- **F3-5** Portraits de l'accueil plus hauts que la fenêtre à 1440x900 (lien de 879 px pour 812 utiles) : au Maj+Tab le haut passe sous l'en-tête (pas entièrement, WCAG respecté). Borner la hauteur (`site.css:145`).
- **F3-6** La photo de la page Rendez-vous montre une pile de dossiers ; aucun texte ni nom lisible (vérifié sur le fichier source). La signaler en `a_verifier` pour accord du cabinet (§ 1 v3, secret professionnel).

## Ce qui est bien

1. Attributions avocat ↔ matière écrites avec les mots de chaque fiche : ne pas harmoniser les libellés.
2. Ancres après navigation, retour arrière, Maj+Tab et formulaire sans JS fonctionnent : ne pas toucher à `engine/` sans remesurer.
3. Premier écran (nom, téléphone, adresse) tenu sur toutes les routes, et la photo de la porte entrouverte avec son ombre donne une ouverture propre à ce cabinet.
