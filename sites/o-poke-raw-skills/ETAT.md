# ETAT · o-poke raw-skills (après la phase 1 de la construction, 01/01/2027)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions, choix de « l'anneau rouge » (le O rouge du logo `05-logo.png` = un bol vu du dessus).
- `DESIGN.md` : frontmatter design.md (lint `npx @google/design.md lint` : 0 erreur, 4 avertissements de jetons orphelins), palette du logo et du bandeau, deux voix (Dela Gothic One + Newsreader 400), composants Anneau / Bol / Baguettes / Tiret, table photo, R1 à R22, « Outils raw-skills » (O1, O6, O7, O8, O12 retenus).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page.
- Contenu : `src/data.js` lit `data/restaurants/o-poke/donnees.json` (normalisation fr-BE : horaires « 11 h 30 », téléphone « 0493 99 85 99 », prix avec espace insécable).
- Pages : accueil (scène béton + bandeau + anneau sur le bol central, tailles en anneaux, entrées en affiche sur nori, citation « Incroyable », appel), carte (index collant, vedette, entrées, reste en grille ; 41 prix), esprit (roue des 11 sauces autour de l'anneau), infos (plan anneau, grille horaires, téléphone en très grand une seule fois), 404 de marque.
- En-tête collant avec le logo réel, CTA « Commander » (Takeaway.com, seul canal réel) ; CTA collant en mobile ; pied restaurant + pied KYW.
- R19 : og 1200×630 (4), favicon svg/ico, apple-touch-icon, canonical, JSON-LD Restaurant (horaires générés depuis donnees.json), polices 36,6 Ko préchargées ; `verifier-livraison.mjs` : OK.
- Build : `scripts/q.sh o-poke-raw-skills-build node scripts/build-site.mjs sites/o-poke-raw-skills` passe ; sortie `dist/o-poke/raw-skills/`.

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée, révélation de l'anneau au défilement, interaction signature sur la roue des sauces, view-transition sur le h1 400–700 ms), survols à 2 propriétés vérifiés partout.
- Phase 3 : QA navigateur 1440 / 390 / 768 / 1280 (R3 premier écran plein — à mesurer, la scène d'accueil peut laisser un vide au-dessus du bandeau ; R17 héros mobile ; R22 ; position de l'anneau sur le bol central du bandeau), `CONTROLE.md` R1–R22, relecture R20, orthographe.
- Skills du socle D (Refero, web-typography, Modern Web Guidance, Emil) non téléchargées dans cette phase (budget de 40 réponses) : décisions prises d'après le harnais local ; seul DESIGN.md lint a été lancé.
- `pnpm index` non relancé (dist/index.html déjà modifié par d'autres sessions) : à faire en fin de construction.

## Décisions et hypothèses
- Action principale « Commander » (pas de réservation connue) ; aucune composition de bol affirmée (inconnue dans donnees.json).
- Seule photo de plats = bandeau générique Takeaway (qualité 2) : marqué « Photo d'illustration », recadré en 3 bols ronds (360 px → affichés ≤ 240 px) ; stratégie R7 : système typographique fort.
- La mention « Maquette KYW… » vient du paquet `@kyw/footer` (prop note par défaut) : pas de deuxième mention dans `Pied.astro`.
- Sauces : noms + prix sur la carte, notes de goût seulement sur la page esprit (R15).
- Avis : seul « Incroyable » (Héloïse, Takeaway.com) est repris ; l'avis négatif et la note « 276 avis » (non structurée) sont écartés.
