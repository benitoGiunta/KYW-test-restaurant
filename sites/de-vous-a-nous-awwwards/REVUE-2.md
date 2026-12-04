# Revue awwwards · De Vous à Nous · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : le nom devient le mécanisme (pile « vous / nous », la lettre « v » roule en « n », rideau de transition, pied, 404) sur une palette verdure et bois sombre avec les vraies photos du client. Inchangée depuis la passe 1.

Hypothèses : dist (11:23) plus récent que tout `src/` (aucun fichier source plus récent). Captures de `QA-revue2.md` lues (planches accueil et carte). Histoire et réservation absentes de ses captures : refaites par script maison (serveur 127.0.0.1:4611, PID 2463, arrêté) à 1440 et 390 px, plus LCP mobile 3 passes (CPU x4, 1,6 Mbit/s, 150 ms). Les 3 processus orphelins du QA (port 4873) ne sont pas à moi : non touchés. F3 non traités par la révision (consigne), non rejugés sauf mesure directe.

Scores /10
- Design 8 : identique à la passe 1 ; histoire et réservation propres à 1440 et 390 (`dva-rev2-histoire-390-full.png`), encore de grandes zones vides à droite du bloc « Le chef » sur desktop.
- Usabilité 8 : réservation claire (« Pour réserver : 071 47 47 03. », bouton d'appel, e-mail en simple coordonnée), 0 cible < 24 px, Tab 12 arrêts sans piège (QA).
- Créativité 8 : idée tenue sur 5 pages ; deux captures du hero accueil à 3 s d'écart sont différentes (idleMotion effectif, F3-6 levé).
- Contenu 8 : F1-1 et F1-2 levés, 0 fait faux et 0 invention restante (allée, haies, bassin, parquet, Mastercard/Visa, 40 couverts, Rungis, Fleurus confrontés à dossier.md, donnees.json, photos/index.json).
- Technique 7 : build OK, 0 erreur console, 0 requête en échec, 0 débordement (8 mesures page x largeur), axe 0 violation hors faux positif 404 brute ; mais LCP mobile histoire 2,6 à 2,7 s (F2-1).

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 réservation | confirmé | `reservation.txt` : « Pour réserver : 071 47 47 03. », plus de consigne ni de bouton e-mail ; meta réservation et accueil sans « e-mail » ; e-mail gardé en « E-mail : … » |
| F1-2 « quatre services » | confirmé | texte extrait du dist, 5 pages : 0 occurrence ; carte « menu dégustation, et des suggestions… » |
| F2-1 LCP histoire | NON confirmé | `data-delay="0"` présent (`histoire.astro:14`), mais mesure reproduite : histoire 2608 / 2636 / 2656 puis 2728 / 2648 ms (annoncé 2388 et 2300 ; avant 2724 / 2672), réservation 2476 / 2484 / 2420. Reduced-motion : histoire 2136 ms, réservation 1060 ms. Le surcoût vient donc de la révélation `clip` |
| F2-2 photo « main » | confirmé en desktop, ambigu en mobile | bloc « Le chef » sans image ; photo sous la salle (desktop `dva-rev2-histoire-1440-full.png`). À 390 px elle est empilée juste au-dessus de « Le chef » (voir F3-8) |
| F2-3 formulations | confirmé en partie | (a) « installé à Montigny-le-Tilleul depuis 2005 » OK, repère « 2005 Installation à Montigny-le-Tilleul » sans rue ; (c) « terrasse pavée, sous les parasols » OK ; (d) « Prix par personne » : 0 ; « portail » : 0 ; reste (b) : `histoire.astro` « De vous, qui poussez la porte, à nous, qui cuisinons et servons. » (exégèse du nom, F3-9) |
| F2-4 répétitions | confirmé en partie | « Photos : De Vous à Nous. » encore en légende sur `carte` et `reservation` ET au pied (audit WARN conservés) ; bloc Horaires et bloc Venir de la réservation doublent le pied (accepté par la révision, mais les WARN « Samedi 19 h à 21 h », « Dimanche 12 h à 14 h » restent) ; « villa » 3 fois sur l'histoire (chapô, texte, pied) |
| F2-5 `aria-label="ou"` | confirmé | 0 occurrence dans les 5 pages du dist ; axe 0 violation sur accueil et carte |
| F3-7 « Horaires à confirmer » | confirmé | texte extrait : « Horaires à confirmer. » sur les 5 pages |

## Findings restants

### F2 (mineurs)
- **F2-1 · LCP mobile histoire et réservation > 2,5 s.** Mesures ci-dessus (élément LCP de l'histoire : `facade` avif 99 Ko ; de la réservation : `19-menu-couverture` avif). Reduced-motion 2,1 s et 1,06 s : la révélation `data-reveal="clip" data-intro` retarde le LCP de 0,5 à 1,4 s. Correction : pour les cadres `data-intro` portant l'image LCP (`histoire.astro:14`, `reservation.astro` cadre du menu), ne pas masquer l'image (animer un cadre sans clip de l'image elle-même, ou révéler dès le premier rendu) ; viser < 2,5 s en mobile.
- **F2-4 · Doublons résiduels.** `carte.astro` légende « Assiettes dressées en cuisine. Photos : De Vous à Nous. » et `reservation.astro` légende « La terrasse sous les parasols. Photos : De Vous à Nous. » : retirer « Photos : De Vous à Nous. » des légendes (le pied porte le crédit, et l'accueil garde la sienne : à retirer aussi). Réservation : retirer le bloc « Venir » de la page ou celui du pied ; histoire : retirer « villa » d'une des trois occurrences (par ex. « Un chef, une terrasse. » ou le texte « Le restaurant occupe une villa »).

### F3 (finitions, non traités)
- F3-1 JSON-LD sans `telephone` (0 occurrence dans les 5 pages) : ajouter `"telephone": "+32 71 47 47 03"`.
- F3-3 `01-facade` jpg 332 Ko et webp 317 Ko (> 300 Ko) : recompresser.
- F3-4 hover de la marque « De Vous à Nous » du bandeau : couleur, soulignement, opacité identiques avant et après survol (`rgb(20,32,26)|none|1`) : ajouter un état de survol.
- F3-5 chiffres 01 à 04 devant le menu mobile : décoratifs, inchangés.
- F3-8 mobile : la photo anonyme (main) précède « Le chef » à 390 px ; l'intercaler après « Poussez la porte » ou avant « Repères », ou lui donner une légende qui la détache du chef.
- F3-9 « De vous, qui poussez la porte, à nous, qui cuisinons et servons. » : exégèse du nom que F2-3(b) demandait de retirer ; à supprimer ou à reformuler sans interprétation.
- F3-2 `og.png` (193 Ko, régénéré à 11:23) non revérifié visuellement.

### Faux positifs (inchangés)
`robots.txt` et sitemap « absents » (sitemap-index.xml présent), « 404 sans h1 » et contraste de la 404 brute de `serve.mjs` (la vraie `404.html` : lang, title, h1, mention, logo, noindex), 7 + 4 « contrast à revoir » axe en `incomplete` sur le bouton à fond en pseudo-élément.

## Mesures
- 5 pages : `noindex`, mention « Maquette KYW, certaines données sont illustratives », `kyw-signature` x1, `<html lang="fr">`, un seul `h1` : tous présents. Titres et descriptions uniques.
- 4 pages x 2 largeurs (1440, 390) : scrollWidth = largeur, h1 = 1, 0 cible < 24 px, 0 erreur console, 0 réponse >= 400. Routes 200 (accueil, carte, histoire, réservation, sitemap-index, og.png), page inexistante 404.
- LCP mobile accueil 1124 / 1088 / 1184 ms, carte 2036 / 2080 / 1980 ms.
- QA : CLS 0 à 0,016, 0 requête en échec, audit FAIL 0 et WARN 7 (dont 4 liés à F2-4).

## Ce qui est bien (à ne pas casser)
1. La pile « vous / nous » et la lettre qui roule, tenue du hero au pied, au rideau et à la 404.
2. L'honnêteté des données : aucun avis, aucune récompense ni chiffre inventé ; horaires marqués « à confirmer » ; la réservation s'en tient au téléphone.
3. La carte : menu dégustation en lignes « ou », suggestions en deux colonnes, prix tabulaires, lisible à 390 px.
