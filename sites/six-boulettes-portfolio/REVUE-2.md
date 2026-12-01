# Revue portfolio · 6Boulettes · passe 2
Verdict : A_CORRIGER (0 F0, 1 F1, 4 F2, 5 F3)

Lecture en une ligne de l'idée du site : une affiche de comptoir sérigraphiée (rouge, jaune, vert, noir sur crème) où le plat se compose en cinq couches empilées et où chaque ligne de carte est une étiquette de prix à ombre dure (inchangée depuis la passe 1).

Méthode : dist (13:04) postérieur à src/REVISION-1 (13:02), captures de QA-revue2 (13:12) postérieures au dist, donc réutilisées ; elles ne couvrent que 3 pages (accueil, carte, 404 brute), les 3 autres pages et la vraie `404.html` sont mesurées ici. Serveur propre sur 4817 (PID 6884, arrêté par `kill`). Scripts maison (scratchpad `sb-rev2-*.mjs`, via q.sh) : 6 pages x 7 largeurs (320 à 1920) pour débordement et console, axe-core complet (node_modules) à 1440 et 390 sur les 6 pages, molette réelle dans la pile à 6 positions, mots coupés par `Range.getClientRects`, loader sous CPU x4 + 4G lente (2 passes), liens internes par curl, texte du dist confronté au dossier.

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constaté |
|---|---|---|
| F1-1 horaires | corrigé | CONFIRMÉ : 0 enfant de `.horaires` hors fenêtre à 320/390/768/1024/1280/1440/1920 ; capture `sb-rev2-cmd1440/cmd1024.png` : jeudi entier, vendredi à la ligne suivante |
| F1-2 bento | corrigé | CONFIRMÉ pour le débordement (0 dépassement aux 7 largeurs, `sb-rev2-carte1024.png` : 3 colonnes entières, prix lisibles) ; mais voir F1-N1 (mots coupés) |
| F1-3 prix de la pile | corrigé | CONFIRMÉ : texte « 12,60 € », opacité de chaque caractère = 1,00 à 5/20/40/60/80/95 % de la pile, 1440 et 390 (molette réelle, 1,8 s par palier) ; captures `sb-rev2-pile-1440-0.6.png`, `pile-390-0.95.png` |
| F2-1 aria | corrigé | CONFIRMÉ : axe complet, plus aucun `aria-prohibited-attr` sur 6 pages x 2 largeurs |
| F2-2 contraste vert | corrigé | CONFIRMÉ : plus de `color-contrast` sur histoire et a-la-maison à 390 (#177a42) |
| F2-3 étapes | corrigé | CONFIRMÉ pour le débordement (0 à 320/768) ; mots coupés, voir F1-N1 |
| F2-4 loader | partiel | CONFIRMÉ partiel : `is-loaded` à 3 874 / 3 833 ms (mobile) et 4 284 / 4 232 ms (bureau) sous CPU x4 + 4G lente, cible 2,6 s non atteinte (voir F2-N2) |
| F2-5 contenu déduit | corrigé | CONFIRMÉ pour « Signature », procédures, « du lundi au vendredi » (0 occurrence dans les pages hors « Midi et soir, du lundi au vendredi » des horaires, conforme à `donnees.json`) ; reste F2-N4 |
| F2-6 ordre des jours | corrigé | CONFIRMÉ : ordre mobile lun, mar, mer, jeu, ven, sam, dim ; capture `sb-rev2-cmd390.png` (pastille « Aujourd'hui » sur mardi) |

Mesures globales : 0 erreur console, 0 requête en échec ou statut >= 400 (6 pages x 7 largeurs), 0 lien interne mort (curl sur tous les `href` internes), 1 h1, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives », pied KYW, 1 JSON-LD par page, title distinct par page. Aucun `.bento`, `.horaires`, `.etapes` ne dépasse la fenêtre ; les seuls éléments à plus de 2 px hors fenêtre (SVG décoratifs, photos inclinées de la galerie épinglée, bannière « COMMANDER » de 9 px à 1024) sont rognés par `overflow-x: clip`, `scrollWidth` = fenêtre, aucun contenu perdu à la lecture des captures.

## Findings

### F1 (majeur)
- **F1-N1 · Régression de la révision : des mots sont coupés en pleine lettre.** Cause : `base.css:325` `.bento__carte h3, .bento__prix, .etapes li strong { overflow-wrap: anywhere; }` (et `base.css:327` pour les `dd`). Preuves : planche `home/planche.png` (m-06, 390 px) « RÉCHAUFFE / Z » dans l'étape 3 de l'accueil ; `sb-rev2-carte1024.png` « COUSCOU / S BOWL » ; mesure `sb-rev2-d` : mots à rectangles sur deux lignes, hors traits d'union, « Végétarienne » (carte 390 et 1440), « Champignons » (carte 1440, 768), « Commandez » et « Réchauffez » (accueil et a-la-maison, 320 à 1440), « Manneken », « Couscous », « Marcassin », « Ciboulette », « Courgettes » (1024), « Gardez », « végétariennes » (a-la-maison). Correction : remplacer `anywhere` par `overflow-wrap: break-word` seulement en dernier recours et dimensionner les titres pour que le plus long mot tienne (`.bento__carte h3` et `.etapes li strong` en `clamp` plus petit, `hyphens: manual`), puis recontrôler les mots coupés à 320, 390, 768, 1024, 1280, 1440 (script `sb-rev2-d`, 0 attendu hors traits d'union).

### F2 (mineurs)
- **F2-N2 · Loader encore trop long (F2-4 non soldé).** 3,8 s mobile et 4,2 s bureau sous throttle (deux passes concordantes), alors que le prompt vise 2,6 s. Correction : démarrer la sortie du loader dès `DOMContentLoaded` + polices, ou le sauter au retour de navigation ; ne pas attendre tout le JS.
- **F2-N3 · `color-contrast` serious (axe) sur la liste « Ça s'empile » de l'accueil, 1440 et 390** : 10 à 15 nœuds `li[data-empile-item] > .num / span / small`, 1,62:1 à 1,71:1 (#579b6f sur #177a42, opacité 0,32). Ce sont les lignes « pas encore arrivées » (par conception) mais aussi toutes les lignes tant que la section n'est pas parcourue ; sur `home/d-02-scroll.png` les lignes 04 et 05 restent illisibles quand le bol est déjà presque plein. Correction : plancher d'opacité ≥ 0,6 pour les lignes en attente (≥ 4,5:1 sur vert) ou allumer la ligne dès que sa couche est posée. Non relevé en passe 1 (axe lancé après le défilement).
- **F2-N4 · Descripteurs de légumes non sourcés** : `site.ts` « Carottes jaunes — Nature », « Haricots fins — Nature », « Champignons blonds — Poêlés » (captures `carte/m-05`, `six-boulettes-item/planche.png`) ; `donnees.json` (l. 242 et suivantes) a `description: null`, le dossier ne cite que les noms. « Du moment » est devenu « Nature », donc une autre déduction. Correction : retirer les descripteurs ou les marquer « exemple ».
- **F2-N5 · `landmark-no-duplicate-contentinfo` (moderate) sur 6 pages x 2 largeurs** (F3 de la passe 1 non traité) : `Footer.astro:11` `<footer class="footer">` et `<KywFooter>` (l. 40) donnent deux `contentinfo`. Correction : passer le pied du site en `<div class="footer">` ou `<section aria-label>`, garder le composant KYW.

### F3 (finition, non traités, hors liste de révision)
- « 11h45 » dans les pages mais « 11:45 » dans le pied de page (2 occurrences sur l'accueil) : unifier.
- « 600 / g » et « 200 / g » orphelins (`pile-1440-0.6.png`, « plus de 600 / g ») : U+00A0 avant « g » et « € ».
- Sur bureau, la flèche des horaires reste en fin de ligne et l'heure de fin passe dessous (« 11h45 → / 14h00 » à 1440 et 1024, `sb-rev2-cmd1440.png`) alors que la carte est large : réduire la taille du `dd` ou passer en `white-space: nowrap` + deux lignes explicites.
- Descripteurs tautologiques ou tronqués (« Sea Bowl : boulettes en sauce » sans nommer la sauce, « Truffe au chocolat noir — Chocolat noir »).
- « Le plat 6Boulettes, le plat signature » (alt/texte accueil) : « signature » n'est pas dans le dossier, à neutraliser (« le plat du comptoir »).

## Scores /10
- Design 8 : identité intacte et plus lisible (jeudi et colonne de droite récupérés) ; retenu par les mots coupés.
- Usabilité 7 : horaires et prix complets partout, jours dans l'ordre ; loader de 4 s sous throttle.
- Créativité 8 : la pile se lit maintenant avec le bon prix du début à la fin.
- Contenu 8 : faits, prix, horaires, téléphone, e-mail concordants ; descripteurs de légumes non sourcés (F2-N4).
- Technique 7 : 0 erreur console, 0 lien mort, 0 débordement de grille, axe sans violation hors contraste de la liste atténuée et `landmark` ; loader non soldé.

## Ce qui est bien (à ne pas casser)
1. Les trois débordements de grille (horaires, bento, étapes) réglés par `minmax(0, 1fr)` : à conserver, ne corriger F1-N1 qu'en retouchant `overflow-wrap` et les tailles.
2. La pile « Ça s'empile » : prix « 12,60 € » complet à toutes les positions, version mobile sans trou de défilement.
3. Un seul `aria`-propre : plus aucun `aria-prohibited-attr`, ordre de la semaine respecté, mention et logo KYW, noindex et JSON-LD sur chaque page.

PUBLIABLE exige 0 débordement/défaut visible : non atteint (F1-N1). Non publié : pas de commit ni `pnpm index` par le relecteur.
