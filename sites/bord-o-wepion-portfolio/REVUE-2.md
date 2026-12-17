# Revue portfolio · Bord'O (Wépion) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relire DESIGN.md) : une brasserie « au fil de l'eau » : jauge de niveau de la Meuse, vagues entre sections, frise « marée des services » avec curseur « maintenant », plan schématique de la rive ; bleu Meuse, serif et mono. Inchangée depuis la passe 1, la signature est tenue.

Périmètre de la preuve : `dist/` (16:33) postérieur à REVISION-1 (16:32) et à tout `src/` ; QA-revue2 (captures de 16:35) postérieur au dist, donc réutilisé (accueil, carte). QA-revue2 ne couvre pas écailler, terrasse, histoire, réservation, 404.html : mesure maison sur les 7 pages et `404.html` à 1440, 768 et 390 px (axe-core complet après défilement par 300 px, console, requêtes, débordement, cibles < 24 px, texte à opacité 0, h1, lang, noindex, mention, logo, 22 liens internes), captures d'élément et planches dans `.shots-bord-o-wepion-portfolio-revue2/cible/` (planche-d.png, planche-m.png, planche-pages-d.png). Aucune nouvelle mesure de LCP/CLS : build inchangé depuis QA-revue2 (LCP mobile 1060 ms, CLS 0,031 max).

Scores /10 :
- Design 7 : signature fluviale intacte (planche-pages-d.png), bloc équipe réduit à un nom et un rôle mais encore ~558 px de bleu presque vide à 1440 (`cible/d-equipe.png`), eyebrows encore présentes.
- Usabilité 8 : 0 débordement sur 24 cas (7 pages + 404, 3 largeurs), 0 cible < 24 px, 0 lien mort sur 6 cibles internes, barre mobile conservée.
- Créativité 8 : marée des services, jauge, plan ; le dimanche « continu » est désormais lisible dans la frise (`cible/d-maree.png`).
- Contenu 8 : les 2 énoncés faux/inventés sont supprimés, 0 « composante », 0 tiret cadratin ; reste un hero dont la citation « depuis la terrasse » extrapole légèrement le dossier (F3-8).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation `critical`, mais 1 `serious` `aria-prohibited-attr` sur l'accueil (F2-1) et `landmark-no-duplicate-contentinfo` partout (F3-1).

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F0-1 phrase horaires | OK | `dist` : 0 « se privatise / se repose » ; accueil et réservation : « Le dimanche et les jours fériés, la cuisine reste ouverte en continu de 12h00 à 22h30. » = `donnees.json` (dimanche 12:00-22:30) ; visible sous la frise, desktop et 390 px (`cible/d-maree.png`, `m-maree.png`) |
| F0-2 écailler | OK | `ecailler.astro` : « Trois plateaux pour deux personnes, à déguster sur place ou à emporter. » ; « mayonnaise » ne reste que dans « Œufs mayonnaise truffés » et un plat « homard » de `donnees.json` (2 occurrences) ; 0 « beurre demi-sel » |
| F2-1 composantes | OK | 0 « composante » sur les 6 pages (texte visible) |
| F2-2 bloc équipe | OK avec réserve | panneau « S » supprimé : section « Celui qui porte la maison » = titre + « Semih / Porteur du projet · nom de famille non communiqué », 558 px à 1440, 353 px à 390 (la mesure annoncée, 53/69 px, est celle de la liste seule) ; reste un grand aplat bleu peu rempli (F3-7) |
| F2-3 « continu » | OK | frise, infobulle (`aria-label` du segment) et badge : « Dimanche CONTINU 12H00 À 22H30 » ; les autres jours restent « Midi / Soir » ; titre de section « Midi et soir, au rythme de la Meuse » toujours cohérent |
| F2-4 eyebrows et numéros | PARTIEL | numéros : 0 `.index__num` sur carte, écailler, réservation (OK, ceux du plan conservés). Eyebrows retirées : « La carte » (accueil), « L'équipe », « En quatre points », « Ce qui compte ici ». Restent sur l'accueil : « Marée des services », « Le Comptoir de l'Écailler · du 5 décembre au 1er janvier », « Bon à savoir », « Le plan », « Réserver » ; écailler : 3 ; réservation : 3 ; carte : « La carte » ; histoire : « La maison », « Derrière Bord'O ». Chacune porte parfois une info (dates, lieu), mais la mécanique « eyebrow au-dessus de chaque titre » demeure |

Aucune régression introduite par la révision : 0 débordement, 0 texte à opacité 0, `lang=fr`, un seul h1, noindex, mention « Maquette KYW, certaines données sont illustratives » et un seul logo `.kyw-footer__logo` sur les 8 pages.

## Findings (triés par gravité)

### F0 : aucun
### F1 : aucun

### F2 (mineurs)
- **F2-1 · Accessibilité · `aria-prohibited-attr` (serious).** `src/pages/index.astro:106` : `<p class="citation" data-split="chars">` reçoit un `aria-label` de SplitText alors que `p` n'a pas de rôle (axe, accueil à 1440, 768 et 390, `.logs/bow-p2-aria.log`). Manqué à la passe 1 (non lié à la révision). Correction : option `aria: 'none'` de SplitText sur ce nœud (le texte reste lu) ou `role="text"`/`<blockquote>` avec `aria-label` retiré.
- **F2-2 · F2-4 résiduel · eyebrows.** Voir tableau ci-dessus : au moins « Bon à savoir », « Le plan », « Réserver » (accueil) et « À la carte » (écailler) répètent ou doublent le titre. Correction : les retirer ou les fusionner au titre ; garder celles qui portent une information (dates du Comptoir).

### F3 (finitions)
- **F3-1** (inchangé, passe 1) `landmark-no-duplicate-contentinfo` (moderate) sur 8 pages × 3 largeurs ; `region` (moderate) à 390 px sur 6 pages (barre Réserver/Appeler hors landmark) ; deux `<footer>` par page.
- **F3-2** (inchangé, non traité) titre du hero collé aux bords à 1440 ; **F3-3** photo `terrasse-parasols.webp` de 1125 px en hero 1440 (PIL : 1125×693) ; **F3-4** boutons du hero en panneaux détachés ; **F3-5** `GeoCoordinates` illustratifs dans le JSON-LD (1 occurrence sur l'accueil).
- **F3-6** `cible/d-maree.png`, `m-maree.png` : l'étiquette « MAINTENANT » est posée entre les lignes mercredi et jeudi et mord sur le bas de la barre du soir du mercredi (le trait est bien sur jeudi) ; à remonter de quelques px ou à placer à gauche du trait.
- **F3-7** « nom de famille non communiqué » est une note de production affichée au visiteur ; la remplacer par « Porteur du projet » seul. Section équipe haute pour une ligne (558 px à 1440) : padding à réduire.
- **F3-8** `site.ts:628` citation « Vue sur la Meuse et le château de Dave, depuis la salle comme depuis la terrasse » marquée `placeholder: false` : le dossier (l. 14 et 36) étaie la vue depuis la salle, « terrasse » y est listée sans vue précisée ; dire « depuis la salle » ou marquer illustratif.
- Audit QA-revue2 : 0 FAIL, 10 WARN (horaires répétés en pied, normal ; « pas de robots/sitemap » = faux positif, fichiers présents dans `dist/bord-o-wepion/portfolio/`).

## Ce qui est bien (à ne pas casser)
1. La signature fluviale : jauge, vagues, frise « marée des services » avec le dimanche « continu » et le curseur « maintenant » juste (jeudi, 17 h : « fermé, prochain service ce soir à 18h30 »).
2. La carte : 60 plats et prix exacts, sans numéros décoratifs, liste lisible à 390 px ; plateaux 35/62/85 € nets.
3. Honnêteté des données : points illustratifs étiquetés, formulaire « de démonstration sans envoi », 0 tiret cadratin, vouvoiement.

## Critères PUBLIABLE
Build OK (dist daté, `src/` plus ancien) · 0 erreur console · 0 lien mort · 0 fait faux · 0 invention non marquée · 0 débordement · 0 violation axe critique · mention + logo + noindex sur 8 pages. Réserve : la révision n'est pas commitée (arbre : `src/` et `dist/bord-o-wepion/portfolio/` modifiés) ; commit, `pnpm index` et publication restent à faire par la session de correction.
