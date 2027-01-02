# Revue raw-skills · Le Méchoui · passe 1

Verdict : **A_CORRIGER** (F0 : 0, F1 : 5, F2 : 8, F3 : 7)

Lecture en une ligne de l'idée du site (sans DESIGN.md) : l'enseigne du logo (capitales espacées, filet, serif) devient une broche où sont enfilées les pièces des plats composés, sur un fond de braise, au service de la commande en ligne.

Preuves : `QA-revue1.md`, planches `.shots-le-mechoui-raw-skills-revue1/`, captures ciblées `/tmp/claude-0/s/375797528405/scratchpad/rev1m/` (avis, infos et 404 du site, absentes de QA-revue1 ; `d-` 1440x900, `m-` 390x844, `t-home` 320x640). Chemins relatifs ci-dessous : `src/` du site.

## Scores /10
- Design : 6,5. Système broche, filet et braise cohérent, mais le héros bureau est mal composé (F1-5).
- Usabilité : 6,5. Commande toujours à portée, mais navigation mobile à moitié effacée (F1-4) et barres fixes lourdes (F2-1).
- Créativité : 7,5. La broche et l'enseigne sont propres à ce restaurant (`d-404-vp`, OG).
- Contenu : 6. 59 plats et prix conformes, mais un titre d'horaires faux, des horaires donnés comme sûrs et deux labels inventés.
- Technique : 8. Build OK, 0 erreur console, 0 lien mort sur 20, 0 débordement de page, CLS 0, axe sans violation grave.

## Findings

### F1 majeurs
- **F1-1 · T-faux** · `pages/infos.astro:26`. Le titre « Midi et soir, sauf le mardi » contredit le tableau juste à côté : le mercredi midi est fermé (`c.png`, dossier : mercredi 18 h à 22 h). Correction : « Fermé le mardi, le mercredi midi aussi » ou équivalent exact.
- **F1-2 · horaires non confirmés présentés comme sûrs** · `pages/infos.astro:26-38`, `site.ts:56` (pied). Le dossier marque les 7 jours « à confirmer » (sources contradictoires, Restaurant Guru dit « temporairement fermé »). La seule réserve est « Un doute sur l'ouverture du jour ? ». Correction : « Horaires indicatifs, à confirmer par téléphone » sur la page infos et dans le pied.
- **F1-3 · T-inventé non marqué** · `pages/carte.astro:22` « La pièce du chef » et `pages/index.astro:35` « cinq pièces maîtresses » (dont Baklawa et Doigts de la mariée). Aucun chef ni plat signature au dossier. Correction : libellés factuels (« Le plus garni », « Cinq plats de la carte »).
- **F1-4 · navigation mobile effacée** · `styles/global.css:254`. Le masque en dégradé (85 %) reste actif sans défilement : à 390 px, « Infos & accès » finit à x=364 dans un nav qui s'éteint à x=370, « ès » quasi invisible sur les 5 pages (`b.png`). À 320 px, nav 344 px dans 280 px : seul « Infos » se devine (`t-home`). Correction : les 4 liens entiers à 320 et 390 px (écart ou corps réduit, ou passage à la ligne), sans masque.
- **F1-5 · héros bureau** · `pages/index.astro:25-26`, `global.css:101-107`. La photo (996x224, à partir de x=237) laisse un vide à gauche et la broche (y 565 à 628) passe en plein sur la photo (y 485 à 709) : les pastilles masquent les brochettes et le poulet (`d-home-vp`). Lecture d'un désalignement. Correction : photo calée sur la grille (pleine largeur du contenu), broche sous la photo ou à cheval sur son bord bas.

### F2 mineurs
- **F2-1 · barres fixes mobiles** : en-tête 112 px + barre basse 68 px = 180 px sur 844 (21 %) ; sur la carte, l'index ajoute 68 px, soit 248 px (29 %, près de 39 % à 320x640). Correction : en-tête non collant ou réduit à une ligne au défilement.
- **F2-2 · photo floue sur mobile** · `pages/index.astro:25`. `sizes="100vw"` avec un recadrage 2,3:1 d'une source 1600x360 : image 390x87 affichée en 350x152 (x1,75 à DPR 1, environ x1,3 à DPR 2 et 3). Correction : `sizes` d'environ 200vw en mobile, ou recadrage dédié.
- **F2-3 · photo générique non signalée** : `grillades.jpg` est le bandeau de banque Takeaway (`data/restaurants/le-mechoui/photos/index.json` : « pas une photo du restaurant », « marqué placeholder »). Rien sur la photo ne le dit. Correction : mention « Photo d'illustration » et marquage placeholder ; droits à vérifier avant publication réelle.
- **F2-4 · fausses pastilles de navigation sur la 404** · `pages/404.astro:11`. « Accueil, Carte, Avis, Infos » ressemblent à des boutons mais sont des `<li>` de texte (`d-404-vp`, `m-404-vp`). Correction : en faire des liens.
- **F2-5 · broche cassée en rangées** : héros mobile sur 3 rangées dont « Poulet » seul (`m-home-vp`), « Couscous mixed grill » sur 2 rangées au bureau (`d-carte-full`), « Infos » seul sur la 404 mobile. La signature se lit mal. Correction : pastilles et écarts plus serrés, ou broche verticale en mobile.
- **F2-6 · JSON-LD sans horaires** · `site.ts:72-83`. Aucun `openingHoursSpecification` (grep : 0). Correction : l'ajouter, avec la même réserve que F1-2 sur la confirmation.
- **F2-7 · axe modéré** : `landmark-no-duplicate-contentinfo` sur les 5 pages (`.pied` et pied KYW, `blockquote > footer`), `region` sur `.barre-mobile` en mobile. Correction : `.pied` en `div` (ne pas toucher au paquet KYW), signature de citation hors `<footer>`, barre dans un `nav` ou `aside` nommé.
- **F2-8 · plan d'accès** · `global.css:208-214`. Un trait et « 17-18 » : aucun repère utile. La pointe est détachée du trait au bureau (`c.png`) et double en mobile (`plan.png`). Correction : raccorder la pointe et ajouter un repère vérifié, ou réduire le bloc.

### F3 finitions
- **F3-1** · `site.ts:70` : Google affiche « 4/5 » à côté de « 3,8/5 » ; écrire « 4,0 » et dater le relevé des notes (`pages/avis.astro`).
- **F3-2** · ponctuation insécable : le « » » tombe seul à la ligne dans la citation d'accueil mobile (`pages/index.astro:47`, planche m-04) ; « 100 / % » coupé à 320 px (`index.astro:23`).
- **F3-3** · `site.ts:65` : les avis clients sont réécrits (« bonne brochettes » corrigé). Citer tel quel ou signaler la correction.
- **F3-4** : « Kèfta » (tajines) et « Kefta » (pastilles) ; logo « Le Mechoui » sans accent face à « Le Méchoui » ailleurs (logo réel, à signaler au client).
- **F3-5** · `pages/carte.astro:13` : « du couscous aux douceurs » alors que la carte finit par les boissons et que les suppléments précèdent les entrées. Remonter les entrées.
- **F3-6** · `pages/index.astro:45` : sur-titre « Cent pour cent » dans le `h2`, qui se lit « halal, généreusement servi. » ; « généreusement » vient d'un seul avis. Sur-titres en capitales devant presque chaque titre.
- **F3-7** · `site.ts:56` : « midi et soir les autres jours, le mercredi soir seulement » est confus. Proposer « Fermé le mardi. Mercredi : le soir. Autres jours : midi et soir. »

## Écarté après vérification
- La violation de contraste (4,36:1) relevée par QA-revue1 sur la « 404 » vient de `dist/404.html` racine, servie par `serve.mjs`. La 404 du site (`dist/le-mechoui/raw-skills/404.html`, routée par `vercel.json`) n'a aucune violation grave.
- Mention KYW, logo, `noindex` (5 pages sur 5), un seul `h1` par page, focus visible, mouvement réduit : conformes. Aucun tiret cadratin.

## Ce qui est bien
1. La broche composée à partir des descriptions réelles des plats (héros, vedette, OG) : propre à ce restaurant.
2. La carte complète et lisible : 7 rubriques ancrées avec compteurs, prix alignés, noms de boissons nettoyés (`d-carte-full`).
3. La commande toujours à un geste (en-tête, barre mobile avec « Appeler ») et des états de survol nets et distincts par rôle.
