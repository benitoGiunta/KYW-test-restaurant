# Revue awwwards · Le Myconos · passe 2

Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une carte-affiche de restaurant grec de ruelle, gros titres condensés bleu nappe sur fond blanc bleuté, sections colorées qui se succèdent comme les zones d'une terrasse (inchangé depuis la passe 1).

Hypothèses : `dist/` (16:40) postérieur à `src/` et à `public/` (`find -newer` vide) ; captures et audit de `QA-revue2.md` (16:41-16:47) postérieurs au dist, donc réutilisés pour l'accueil et la carte. `/histoire/`, `/reservation/` et `/404.html` ne sont pas dans ce QA : mesurés ici sur mon serveur (port 4761, PID 6128, arrêté). Mesures : axe complet (sans `runOnly`), console, requêtes, débordement, h1, noindex, mention KYW, logo, `lang`, 5 pages x 2 largeurs (1440 et 390) ; LCP et CLS sous CPU x4 + 4G lente, 2 passes, sur `/histoire/` et `/reservation/` (390 px). Faux positifs du QA écartés comme en passe 1 (404 brute de `serve.mjs`, « pas de robots.txt/sitemap » sous noindex, cible 128 x 20 de la 404 brute).

## Vérification des corrections annoncées (REVISION-1.md)
| id | annonce | verdict | preuve |
|---|---|---|---|
| F1-1 | source de l'avis corrigée | CONFIRMÉ | `site.ts:70` « Trouve Ton Resto, avis d'une cliente (sans date) » ; `dist/histoire` : 1 « Trouve Ton Resto », 1 « Sluurpy » (l'avis de nicolas graillet, `donnees.json` l. 57) ; accord avec `donnees.json` l. 66-67 |
| F2-1 | photo horodatée remplacée par 05 | CONFIRMÉ | `histoire.astro:15` `cle="ruelle"` ; capture d'élément `histoire-photo-1440.png` (fichier 05, 576 x 432) : aucune date visible, coin bas droit propre ; mêmes constats à 390 px |
| F2-2 | phrase « Le mois varie… » supprimée | CONFIRMÉ | grep sur les 5 pages du dist : 0 occurrence ; le paragraphe d'histoire se lit sans trou (`histoire-1440-mid.png`) |
| F2-3 | consigne « à demander sur place » retirée | CONFIRMÉ | grep dist : 0 « à demander sur place » ; `reservation` : « Une mention « Plats à emporter » figure en vitrine. », conforme au dossier (photo 01) |

Aucune régression : mêmes 4 fichiers touchés, rien d'autre ne change dans le texte rendu des 5 pages.

## Mesures passe 2 (10 cas = 5 pages x 2 largeurs)
- Axe complet : 0 violation sur 10 cas. Console : 0 erreur. Requêtes en échec ou >= 400 : 0. Débordement horizontal : 0 (`scrollWidth` = fenêtre partout).
- Un `h1` par page, `lang="fr"`, `noindex` présent, mention « Maquette KYW, certaines données sont illustratives » présente, un seul logo `.kyw-footer__logo` : 10 cas sur 10.
- QA : accueil et carte, 0 erreur, 0 requête en échec, 0 axe ; LCP mobile 1,28 s et 1,10 s, CLS 0.
- `/histoire/` mobile CPU x4 + 4G lente : LCP 1,09 s et 1,06 s (paragraphe), CLS 0,0000 (2 passes). `/reservation/` : LCP 1,14 s et 1,09 s, CLS 0,0000.
- Poids de la page la plus lourde 527 Ko (QA), images optimisées en avif.

## Scores /10
- Design 8 : direction nette et inchangée ; la photo de l'histoire est maintenant propre (`histoire-1440-mid.png`).
- Usabilité 8 : appel en un tap, horaires lisibles, menu plein écran accessible (passe 1) ; barre d'ancres de la carte toujours coupée sans indice (F3-2).
- Créativité 7 : rideau de transition, vent sur les nappes, fonds alternés ; ossature proche du titre géant + liste.
- Contenu 9 : 0 fait faux (la source d'avis est exacte), 0 invention, 0 note interne visible, 0 consigne non fondée ; reste une tournure approximative (F3-1).
- Technique 9 : build OK, 0 erreur console, 0 axe, 0 débordement, LCP mobile ~1,1 à 1,3 s, CLS 0.

## Findings restants (aucun F0, F1 ni F2)
### F3 (finition, non bloquants)
**F3-1 · `site.ts:66`** « La maison se décrit en trois mots : cuisine grecque simple et fraîche, cadre familial et authentique » : deux groupes de mots, pas trois (non traité, hors liste). Correction : « La maison se décrit ainsi : … ».
**F3-2 · barre d'ancres de la carte** (1440 px) : dernière entrée coupée sans fondu ni flèche (non traité). Correction : fondu de bord ou deux rangées.
**F3-3 · avis de fermeture daté en dur** (`site.ts:42`, « … le 1er janvier 2027 ») : répété deux fois sur l'accueil et sur la réservation (WARN audit), périmé le 2 janvier 2027 (non traité). Correction : un seul emplacement, ou accepter comme maquette datée du 17/12/2026.
**F3-5 · nouveau, né de la correction F2-1 : même photo sur deux pages.** `/histoire/` montre désormais la photo 05 (`ruelle`), déjà utilisée sur l'accueil (« La ruelle dressée », `index.astro:42`) : l'internaute la voit deux fois en deux clics. Candidates sans horodatage et non utilisées sur les pages : 04 (salle, serveur) ou 07 (convives, visages identifiables : usage prudent selon le dossier), donc 04 ; ou recadrer 05. Finition seulement.

### Clos
- **F3-4 (« appliques »)** : vérifié sur les photos 03 et 04 (planche 02 à 04) : des appliques murales allumées y sont visibles ; la phrase est fondée, rien à corriger.

## Ce qui est bien (à ne pas casser)
1. Carte de 82 lignes exacte face à `donnees.json` (passe 1), toujours présente et inchangée ; horaires et mercredi fermé corrects dans la page et le JSON-LD.
2. Identité propre : bleu des nappes, Big Shoulders, fonds alternés et rideau, contrastes mesurés, 0 axe sur 10 cas.
3. Honnêteté du contenu : réservation par téléphone seul, avis attribués à la bonne source, e-mail et note Google absents plutôt qu'inventés.

## Décompte
F0 : 0 · F1 : 0 · F2 : 0 · F3 : 4 (F3-1, F3-2, F3-3, F3-5). Publiable en l'état ; F3-5 est le seul point créé par la révision.
