# Revue awwwards · Pizzeria Treviglio · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : la pizza en trois couches (sauce, mozzarella, basilic) devenues trois fonds pleins rosso / bianco / verde, titres Tanker géants, ronds de photo, anneau de texte autour de la Margherita, transition de page en cercles concentriques (inchangé depuis la passe 1).

Scores /10 :
- Design 8,5 : accents des grands titres désormais lisibles, anneau entièrement dans le champ (`ptr2/planche-anneau.png`, 1280 et 1536 px) ; identité tricolore intacte (`home/planche.png`).
- Usabilité 8 : 0 violation axe sur 5 pages x 3 largeurs, 1 seul contentinfo, menu mobile et ancres inchangés.
- Créativité 8,5 : transition « napper » et anneau conservés (`d-90-transition-a/b/c`), aucun tic d'AI slop.
- Contenu 8 : décompte juste (6 chapitres, 68 plats = 25+4+9+10+19+1) ; une tautologie introduite par la correction F2-5 (F2-6) ; avis et formulaire toujours honnêtes.
- Technique 8,5 : 0 erreur console, 0 requête en échec, 0 débordement, LCP mobile 1000 ms et CLS 0 (QA-revue2), 214 Ko max.

Couverture : `dist/` (21:02:58) postérieur à tous les fichiers de `src/` (dernier : `site.css` 21:01:51) ; QA-revue2 (21:09) et planches postérieurs au dist, réutilisés (accueil + carte + 404 brute, `home/planche.png` et `d-01-hero.png` lus). Pages absentes du QA et vraie `404.html` : script maison (serveur propre sur le port 4611, launch + axe-core de node_modules + console + requêtes + débordement + balises ; 5 pages x 1440 / 1024 / 390 = 15 contextes, défilement à la molette) ; captures dans `.shots-pizzeria-treviglio-awwwards-revue2/ptr2/`. Le « 0 violation » du QA sur la 404 est remplacé par la vraie `404.html` (0 violation, contraste 4,36:1 = réponse brute de `serve.mjs`, faux positif connu).

## Vérification des corrections de REVISION-1.md

| id | annoncé | verdict | preuve |
|---|---|---|---|
| F1-1 accents | corrigé | CONFIRMÉ | `ptr2/planche-accents-1440.png` et `-390.png` : « LA PÂTE REPOSE », « À TABLE », « ENTRÉES FROIDES / CHAUDES », « LE FOUR, LA PÂTE, LA TABLE », « PAR TÉLÉPHONE » avec accents entiers, 1440 et 390 px |
| F2-1 anneau | corrigé | CONFIRMÉ | bord droit du texte de l'anneau (centre + rayon, insensible à la rotation) : 999 / 1251 / 1335 / 1408 / 1503 / 1701 / 374 px pour 1024 / 1280 / 1366 / 1440 / 1536 / 1920 / 390 ; la boîte englobante en rotation reste ≤ 1363 / 1436 / 1530 (< fenêtre) ; captures 1280 et 1536 : cercle complet, « E » et « M » non collés |
| F2-2 double contentinfo | corrigé | CONFIRMÉ | `<footer>` unique par page dans le dist (grep), `<section aria-label="Coordonnées">` ; axe : 0 violation, `footers=1` sur 15 contextes |
| F2-3 décompte | corrigé | CONFIRMÉ | accueil : « La carte, en 6 chapitres », « 68 plats », lignes 25/4/9/10/19/1 = 68, « Accompagnements 1 plat 3 € » (singulier, prix unique) ; carte : « 68 plats en 6 chapitres » |
| F2-4 photos agrandies | corrigé | PARTIEL | hero et photo 08 : 340 px pour 340 px source, ratio 1 (1440 et 1920) ; la photo 04 (source 300 px) passe à 319 px à 1440 et 340 px à 1920 (x1,13, `.pair__b .disc` plafonné à 340 et non 300) : F3-5 |
| F2-5 voûte | corrigé | CONFIRMÉ MAIS DÉFAUT NEUF | `voûte` absent des 5 pages ; mais voir F2-6 |

## Findings

### F2 (mineur)
- **F2-6 · Tautologie introduite par la correction F2-5.** `src/data/site.ts` (diff de REVISION-1) : « Elle part au four à bois, dans le four à bois en briques, et ressort croustillante » (a-propos). Le même groupe est dit deux fois. Correction : « Elle part dans le four à bois en briques, et ressort croustillante sur les bords. » (le `sujet` de la photo 08 dit bien « four à bois en briques », donc pas d'invention).

### F3 (finition, non traités en révision 1, inchangés)
- **F3-1** `public/og.png` rogné (sous-titre coupé, boutons en bas) ; recomposer 1200 x 630.
- **F3-2** Répétition accueil / a-propos (« La pâte repose… ») et héros « Le four » très vide sous 3 paragraphes.
- **F3-3** Survol sans retour sur le lien courant (« Carte » sur la page carte).
- **F3-5** Photo 04 (source 300 px) affichée à 319 à 340 px : plafonner `.pair__b .disc` à 18,75 rem.

### Faux positifs écartés
- `skipLinkFirst: false`, « no robots/sitemap » (présents dans le dist), 404 brute de `serve.mjs` (4,36:1, cible 128x20), `kyw=0` du sélecteur `.kyw-signature` de mon script (logo présent : 1 `kyw-signature` + 1 `kyw-footer__logo` par page, grep du dist), `naturalWidth` 0 des images lazy avant défilement.

## Critères PUBLIABLE
Build OK (dist présent, 5 pages + 404) · 0 erreur console · 0 requête en échec · 0 débordement (scrollWidth ≤ fenêtre, 0 élément hors champ hors anneau) · 0 violation axe · 0 fait faux (68 plats inchangés vs passe 1, textes modifiés relus) · 0 invention · mention « Maquette KYW, certaines données sont illustratives » + logo KYW + `noindex, nofollow` sur les 5 pages · 1 h1, `lang="fr"`, 0 texte à opacité 0 après révélation.

## Ce qui est bien (à ne pas casser)
1. Grammaire tricolore, titres Tanker, ronds de photo, transition en cercles concentriques.
2. Contenu fidèle à `donnees.json`, vouvoiement, ton propre à la maison, honnêteté sur avis et formulaire.
3. Sobriété technique : 214 Ko max, LCP mobile ~1 s, CLS 0, pas de loader ni de GL superflus.
