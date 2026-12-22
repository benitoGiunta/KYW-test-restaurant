# ANTISLOP · Wok de Jin, awwwards (copie R&D)

antislop active : during (session override : consigne R&D `rd/antislop-lot2/PROMPT.md`).

Skills appliquées : antislop 4.1.4 (commit 39f240b) + antislop-ui, antislop-copywriting, antislop-human, antislop-layoutmobile ; frontend-design (anthropics/skills, commit c82f95b) ; avoid-ai-writing-fr 1.0.0 (commit 1dac06d).

Design Read : « Reading this as: site d'un buffet à volonté pour des familles et des groupes, dans un langage d'affiche de service (grille de la semaine, cinabre, noir et or), dial ENERGY 3 / RHYTHM 3 / MOTION 2. » Direction : `DESIGN.md`.

## Mesure Impeccable 4.13.20 (5 pages HTML)
| | total | slop | quality | top |
|---|---|---|---|---|
| Avant | 45 | 10 | 35 | cramped-padding 25, low-contrast 10, repeating-stripes-gradient 5, hero-eyebrow-chip 3, kicker-above-heading 2 |
| Après | 5 | 5 | 0 | repeating-stripes-gradient 5 |

Les 5 restants (advisory) sont les hachures du mardi fermé (case de la grille et pastille du pied) : elles codent un état réel (fermé), pas une décoration. Gardées, raison écrite (R-07, R-31).

## Changements
1. Eyebrows retirés : « Le buffet », « La maison », « Réserver », « Erreur 404 » au-dessus des H1, « Quand venir » et « Wok et teppanyaki » au-dessus des H2 ; le seul libellé gardé porte une information (« Réveillon, jeudi 31 décembre 2026 »), en casse normale.
2. Capitales espacées retirées des boutons, de la navigation, du bouton Menu, des titres du pied et des quand des cases ; Tanker reste en capitales (c'est une police tout en capitales, choix d'identité).
3. Vapeur hachurée du service en cours : plus d'écoulement permanent (horloge `gsap.ticker` en boucle), elle ne s'écoule que quand le pointeur s'approche (R-39).
4. Boutons : le remplissage or passe d'un pseudo-élément caché sous le texte à une ombre intérieure qui monte (même geste « se servir ») ; lien courant du menu mobile souligné or au lieu d'être écrit en or sur cinabre (4,2:1) ; marges des entrées du menu mobile ; cibles tactiles 44 px en mobile.
5. Textes : triade répétée « on se sert, on revient, on goûte autre chose » (accueil et carte) réécrite ; 404 réécrite sans formule (« il y a de la place à table » n'était pas un fait).

## Réécriture des textes (avoid-ai-writing-fr, mode réécriture)
Problèmes trouvés : trilogie systématique répétée sur deux pages (pattern 25/36a), labels-eyebrows redondants (pattern 36 surstructuration), une affirmation non vérifiable en 404. Le reste du texte est factuel et varié (garder, voir « What NOT to flag »).
Textes réécrits (9) : chapô de la section comptoirs (accueil), chapô de la carte, chapô et suppression du libellé de la 404, 6 eyebrows supprimés (comptés comme 1 texte chacun pour les pages : accueil 2, carte, maison, réservation, 404 → inclus dans le total de 9 avec les trois chapôs).
Second passage : 0 tiret cadratin, aucun fait ajouté.

## frontend-design (clichés passés)
- Fond quasi noir + accent unique vif : la nuit `#170d0b` + or existe mais n'est pas le fond par défaut (le cinabre l'est) ; gardé, c'est la laque de la salle.
- Eyebrows en capitales au-dessus de chaque titre : corrigé. Labels en capitales : corrigé (hors police display tout en capitales).
- Flèches, 01/02/03, points médians, tirets : aucun. Cartes identiques : les cinq comptoirs sont des lignes d'index avec photo, pas des cartes.
- Mouvement : un rideau de page, un remplissage de la grille ; plus de boucle.

## Delivery Gate (rapport complet)
### Bloc 1 : Hard Gate
- R-02 PASS : 0 « — » dans le texte rendu des 5 pages.
- R-03 PASS : 390 px sans débordement (accueil, carte, maison, réservation) ; cibles < 44 px : 0 ; menu mobile plein écran.
- R-17 PASS : prix et horaires du client uniquement. R-18 PASS : aucun avis. R-23 PASS : logo rond du client, photos réelles.
- R-24 PASS : nav Buffet, La maison, Réserver : 3 pages réelles (crawl : 0 lien cassé).
- R-25 PASS : Impeccable 0 low-contrast ; papier 6,9:1 sur cinabre, or 11:1 sur nuit ; l'or n'est plus utilisé en texte sur cinabre.
- R-26 PASS : tous les boutons mènent à une page, un `tel:`, le plan ou la réservation en ligne du client.
- R-27 PASS : pas de vue de données distante ; la case du service en cours est calculée côté client avec un état sans JS (grille complète sans étiquette).
- R-28 PASS : pas de FAQ.
- R-32 PASS : focus or 3 px partout ; menu `<dialog>` fermé par Escape (testé).
- R-33 PASS : modifications dans `site.css`, `semaine.ts`, pages.
- R-34 PASS : un thème.
- R-35 PASS : build OK, 0 erreur console ; menu mobile : ouverture → `dialog[open]`, Escape → fermé, « La maison » → /a-propos/ ; survol CTA → texte `rgb(23,13,11)` sur remplissage or (ombre intérieure 64 px) ; liens internes : 0 cassé.
- R-36, R-37, R-38 PASS : aucun fait ajouté, direction écrite.
- R-39 PASS : pointeur sur tous les contrôles, `alt` partout, landmarks, un H1 par page, mouvement réduit = rien ne bouge, plus de mouvement permanent.
- R-40 PASS : photo du hero prioritaire, images dimensionnées (Astro `<Image>`), pas de script tiers. Web Vitals : non mesurés.

### Bloc 2 : Purpose-Gate
R-01 PASS (pas de dégradé hors hachures fonctionnelles). R-04 PASS (pas d'icônes). R-06 PASS (Tanker + Switzer justifiés, libellés en casse normale). R-07 PASS (hachures = mardi fermé, raison écrite). R-08 PASS (aucune flèche). R-09 PASS (étiquettes « En cours », « Prochain » = état réel). R-10 PASS (aucun flou). R-12 PASS (aucune ombre portée). R-13 PASS (aucun glow). R-14 PASS (pas de cartes identiques). R-19 PASS (rideau + remplissage de la grille, raison : la signature « se servir » ; MOTION 2 respecté). R-22 PASS.

### Bloc 3 : Liveliness
Dials 3/3/2 déclarés et tenus (poster, grille de données, index, paire asymétrique, plein cadre, statement). Point focal : « À volonté », la semaine, le prix du réveillon. Accent unique or. Motif : la grille et le mardi hachuré. Design Read déclaré. Tous OUI.

### Bloc 4 : Craftsmanship
C-1 à C-5 NON. R-05 NON. R-11 NON (rayon 0 voulu, plaques de buffet). R-15 NON (« Réserver une table », « Appeler le 081 30 68 88 »). R-16 NON. R-20 NON (la semaine ne tient qu'avec ce restaurant). R-21 NON (sections nuit motivées par la laque de la salle). R-29 NON (cinabre, noir, or). R-30 NON. R-31 NON.

**Gate : PASS.**

## Skills de soutien
antislop-ui, antislop-human, antislop-layoutmobile, antislop-copywriting : toutes OUI (mêmes preuves que ci-dessus).
