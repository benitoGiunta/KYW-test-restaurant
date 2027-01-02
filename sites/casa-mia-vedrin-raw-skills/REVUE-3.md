# Revue raw-skills · Casa Mia (Vedrin) · passe 3
Verdict : A_CORRIGER (F0 : 0 · F1 : 0 · F2 : 2 · F3 : 6)

Lecture en une ligne de l'idée du site : la voûte carrelée du four (arches vert, blanc, rouge) sert de fenêtre sur la salle, le feu et les plats d'une pizzeria de village, avec la carte complète au centre.

Scores /10
- Design : 7. Le héros ne recouvre plus le texte et le tube de 820 px a disparu ; entre 1280 et 1408 px la pizza est coupée par le bas de l'écran.
- Usabilité : 7,5. Ancres à 12-14 px sous les barres aux 4 largeurs, recherche juste ; champ invisible quand on y revient au clavier.
- Créativité : 7. Voûte et carreaux viennent de la salle, tenus sur les 5 pages.
- Contenu : 8,5. 150 plats et prix confrontés à `donnees.json` : 0 écart ; fourchettes justes.
- Technique : 8,5. 0 erreur console, 0 violation axe et 0 débordement de page (5 pages à 1440/1024/820/390/320), 21 liens internes sans 404, CLS 0, LCP mobile 1,04 s (QA).

## Corrections annoncées par REVISION-2
| id | état | mesure |
|----|------|--------|
| 1 pizza sur le texte | OK, effet de bord (finding 2) | adresse, bouton, lien : 0 % masqué à 769, 780, 820, 900, 1024, 1180, 1280×720/800, 1366×768, 1408, 1409, 1440, 1536, 1920 |
| 2 fourchette antipasti | OK | « 7 plats, de 16 à 24 € » |
| 3 recherche sous l'en-tête | **PARTIEL** (finding 1) | bas de barre 148 px (1440, 820) et 102 px (390, 320), mais l'exception « sauf pendant la saisie » ne s'applique jamais |
| 4 arche extérieure | OK | 820×1180 : 459 × 618 px |
| 5 adresse en double | OK | un seul `<address>` dans `main`, dans l'arche, 0 débordement à 320 |
| 6 phrase La maison | OK | deux phrases |

F3 11 de la passe 2 (bouton sous le pli) réglé : bas du bouton à 658 px à 1366×768 et 632 px à 1280×720.

## Findings

### F2 mineur
1. **Carte : le champ de recherche reste caché sous l'en-tête même quand il a le focus ou contient une requête.** `src/styles/site.css:161-162` : `.index:has(.index__filtre:not([hidden]))` (spécificité 0,3,0) l'emporte sur `.index:has(input:focus)` et `.index:has(input:not(:placeholder-shown))` (0,2,1). Carte défilée, Maj+Tab depuis la première puce : `activeElement` = champ, `top`/`bottom` = 13/55 px sous un en-tête à 68 px (390 : 5/47 sous 58) ; on tape à l'aveugle (WCAG 2.4.11), et une requête active n'est plus visible. La saisie depuis le champ visible en haut de carte reste correcte. Attendu : écrire l'exception `.index:has(.index__filtre:not([hidden])):has(input:focus), .index:has(.index__filtre:not([hidden])):has(input:not(:placeholder-shown)) { top: var(--colle); }`, puis ajouter la hauteur du champ à `--ancre` quand une requête est active (sinon les titres visés par les puces passeront sous la barre).
2. **Accueil 1280-1408 px : la pizza tombe sous le pli et le héros dépasse l'écran.** `site.css:238-241` (rangée 3 sous les actions). Part de la photo du four visible au chargement : 1366×768 : 23 % (un bout de carreaux et de flamme, aucune pizza), 1408×800 : 29 %, 1280×800 : 42 % ; bas du héros à 1007 px pour 768 px de haut. La pizzeria ne montre plus de pizza sur les portables les plus courants. Attendu : à partir de 64rem, placer le four à côté des actions ou devant la salle (photo sur photo, jamais sur le texte), ou le dimensionner en `svh` pour que le héros tienne dans l'écran.

### F3 finition
3. Accueil 860-900×700 : « Voir la carte » mord de 23 à 7 px sur la bande de carreaux de l'arche extérieure.
4. Tablette portrait (769-820 px) : 240 à 380 px de fond vide entre « Voir la carte » et les arches ; à 768×1024 (gabarit mobile) le bouton d'appel du héros est sous le pli (bas 1059 px).
5. `404.html` : canonique vers `/raw-skills/404/`, qui n'existe pas.
6. `og.png` composée avec une serif de repli, pas DM Serif.
7. Tableau des heures : « — » pour un midi sans service (écrire « pas de service »).
8. Photo du four petite dans son aplat (233 px, source 350 px) : demander un original au client.

## À confirmer avec le client
Réservation par téléphone, four à bois, décor actuel de la salle (tables noires ou nappes à carreaux), orthographe « Margharita ».

## Ce qui est bien
1. La carte : complète, lisible, ancres et recherche (« boeuf », « pates », « margherita ») fiables.
2. La voûte et les carreaux : identité propre, sans gabarit générique.
3. En-tête mobile à une ligne au défilement, téléphone toujours à portée ; mention, logo KYW et noindex sur les 5 pages.

## Méthode et limites
Planches de `QA-revue3.md` (accueil, carte, 404 brute), `dist/` plus récent que les sources, puis 4 scripts Playwright sur un serveur propre (port 4793, arrêté) : héros à 17 tailles, axe et débordement sur 5 pages × 5 largeurs, carte au clavier et à la saisie, Venir et La maison. Liens externes non ouverts.
