# Revue legacy · Arcis Avocats · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 4 F3)

Lecture en une ligne de l'idée du site : un registre sobre « qui pratique quoi », avec le téléphone de l'avocate concernée à côté de chaque matière.

Scores /10 :
- design 8 : les deux portraits ont désormais le même fond blanc et les deux cartes sont assorties (`relecteur/duo-1440.png`).
- usabilité 8 : le pictogramme rend l'appel visible sur les 14 liens du registre ; téléphones et adresse au premier écran à 320x568, 360, 390, 844x390, 900, 1024x700, 1100, 1280x720 et 1366x768.
- créativité 6 : le registre filtrable reste le seul geste propre au site.
- contenu 8 : couples avocat ↔ matière, 30 publications et Mentions sans écart avec le dossier.
- technique 9 : 0 violation axe (6 pages, 390 et 1440), 0 débordement, 0 erreur console, 0 texte < 16,9 px sur 9 largeurs de 320 à 1440 ; CLS 0, LCP mobile 884 à 1048 ms (QA).

## Corrections annoncées par REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 | **corrigé** | fiche Preumont : « Matières préférentielles : droit des biens, droit social, droit de la construction. », conforme à l'annuaire (`.logs/arcis-avocats-legacy-annuaire.log`) ; accueil : résumé sans « préférentielles », fidèle à `textes/accueil.txt` l. 21 ; écart noté dans `RAPPORT.md` § 5 |
| F2-1 | **corrigé** | 14 pictogrammes de 17 px pour 14 liens de 44 px de haut (390 et 1440), `relecteur/registre-1440.png` |
| F2-2 | **corrigé** | « Par téléphone ou par e-mail […] Me Devies a aussi un lien WhatsApp. » (voir F3-4) |
| F2-3 | **corrigé** | `background-color` identique (blanc pur) sur les deux portraits, `relecteur/duo-1440.png` |

## Contrôles de la passe 2

- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE. Grep § 9 sur `dist/` : 3 occurrences légitimes (titre de spécialiste prouvé par l'annuaire, ouvrage « Expertise », « finalité spécialisée » d'un master). Code de déontologie lié sur les 6 pages, liens avocats.be en 200.
- Couples avocat ↔ matière (script) : 0 écart, registre et fiches ; fonction publique et pénal social sans avocate. Publications : 30 sur 30. Aucun montant. Mentions contre § 7 : complètes.
- 20 liens et ressources internes, 0 mort (ancres comprises). Ancres par clic réel depuis une fiche à 390 px : les 4 justes. Menu : ouverture, Échap. Tab et Maj+Tab : 0 focus masqué ni sans contour. Sans JavaScript : filtre masqué, 12 matières et menu disponibles. Mouvement réduit : rien de caché. 0 animation active après 5 s.
- Pages hors crawl vues : fiche Devies (390, 1440), Mentions, confidentialité. Photos et `alt` confrontés aux sources : exacts.
- `skipLinkFirst: false` du QA : faux positif (le lien d'évitement est le premier arrêt et reste hors écran au repos).
- sloplint (`--genre editorial`, 6 URL) : 0 FAIL, 4 REFLEX (blanc pur voulu sur `--color-photo` ; vide de 184 px sous un hero), 3 WARN (nombre de sections).

## Findings (finitions, non bloquantes)

### F3-1 · responsive · filtre « Me Devies » à 390 px : alignement en dents de scie (reste de la passe 1)
- `src/styles/page.css:86` et `:160`. Mesure : après filtrage, abscisses des 7 liens = 203, 203, 16, 203, 16, 16, 203 px.
- Correction : sous le point de rupture mobile, `.registre__qui.est-autre { display: none; }`.

### F3-2 · typographie · espace sécable avant « : », « ? », « ! » dans les titres de publications (reste)
- Fiche Preumont ; 17 occurrences d'espace sécable devant une ponctuation haute ou autour de guillemets dans le texte du `dist/`.
- Correction : U+00A0 au rendu.

### F3-3 · contenu · « Nos valeurs » répète son chapô (reste)
- `src/pages/index.astro:78` : « Efficacité, Écoute et Transparence. » puis les mêmes mots en tête de liste.

### F3-4 · français · « Me Devies a aussi un lien WhatsApp. » décrit le site plutôt qu'elle ne parle au visiteur
- `src/pages/index.astro:91`, `QA-revue2` planche accueil (`d-06-scroll`).
- Correction : « Vous pouvez aussi écrire à Me Devies sur WhatsApp. »

## À vérifier avec le cabinet (hors site)

- « Barreau de Namur » (site du cabinet) contre « Namur-Dinant » (annuaire).
- Matières préférentielles de Me Preumont : site du cabinet et annuaire divergent. `data/avocats/arcis-avocats/donnees.json > matieres_preferentielles` porte encore la liste du site : à contrôler sur les autres variantes (session mère).

## Ce qui est bien

1. Premier écran : les deux numéros directs et l'adresse visibles à toutes les largeurs mesurées.
2. Registre exact, lisible sans JavaScript, avec une action d'appel désormais explicite.
3. Accessibilité et sobriété : corps à 17 px, cibles de 44 px, axe à zéro, aucun mouvement de repos.
