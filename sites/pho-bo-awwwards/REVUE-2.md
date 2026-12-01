# Revue awwwards · Phở Bo · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une « planche » de comptoir où chaque plat porte un code lettre + chiffre (S1, R3, N4) à dire ou à taper en ligne ; noir, rouge cerise, jaune, capitales condensées, bol de phở détouré sur disque rouge. Inchangée depuis la passe 1, toujours cohérente sur les 5 pages.

Scores /10
- Design 8,5 : les accents des grands titres sont enfin entiers (« PHỞ », « NUMÉRO », « À », « PÂTES », « TÉLÉPHONE ») ; identité tenue, hero fort (`.shots-pho-bo-awwwards-revue2/home/d-01-hero.png`).
- Usabilité 8 : CTA commander/appeler dès le hero, carte lisible, 0 piège clavier (QA), 11 liens internes 200 ; il reste une cible « Ouvrir le plan » de 23 px de haut (F3-3).
- Créativité 8 : système de codes décliné jusqu'à la 404 (« Ce numéro n'est pas à la carte ») et transition rideau rouge.
- Contenu 8 : 40 prix et noms confrontés à `donnees.json` par script, 0 écart ; plus aucune procédure inventée (0 occurrence de « comptoir », « sauces au », « Charal » dans `src/`) ; reste un titre devenu inexact (F2-1).
- Technique 9 : 5 pages x 2 largeurs (1440, 390) sur mon serveur : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe complet (axe-core sans `runOnly`), 0 texte à opacité 0, `lang="fr"`, 1 h1, `noindex, nofollow` (conforme au prompt § 3.3), mention KYW et 1 logo `.kyw-footer__logo` partout, JSON-LD `Restaurant` (adresse, 6 plages horaires, `acceptsReservations: false`). CLS et LCP repris du QA (non remesurés) : LCP mobile 1120 ms accueil, 1936 ms carte, CLS ≤ 0,005.

Preuves : `QA-revue2.md` (postérieur au build : dist 21:35:56, captures 21:36 à 21:41, donc réutilisé) et ses 3 planches lues ; mes mesures sur les pages que le QA ne couvre pas (a-propos, reservation, vraie `404.html`) et sur les titres : scripts dans le scratchpad (`pb2r2-*.mjs`), captures `pb2r2/` ; serveur port 4743, PID 21428, arrêté.

## Vérification des corrections de REVISION-1
| id | verdict | preuve |
|---|---|---|
| F1-1 accents tronqués | CONFIRMÉ | `.split-line` en `padding-block` / `margin-block` négatif (calculé : pad 32,7 px / mar -32,7 px à 1440, 12 px à 390). Captures de page avec marge : « PHỞ BO » (crochet entier), « CE NUMÉRO N'EST PAS À LA CARTE » (404 réelle), « MIDI, ET UN PEU APRÈS », « DE LA CUISINE À LA BOÎTE », « PÂTES DE RIZ », « PAR TÉLÉPHONE » à 1440 et 390 px. Deux « accents absents » vus d'abord sur captures d'élément (404, « DITES LE NUMÉRO. ») sont des artefacts : accent hors de la boîte de l'élément ou masqué par l'en-tête fixe ; entier sur capture de page. |
| F1-2 loc-lac | CONFIRMÉ | accueil : « 1 plat, 14,90 €, + œuf 1,00 € » ; plus de « 2 plats, de 1,00 € ». M2 reste listé sous M1 dans la carte, cohérent avec « 40 références » (37 plats + M2 + 2 boissons). |
| F1-3 S2 | CONFIRMÉ | `carte.json` S1 = S2 : « Émincés de bœuf cru, bœuf mijoté et boulette de bœuf sur pâtes de riz, légumes aromatiques. » |
| F1-4 T-invente | CONFIRMÉ | grep `src/` et texte rendu des 5 pages : 0 « comptoir », 0 « sauces au », 0 « Dites le code ». Reste « Aux heures d'ouverture, appelez le 081 400 628 » (réservation) et « La commande à emporter passe par la boutique du restaurant » : appuyés par le dossier (téléphone, `phobo.be/shop/`, horaires). Hypothèse acceptée : le « dites-le » du chapeau est une invitation, pas une procédure de lieu. |
| F2-1 contraste pied | CONFIRMÉ | axe complet : 0 violation sur les 5 pages, y compris la 404 réelle (le « 4,36:1 » du QA vient de la 404 brute de `serve.mjs`, hors site). |
| F2-2 végé | CONFIRMÉ | 8 plats `veggie: true` (R1, R2, N4, P4, T7, T8, E1b, E8) ; le chiffre a quitté la légende des rolls. |
| F2-3 numérotation | CONFIRMÉ avec effet de bord | 40 codes, B1/B2 présents, plus de rond vide ; T10 et D11 devenus E11 et E10. Effet de bord : F2-1 ci-dessous. |
| F2-4 Charal | CONFIRMÉ | 0 occurrence. |

## Findings restants (0 F0, 0 F1)

### F2 (mineur)
- **F2-1 · « Sept lettres, toute la carte » devenu inexact.** Les boissons portent désormais B1 et B2 : 8 lettres (S, M, R, N, P, T, E, B), alors que le titre de l'accueil (`index.astro`, section « Sept lettres », rail S à E) en annonce sept. Preuve : `home-d.txt` « SEPT LETTRES, TOUTE LA CARTE » et `carte-d.txt` B1, B2. Correction : « Huit lettres, toute la carte » et ajouter B au rail, ou conserver « sept » et écrire « sept lettres pour les plats, B pour les boissons ».

### F3 (finitions, non bloquantes)
- **F3-1 · « dites-/le » toujours coupé** au trait d'union dans le chapeau du hero à 1440 px (`home/d-01-hero.png`, ligne « … : dites- / le, on prépare. »), `index.astro:20` ; non traité par la révision (non annoncé). Correction : `<span class="nw">dites-le</span>` (la classe `.nw` existe, `site.css:4`).
- **F3-2 · `rolls.DFZSDQ7U_Z2ae7NC.webp` 311 Ko** et `rolls.DFZSDQ7U.webp` 331 Ko (> 300 Ko), non traités.
- **F3-3 · Cible tactile « Ouvrir le plan » 116 x 23 px** (mobile 104 x 20) sur accueil, carte et réservation, selon `QA-revue2.md` ; lien isolé, pas dans une phrase : lui donner `min-height: 24px`.
- **F3-4 · Pas de `robots.txt` dans `dist/`** (404) ; sans effet ici (noindex voulu), le `sitemap-index.xml` répond 200. Chemin `/reservation/` pour une page « Commander » : incohérence acceptable, imposée par le gabarit.

Non retenus (faux positifs) : WARN `audit.mjs` « sentence repeated 2x » (horaires dans la section et le pied) ; « 404 » du QA = réponse brute de `serve.mjs` (la vraie `404.html` est correcte : title « Numéro introuvable | Phở Bo », h1, noindex, mention, lien retour) ; `skipLinkFirst: false` ; hover « none » sur les liens de la 404 brute.

## Ce qui est bien (à ne pas casser)
1. Le système de codes S/M/R/N/P/T/E et les pastilles jaunes, jusqu'à la 404 et à l'en-tête « Dites le numéro. ».
2. Le hero desktop (bol sur disque rouge, titre géant, LCP rapide sans JS) et le rythme noir / rouge / carton.
3. La carte de 40 références alignée sur le dossier (noms, prix, végé) avec une description propre pour chaque famille.

## Suite
Publiable en l'état ; corriger F2-1 (une ligne) et F3-1 si une dernière retouche est faite.
