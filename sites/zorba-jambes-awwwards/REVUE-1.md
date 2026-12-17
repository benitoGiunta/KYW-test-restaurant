# Revue awwwards · Le Zorba (Jambes) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : l'enseigne néon bleue de la façade devient le fil du site (tube qui se trace le long du défilement, titres en néon, damier rouge et blanc des nappes en transition et en ruban), sur fond brun nuit alterné avec des plages crème pour la carte.

Scores /10 :
- Design 8 : identité tenue de bout en bout (néon bleu, damier de nappe, Tanker + Switzer), hiérarchie nette sur `home/d-01-hero`, `d-03-scroll`, planches histoire/réservation ; vide sous certains blocs (`d-03`, `d-04`) et photo de façade avec publicité tierce.
- Usabilité 7 : horaires, téléphone et « ouvert maintenant » exacts, menu mobile fonctionnel (focus sur « Fermer », Échap ferme), mais la page défile latéralement de 46 px sur mobile (F1-1).
- Créativité 8 : le concept néon est vraiment le moteur (tracé au scroll, allumage selon l'heure de Bruxelles, 404 « Fermé » en contour) et propre au lieu ; transition en damier rouge réussie (`d-90-transition-b`).
- Contenu 7 : prix et noms de la carte confrontés à `donnees.json` : 73 lignes, 0 écart ; mais 1 énoncé faux, 3 inventions légères et 3 notes de production visibles (F2-2 à F2-5).
- Technique 7 : 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 1348 ms, 60 FPS, liens tous en 200, JSON-LD Restaurant avec adresse, géo et horaires ; débordement mobile et doublon `contentinfo` à corriger.

Méthode : QA-revue1.md (3 pages capturées sur 5) lu, planches `home` et `zorba-jambes-item` ouvertes ; dist (20:42) postérieur à `src/`, captures postérieures au dist, donc réutilisées. Pages manquantes (histoire, réservation, 404.html réelle) mesurées par script maison (axe-core de `node_modules`, console, requêtes, débordement, contraste nœud par nœud, 5 pages x 1440 et 390 px, avec et sans émulation tactile), capturées en pleine page (planches ouvertes), horloge simulée sur 8 instants, menu mobile, 12 URL en HTTP.

## Findings

### F1 (majeur)
**F1-1 · Débordement horizontal de 46 px sur mobile, sur les 5 pages.**
- Preuve : à 390 px, `document.documentElement.scrollWidth` = 436 pour `clientWidth` = 390 (accueil, carte, histoire, réservation, 404.html) ; les captures pleine page à 390 px font 436 px de large avec une bande blanche à droite du contenu (planche mobile histoire/réservation/404). En émulation tactile, `innerWidth` passe à 436 : c'est pourquoi `shoot.mjs` et le QA annoncent « non » (le test compare `scrollWidth` à un `innerWidth` déjà élargi).
- Cause : le halo ajouté pour `idleMotion`, `.wrap.tube::after`, `site.css:41-47` (`width: 26rem` = 416 px, posé à gauche du `.wrap` décalé de ~20 px, donc bord droit à 436 px). `overflow-x: clip` sur `body` (`engine.css:21`) ne le retient pas dans `scrollWidth`.
- Correction attendue : borner le halo (`width: min(26rem, calc(100vw - 3rem))`) ou le couper dans un conteneur `overflow: clip`. Mesuré en injectant `.wrap.tube::after{width:min(26rem,calc(100vw - 3rem))}` : `scrollWidth` revient à 390 ; avec le halo masqué : 390 aussi. Refaire la mesure à 360, 390 et 412 px sur les 5 pages, en émulation tactile, après correction.

### F2 (mineur)
**F2-1 · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages, à 1440 et 390 px.** Deux `<footer>` de premier niveau : `src/components/Footer.astro:6` (pied du site) et `packages/kyw-footer`. Passer le pied du site en `<div>` ou `<section aria-label="Contact">` (`footers=2` sur chaque page dans la mesure). Non vu par le QA.

**F2-2 · Fait faux (T-faux) : le mezze contient « du poulpe, des dolmas ».** `histoire.astro:42` : « Le mezze, des scampis et des calamars frits, du poulpe, des dolmas. » Dans `donnees.json` et sur la carte, le mezze = calamars et scampis frits, tarama, tzaziki, feuille de vigne froide, feta, salade ; poulpe et dolmas sont des lignes séparées des entrées chaudes. Corriger : « Le mezze : calamars et scampis frits, tarama, tzaziki, feta. Et aussi le poulpe et les dolmas en entrée. »

**F2-3 · Reprise de la maison non prouvée (T-invente).** `histoire.astro:20` « Monsieur et Madame Sopa Ekrem et leurs fils prennent la suite » et `index.astro:97` « La famille Sopa Ekrem et ses fils reprend la table ». Le dossier dit seulement « maison existante depuis 1972, depuis 1982 Monsieur, Madame Sopa Ekrem & Fils vous souhaitent la bienvenue » : aucune succession n'est établie. Corriger : « Depuis 1982, la famille Sopa Ekrem et ses fils accueille les clients. »

**F2-4 · Deux précisions absentes du dossier (T-invente).** `histoire.astro:67` « On réserve par téléphone, de préférence avant le service » (procédure inventée) ; `reservation.astro:38` « dans le centre de la commune » (le dossier ne situe pas l'adresse dans la commune ; « parking et transports : inconnu »). Retirer les deux membres de phrase.

**F2-5 · Notes de production lisibles par le visiteur, et deux informations qui se contredisent.**
- `site.ts:65` affiché sur /reservation/ : « (indication du flyer 2023) ».
- `histoire.astro:63` : « Pas de portrait ici : nous n'avons pas de photo de l'équipe, nous n'en inventons pas. » (phrase de coulisses, et le « nous » n'est pas le restaurant).
- /carte/, ligne Feta : « fromage de chèvre (selon la carte) » (note de transcription, et la donnée source `donnees.json:91` est douteuse pour une feta).
- /reservation/ affiche « tables limitées à 6 personnes le soir » et, deux lignes plus bas, « jusqu'à 10 personnes le samedi soir » ; la première date de 2023, la seconde du site actuel : retirer la limite de 6 ou la marquer « illustratif ».
Corriger : supprimer ces mentions ou les remplacer par un énoncé neutre (« Feta », « Pour tout groupe, appelez-nous »).

**F2-6 · Publicité d'une autre enseigne, datée de 2014, lisible dans l'image principale.** Photo de façade (hero accueil `d-01-hero.png`, `og.png`) : la vitrophanie voisine « le 7 juillet 2014 ouverture de votre agence … » est nette à droite. Recadrer la photo sur l'enseigne et les parasols (bord droit) ou la masquer ; le dossier signale la vitrophanie. Refaire `og.png` ensuite.

### F3 (finition)
- **F3-1 · `og.png` (519 Ko)** est une capture du haut de page dont les deux boutons sont coupés en bas ; composer une carte propre (nom, enseigne, adresse) et passer sous 200 Ko.
- **F3-2 · Section « Le mezze se partage » illustrée par trois photos de salades** (alt : salade grecque, scampis avec salade, salade composée) sans calamars ni tarama, sans légende : le lecteur attend un mezze (`d-04-scroll.png`). Ajouter une légende neutre (« Salades et scampis. Photos : Le Zorba ») ou changer de photo.
- **F3-3 · Espace insécable absente avant « : »** (≈ 19 occurrences : 15 sur /carte/ dans les descriptions issues de `donnees.json`, 2 sur l'accueil, 2 sur /histoire/ ; exemples « froides : », « choix : », « grec : ») : le deux-points peut passer seul en début de ligne. Remplacer par U+00A0 à la copie des données.
- **F3-4 · Numéros de chapitre de la carte (06, 11, 15, 07, 08, 13, 05, 08)** : ce sont des nombres de lignes, mais en gros chiffres contour ils se lisent comme une numérotation non séquentielle (`zorba-jambes-item/d-02-scroll.png`, `m-01-hero.png`) ; les légender (« 6 lignes ») ou les retirer. Aussi « 7,00-12 € » (Apéritifs) contre « 3,50 € » ailleurs (`carte.json:543`).
- **F3-5 · Lien téléphone du pied : survol à la couleur seule** (`colorOnly` 1, QA et RAPPORT) ; ajouter un soulignement ou un décalage au survol.

## Mesures de contrôle (preuves de ce qui est correct)
- Axe complet, 5 pages x 2 largeurs : 1 seule violation (F2-1), 0 critique ou sérieuse. Contraste nœud par nœud (canvas 1x1, opacité cumulée, après défilement) : 0 texte sous le seuil sur accueil, carte, histoire, réservation, à 1440 et 390 px ; le seul « ratio 1 » est le `h1` en contour néon (texte transparent, trait et lueur bleus, lisible à l'œil et non signalé par axe). Les « 26 / 245 contrastes à revoir » du RAPPORT sont donc levés.
- Console 0, requêtes en échec 0, cibles < 24 px : 0, `h1` unique par page, `lang="fr"`, noindex, mention « Maquette KYW, certaines données sont illustratives », logo KYW (1 par page) présents partout.
- Horloge simulée (Europe/Brussels, 8 instants) : mardi midi « réouverture mercredi à 11 h 30 » ; lundi 15 h « ouverture à 18 h » ; mercredi 13 h 59 « ouvert, jusqu'à 14 h » ; samedi 21 h 30 « ouvert, jusqu'à 22 h » ; dimanche 22 h 30 « réouverture demain à 11 h 30 » ; lundi 22 h « réouverture mercredi » : tous justes.
- HTTP 200 : 4 pages, 404.html, og.png, favicons, robots.txt, sitemap-index.xml, sitemap-0.xml ; page inconnue en 404. Les WARN « no robots / no sitemap » de `audit.mjs` sont des faux positifs (fichiers présents). `noindex, nofollow` conforme au prompt (§ 3.3).
- Typographie : 0 tiret cadratin, 0 apostrophe droite, vouvoiement tenu. JSON-LD `Restaurant` avec adresse, géo et horaires (2 plages, mardi exclu) présent sur chaque page. Canonical, 7 balises OG, favicon présents.

## Ce qui est bien (à ne pas casser à la révision)
1. L'enseigne néon comme fil conducteur (tracé au scroll, allumage selon l'heure, `h1` en néon, 404 « Fermé » en contour) : spécifique à ce restaurant et cohérent sur les 5 pages.
2. La carte lisible et exacte : 73 lignes, noms et prix identiques à `donnees.json`, ancres par chapitre, pastilles « végé », bascule crème pour la lecture ; sur mobile, composition réellement pensée (`m-02`, `m-03`).
3. Les pages pratiques : horaires par jour, téléphone en gros, menu mobile qui rend le focus, état « ouvert maintenant » fiable, pied de page avec adresse, plan et e-mail.

## Limites
Axe `incomplete` non nul (52 / 251 / 32 / 37 / 8) : traité par la mesure nœud par nœud ci-dessus. `shoot.mjs` non relancé (captures du QA réutilisées). Non jugé : note de critique jury neuve (aucun outil Agent en session d'agent).
