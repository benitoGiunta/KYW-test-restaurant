# Revue raw-skills · Thaï Café Forest (sabai-sabai) · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 2 · F3 : 8). Les conditions de publication sont remplies ; les 2 F2 se corrigent en quelques lignes et sont à faire si une révision a lieu.

Lecture en une ligne de l'idée du site : la carte est une pile de paniers vapeur en bambou, couvercles en dôme et hublots ronds.

## Scores /10
- Design : 7. Ardoise, bambou et hublots tiennent sur les 5 pages ; à 390 px la réglette passe sur le hublot des sous-pages.
- Usabilité : 8. En-tête 64 px, carte repliée et cherchable, libellés directs ; la recherche rate « oeuf ».
- Créativité : 7. Concept propre au restaurant, tenu du hero à la 404.
- Contenu : 7. Les 278 entrées concordent avec `donnees.json`, plan inventé et jargon retirés ; un décompte confus sur La maison.
- Technique : 9. 0 erreur console, 13 liens internes en 200, aucun débordement de 320 à 1440 px, CLS 0, LCP mobile ≤ 1,6 s.

## Corrections de REVISION-1 (vérifiées)
| id | état | preuve |
|---|---|---|
| 1 currys | tenue | phrase absente du texte du dist |
| 2 plan | tenue | plus de SVG ; adresse et deux liens d'itinéraire (infos 1440 et 390) |
| 3 métaphores | tenue | libellés directs, « 21 plats trouvés. », « Tout fermer » ; restent le h1 carte et « panier vide » (404), admis |
| 4 « 278 lignes » | tenue | absent du texte et des meta |
| 5 en-tête mobile | tenue | 64 px, index 64 px ; menu ouvert capturé (voir F3-2) |
| 6 carrousel | tenue | règle axe absente, `tabindex="0"` et nom présents |
| 7 Thaipero | tenue | « de 15 h à 18 h 30 » (seul écart de nom avec `donnees.json`, voulu) |
| 8 redites | tenue | une ligne par plat sur l'accueil |
| 9 langues | tenue | aucune mention |
| 10 téléphone | tenue | « numéro central de l'enseigne » (pied, infos) |
| 11 français | tenue | anciennes formules absentes |
| 12 redondances | tenue | chiffres géants retirés, horaires non répétés dans les services |
| 13 maison | tenue | Forest et ses plats en tête, groupe en fin |
| 320 px | tenue | `scrollWidth` = fenêtre à 320, 360, 390, 768, 1024, 1440 |

## Findings

### F2 mineurs
1. **Recherche « oeuf » presque muette** (`src/scripts/motion.js:40`) : « oeuf » donne 2 plats, « œuf » 17. `propre()` écrit « œuf » dans la carte (`data.js:6`) et `norm` ne replie pas la ligature. Correction : ajouter `.replace(/œ/gi,'oe')` dans `norm` (saisie et texte) ; au passage écrire « bœuf » partout (2 « boeuf » et 1 « bœuf » dans le dist).
2. **La maison : « Deux signatures » suivi de trois blocs** (`src/pages/maison.astro:20-26`, capture maison 1440 et 390) : le bandeau annonce deux signatures, puis viennent la citation Pad Thai en grand, les dim sum Wong et Yves Mattagne. La légende « La carte de Forest, à la ligne du Pad Thai » est du jargon de tableur. Correction : bandeau « Sur la carte de Forest », légende « Extrait de la carte de Forest ».

### F3 finitions
1. À 390 px, sur Carte, La maison, Infos et 404, la réglette du couvercle recouvre environ 30 px du haut du hublot (anneau et riz de la photo Infos coupés). Correction : marge entre couvercle et hublot.
2. Menu mobile `<details>` (`src/components/Entete.astro:14`) : reste ouvert après Échap et après un toucher hors du menu. Correction : quelques lignes de script.
3. « Le lunch et six plats à reconnaître » (`src/pages/carte.astro:23,31`) : français peu naturel. Correction : « Le lunch et six plats pour commencer ».
4. Reporté (passe 1, F3 14) : « Curry Découverte » (quatre currys) illustré par le seul Panang (`src/data.js:68`).
5. Reporté (F3 15) : espaces ordinaires dans « » du message sans résultat (`motion.js:80`).
6. Reporté (F3 16) : axe `landmark-no-duplicate-contentinfo` (`.pied`) sur les 5 pages ; seule violation axe restante.
7. Reporté (F3 17) : à 1440 × 900 le hero descend à 952 px et « FOREST » reste seul en 2e ligne.
8. Reporté (F3 18) : la sélection de la page Carte et les listes gardent la minuscule initiale (« nouilles sautées… ») ; seul l'accueil met la capitale.

## Signalements du QA écartés
- « Focus invisible » sur « Ouvrir la carte » : contour 3 px calculé au Tab (mesuré pendant le défilement).
- Cibles de 4 à 8 px à 390 px : liens du menu `<details>` fermé, non affichés.
- 404 de la planche : réponse brute de `serve.mjs` ; `/404.html` est correcte. Sitemap présent dans le dist.

## Ce qui est bien (à ne pas casser)
- Noms et prix des 278 entrées fidèles à `donnees.json`, aucun avis inventé ; mention, logo KYW, `noindex`, JSON-LD avec horaires.
- En-tête d'un rang et index collant : un clic « Desserts » amène le titre sous les deux barres.
- `reduced-motion` : aucun texte estompé ni animation en cours (4 pages) ; contour de focus visible.

## Méthode et limites
- QA-revue2.md et ses planches ; script ciblé (5 pages × 6 largeurs, axe à 390 et 1440), recherche, index, menu, reduced-motion, 14 Tab.
- Liens externes confrontés à `donnees.json`, non interrogés. Non refaits : CLS et LCP (valeurs du QA).
