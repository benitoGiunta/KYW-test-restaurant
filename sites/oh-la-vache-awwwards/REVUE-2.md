# Revue awwwards · Oh la Vache ! · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : un « cadran » de la journée (horloge d'en-tête qui avance de 11:00 à 23:45, carte découpée en quatre heures, transition en balayage d'aiguille) en noir, crème et rouge, avec des photos détourées en polygone ; l'en-tête est désormais une barre noire pleine, ce qui rend le tout lisible.

Scores /10
- Design 8 : en-tête noir plein net sur fond crème comme sur fond noir (`home/d-03-scroll.png`, `m-02-scroll.png`, `carte390-scroll.png`) ; plus aucune superposition de texte sous le logo ni sous « Appeler / Menu ».
- Usabilité 8 : navigation de la carte à 390 px lisible (« 11 h Pour commencer », `gap` mesuré à 5,6 px sur les 4 entrées, `carte390-haut.png`), appel et carte en un geste, 0 cible trop petite hors 404 brute.
- Créativité 7 : fil horaire cohérent jusqu'à la 404 (« 23 : 45, Minuit moins le quart. Cette page est partie. ») ; la bande « en chiffres » reste générique (F3-4).
- Contenu 7 : alts et légendes alignés sur le champ `sujet` de `photos/index.json` ; pied de page cohérent avec la page Réservation ; page La maison toujours très mince (3 phrases, marquée illustrative).
- Technique 9 : 0 erreur console, 0 requête en échec, 0 violation axe (complet, 4 positions de défilement, 5 pages x 1440/390 px), 0 id dupliqué, 0 débordement, CLS 0, LCP mobile 928 à 1 208 ms (QA-revue2).

Preuves : `QA-revue2.md` et ses planches (accueil, carte ; captures postérieures au `dist/` de 17:15, donc réutilisées) ; script maison sur mon propre port (4781, PID 13006, arrêté) : axe-core de `node_modules` complet, console, requêtes, débordement, `h1`, `lang`, noindex, mention, JSON-LD, ids, sur 5 pages dont la vraie `/404.html` ; planche de captures ciblées 390 px (carte haut, carte défilée, 404). La « 404 » du QA (1 violation `color-contrast`, cible 128x20) est la réponse brute de `serve.mjs`, pas la page du site : `/404.html` mesurée à part, 0 violation.

## Vérification de chaque correction annoncée par REVISION-1
| id | annoncé | constat |
|---|---|---|
| F1-1 | en-tête à fond `#0c0c0c`, `mix-blend-mode` retiré | Confirmé : `getComputedStyle(header.tete)` = `rgb(12, 12, 12)`, blend `normal` sur 10 cas (5 pages x 2 largeurs) ; axe `color-contrast` 0 à 4 positions de défilement ; titre collant de la carte sous l'en-tête (hauteur 57 px), lisible sur `d-02-scroll` et `carte390-scroll.png`. Rien ne passe plus sous le logo. |
| F2-1 | ids `r-<heure>-<index>` | Confirmé : 0 doublon sur la carte, 0 violation `landmark-unique` (1440 et 390 px). |
| F2-2 | `gap: 0.4em` sur `.nl` | Confirmé et recapturé (la révision ne l'avait pas fait) : `carte390-haut.png`, `gap` 5,6 px. |
| F2-3 | alts et légendes sur `sujet` | Confirmé dans le `dist/` : « Terrasse avec pergola et tables. », « Salle sous tente avec lustre. », « Salle sous tente éclairée de rouge. », « Terrasse avec ardoise des suggestions. » = les `sujet` ; légende d'accueil « La salle, sous tente, éclairée de rouge » ; plus de « Le soir », « en journée », « tables dressées ». |
| F2-4 | « selon le site du restaurant » dans le pied | Confirmé : 6 occurrences dans le `dist/` (5 pages + 404), cohérent avec « vendredi … à confirmer par téléphone » de la page Réservation ; JSON-LD inchangé (conforme à `donnees.json`). |
| F3-1 | crédit « Photos : Oh la Vache ! · Police » | Confirmé (`.pied__colophon`). |

Aucune régression trouvée : 0 faux fait (téléphone +32494294472, adresse Chaussée de Marche 581, 5101 Erpent, liens Facebook et Instagram et site actuel conformes au dossier), 0 tiret cadratin, 0 apostrophe droite dans la carte, noindex, mention « Maquette KYW, certaines données sont illustratives » et un seul `kyw-footer` sur les 5 pages, `lang="fr"`, un `h1` par page, 7 liens internes et ancres (`#onze`, `#dixneuf`, `#vingtetun`, `#minuit`, `#main`) valides, 5 pages en HTTP 200.

## Findings (0 F0, 0 F1, 0 F2, 5 F3 : reliquats de la passe 1, non traités par la révision car hors liste)
- **F3-2 · Espace insécable absent** : « de 11 h à minuit moins le quart » se coupe en « 11 / h » à 390 px (`carte390-haut.png`, `carte.astro:8`) ; U+00A0 entre nombre et « h » dans les textes courants.
- **F3-3 · « Appelez, on vous répond. »** (Réservation) : promesse absente du dossier ; préférer « Appelez. ».
- **F3-4 · Bande « À table, en chiffres »** : quatre gros chiffres égaux (13, 88, 2, 7/7) dont deux sont des conditions, pas des chiffres de la maison (`home/m-05-scroll.png`).
- **F3-5 · Page La maison** : hero avec grand vide entre titre et texte, 3 phrases ; à signaler au client (manque de données).
- **F3-6 · `og:url` de la 404** vers `/404/` (inexistant) ; accueil ~1,2 Mo dont 1,1 Mo d'images, quelques JPG/WebP de 300 à 520 Ko dans `_astro` (`06-dessert-fondant`, `15-entrecote-frites`).

Réserves : dist non reconstruit par moi (QA-revue2 annonce un build exit 0 à 17:15, postérieur à la révision de 17:09 ; les changements de `src` y sont présents) ; hovers et transitions non revus au-delà de `QA-revue2` (0 « pas de changement » sur accueil et carte) ; LCP/CLS repris du QA, non re-mesurés sous CPU x4.

## Ce qui est bien (à ne pas casser)
1. En-tête noir plein : lisible partout, horloge conservée, menu mobile en hors-`<header>` intact.
2. Carte complète (226 plats) structurée par heures, prix alignés, lisible à 390 px.
3. 404 et transition en balayage d'aiguille : idée tenue jusqu'au bout, 0 CLS, 0 erreur console.
