# Revue raw-skills · Brasserie François · passe 1
Verdict : A_CORRIGER (0 F0, 6 F1, 8 F2, 6 F3)
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la brasserie « noir et or » bâtie sur son propre logo (anneaux d'or autour des photos, ruban NAMUR, sous-main de la carte).

Scores /10 :
- design 6 : accueil et carte tenus (héros, anneau de moules), pages étage et infos faibles (photo de salle en bandeau, faux plan), rubans du héros aplatis.
- usabilité 6 : liens et filtre fonctionnent, mais « boeuf » ne trouve rien, les doubles prix des vins n'ont pas de légende et le 4e lien de navigation est estompé à 390 px.
- créativité 6 : les trois motifs du logo sont propres à ce restaurant, mais ils se répètent sans grand moment après le héros.
- contenu 6 : 64 lignes de carte sans écart de nom ni de prix, mais brunch absent de l'accueil, accès PMR et terrasse absents, jargon « lignes ».
- technique 8 : build OK, 0 erreur console, 0 lien interne mort, 0 violation axe (5 pages à 1440, 390 et 360 px, vraie 404.html comprise), CLS 0, LCP mobile 1,16 s (QA), pas de débordement de page.

Preuves : planches `.shots-brasserie-francois-raw-skills-revue1/{home,brasserie-francois-item}/planche.png` et mesures Playwright ciblées sur les 5 pages (étage et infos n'étaient pas dans le QA). La violation de contraste « 404 » du QA vient de la réponse brute de `serve.mjs` : non retenue.

## Findings

### F1 majeur
- **R1 · Recherche « boeuf » sans résultat** · `src/scripts/site.ts:5`. Mesure : « boeuf » donne « Aucun plat pour « boeuf » », alors que la carte a « Filet pur de bœuf ». `NFD` ne décompose pas « œ ». Correction : ajouter `.replace(/œ/g, 'oe').replace(/æ/g, 'ae')` après le passage en minuscules dans `norm`.
- **R2 · Vins : deux prix sans légende** · `src/data.ts` (nettoyage des `description` de la carte). Preuve : « Domaine des Masques 8,00 € · 41,00 € », « Prosecco 10,00 € · 43,00 € », « Crémant 11,00 € · 48,00 € », « Chant d'Eole 12,50 € · 65,00 € » : les mentions « verre / bouteille » et « coupe / bouteille » de `donnees.json` sont supprimées. La ligne « Terre Dieu » garde « ; verre / 75 cl », donc le traitement est incohérent. Correction : un en-tête de colonnes (verre ou coupe · bouteille) ou la légende conservée sur chaque ligne.
- **R3 · Le ruban NAMUR perd ses encoches** · `src/styles/mouvement.css:16` et `:24`, `:32`. Mesure à 1440 : `clip-path` du ruban du héros et de ceux d'ouverture = `inset(0 0% 0 0)` après 2,5 s. L'animation `glisse-ruban` en `both` écrase le polygone de `.ruban`. La signature est un simple rectangle (capture `home/d-01-hero.png`), alors que `r-01-hero.png` montre les encoches. Correction : animer entre deux `polygon()` de même nombre de points, ou remplir en `backwards` seulement.
- **R4 · « Infos & accès » paraît coupé ou désactivé sur mobile, sur toutes les pages** · `src/styles/global.css:221`. Preuve : `home/m-01-hero.png`, les lettres « CÈS » sont estompées. Le masque commence à 88 % alors qu'à 390 px le lien finit à 367 px sur 370 et que rien ne défile. À 360 px, la liste mesure 347 px pour 320 (lien réellement coupé). Correction : faire tenir les 4 liens à 360 px (espacement ou corps), et ne poser le masque qu'en cas de débordement réel.
- **R5 · Le brunch du dimanche est absent de l'accueil** · `src/pages/index.astro`. Mesure : « brunch » n'apparaît que dans la meta description de `dist/.../index.html`, jamais dans la page. C'est une offre majeure (75 €, numéro dédié, une centaine de places). Correction : un bloc ou une ligne vers `/etage/` avec horaire, saison et prix.
- **R6 · Informations d'accès du dossier absentes** · `src/pages/infos.astro`. Le dossier donne : accessible PMR, terrasse avec trois cabanons chauffés, WiFi, moyens de paiement. Un grep des 5 pages pour « PMR », « mobilité », « cabanon », « wifi », « maestro » donne 0 ; la terrasse n'existe qu'en photo. Correction : un bloc « Pratique » sur la page infos.

### F2 mineur
- **R7 · Jargon « lignes »** · `src/pages/carte.astro:76` (« 4 lignes », « 9 lignes », « 8 lignes » sur chaque famille repliée) et `:20` (meta « 63 lignes, tous les prix », alors que deux plats sont au « Prix du jour »). Correction : « 4 plats », « 8 vins », « 8 boissons » ; retirer le compte de la meta.
- **R8 · H1 des infos coupé dans le nom propre** · « PLACE SAINT- / AUBAIN, 3 » à 1440 et à 390 (capture ciblée de `/infos/`). Correction : trait d'union insécable (U+2011, à vérifier dans la police) ou `white-space: nowrap` sur « Saint-Aubain ».
- **R9 · « XIXᴱ »** · `src/pages/etage.astro`, h2 « Une salle classée, du XIXE siècle » : la capitalisation CSS met le « e » ordinal en capitale. Correction : `text-transform: none` sur le `sup`.
- **R10 · Faux plan** · `src/pages/infos.astro:42-47` : quatre traits diagonaux et un anneau « BF » ne représentent aucune rue ; on lit un placeholder. Correction : un vrai tracé des abords (SVG d'après OpenStreetMap) ou une photo, avec le lien « Ouvrir le plan ».
- **R11 · « de midi à tard le soir »** · `src/pages/index.astro:62` : la phrase suggère un service continu, alors que la cuisine ferme de 15 h à 18 h et que la maison ouvre à 10 h. Correction : « ouvre tous les jours dès 10 h ; cuisine midi et soir ».
- **R12 · « Depuis la place Saint-Aubain » et répétition du lieu** · `index.astro:29` : « depuis » attend une date et le ruban redit le sous-titre du h1 juste en dessous. « place Saint-Aubain » revient aussi dans l'appel final, dans le h1 de la carte (« La carte de la place Saint-Aubain », lu comme la carte de la place) et dans la légende `carte.astro:89`. Correction : ruban « Namur », h1 de la carte « La carte », retirer la légende.
- **R13 · Prix du brunch et saison figés au build** · `src/data.ts` (`apres2027`, `saisonChoucroute`, `brunchActif`). Build du 30/12 : à partir du 01/01/2027, la page affichera encore « 75 € » et « 50 € » en prix principal. Correction : afficher les deux tarifs datés à égalité (« en 2026 » / « dès 2027 ») ou passer directement aux tarifs 2027.
- **R14 · Page étage déséquilibrée** · la seule photo de la salle classée est un bandeau 5/2 d'environ 600 × 240 px à 1440 (390 × 160 à 390), face à un h1 cassé en quatre lignes courtes ; la section « Une salle classée » laisse la moitié droite vide. Correction : photo pleine largeur ou en grand à côté du texte de la salle, h1 sur deux lignes.

### F3 finition
- **R15** · `etage.astro` : le ruban « Réceptions et réunions · 081 22 11 23 » est un lien `tel:` qui ressemble à une étiquette. En faire un bouton.
- **R16** · `index.astro:62` : « banquettes de cuir, tables vernies » ne vient pas du dossier (la photo donne seulement « banquette, verres, poivrier »). Retirer « de cuir » et « vernies ».
- **R17** · `etage.astro:26` : « monument classé » est plus affirmatif que la source (« salle de ce genre (classée) »). Écrire « une salle classée ».
- **R18** · Carte à 390 px : en-tête collant de 101 px et index de 61 px, soit 21 % d'un écran de 780 px. Compacter l'en-tête au défilement.
- **R19** · 404 à 1440 : le bouton « Revenir à l'accueil » et le lien « Lire la carte » se touchent presque. Ajouter un espacement.
- **R20** · `infos.astro` : « Brunch de 11 h à 15 h » sans « de septembre à juin » ; « de 10 h au soir » (`:16`) est maladroit (« dès 10 h »).

## Ce qui est bien (à ne pas casser)
1. Carte fidèle et utilisable : 64 lignes de la source sans écart de nom ni de prix (vin maison dédoublonné), filtre avec état annoncé, l'ancre ouvre la famille repliée.
2. Héros de l'accueil : « Brasserie / François » en deux graisses, anneau d'or sur les casseroles de moules, CTA visibles au premier écran ; identité immédiatement reconnaissable.
3. Socle technique propre : 0 erreur, 0 violation axe, CLS 0, un h1 par page, noindex, JSON-LD avec horaires, mention et pied KYW partout.
