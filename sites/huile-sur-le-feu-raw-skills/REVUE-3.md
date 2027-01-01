# Revue raw-skills · L'Huile sur le Feu · passe 3
Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : une boutique d'huiles devenue table, où chaque assiette pend à son huile et où l'arche de la façade encadre les photos.

## Scores /10
- Design 8 : sept flacons nommés (1440, 390), hero et bandes cohérents sur les planches ; seule la 404 colle son disque au titre.
- Usabilité 8 : 17 liens internes, 0 mort ; barre des rubriques cachée à 320 px (R20).
- Créativité 7 : chaîne d'étiquettes, flacons, arches, 404 « Ce flacon est vide ».
- Contenu 8 : la rangée dit enfin ses huiles ; avis tiers et alt « cuisine ouverte » restent à confirmer.
- Technique 9 : 0 erreur console, 0 requête en échec, 0 débordement (5 pages x 8 tailles, 320 à 1920) ; axe complet à 390 et 1440 : seulement un repère `contentinfo` en double (moderate) ; CLS 0 et LCP mobile ~1 s (QA-revue3).

## Vérification de REVISION-2
| id | verdict | preuve |
|---|---|---|
| R15 | tenu | 7/7 noms (`elementFromPoint` 4/4) à 320, 360, 390, 768, 1024, 1280x720, 1440 et 1920 ; contenus dans le flacon (marge latérale 18 px au minimum), 56 px au-dessus du disque ; captures de la rangée relues à 390, 1280 et 1440 |

Build (QA-revue3) : réussi, 5 pages. Maison, infos et 404.html, absentes du QA, capturées à 390 et 1440. Mention, logo KYW, noindex et un seul h1 sur les 5 pages. Prix non reconfrontés : REVISION-2 n'a touché qu'au CSS des flacons (passes 1 et 2 : 0 écart après R2).

## Findings
### F0 (bloquant)
Aucun.

### F1 (majeur)
Aucun.

### F2 (mineur)
- **R20 · À 320 px, la barre des rubriques de la carte disparaît sous l'en-tête.** « Réserver » passe sur une seconde ligne (48 à 92 px), la partie collée de l'en-tête monte à environ 99 px alors que les rubriques collent vers 51 px : au défilement, il n'en reste qu'un liseré. Preuve : capture ciblée 320x640 de `/carte/` après `scrollTo(0, 1500)`. À 340 px tout tient sur une ligne. Limite de R7, non liée à REVISION-2. Correction attendue : sous 340 px, faire tenir les quatre entrées sur une ligne (`gap` et marges des liens réduits dans l'en-tête, `src/styles/global.css`), puis vérifier à 320.

### F3 (finition)
- **R10** (persiste) Deux repères `contentinfo` sur les 5 pages : `<footer>` de `Pied.astro` en `<div>`.
- **R11** (persiste) Alt du hero « en cuisine ouverte » : « à confirmer » au dossier.
- **R12** (persiste) Plan d'Infos imaginaire, « n° 19 » barré par le pointillé.
- **R13** (persiste) Accueil : phrase d'horaires deux fois à la suite.
- **R16, R17, R18** (persistent, non traités, non remesurés) : marge d'ancre de la carte, libellé Linguine en petit corps, « Feu » seul sur sa ligne à 390.
- **R19** (persiste) Extrait d'avis Mapstr classé « tiers non vérifié » : à faire confirmer par le client.
- **R21** De 900 à 1359 px, la rangée de La maison défile sans la mention « Faites glisser » (masquée dès 900 px, `global.css:294-295`) ; à 1280 le 7e flacon est coupé à mi-disque (`rangee-1280`). La coupe sert d'indice ; à défaut, étendre la mention jusqu'à 1359 px.
- **R22** 404 : le disque « Erreur 404 » touche le titre (écart 0 px à 320, 390 et 1440) ; ajouter une marge.

## Ce qui est bien
1. La rangée de flacons se lit : huile, plat, prix, posés sur l'étagère.
2. Carte exacte et lisible, bandes défilantes utilisables au clavier (acquis R3).
3. Hero sans recouvrement et pages pratiques claires (tableau d'horaires, numéro en grand).

Faux positifs écartés : « Réserver (nouvel onglet) » hors fenêtre (texte réservé aux lecteurs d'écran, bouton bien dans l'écran) ; contraste de la « 404 » du QA (page brute de `serve.mjs`).
Hypothèses : « depuis 2005 » et l'authenticité des photos restent à confirmer par le client (couvertes par la mention de maquette) ; le site est jugé publiable en tant que maquette, R19 à lever avant une mise en ligne réelle.
