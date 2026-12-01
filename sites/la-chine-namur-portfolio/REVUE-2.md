# Revue portfolio · La Chine (Namur) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : une ardoise sombre de restaurant chinois où la carte entière (104 plats, prix en or) s'écrit ligne à ligne sous un index qui suit la lecture, avec une barre basse Réserver / Appeler / À emporter ; l'accueil n'en montre désormais que trois rubriques.

Méthode : `dist/` (02:04) postérieur à `src/` (`find -newer` vide) et captures de `QA-revue2.md` (02:09) postérieures au `dist/` : réutilisées (3 planches lues : accueil, carte, 404). Le QA n'a couvert que 3 pages et sa « 404 » est la réponse brute de `serve.mjs` (faux défaut de contraste 4,36 sur la 404 : non retenu, la vraie `404.html` est mesurée à part). Serveur propre port 4857 (PID 31146, arrêté). Trois scripts maison via `scripts/q.sh` : (1) axe-core complet de `node_modules`, console, requêtes, débordement, balises, 7 pages (dont `404.html` réel) x 1440 / 390 / 360 / 412 px ; (2) mots géants de `/salle/` par `Range` à 5 largeurs x 7 positions de défilement + nœud fautif d'axe ; (3) texte et méta des 7 pages, 7 liens internes par `fetch`, galerie, reduced-motion (3 pages), Tab (9 arrêts), nav à 320 / 360 / 390 px. Deux planches PIL lues (`.shots-la-chine-namur-portfolio-revue2/passe2/P-mobile.png`, `P-desktop.png`). 104 plats : nom et prix confrontés à `donnees.json` par script (0 écart).

Scores /10 (preuves)
- Design 7 : palette brun-noir, or, brique cohérente, hiérarchie nette (`P-mobile` accueil, carte, menus) ; `/salle/` reste la page la plus pauvre (une photo, trois mots, trois photos) mais la galerie est maintenant composée (`galerie-1440.png`, `galerie-390.png`).
- Usabilité 8 : 4 entrées de nav visibles à 390 px, barre basse, téléphone toujours à portée, Tab : « Aller au contenu » en premier puis anneau de focus 2 à 3 px ; réserve : la nav déborde à 320 px (F2-8) et touche le bord à 360 px.
- Créativité 6,5 : l'ardoise qui se réécrit reste la seule idée ; l'accueil allégé la met mieux en scène (3 rubriques puis « Toute la carte, 104 plats »).
- Contenu 8 : 104/104 prix et numéros exacts, bandeau d'horaires vrai, menus, adresse, téléphone, e-mail, Facebook, OSM conformes au dossier ; reste « Par personne » sous le menu à 26,50 € (non prouvé, F3-6).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 lien interne mort (7 testés), 0 débordement à 360, 390 et 412 px, LCP mobile 1,1 s et CLS 0 (QA), reduced-motion : 0 texte masqué, 0 loader, pas de classe `motion` ; axe : 0 critique, 0 grave, 1 modéré (`region`) sur chaque page.

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 bandeau d'horaires | OK | texte du bandeau sur les 7 pages : « Fermé, ouvre aujourd'hui à 12h00 · Midi et soir, fermé le mercredi » (mardi 01 h : juste) ; `<meta description>` et `ld+json` cohérents. Limite : omet « sauf jour férié » (voir F3-8) |
| F1-2 mots géants | OK | `Range` de chaque mot, 5 largeurs x 7 positions : texte max `right` 212 px à 412, 205 à 390, 195 à 360, 410 à 768 ; TERRASSE entier sur `mots-390-0.png` et `mots-360-0.png`. Les boîtes `li` dépassent encore la fenêtre (434 à 390, 404 à 360, 456 à 412, identique à la passe 1) mais ne contiennent plus de texte à cet endroit : zone vide, masquée par `overflow-x: clip`, sans effet visible (F3-9) |
| F1-3 accueil allégé | OK | 19 `.ligne` sur l'accueil (3 rubriques), 106 sur `/carte/` ; liens « Toute la carte → » et « Toute la carte, 104 plats » présents |
| F2-1 libellé menu | OK | « pour deux » : 0 occurrence ; « Le menu, dès 2 couverts » (menus) / « Menu, dès 2 couverts, par personne » (carte) conformes au dossier |
| F2-2 contentinfo | OK mais effet de bord | 1 seul `contentinfo` par page (`kyw-footer`), `landmark-no-duplicate-contentinfo` disparu ; en échange, le bloc d'adresse du pied (`<div class="stack">` : La Chine, adresse, téléphone) n'est plus dans aucun landmark : axe `region` (modéré) x1 sur 28 cas sur 28 (F2-7). Le `.etat` en `role="region"` ne déclenche rien |
| F2-3 aria-label | OK | 0 `.ligne__num[aria-label]` ; `aria-prohibited-attr` absent d'axe sur les 28 cas |
| F2-4 en-tête mobile | OK (partiel assumé) | Menus visible : 4 entrées (La carte, Menus, La maison, Réserver) à 390 ; Salle et jardin reste au pied seulement ; mais 320 px déborde (F2-8) |
| F2-5 galerie | OK | desktop : 3 colonnes de 417 x 521, photos remplissant leur `figure` (`img` = `figure`) ; mobile 390 : 1 grande (358 x 269) + 2 (175 x 219), plus de case vide ; alts descriptifs |
| F2-6 textes | OK | « aux heures d'ouverture » absent ; « -10 % sur tous les plats à emporter, hors menus » une fois par page ; virgule « comme toujours, Chaussée de Louvain » présente ; h2 « Qui vous accueille » (plus de triplon « La famille Chen ») |

## Findings (nouveaux ou restants, triés par gravité)
Aucun F0, aucun F1.

**F2-7 · Pied du site hors landmark · axe `region` (modéré), 7 pages**
Preuve : axe complet 7 pages x 4 largeurs : `region` x1 sur chacune ; nœud : `<div class="stack"><p class="footer__nom">La Chine</p><address>Chaussée de Louvain 165…` (`Footer.astro`, issu de la correction F2-2 : `<footer>` remplacé par `<div>`). Correction : envelopper ce bloc dans `<section aria-label="Coordonnées">` (ou `<nav aria-label="Pied de page">` pour les liens), en gardant `kyw-footer` seul `contentinfo`.

**F2-8 · Débordement horizontal à 320 px · en-tête (toutes pages)**
Preuve : à 320 px, `scrollWidth` = 359 pour une fenêtre de 320 (`/carte/`) ; le dernier lien de nav finit à `right` = 359 ; à 360 px il finit à 359 (aucune marge à droite, visible sur `P-mobile` 10e vignette : « RÉSERVER » collé au bord). Cause probable : logo + 4 liens en ligne sans retour ni réduction sous 26 rem. Correction : sous 24 rem réduire l'interlettrage et la taille des liens ou passer la nav sur une seconde ligne ; viser `right` ≤ largeur − 16 px à 360 px.

**F3-1** (reste de la passe 1) Ancre `#b-uf` pour « Bœuf » (`href="#b-uf"` et `id="b-uf"` dans `carte/index.html`) : `slug()` doit transcrire œ en « oe ».
**F3-2** (reste) Horaires en « 12:00 à 14:30 » dans les tableaux et « 12H00 » dans le bandeau : écriture « 12 h 00 » attendue, un seul format.
**F3-4** (reste) L'accueil porte « plusieurs générations », 2000 et « années 80 » (auto-déclarés « à confirmer » dans le dossier) sans la mention « Informations issues du site officiel » présente sur `/histoire/`.
**F3-6** (reste) `/menus/` : « Le menu 26,50 € · Par personne » : « par personne » n'est précisé dans le dossier que pour le menu à 31 € ; et le menu à 31 € dit deux fois « dès 2 couverts » (« Le menu, dès 2 couverts » puis « Par personne, dès 2 couverts »).
**F3-8** Le bandeau, la meta description et `ld+json`-description disent « fermé le mercredi » sans « sauf jour férié » que la page réservation et le tableau portent : harmoniser (« fermé le mercredi, sauf jour férié »).
**F3-9** Les boîtes `li` de `.mots` dépassent encore la fenêtre (434 px à 390) : sans effet visible aujourd'hui ; un `overflow-x: clip` les masque, à garder en tête si la police ou la taille du mot change.
**F3-10** `.etat` est un `role="region"` sans nom accessible, et son texte est présent deux fois (défilement en boucle) : ajouter `aria-label="Horaires"` et `aria-hidden` sur la copie.
**F3-3, F3-5, F3-7** (passe 1) non rouverts : badge « Piquant » à confirmer sur le PDF, intertitres en petites capitales, CSS mort : sans effet visible.

Comptes : F0 0 · F1 0 · F2 2 · F3 8 (dont 7 restes de la passe 1).
Publiable après F2-7 et F2-8 (deux corrections courtes) ; aucun risque factuel restant.

Contrôles faits (passe 2) : build non relancé (dist de 02:04 antérieur aux captures), console 0 / requêtes 0 / noindex, mention « Maquette KYW, certaines données sont illustratives », logo KYW unique (`.kyw-footer__logo` = 1), `lang="fr"`, un `h1`, JSON-LD Restaurant avec adresse et `openingHoursSpecification` sur les 7 pages dont `404.html`, 0 `img` sans alt. Limites : pas de CLS/LCP remesurés sous CPU x4 + 4G (QA : LCP 1,1 s, CLS 0 sans throttle), pas de test d'horloge sur les jours (seul mardi 01 h vérifié), liens externes non testés (aucun accès réseau demandé).

## Ce qui est bien (à ne pas casser)
1. La carte : 104 plats, noms, numéros, prix conformes (0 écart), index de rubriques à trait doré, lignes lisibles à 360, 390 et 412 px.
2. L'accueil allégé : trois rubriques en ardoise, puis menus, salle, histoire et renvoi « Toute la carte » ; la signature reste le premier contact.
3. La galerie de `/salle/` (3 colonnes, 1 grande + 2 sur mobile) et les mots géants qui restent entiers à toutes les largeurs de téléphone testées.
