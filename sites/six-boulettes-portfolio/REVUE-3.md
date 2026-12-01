# Revue portfolio · 6Boulettes · passe 3
Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 5 F3)

Lecture en une ligne de l'idée du site : une affiche de comptoir sérigraphiée (rouge, jaune, vert, noir sur crème) où le plat se compose en cinq couches empilées et où chaque ligne de carte est une étiquette de prix à ombre dure (idée inchangée depuis la passe 1).

Méthode : `dist/` (13:31) postérieur à `src/` (aucun fichier plus récent) et antérieur aux captures de QA-revue3 (13:33 à 13:36), donc réutilisées (planches `home/` et `six-boulettes-item/` lues : 0 défaut visible hors points ci-dessous) ; build de QA exit 0, 6 pages. QA-revue3 ne couvre que accueil, carte et 404 brute : les 3 autres pages et la vraie `404.html` sont mesurées ici. Serveur propre sur 4861 (PID 19891, arrêté par `kill`). Scripts maison (scratchpad `sb-rev3-*.mjs`, via q.sh, journaux `.logs/sb-rev3-*.log`) : 6 pages x 5 largeurs (1440, 1024, 768, 390, 320) pour console, requêtes, débordement, mots coupés par `Range.getClientRects`, enfants de grille hors fenêtre, texte débordant des boîtes, balises ; axe-core complet (node_modules) à 3 positions de défilement à 1440 et 390 sur les 6 pages ; loader et CLS sous CPU x4 + 4G lente (2 passes, mobile et bureau) ; contraste de la liste « Ça s'empile » à 4 positions de défilement ; planches PIL (`.shots-six-boulettes-portfolio-revue3/rev3/pl-a.png`, `pl-b.png`, `pl-c.png`) ; statut HTTP de tous les liens internes ; extraction du texte du `dist/` confrontée à `dossier.md` et `donnees.json`.

## Vérification des corrections annoncées (REVISION-2)
| id | annoncé | constaté |
|---|---|---|
| F1-N1 mots coupés | corrigé | CONFIRMÉ : 30 cas (6 pages x 5 largeurs), 0 mot de 5 lettres ou plus réparti sur deux lignes, 0 enfant de `.bento`, `.etapes li`, `.horaires` hors fenêtre, 0 texte débordant de `.bento__carte` ou `.etapes li` ; planche `pl-a.png` (bento 1024 et 390, étapes accueil 1024/390, a-la-maison 390) : titres entiers, prix lisibles. Seule occurrence relevée : « Commander » dans un SVG décoratif (texte sur courbe, rectangles sur deux niveaux par construction) |
| F2-N2 loader | partiel | CONFIRMÉ partiel : `is-loaded` à 2 956 / 2 887 ms (mobile) et 3 137 / 3 138 ms (bureau) sous CPU x4 + 4G lente ; cible 2,6 s non atteinte (reste F2-N2 ci-dessous). QA : LCP mobile 1 020 ms, CLS 0 / 0,002 |
| F2-N3 contraste pile | corrigé | CONFIRMÉ : axe 0 violation sur les 6 pages à 1440 et 390 (3 positions de défilement) ; contraste mesuré des lignes : 4,65:1 (lignes en attente, opacité 1) et 3,28:1 (ligne allumée, jaune sur vert ; titres >= 24 px gras et `small` de 20 px gras = grand texte, seuil 3:1) aux 4 positions, 1440 et 390 ; `pl-c.png` : toute la liste se lit à chaque étape |
| F2-N4 descripteurs légumes | corrigé | CONFIRMÉ : 0 « Poêlés », 0 « Carottes jaunes — » dans le `dist`, plus de ligne vide sur `pl-a.png` ; les cartes de légumes ne portent que le nom et « inclus » |
| F2-N5 contentinfo double | corrigé | CONFIRMÉ : 1 `<footer>` par page (6 pages), 1 `.kyw-footer__logo`, axe sans `landmark-no-duplicate-contentinfo` ni `region` |

Mesures globales (6 pages x 5 largeurs) : 0 erreur console, 0 requête en échec ou statut >= 400, 0 débordement horizontal, 1 `h1` partout, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3) sur chaque page, mention « Maquette KYW, certaines données sont illustratives » sur chaque page, 1 JSON-LD `Restaurant` par page (adresse, téléphone, plages d'horaires lun-ven), `<title>` distinct par page, 0 `img` sans attribut `alt`, 0 image cassée, 0 violation axe (toutes sévérités) sur 12 cas. Liens : 9 liens internes (200), liens externes cohérents avec le dossier (Facebook `6boulettesNamur`, `tel:` / `sms:` / `wa.me` +32 496 49 07 89, `mailto:info@6boulettes.be`, itinéraire Google Maps sur l'adresse). Reduced motion (390 px) : 0 texte à opacité < 0,5. Faits : prix des sept bols (12,60 à 16,60 €), horaires, adresse, téléphone, e-mail, TakeAway et Uber Eats (2,5 km, 30 %), « par téléphone, SMS ou WhatsApp, pas de module de réservation », « réchauffable dans son contenant d'origine » concordent avec `donnees.json` et `dossier.md` ; aucun avis, aucune métrique, aucune récompense inventés ; la définition « boulette » porte la mention « illustrative » (RAPPORT.md liste les placeholders).

## Findings

### F2 (mineur)
- **F2-N2 · Loader encore à 3,0 s sous throttle (cible 2,6 s du prompt non atteinte).** Mesure : `is-loaded` 2,9 s mobile et 3,1 s bureau (CPU x4 + 4G lente, deux passes concordantes), DOMContentLoaded à 2,0 s ; la marge restante (0,9 à 1,1 s) est la sortie du loader (`loader.ts` : palier minimum + animation de sortie). Hors throttle, `load` à 140 ms (QA). Amélioration réelle depuis la passe 2 (3,8 / 4,2 s) ; correction attendue : lancer la sortie dès `DOMContentLoaded` sans palier minimum, ou ne pas rejouer le loader aux navigations suivantes.

### F3 (finition, hors liste de révision, déjà signalés en passe 2)
- **F3-1 · « 600 g » séparé du nombre** : 4 espaces simples avant « g » ou « € » sur l'accueil, 2 sur la carte, 12 sur a-la-maison (`pl-c.png` : « plus de 600 / g » en deux lignes sous le prix de la pile). Mettre U+00A0 avant « g » et « € » dans `site.ts` et les pages.
- **F3-2 · Horaires : la flèche reste en fin de ligne et l'heure de fin passe dessous** (« 11h45 → / 14h00 » à 1440, `rev3/home-horaires-1440.png`) ; l'interligne des deux heures est très serré. Passer l'heure de fin sur sa ligne sans flèche ou réduire la taille du `dd`.
- **F3-3 · « 11h45 » dans les pages mais « 11:45 à 14:00 » dans le pied de page** (3 lignes du pied sur chaque page) : unifier en « 11h45 ».
- **F3-4 · « Le plat 6Boulettes, le plat signature dessiné en cinq couches »** (alt de la pile, accueil) : « signature » n'est pas dans le dossier ; écrire « le plat du comptoir ».
- **F3-5 · `404.html`** : `rel="canonical"` et `og:url` pointent sur `/six-boulettes/portfolio/404/` (adresse qui n'existe pas) ; retirer le canonical de la 404. Sans effet visible (page noindex).

## Scores /10
- Design 8 : identité d'affiche intacte et cohérente sur 6 pages ; flèches d'horaires et « 600 g » orphelins retiennent la finition.
- Usabilité 8 : 0 débordement à 320 px, liens et cibles corrects, liste de la pile lisible à chaque étape ; loader de 3 s sous throttle.
- Créativité 8 : la pile « Ça s'empile » se lit du début à la fin (prix « 12,60 € » complet), étiquettes de prix à ombre dure sur toute la carte.
- Contenu 8 : faits, prix, horaires, contacts concordants, descripteurs non sourcés retirés ; reste « signature » (F3-4).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 lien mort, 0 violation axe sur 12 cas, CLS 0 à 0,002, LCP mobile 1,0 s ; loader non soldé (F2-N2).

## Ce qui est bien (à ne pas casser)
1. Les corrections de mots coupés tiennent : `break-word` + `hyphens: manual`, titres de cartes et d'étapes en `cqi`, une colonne sous 1024 px ; ne pas rétablir `overflow-wrap: anywhere`.
2. La pile « Ça s'empile » : liste sans opacité réduite, ligne allumée en jaune, prix complet à toute position, scène non sticky en reduced motion.
3. Pied de page : un seul `<footer>` (le bloc du site est une `section` nommée) + bandeau KYW clair, mention, `noindex` et JSON-LD sur chaque page, 404 designée avec title, h1 et lang.

PUBLIABLE : build OK, 0 erreur console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention + logo + noindex présents. Le loader (F2) et les F3 sont des finitions non bloquantes. Non publié : ni commit, ni `pnpm index`, ni publication par le relecteur.
