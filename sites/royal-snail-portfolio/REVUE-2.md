# Revue portfolio · The Royal Snail (La Table du Royal Snail) · passe 2
Verdict : PUBLIABLE (F0 : 0, F1 : 0, F2 : 0, F3 : 3)

Lecture en une ligne de l'idée du site : un restaurant d'hôtel en aubergine et or, façade et terrasse en ouverture, puis menu 4 services, lunch, hôtel et galerie en noir et blanc, avec de grands chiffres dorés (4, 62, 30, 1).

Scores /10
- Design 7 : palette aubergine/or tenue, hero lisible sur scrim (`home/d-01-hero.png`, `m-01-hero.png`), galerie de 4 cadres sans débordement ; pages intérieures sobres, avec de grands vides sous les titres (`rs-p2-planche-pages`).
- Usabilité 8 : galerie focusable (tabindex 0, role region, aria-label), un seul contentinfo, burger et barre Réserver mobile en place, 14 liens internes testés, 0 mort.
- Créativité 6 : inchangé (iris, compteurs, rideau), reste un gabarit « velours » à sections classiques.
- Contenu 8 : titre par défaut corrigé, plus d'étoiles ni de « partagée », galerie sans doublon, 19 plats, prix des chambres (120 à 239 €), horaires, adresse, e-mail conformes au dossier ; textes sans source marqués illustratifs.
- Technique 9 : axe complet 0 violation sur 7 pages x 6 largeurs, 0 erreur console, 0 requête en échec, CLS 0, LCP mobile bridé 1,3 s, 0 débordement de page de 390 à 1440 px.

## Vérification des corrections de REVISION-1 (dist du 21:54 postérieur à src ; captures QA-revue2 postérieures au dist, réutilisées)
- F1-1 galerie, débordement : CORRIGÉ. `scrollWidth` = largeur de fenêtre à 390, 768, 900, 1024, 1100, 1200, 1240, 1280, 1440 ; `scrollX` = 0 après `scrollTo(300,0)` ; à 1024 px les 4 cadres vont de 32 à 981 px.
- F1-2 doublon jacuzzi : CORRIGÉ. 4 `.galerie__item` ; alts : bar, jacuzzi devant un mur de pierre, longue table dressée, sauna ; plus de « végétal » dans les pages.
- F1-3 titre par défaut : CORRIGÉ. `document.title` de l'accueil = « La Table du Royal Snail, restaurant de l’hôtel à Namur | The Royal Snail », repris dans `og:title` ; plus de « menu unique ».
- F2-1 région défilante : CORRIGÉ. Bande avec `tabindex="0"`, `role="region"`, `aria-label` ; axe 0 violation à 768 et 390 px.
- F2-2 contentinfo double : CORRIGÉ. 1 `footer` par page, axe sans `landmark-no-duplicate-contentinfo` ni `region`.
- F2-3 loader : CORRIGÉ. `is-loaded` à 1,97 / 1,97 / 2,00 s à 1440 px et à 2,0 s à 390 px (3 passes chacune, sans bridage) contre 3,1 s ; sous CPU x4 + 4G lente 5,3 s à 390 px (6,4 s en passe 1), LCP 1,3 s et CLS 0,003 : le contenu est peint bien avant (voir F3-A).
- F2-4 « partagée » : CORRIGÉ (0 occurrence, texte du dist). F2-5 « 4 étoiles » : CORRIGÉ (0 occurrence « étoile »).
- Contraste « hors périmètre » signalé par REVISION-1 : pas de violation. axe complet (4 positions de défilement, 7 pages, 1440 px) : 0 violation, uniquement des nœuds « à vérifier » (texte sur photo). Les 2 nœuds `color-contrast` du QA concernent la « 404 » brute de `serve.mjs` (« Page introuvable · KYW »), faux positif connu ; le vrai `404.html` est à 0. Échantillonnage de pixels du hero (écran 1440 et 390) : `.hero__sur` (or sur scrim) à 3,0 sur le pixel le plus clair, lisible à l'œil, au plus un point de vigilance ; les boutons et les compteurs signalés par mon script sont des artefacts (bordure or incluse dans la zone, chiffres décoratifs `aria-hidden` en or sur aubergine).

## Preuves de base
- Build OK (QA-revue2), 7 pages dont `404.html` réel. Mesure maison 7 pages x 1440/1280/1100/1024/768/390 : 0 erreur console, 0 requête en échec, 1 `h1`, `lang="fr"`, `noindex`, mention « Maquette KYW, certaines données sont illustratives » et logo KYW sur toutes les pages. 0 image cassée, JSON-LD présent partout. Seul élément hors fenêtre : un `span` vide de 28 px centré en x = 0 (curseur personnalisé), sans effet sur `scrollWidth`.
- Faits : prix des chambres et « forfaits sur demande » conformes au dossier (§ Hôtel) ; aucune invention nouvelle. Liens externes conformes au dossier (Facebook, Instagram, Michelin, Namur Tourisme, site client), non testés en ligne.
- Reduced motion non relu : inchangé depuis la passe 1 (0 texte à opacité 0), seuls loader et réglages de lissage ont changé.

## Findings restants (aucun bloquant)
**F3-A · Loader mobile bridé** : `is-loaded` à 5,3 s sous CPU x4 + 4G lente (seuil prompt 2,6 s) bien que le contenu soit déjà peint (LCP 1,3 s) ; à surveiller, sans gêne mesurée en usage réel (2,0 s sans bridage).
**F3-B · Apostrophes mêlées (reprise de F3-2, non traitée)** : droites dans le corps (accueil 9, hôtel 7, maison 5, 404 4) et courbes dans le titre, l'OG et la page hôtel (2). Normaliser en U+2019 (`site.ts`, `*.astro`).
**F3-C · Titre de l'accueil de 72 caractères** (WARN audit, max 70) : « La Table du Royal Snail, restaurant de l’hôtel à Namur | The Royal Snail » ; raccourcir (« La Table du Royal Snail, Namur | The Royal Snail », 47 caractères). S'ajoutent F3-1 (filler « Ce qui compte à table », horaires répétés) et F3-3 (contraste du hero, à l'œil lisible) de la passe 1, non traités.

## Ce qui est bien (à ne pas casser)
1. Exactitude des données et marquage des manques (« à confirmer », « texte illustratif »), sans invention.
2. Technique : 0 violation axe, 0 erreur, CLS 0, LCP 1,3 s bridé, galerie sans débordement de 390 à 1440 px.
3. Direction aubergine et or avec chiffres géants et photos en noir et blanc, mobile pensé (hero plein écran, barre fixe Réserver).

## Hypothèses et limites
Captures : celles du QA-revue2 (accueil, carte, 404 brute) relues à l'œil, plus mes captures d'hôtel, maison et réservation à 1440 px (planche `scratchpad/rs-p2-planche-pages.png`) ; pas de relecture à l'œil de ces trois pages à 390 px (mesures axe, débordement et console OK). Serveur : port 4937, PID 9517, arrêté.
