# Revue raw-skills · Loco (Loco Lunch) · passe 3

Verdict : A_CORRIGER (F0 0 · F1 0 · F2 1 · F3 8)

Le seul défaut qui empêche PUBLIABLE (débordement de 14 px) est dans `packages/kyw-footer`, hors du site : aucune révision du site n'est nécessaire.

Lecture en une ligne de l'idée du site : le mur de carreaux L-O-C-O du comptoir sert de système (héros, formules, 404) et la carte se lit par trois niveaux de prix.

Sources : `QA-revue3.md` et ses planches (accueil, carte) ; mesures ciblées sur serveur local (ports 4533 et 4534, arrêtés) : 5 pages, 320 à 1920 px par pas de 4 à deux hauteurs, 17 formats pour le bouton, captures de l'accueil, de Loco, d'Infos et de `404.html`, axe à 390, 768 et 1440, comparaison avec le build de la révision 1 (`4ca86676b`).

## Vérification de REVISION-2

| id | annonce | état | preuve |
|---|---|---|---|
| 1 débordement page Loco | corrigé | **tenu** | aucun débordement de 880 à 1040 px ; photo entière et non déformée à 900×600, 932×430, 960×540, 1000×700, 1440×900 |
| 2 bouton du héros | corrigé | **tenu** | 261×72 sur deux lignes propres (libellé, puis numéro sans « · ») à 768×1024, 820×1180, 900×600, 960×540, 1024×521, 1180×520, 1366×560 ; 393×48 à 844×390, 932×430, 1024×768, 1440, 1920 ; 261×48 sous 768 px ; balayage 320 à 1920 px (hauteurs 500 et 800) : 0 sortie de cadre ; largeur et lignes du `h1` identiques à la révision 1 sur 8 formats |
| 3 pied KYW 484 à 520 px | impossible dans le site | **confirmé, toujours présent** | 14 px de débordement sur les 5 pages ; `kyw-footer.css:8` empile toujours à 480 px seulement |

## Lignes de QA-revue3 écartées (faux positifs)
- « F0 » `<h3>` dupliqué « T’chin T’chin » : le HTML contient le nom du plat une seule fois (`<h3>T’chin T’chin</h3>`).
- Contraste 4,36:1 et cible de 128×20 px sur la 404 : c'est la 404 racine servie par `serve.mjs` ; `404.html` du site n'a que l'alerte `region` (`vercel.json` route vers elle).
- `robots.txt` et sitemap absents : présents dans `dist/loco-lunch/raw-skills/`, l'audit les cherche à la racine.

## Scores /10
- Design : 8. Bouton du héros désormais bien composé, carreaux et palette tenus (captures 768 à 1366).
- Usabilité : 8. Numéro lisible, page Loco sans défilement latéral ; reste 14 px entre 484 et 520 px.
- Créativité : 7. Mur de carreaux, 404 « Ce carreau manque au mur », choix du format sur la carte.
- Contenu : 8. Aucun texte modifié depuis la passe 2 (0 écart avec `donnees.json`), mention présente sur les 5 pages.
- Technique : 8. 0 erreur console, 0 réponse >= 400, 5 liens internes en 200, axe : seulement `region` (modéré), `noindex`, un `h1` par page, CLS 0, LCP mobile 1028 ms au plus (QA).

## Findings

### F0
Aucun.

### F1
Aucun.

### F2
1. **Pied KYW : débordement de 14 px entre 484 et 520 px, 5 pages** (`img.kyw-footer__logo`). Fichier : `packages/kyw-footer/kyw-footer.css:8`. Correction, par la session mère : `flex-wrap: wrap` ou seuil à 560 px, puis rebuild. Ne pas surcharger dans le site.

### F3
2. **Texte agrandi à 200 % (taille de police seule) : le bouton du héros sort plus qu'avant** (effet de `white-space: nowrap`, `site.css:83`). Bouton de x=16 à 491 à 320 et 390 px (432 en révision 1) ; débordement de page 171 et 101 px (112 et 42 avant : défaut en partie antérieur). Correction : n'appliquer `nowrap` qu'à `.num`, ou dans une requête de conteneur en `px`.
3. Fenêtres basses (960×540, 1024×521, 1180×520, 1366×560) : titre sur quatre lignes avec « rue de » seul (antérieur, identique en révision 1).
4. Téléphone en paysage (844×390) : le mur L-O-C-O disparaît du héros.
5. Fenêtres basses au bureau (1366×560) : larges bandes noires de chaque côté du mur.
6. Infos à 390 px : « Rue de / Bruxelles 80, / de 11 h à 14 h », adresse et horaires mêlés dans le `h1`.
7. Carte : les puces « dès 5,50 € / 6,50 € / 7 € » et « Première, Deuxième, Troisième formule » n'apprennent rien de plus que le prix.
8. Carte : « Le pain de viande maison » reste tautologique sous la photo de trancheuse.
9. Bouton collant mobile hors de tout repère (axe `region`, modéré).

Le point « Troisième formule reste marquée après retour en haut » (passes 1 et 2) n'est pas reproduit à la molette à 390 px (première formule marquée) : retiré du compte.

## Ce qui est bien (à ne pas casser)
- Le bouton à deux lignes du héros étroit et les colonnes `minmax` de la page Loco.
- La carte complète avec l'index mobile en trois colonnes et « Je le prends en ».
- Le numéro en grand sur Infos, `noindex`, mention et pied KYW partout.
