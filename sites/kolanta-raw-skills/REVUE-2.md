# Revue raw-skills · Ko Lanta · passe 2
Verdict : PUBLIABLE (un F2 résiduel d'une ligne, à corriger avant publication)

Lecture en une ligne de l'idée du site : l'arche dorée de l'enseigne découpe photos, numéros et jours d'ouverture, sur bordeaux et crème.

Périmètre : planches QA-revue2 (accueil, carte, 404 brute, postérieures au dist, lui-même postérieur à src), puis mesure Playwright des 5 pages (dont maison, Venir et le vrai 404.html) à 320, 360, 390, 768, 1024, 1280, 1440 et 1920 px, axe complet à 360, 390 et 1440. Résultats : 0 violation axe, 0 erreur console ou requête en échec, 0 débordement, 18 liens internes dont 0 mort, noindex, mention (17 px) et logo sur les 5 pages, lien d'évitement au premier Tab (le « non » du QA est un faux positif), aucun texte masqué en reduced-motion. LCP mobile (QA) 956 à 964 ms, CLS 0.

Scores /10
- design 7 : arche tenue sur les 5 pages, base du héros mobile réparée (arche à 387 px, surtitre à 411 à 390 px).
- usabilité 8 : numéro visible sur l'accueil et dans l'en-tête dès 1024 px ; les 9 rubriques de l'index visibles à 1024, 1280, 1440 et 1920 ; titres jamais cachés après un clic d'ancre.
- créativité 7 : inchangé (arches de numéros et de semaine, tableau préparation x viande).
- contenu 7 : commentaire de maquette retiré, accueil étoffé ; reste une faute annoncée corrigée et des finitions.
- technique 9 : axe propre, vitaux bons, aucun lien mort.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 numéro affiché | corrigé | « Réserver · 081 13 88 53 » dans l'en-tête sur une ligne à 1024 à 1920 ; numéro près du CTA de l'accueil et en fin de carte |
| F1-2 index coupé | corrigé | scrollWidth = clientWidth à 1024, 1280, 1440, 1920 (2 lignes à 1024) ; « Menus » lisible |
| F1-3 texte sur la maquette | corrigé | titre « La salle » ; « de ce site » : 0 |
| F1-4 surtitre sur l'arche | corrigé | 320 : 372/396 px ; 360 : 363/387 ; 390 : 387/411 (bas de l'arche / surtitre) |
| F1-5 arcade maison | corrigé | photos empilées, débordement 0, axe 0 à 360 et 390 |
| F2-1 fautes | **partiel** | voir finding 1 |
| F2-2 accueil maigre | corrigé | bloc « La salle et comment venir » ; faits conformes au dossier |
| F2-3 « au jour le jour » | corrigé | « Suivre Ko Lanta » ; phrases tirées du site client (voir F3) |
| F2-4 en-têtes collants | corrigé | 58 px de 340 à 760 px (99 px à 320, annoncé ; voir F3) |
| F2-5 « 56 numéros » | corrigé | « 56 plats, du Tom Yum au homard » |
| F3-3 index sous l'en-tête | corrigé | écart index / en-tête 0 px à 768, 1024, 1440 |

## Findings

### F2 mineur
1. **F2-1 (résiduel) · « Coquilles Saint-Jacques sauté à l'ail » toujours fautif** (`src/data/site.ts:19`, source `donnees.json:371`). Preuve : texte de `dist/kolanta/raw-skills/carte/index.html`, contrairement à ce qu'annonce REVISION-1. Cause : en JavaScript, `\b` ne reconnaît pas la limite après « é », donc `/Coquilles St-Jacques sauté\b/` ne correspond jamais ; seule la règle de repli « St-Jacques » s'applique. Attendu : `.replace(/Coquilles St-Jacques sauté(?!e)/g, 'Coquilles Saint-Jacques sautées')`, rebuild, grep de « Jacques sauté » dans `dist/`. Au passage, « Brochettes poulet » (n° 7) se lit « Brochettes de poulet ».

### F3 finitions
2. **F3-a · Nom du restaurant absent du premier écran mobile** sur la carte, Venir et la 404 (effet de F2-4 : l'en-tête ne garde que l'arche ; captures 390). La place existe à 390 px (environ 90 px libres) : réafficher « Ko Lanta » en petit dès 375 px.
3. **F3-b · Bande de 42 px entre en-tête et index à 340 px** (`global.css:336` : `top: 6.3rem` alors que l'en-tête tient sur une ligne, 58 px) ; le contenu défile dans la bande. Caler le seuil sur celui du retour à la ligne.
4. **F3-c · Sous « Suivre Ko Lanta », le paragraphe parle de cuisine** (`maison.astro:48-49`). Le déplacer sous le texte d'introduction, ou le remplacer par une phrase sur les réseaux.
5. **F3-d · Schéma de Venir sans « schéma indicatif, non à l'échelle »** (ex F3-1).
6. **F3-e · Photo de Venir : « Parking strictement réservé aux membres du R.Y.C.S.M. » lisible** (ex F3-2) ; recadrer sur les deux enseignes.
7. **F3-f · Apostrophes droites** (19 occurrences contre 2 courbes dans le texte visible des 5 pages, ex F3-4).
8. **F3-g · Menu B, « Mixte » seul** (ex F3-5) : préciser auprès du client, sans inventer.
9. **F3-h · N° 12 « Assortiment » placé avant Potages** sans dire que c'est une entrée (ex F3-6).
10. **F3-i · « Riz blanc servi avec tous les plats » absent de la carte** (fait du dossier, non relevé en passe 1) : une ligne sous l'introduction.

## Ce qui est bien
1. Tableau « Currys et sautés » lisible au bureau et au téléphone, numéros et piments conservés.
2. Arche de l'enseigne déclinée (photos, numéros, semaine avec mardi fermé), y compris sur la 404.
3. Sobriété et honnêteté : aucun avis, e-mail ni équipe inventés ; axe, liens et débordements à zéro.
