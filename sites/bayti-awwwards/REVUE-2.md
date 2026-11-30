# Revue awwwards · Bayti · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans nouvelle lecture de DESIGN.md) : une rue de Namur longée au défilement, du n° 6 (comptoir, jour, fond clair) au n° 15 (restaurant, soir, fond noir), le fond glissant de ton en ton sous un fil fixe.

Scores /10
- Design 7,5 : titre Histoire rétabli (capture `bayti-rev2-sh-hist1440.png`), fil désormais sur voile propre ; mais des tons intermédiaires rendent des listes presque illisibles (`bayti-rev2-c2-sheet.png`).
- Usabilité 6,5 : cibles tactiles à 0 sous 24 px, clavier sans piège (focus 2 à 3 px), contraste insuffisant au repos sur la carte.
- Créativité 8 : concept tenu, inchangé.
- Contenu 8 : 404, méta Réservation, Histoire, horaires « à confirmer », JSON-LD corrigés (grep dist) ; 0 fait faux restant constaté.
- Technique 7 : 0 erreur console, 0 requête en échec, 0 débordement (1440 et 390), 0 `aria-prohibited-attr`, LCP mobile 1,72 à 2,33 s (CDP, CPU x4), CLS 0,005 à 0,02.

Preuves : QA-revue2.md ; scripts maison via scratchpad `bayti-rev2-*` (mesure 4 pages x 2 largeurs + axe-core, arrêts de défilement à 3,5 s de repos, CDP x2, images servies). Dist (17:24) postérieur à src, QA (17:29) postérieur au dist : réutilisés. Limites : le QA n'a capturé ni Histoire ni Réservation (je les ai capturées) ; son « 404 » est la page de repli du serveur, pas `404.html` (mesurée ici : 0 cible < 24 px, heading-order moderate seul).

## Vérification des corrections annoncées (REVISION-1)
| id | résultat | preuve |
|---|---|---|
| F1-1 | corrigé | `#fond` = rgb(22,66,64), h1 = rgb(240,232,214) à 1 s, 4 s, 8 s, après molette, après clic ; capture lue : titre et nav lisibles. Reste une variante : voir F1-1 bis |
| F1-2 | corrigé | le fil ne raye plus le texte (planches accueil, Histoire, Réservation, bande basse sur voile) |
| F2-1 | corrigé | 0 `aria-prohibited-attr` sur 5 pages x 2 largeurs (axe-core) |
| F2-2 | corrigé | 0 lien ou bouton < 24 px, 5 pages x 1440 et 390 |
| F2-3 | corrigé | 404 : « Chez Bayti, deux portes : le 6 et le 15. » |
| F2-4 | corrigé | méta Réservation : « Réservation en ligne ou par téléphone » |
| F2-5 | corrigé | les trois formules ont disparu des 5 pages (grep dist) ; méta Histoire (F3-4) corrigée |
| F2-6 | corrigé | JSON-LD : Restaurant n° 15 (18-21 h) + `department` n° 6 (11-19 h, adresse propre) |
| F2-7 | corrigé | « Horaires : à confirmer » dans le pied de chaque page |
| F2-8 | corrigé en pratique | images servies (avif) toutes ≤ 250 Ko, 5 pages x 2 largeurs, poids de page 409 à 931 Ko ; restent des jpg de 430 à 460 Ko dans `dist/_astro` (non servis par Chromium) : F3-2 |
| F3-1 | corrigé (code) | `.strip__photo { aspect-ratio: 4 / 5 }` uniforme ; non recapturé |
| F3-4 | corrigé | méta accueil et Histoire |

## Findings

### F0
Aucun. Build OK, 0 erreur console, 0 lien interne mort (15 liens), `noindex`, mention KYW, logo KYW, `lang="fr"`, un `h1` par page, sans tiret cadratin ni tutoiement.

### F1 (majeur)
- **F1-1 bis · Texte illisible au repos quand le ton du fond ne correspond pas à celui de la section affichée.** Même mécanisme que F1-1 (fond piloté par le défilement, texte posé par section), non corrigé hors du chargement de l'Histoire. Arrêts de 3,5 s, 1440 px :
  - Carte, y=5670 : « Accompagnements », « Sauce harissa », « Pain libanais » en vert foncé sur fond rgb(37,78,76) : 1,35 à 1,62:1 (`bayti-rev2-c2-sheet.png`, case 4). Carte y=4410 : « Makali », « Boulgour à la tomate » en crème sur sauge rgb(173,189,183) : 1,60:1 (case 3). Carte y=1260 : lignes 06 à 08 et descriptions en crème sur gris rgb(134,139,134) : 1,5 à 2,9:1 (case 1).
  - Accueil, y=6930 : l'avis « Un véritable petit coin du Moyen-Orient… » en crème sur sauge rgb(149,170,164) : 2,0:1 ; y=5985 : liste du comptoir 2,5:1 ; mobile 390, y=5310 : « Menu Découverte à emporter 28 € » 1,25:1.
  - Réservation, y=945 : « La carte indique les options… » et « info@bayti.be » en sombre sur noir : 1,29:1 (le fond passe au noir du pied alors que la dernière section est encore à l'écran). Histoire, y=630 : « Bayti, le foyer. » crème sur rgb(227,233,225) : 1,01:1 après 3,5 s.
  - Cause probable : tween de `#fond` lié à la position (scrub), donc des tons intermédiaires (sauge, gris) qui ne conviennent ni au texte clair ni au texte sombre ; décalage entre le déclencheur du ton et les sections hautes. Correction attendue : tons par section avec bascule franche (snap) au passage du seuil, ou fondu court (≤ 0,4 s) plutôt que scrub ; ou couleur de texte pilotée par le même ton que le fond (`--c-fg` interpolée avec `#fond`) ; mesurer ensuite à chaque 35 % de hauteur, 3 pages x 2 largeurs, contraste ≥ 4,5:1 (3:1 au-dessus de 24 px).
  - Le QA et axe (13 « à vérifier ») ne le voient pas : à vérifier par arrêts de défilement, pas au chargement.

### F2 (mineur)
- **F2-1 · Micro-textes du bandeau « n° 6 / n° 15 » quasi invisibles.** « Bayti Le Comptoir, 11 h à 19 h », « Bayti, 18 h à 21 h », « RUE DU PONT » en 12 à 14 px, crème sur sauge ou sur clair : 1,6 à 1,9:1 (accueil y=945 et 1260, 1440 ; 390 y=590 et 885 ; `bayti-rev2-acc-sheet.png` case 1). Ce sont les horaires : ils doivent atteindre 4,5:1 sur tous les tons traversés. Le contraste du fil sur sauge (déjà noté en passe 1) n'a pas été remesuré par la révision.

### F3 (finition)
- **F3-1 · Réservation répète horaires et adresses** (bloc de page + pied) : WARN `audit.mjs` toujours là ; on voit les deux copies dans `bayti-rev2-sh-resa1440.png`.
- **F3-2 · `jpg` de 430 à 460 Ko dans `dist/_astro`** (mezzes-automne, brochettes, desserts, mezzes-ail, mezzes-portrait…) : non servis par Chromium (avif) mais comptés dans le stockage Vercel ; ne pas les émettre.
- **F3-3 · `heading-order` moderate sur `404.html`** (`h3` du pied sans `h2`) : passer les titres du pied en `p` ou `h2`.

Écartés : WARN robots/sitemap du QA (présents dans `dist/bayti/awwwards/`, `noindex` attendu) ; « skipLinkFirst false » (lien « Aller au contenu » premier arrêt Tab sur 4 pages) ; `color-contrast` d'axe lancé en défilant (le scrub change `#fond` pendant l'analyse) : seuls les arrêts mesurés ci-dessus comptent ; `broken=2` à 390 sur l'accueil (images lazy non encore chargées par un défilement rapide, 0 échec réseau en défilement lent).

## Ce qui est bien (à ne pas casser)
1. Le titre Histoire (`.page-titre--haut`) et le voile sous le fil : lisibles au chargement et au défilement lent, fil net.
2. Données et textes : prix, adresses, JSON-LD à deux établissements, « à confirmer » sur les horaires, 404 juste, rien d'inventé.
3. Performance : LCP mobile 1,72 à 2,33 s, CLS ≤ 0,02, images servies ≤ 250 Ko, 60 fps, reduced-motion sans texte caché (0 nœud sur 4 pages), focus visible partout.
