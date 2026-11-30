# Revue portfolio · Novobel · passe 3
Verdict : A_CORRIGER (un seul point ouvert, F1-1, décision humaine hors site ; techniquement le site est publiable)
Lecture en une ligne de l'idée du site (inchangée, sans relire DESIGN.md) : « tableau de chantier » sombre, jaune et crème, nom en grand à gauche et benne à béton à droite, quatre étapes reliées par un fil jaune, quatre projets en lignes, barre basse fixe « Devis gratuit / Appeler ».

Preuves : `QA-revue3.md` et la planche accueil (`.shots-novobel-portfolio-revue3/home/planche.png`) ; contrôle maison (`nvb-p3-mesure.mjs`, scratchpad) sur 7 pages x 5 profils (1440, 390, 375, 360, 320 ; tactile en mobile), axe-core complet à 1440, 390 et 360 (21 cas), console, réponses >= 400, débordement, extrémité droite de la nav, cibles < 24 px, h1, noindex, mention, logo KYW, extraction de texte pour doublons, captures d'en-tête à 360 et 320 px. Dist reconstruit aujourd'hui (QA) à partir du commit f90390ec. Port 4961, serveur arrêté (kill du PID noté).

Scores /10
- Design 7 : en-tête mobile propre à 320, 360 (capture : « SERVICES PROJETS MAISON CARRIÈRE DEVIS » entier, « MAISON » souligné en page courante) ; premier écran équilibré ; structure toujours gabarit détourné.
- Usabilité 8 : 6 liens d'en-tête tous visibles et nommés à toutes les largeurs, 0 cible < 24 px, barre basse OK.
- Créativité 7 : inchangé (fil à plomb, jauge, bandeau défilant, 404 « Démoli »).
- Contenu 8 : plus de paragraphe dupliqué accueil/maison ; honnêteté conservée (aucune invention) ; apostrophes droites toujours présentes (F3).
- Technique 8 : 0 violation axe sur 21 cas, 0 erreur console, 0 réponse >= 400, 0 débordement, LCP mobile 1,2 s et CLS 0 (QA).

## Vérification des corrections annoncées (REVISION-2)
| id | annoncé | constat | statut |
|---|---|---|---|
| F1-1 | impossible, décision humaine | `data/restaurants/novobel/ETAT.md` : « décision humaine toujours requise » ; Novobel figure pourtant déjà dans `dist/index.html` (ligne 5 du tableau) | ouvert, non réparable par le site |
| N-1 | `.nav__long` masqué visuellement, plus `display:none` | `base.css:53` (clip 1 px) ; court `aria-hidden` ; nom accessible du lien « La maison » ; axe 390 px : 0 `link-name` sur 7 pages | corrigé |
| N-2 | nav réduite sous 400 et 340 px | scrollWidth = largeur à 320, 360, 375, 390 sur 7 pages ; extrémité du dernier lien 313 / 344 / 359 / 374 px (conforme à l'annonce) ; capture 360 et 320 : « DEVIS » entier | corrigé |
| N-3 | coordonnées du pied en `<section aria-label="Coordonnées">` | `Footer.astro:9` ; axe `region` : 0 sur 7 pages x 1440, 390, 360 ; un seul `footer.kyw-footer` | corrigé |
| N-4 | `introMaison` distinct | `site.ts:30` ; grep dist : « Vous avez besoin » 1 sur l'accueil, 0 sur maison ; chiffres 4 projets, 28 logements (4+14+6+4 d'après `dossier.md` l.10), six corps de métier : cohérents | corrigé |
| F3 | non traités | voir ci-dessous, toujours ouverts | ouvert |

## Findings

### F0 : aucun (build OK, 0 erreur console, 0 réponse >= 400).

### F1 (majeur, reporté)
- **F1-1 · Novobel n'est pas un restaurant (décision humaine).** Inchangé depuis la passe 1 ; la session mère doit exclure Novobel de l'index des restaurants ou assumer un site d'entreprise avant toute publication. `dist/index.html` le liste déjà : à trancher avant `scripts/publier.sh`. Hors de portée du réviseur.

### F2 : aucun.

### F3 (finition, non traités, reportés de la revue 1)
- **F3-1** Apostrophes droites dans le texte visible : 40 occurrences (« d'un », « l'étude »), 0 apostrophe typographique ; passer en `’` dans `site.ts` et les pages.
- **F3-2** `dist/novobel/portfolio/photos/outils-1600.webp` : 394 Ko (> 300 Ko) ; recompresser.
- **F3-3** Bandeau des métiers : phrase répétée 6 fois dans le DOM (WARN audit) ; 5 copies `aria-hidden`, sans effet pour les lecteurs d'écran.
- **F3-4** Carrière : 6 offres non cliquables, seul « Postuler par e-mail ».
- **F3-5** (nouveau) Le texte de l'étape « Finitions » est identique sur l'accueil et sur Services (même composant, copie du site Wix) ; acceptable, à varier si la place le permet.

## Faux positifs du QA (ne pas corriger)
- 404 de la capture QA (2 violations de contraste, 1 cible trop petite, survol sans effet) : réponse brute de serve.mjs ; la vraie `404.html` mesurée ici : 0 violation axe, 0 cible < 24 px, un h1, noindex, mention, nav à 6 liens sans débordement jusqu'à 320 px.
- « pas de robots.txt » / « pas de sitemap » : présents dans `dist/novobel/portfolio/` (`robots.txt`, `sitemap-index.xml`).
- Phrase répétée 6x : voir F3-3.

## Ce qui est bien (à ne pas casser)
1. En-tête mobile réparé : 6 liens visibles de 320 à 390 px, noms accessibles, page courante soulignée.
2. Premier écran (nom, accroche, boutons alignés sur le logo, benne à béton) et signature fil à plomb / jauge.
3. Honnêteté du contenu : badge « Photo illustrative » systématique, pas de donnée inventée, 404 « Démoli ».
