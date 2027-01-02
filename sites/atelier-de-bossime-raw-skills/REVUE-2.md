# Revue raw-skills · L'Atelier de Bossimé · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 2 F2, 8 F3)

Les corrections annoncées tiennent, sauf F2-4 (partiel, comme déclaré). La correction de l'en-tête mobile (F2-9) a créé un chevauchement sous 360 px.

Lecture en une ligne de l'idée du site : les trois accents du logo comptent les « moments » du repas, et leur pente découpe les photos et les sections d'une ferme gastronomique en aubergine, lin et brique.

## Scores /10
- Design : 8. Le titre d'accueil est net et reste hors de la photo à toutes les largeurs testées (`hero.png`, 900 à 2560 px).
- Usabilité : 6. Tout est à un clic dès 360 px, mais à 320 et 340 px la navigation se superpose au logo et au bouton Réserver.
- Créativité : 7. Le compteur d'accents reste propre au lieu ; le bandeau de chiffres générique est parti.
- Contenu : 8. Contresens, horaires du samedi, services des menus et infos pratiques corrigés.
- Technique : 8. 0 erreur console, 0 lien interne mort, 0 violation axe sérieuse, CLS 0, LCP mobile 1,2 s au plus (QA) ; débordement à 320 px.

## Vérification des corrections de REVISION-1

Mesures sur 5 pages à 320, 360, 390, 641, 700, 768, 899, 900, 1024, 1280, 1440, 1920 et 2560 px ; axe complet à 320, 390 et 1440 px.

| id | état | preuve |
|---|---|---|
| F1-1 accents sur le h1 | tenu | `.e-accent` absent ; `hero.png` |
| F1-2 titre sur la photo | tenu | recouvrement 0 px à toutes les largeurs |
| F1-3 paragraphe décentré | tenu | écart des centres h2 / p : 0 px |
| F1-4 contresens livret | tenu | « Composez votre menu sur le livret remis à table » |
| F1-5 bande d'assiettes au clavier | tenu | atteinte par Tab, contour 3 px, flèches : `scrollLeft` 250 ; axe sans violation sérieuse |
| F2-1 « Deux services… » | tenu | « Midi et soir en semaine, le samedi soir » |
| F2-2 plan d'accès | tenu | ferme à l'est, légèrement sous Namur |
| F2-3 services des menus | tenu | accueil conforme à `donnees.menus` |
| F2-4 photos agrandies | partiel, déclaré | 1440 DPR 1 : aucune au-delà de x1,15 ; carte à 390 DPR 3 : x1,35 à x1,75 |
| F2-5 JSON-LD horaires | tenu | `openingHoursSpecification` présent sur les 5 pages (ouvertures seules) |
| F2-6 « Bon à savoir » | tenu | escalier, groupes, chiens sur Venir |
| F2-7 distinction attribuée | tenu | « Ludovic Vanackere, élu jeune chef… » |
| F2-8 bandeau de chiffres | tenu | « Le potager et la ferme » en texte, « 8 tables » retiré du bandeau |
| F2-9 en-tête mobile | tenu en hauteur (57 px), **régression** | voir F1-A et F2-B |
| En-tête opaque | tenu | aucun `color-contrast` |

`noindex`, mention et logo KYW présents sur les 5 pages, un seul `h1` par page.

## Findings

### F1 (majeur)
- **F1-A · En-tête mobile : liens superposés à 320 et 340 px.** `src/styles/global.css:87-94`, toutes les pages. « La carte » s'imprime sur « Bossimé » (recouvrement de 14 px à 320, 4 px à 340) et « Venir » passe sous le bouton Réserver à 320 px. Preuve : captures `tete-320` et `tete-340` et boîtes des liens ; `scrollWidth` ne le signale pas. À 360 px, il reste 6 px entre le logo et « La carte ». Correction : sous 360 px au moins, navigation sur une seconde rangée (`flex-wrap: wrap`, `.entete__nav { order: 3; flex-basis: 100% }`) ou corps et espacements réduits jusqu'à ce que les boîtes ne se touchent plus ; vérifier à 320, 340 et 360 px.

### F2 (mineurs)
- **F2-A · Débordement à 320 px sur l'accueil et Venir.** `global.css:108` : le h1 est coupé à « gastronomiqu » (bord droit du texte à 347 px, page élargie de 27 px). `global.css:237-241` : la colonne Soir du tableau des horaires sort de l'écran (352 px, « dès 19 h » rogné). Preuve : `320-home`, `320-infos`. Déclaré en reste par REVISION-1, non testé en passe 1. Correction : sous 360 px, `.scene h1 { font-size: min(var(--t-h1), 11.5vw) }` et cellules du tableau en `padding-inline: 8px` avec un corps réduit pour les jours.
- **F2-B · Logo d'en-tête mobile de 64 × 21 px.** `global.css:90`. Le lien d'accueil est sous la cible de 24 px sur les 5 pages (aussi relevé par QA-revue2), et « Restaurant » et « Ferme gastronomique » sont illisibles. Correction : donner au lien `min-height: 44px` (flex centré) et servir sous 640 px une version du logo sans les sous-lignes, ou élargir le logo une fois la navigation passée sur sa rangée.

### F3 (finitions)
- **F3-1** · axe « moderate » `landmark-no-duplicate-contentinfo` sur les 5 pages (`.pied` ; sur la ferme, `blockquote > footer`). Non traité depuis la passe 1.
- **F3-2** · « Emploi de qualité et talents » (La ferme) reste du jargon recopié.
- **F3-3** · « Il a grandi avec elle » (chapeau de La ferme) reste du remplissage.
- **F3-4** · Citation d'accueil alignée à droite sur mobile (`global.css:152`).
- **F3-5** · Images OG en serif de repli (signalé en passe 1, non traité, non revérifié).
- **F3-6** · Le grand « E » n'a pas l'accent du « é » du logo.
- **F3-7** · Photos de la carte agrandies à 390 DPR 3 (reste de F2-4, sources de 600 à 641 px de haut) : à garder tel quel faute de meilleurs originaux.
- **F3-8** · « 120 en dînatoire debout » (Venir, « Bon à savoir ») se lit mal. Proposition : « 120 debout en formule dînatoire ».

## Ce qui est bien (à ne pas casser)
1. La grille d'accueil dès 900 px : titre sur l'aplat, photo jusqu'au bord, bouton Réserver visible sans défiler à 900 × 900, 1024 × 600 et 1440 × 900.
2. La page « Venir » : tableau midi et soir, téléphone en grand, « Bon à savoir », plan désormais juste.
3. Le compteur d'accents par formule avec les prix réels, identique sur l'accueil et la carte.

## Hypothèses et limites
- `DESIGN.md` non lu. QA-revue2 réutilisée (captures postérieures au build) ; La ferme, Venir, 320 px et les héros mesurés par scripts ciblés.
- LCP, CLS, survols et mouvement réduit repris de `QA-revue2.md`, non remesurés.
- La violation de contraste « 404 » de QA-revue2 vient de la 404 racine servie à une adresse inexistante, pas du `404.html` du site (propre à axe) : non retenue.
