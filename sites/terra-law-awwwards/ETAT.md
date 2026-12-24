# Terra Law awwwards : état après la phase 3 (24/12/2026)

## Fait
- DESIGN.md (brief, 3 concepts, Concept Card « L’alignement », système).
- Site Astro : accueil, matières, cabinet, rendez-vous, mentions, 404 ; `src/data/site.ts` ; engine repris d’avocat-buy-awwwards ; Archivo auto-hébergée ; og.png, favicon.
- Build vert, contrôle métier sans ALERTE, mesures de premier écran (320 à 1440) sans débordement.

- Phase 2 : pilote `src/motion/alignement.ts` (trait qui se trace, borne qui se pose, blocs qui se calent, titres qui sortent du trait, visée au pointeur, relevé de repos borné à 2,6 s), transition du trait (`setup.ts`), ancres interceptées (Lenis sans `anchors`), 3 survols sous `(hover: hover)` + focus + active, espace manquant de « Prendre rendez-vous » corrigé, « Rendez-vous » au téléphone (plus « Rendez-Vous »). Build vert, contrôle métier 0 ALERTE.
- Vérif Playwright (port 5821) : 6 pages à 1440 et 390 : 0 erreur console, 0 texte resté caché après défilement, `scrollWidth` = largeur ; repos : mouvement de 2,4 à 5 s puis immobile ; ancre inter-page et locale : cible en haut (top 0) ; retour arrière rend la position ; Tab 1 = lien d'évitement → `#main` ; réduit : pas de `motion`, 0 caché.

- Phase 3 : visée bornée à la gouttière, h1 d'accueil peint d'emblée (LCP mobile 856 ms), e-mails longs, survol du logo ; audit 0 FAIL, contrôle métier 0 ALERTE ; RAPPORT.md écrit.

## Reste
- Score jury non mesuré (`/jury`). Publication : agent publication.

## Décisions et hypothèses
- Pas de page Honoraires (rien de publié) : paragraphe général sur la page rendez-vous.
- Pas de numéro général : lignes directes des trois associés en hero et au pied. Lucas Conroux : ni téléphone ni e-mail publiés par le cabinet.
- « Spécialisés » non repris. Grep « Expert » : « Expertise » est une situation listée par le cabinet (construction), gardée.
- Matières de Me Anciaux de Faveaux hors page Matières du cabinet : bloc à part, attribué à lui.
- Photo de rue (02) non utilisée (immeuble non attribué au cabinet) ; photo du livre (05) écartée.

- Menu mobile non créé (3 liens visibles de 320 à 960 px) : décision écrite dans DESIGN.md.
- Le rideau prend la place du trait mesurée sur `.curtain__trait` (25 % au bureau, 0,75 rem au téléphone).

## Placeholders
Aucun (seule la mention du pied KYW est illustrative).
