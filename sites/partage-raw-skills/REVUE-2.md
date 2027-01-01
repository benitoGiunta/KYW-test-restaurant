# Revue raw-skills · Partage · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 3 · F3 : 3)

Idée du site : le signe mural de la salle (lames qui s'emboîtent) devient la mise en page d'un bistro où l'on partage.

Scores /10
- Design : 7,5. Pile du héros équilibrée de 901 à 2560 px (marges du titre 27-40 à gauche, 32-53 à droite) ; système de lames tenu sur les 5 pages.
- Usabilité : 7,5. Bar signalé par +/−, recherche « boeuf », « oeuf », « gin » juste ; restent l'ancre « Le bar » sur mobile et l'apostrophe droite (F2-01, F2-02).
- Créativité : 7. Inchangé : signe repris dans les titres, le plan, la frise et les listes.
- Contenu : 8. Jours d'ouverture cohérents partout, heures affichées « à confirmer », note d'avis datée, plan dit illustratif.
- Technique : 9. 5 pages × 360, 390, 768, 1440, 1920 px : 0 violation axe, 0 erreur console, 0 débordement ; 25 liens internes, 0 mort ; LCP mobile 0,8 à 1,0 s et CLS 0 (CPU x4, 4G, 2 passes).

Méthode : QA-revue2 et ses planches (accueil, carte), build non relancé (`dist/` postérieur à `src/`), puis mesures ciblées sur son propre serveur (recherche, ancres, en-tête, héros à 10 largeurs, mouvement réduit, sans JS, captures de maison et infos).

## Vérification de REVISION-1

| id passe 1 | état | preuve |
|---|---|---|
| F1-01 | tenu | 0 « midi et soir, du mardi » dans les 5 HTML ; « Du mardi soir au samedi » |
| F1-02 | tenu | « boeuf » 1 ligne, « oeuf » 3, « gin » 9, à 390 et 1440 |
| F1-03 | tenu | pastille + sur les 14 familles (capture) |
| F1-04 | tenu pour les familles | `#gins` ouvert à l'arrivée aux 3 largeurs, haut à 170 px sous une barre à 100-130 px ; « Le bar » voir F2-01 |
| F1-05 | tenu | phrase absente du texte de `maison/` |
| F1-06 | tenu | axe : 0 violation, 25 cas |
| F2-07 | tenu | note visible à 360 (70 px) et 390 (47 px) |
| F2-08 | tenu | `h1` sur 1 ligne dans sa lame à 10 largeurs |
| F2-09 | tenu | en-tête 83-84 px puis 54 px, `h1` immobile dans le document, CLS de défilement 0, « Infos » à 312 px sur 360 |
| F2-10 | tenu | 5 entrées, toutes à l'écran à 1440 |
| F2-11 | tenu | 12:00-14:00 et 19:00-21:00, « à confirmer » |
| F2-12 | tenu | `url` du site, `openingHoursSpecification`, plus d'`aggregateRating` |
| F2-13 | en partie | verres une fois, légendes retirées ; tartines toujours sur accueil et carte (F3-04) |
| F2-14 | tenu | « Schéma non à l'échelle, illustratif. » visible |

Aussi vérifié : mention, logo KYW et `noindex` sur les 5 pages ; un seul `h1` ; lien d'évitement au premier Tab (le « non » de QA-revue2 est un faux positif) ; 0 texte caché en mouvement réduit et sans JS. La violation `color-contrast` de la « 404 » de QA-revue2 vient de la 404 brute du serveur ; `404.html` du site a 0 violation. `sitemap-index.xml` existe.

## Findings

### F2

**F2-01 · L'entrée « Le bar » cache son titre sur mobile.** Clic sur « Le bar » à 360 et 390 px : `#bar` arrive à 0 px, sous l'en-tête et la barre (bas à 100 px). « Au bar » et le début de « Du verre de Muscadet à la Chartreuse » sont masqués, seul « CHARTREUSE » se voit (capture). À 1440 px le titre est visible (140 px). Correction : sous 760 px, `scroll-margin-top` d'environ 110 px sur `#bar` (`global.css`).

**F2-02 · La recherche échoue avec l'apostrophe du clavier.** « d'olive », « l'huile » et « cox's » donnent « Rien à ce nom sur la carte. » ; « d’olive » (courbe) donne 1 ligne. La carte est écrite avec U+2019. Correction : dans `norme` (`src/scripts/mouvement.js`), ajouter `.replace(/’/g, "'")`.

**F2-03 · La navigation se casse sur tablette.** De 761 à environ 820 px (768, iPad en portrait), « La carte » et « La maison » passent sur deux lignes, décalées par rapport à « Infos » (en-tête 74 px contre 68 ; capture à 768). Correction : `white-space: nowrap` sur `.entete__nav a` et seuil de la mise en page mobile porté à 830 px (le seuil JS `760px` de `mouvement.js` doit suivre).

### F3

**F3-04 · Tartines en double entre accueil et carte** (`15-plat-tartines`), reste de F2-13.

**F3-05 · Titre du bar mal coupé à 1440 px** : « Du verre de / Muscadet à / la / Chartreuse ». Élargir la colonne ou lier « à la Chartreuse ».

**F3-06 · F3 de la passe 1 non traités** (annoncé par la révision) : apostrophes droites et courbes mélangées (3 droites sur l'accueil, 7 sur `maison/`, 3 sur `infos/`), « Pomme cox’s », « Venez goûter, à plusieurs ».

## Ce qui est bien (à ne pas casser)
1. Accessibilité et stabilité : 0 violation axe, CLS 0 y compris pendant le repli de l'en-tête.
2. Carte HTML avec recherche tolérante aux ligatures, familles du bar lisibles d'un coup d'œil, formulaire masqué sans JS.
3. Honnêteté des données : heures « à confirmer », note datée, plan « illustratif », aucune note en JSON-LD.
