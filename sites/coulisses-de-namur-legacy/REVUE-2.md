# Revue legacy · Les Coulisses (Floreffe) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relire DESIGN.md) : un bistrot de nuit brun très sombre, titres en Young Serif, accent saumon, horaires en grands chiffres comme un comptoir, carte en lignes nom / prix ; inchangé depuis la passe 1.

Méthode et hypothèses : `QA-revue2.md` (accueil, carte, 404 brute) postérieur au `dist/` (dist 21:36, QA 21:43, aucun `src/` ni `public/` plus récent que le dist), donc réutilisé pour LCP, CLS et clavier. Script maison (launch de browser.mjs, axe-core complet de node_modules, console, requêtes, débordement, h1, footers, noindex, mention, JSON-LD, cibles, 8 pages x 1440 et 390 px tactile) sur le port 4881 (PID 2509, arrêté). Captures pleine page après défilement par pas de 300 px (sans défilement, les sections hors écran ne se peignent pas en pleine page : faux vide, mesuré 0 nœud à opacité < 0,5 après défilement). Planches PIL lues : 6 pages desktop, 8 pages mobile, puis accueil, carte et contact après défilement. Texte confronté à `donnees.json`, `dossier.md`, `site-actuel/`.

Scores /10
- Design 7 : hiérarchie et comptoir d'horaires nets, bandeaux sans image désormais propres (carte, boissons, menus, contact) ; photos toujours petites, galerie à hauteurs inégales (F3).
- Usabilité 8 : 0 débordement (16 cas), liens tel 105 x 44 et 81 x 44 en tactile, réservation et téléphone sur chaque page.
- Créativité 6 : idée « comptoir » discrète, logo calligraphique toujours remplacé par un mot (F3).
- Contenu 8 : pastilles « Photos du local précédent, à confirmer » en place ; formulations « Carte à venir », « Prix à venir » côté visiteur ; faits conformes (horaires mardi-samedi 12:00-13:30 et 18:30-21:30, lundi et dimanche fermés, « lunch le midi » présent dans site-actuel).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe sur 16 cas, JSON-LD complet, LCP mobile 0,7 s, CLS mobile 0,044 (QA, inchangé).

Contrôles PUBLIABLE : build OK (8 pages dist), 0 erreur console, 0 lien mort (8 pages en 200, 0 requête >= 400), 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe (critique ou autre), mention + logo KYW (`kyw-signature-720.webp` chargé, 110 x 22) + noindex présents sur les 8 pages, un seul h1, lang fr.

## Vérification des corrections annoncées par REVISION-1
- F1-1 vérifié : pastille « Photo du local précédent, à confirmer. » sous la photo de l'accueil (capture f-1440-home, f-390-home) et « Photos du local précédent, à confirmer. » sous le h1 de /photos/ (s-390-photos) ; grep dist : 1 occurrence par page concernée. Réserve : la méta description de /photos/ dit encore « La salle, les tables et la terrasse des Coulisses. » au présent (F3-6).
- F2-1 vérifié : `lescoulisses-06` : 1 occurrence sur l'accueil (bandeau) et 1 sur /photos/ (galerie), 0 sur carte, boissons, menus, noël, contact ; bandeaux sans image bien rendus (carte, contact sur captures, pas de trou).
- F2-2 vérifié : JSON-LD `Restaurant` avec `openingHoursSpecification` (mardi à samedi, 12:00-13:30 et 18:30-21:30) et `url` sur 7 pages ; 0 bloc sur la 404 (ld = 0 aux 2 largeurs). Conforme à `donnees.json`.
- F2-3 vérifié : un seul `<footer>` par page (8 pages x 2 largeurs) et axe = 0 violation partout (le « Axe non relancé » de REVISION est donc levé).
- F2-4 vérifié : « Carte à venir. » (boissons), « Prix à venir. » (menus), « Édition à confirmer. » (Noël), en pastille ; plus de procédure téléphonique inventée. Boissons et Menus restent courts (fusion non faite, hypothèse acceptée), mais la page Boissons garde une photo de terrasse et n'a plus de grand vide.
- F2-5 vérifié : liens tel en mobile tactile 105 x 44 (carte, boissons, menus, contact), 93 x 44 (contact), 81 x 44 (pied) ; 0 cible < 24 px aux 2 largeurs (script).

## Findings restants (aucun F0, F1 ni F2)
**F3-1 · Identité perdue** (inchangé) : logo calligraphique du site actuel (`logo5-01.png`) non utilisé ; essayer en masthead et sur la 404.
**F3-2 · Pas d'OG, twitter ni canonical** (inchangé, `grep -c og:` = 0 sur l'accueil) ; utile si la maquette est partagée.
**F3-3 · CLS mobile 0,044** sous CPU x4 + 4G (QA-revue2 : accueil 0,044 desktop 0,032), sous le seuil 0,05 mais sans marge ; préchargement des woff2 ou `size-adjust`.
**F3-4 · Galerie** (inchangé) : ratios inégaux sur /photos/ (capture s-1440-photos), vue large `b6.jpg` (760 x 263) centrée avec du vide latéral sur l'accueil à 1440 px.
**F3-6 · Méta description de /photos/** : « La salle, les tables et la terrasse des Coulisses. » sans la réserve « local précédent » ; reformuler (« Photos du local précédent… »).
**F3-7 · Cibles desktop** : liens du bloc contact de 93 x 20 et 122 x 25 px à 1440 px (pointeur fin, sous 24 px de haut ; axe ne les signale pas) ; étendre `min-block-size` hors `pointer: coarse`. Le lien tel du texte de /take-away-noel/ (105 x 20) est en ligne dans une phrase, donc exempté.
**F3-5 · Noël** : page toujours sans image alors que `noel/` en contient trois (inchangé).
Note QA : la « 404 » de QA-revue2 (1 violation `color-contrast`) est la réponse brute de serve.mjs ; le vrai `404.html` donne 0 violation axe aux 2 largeurs.

## Ce qui est bien (à ne pas casser)
1. Exactitude des 18 plats, prix, horaires, adresse, téléphones et réseaux ; « Ouvert / Fermé aujourd'hui » juste (lundi 30/11 : « Fermé aujourd'hui, réouverture mardi »).
2. Robustesse : 0 débordement, 0 axe, menu mobile et focus corrects, pied KYW clair avec mention sur chaque page.
3. Sobriété sans AI slop : pas d'eyebrow systématique, pas de cartes égales ni de dégradé, typographie française soignée.
