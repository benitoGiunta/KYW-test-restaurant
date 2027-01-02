# Revue raw-skills · Le Zorba (Jambes) · passe 2

Verdict : **A_CORRIGER**

Lecture en une ligne de l'idée du site : la façade aux néons bleus devient le site (titres « allumés », fenêtres, frises en marches, fond nuit, crème et brique).

Périmètre : QA-revue2 et ses planches (build exit 0), puis scripts ciblés sur les 5 pages (accueil, carte, infos, maison, `404.html`) à 360, 390, 768, 1024, 1440 et 1920 px, carte aussi à 320 px, filtres, défilement, sans JS, mouvement réduit.
Mesures : 0 erreur console, 0 violation axe à 390 et 1440 px (le `color-contrast` de la sonde « 404 » du QA porte sur la réponse brute du serveur), 23 liens dont 0 interne mort, 1 `h1`, `noindex`, mention et logo KYW sur chaque page, 82 plats, `donnees.json` du site identique à celui du dossier pour la carte, CLS 0, LCP mobile 1,0 s.

## Vérification des corrections de REVISION-1

| Finding | État | Preuve mesurée |
|---|---|---|
| R1 filtre | tenu | à 360, 390, 1440 px : moussaka 2/2, végétarien 8/8, « zzzz » 0 ; remise à zéro : 82 lignes au bureau, 17 (2 familles ouvertes) au mobile |
| R2 familles fermées | tenu, avec régression (R18) | « + » devient « − » au toucher |
| R3 appel mobile | tenu | un `tel:` cliquable à chaque pas de 5 % à 390 px ; à 360 px, un seul pas sans (R24) |
| R4 agence voisine | tenu | recadrage 1400 × 1248 relu, plus de texte voisin ; accueil et OG idem |
| R5 histoire inventée | tenu | frise : 1972, 1982, spécialité, rien d'autre |
| R6 accord | tenu | « la famille Sopa Ekrem & Fils vous accueille » |
| R7 recadrages | tenu | scampis et rougets entiers à 390 et 1440 px (photo d'accueil : voir R23) |
| R8 images OG | tenu | quatre OG 1200 × 630 relues, conformes aux pages |
| R9 « boeuf » | tenu | « boeuf » 7, « bœuf » 7 |
| R10 plan | tenu | une avenue et un repère |
| R11 titre | tenu | « À la carte » |
| R12 en-tête mobile | partiel, comme annoncé | 88 px, opaque ; avec la barre des familles, environ 154 px sur 844 (R25) |

## Scores /10
- Design : **7**. Identité néon tenue sur les cinq pages ; le titre de « La maison » touche toujours la photo (planche 1440).
- Usabilité : **7**. Filtre, familles et appel fonctionnent ; le « + » sort de l'écran à 360 px.
- Créativité : **7**. Fenêtres, frises en marches et 404 « fenêtre éteinte » propres à ce lieu.
- Contenu : **7**. Carte et histoire conformes ; un titre de page attribue à la famille une origine non prouvée.
- Technique : **7**. 0 erreur, 0 axe, CLS 0 ; débordement horizontal sur la carte à 360 px.

## Findings

### F0 bloquant
Aucun.

### F1 majeur

**R18. Régression : la carte déborde à 360 px, le « + » de « Suppléments » est coupé.**
- Où : `src/pages/carte.astro:169-175` (`summary` en flex, `gap: 16px`, plus le `::after` « + » ajouté pour R2).
- Preuve : à 360 px, `scrollWidth` 373 (tactile) et 372 (fenêtre) pour 360 ; le `summary` « SUPPLÉMENTS 9 CHOIX » mesure 352 px pour 320 ; capture : « + » tronqué au bord droit. Avec `::after { content: none }`, `scrollWidth` revient à 360. À 320 px : 372, où des prix longs (« 6,00 € enfant, 9,00 € adulte ») dépassent aussi. Rien à 375 et 390 px. La révision n'a pas vu ce cas (`.index` et pseudo-élément).
- Correction : sous 420 px, réduire `gap` (8 px), le corps du `h3` et l'interlettrage de `.famille__nb` (ou masquer le mot « choix ») ; laisser les prix longs passer à la ligne. Vérifier `scrollWidth` = largeur à 320 et 360 px.

**R19. « Une famille grecque » : origine non prouvée (T-invente), non vue en passe 1.**
- Où : `src/pages/maison.astro:15` (`titre`), repris dans `<title>` et les balises de partage (3 occurrences dans `dist/.../maison/index.html`).
- Preuve : « La maison : Le Zorba, une famille grecque à Jambes depuis 1982 ». Ni `dossier.md`, ni `donnees.json`, ni `site-actuel/infos.json` ne disent que la famille Sopa Ekrem est grecque ; seuls la cuisine et le restaurant le sont.
- Correction : « La maison : Le Zorba, restaurant grec familial à Jambes depuis 1982 » (ou « une famille à Jambes depuis 1982 »).

### F2 mineur
Aucun.

### F3 finition
- **R20** (ex-R13). 18 apostrophes droites et 0 courbe sur la carte ; à 1440 px, une ligne de l'introduction de la carte commence par « : pâtes grecques ».
- **R21** (ex-R14). Moyens de paiement et plafond de 6 personnes le soir toujours absents (ce dernier à marquer « à confirmer »).
- **R22** (ex-R15, R17). Lien « Le Zorba, accueil » haut de 15 à 16 px ; meta description de l'accueil à 173 caractères ; titre de « La maison » collé à la photo ; trois « fenêtres » aux trois quarts vides au bureau.
- **R23.** Accueil, « À la carte » : la photo montre des scampis, la liste à côté n'en contient aucun.
- **R24.** À 360 px, vers 20 % de défilement de l'accueil, aucun `tel:` cliquable au centre (probable : CTA du hero presque entièrement passé sous l'en-tête alors que « Réserver » reste masqué, `neon.ts:35`, marge de 90 px).
- **R25** (reste de R12). En-tête sur deux rangées plus barre des familles : 18 % de l'écran à 390 × 844.

R16 (1 px de débordement sur l'accueil) : plus mesuré à 768, 1024 ni 1920 px.

## Ce qui est bien (à ne pas casser)
1. Le filtre de la carte : compte annoncé égal aux lignes visibles, recherche tolérante aux accents et à « œ ».
2. L'identité néon tirée de la façade, désormais sans la publicité voisine, jusque dans les images de partage.
3. Contenu entièrement visible sans JS et en mouvement réduit ; réservation par téléphone assumée, sans faux formulaire.
