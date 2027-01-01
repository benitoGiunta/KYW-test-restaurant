# ETAT · la-toque-noire-raw-skills · fin de phase 1 (construction-1, 01/01/2027)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) ; socle D téléchargé (refero, design.md, web-typography). `npx @google/design.md lint DESIGN.md` : 0 erreur, 3 avertissements (jetons orphelins, sans effet).
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur le logo réel (toque, liseré, paraphe), choix « la toque posée sur son liseré ».
- `DESIGN.md` : principes, palette tirée de `05-logo.png`, deux voix (Bodoni Moda 600 + italique, Karla variable), composants R1 (Toque, Liseré, Paraphe, Plissé, Logo entier), direction photo (aucune photo utilisée, R7 « système typographique »), R1 à R22, « Outils raw-skills » (O1, O5, O7, O8, O12 retenus).
- `PLAN-SECTIONS.md` : 4 pages + 404, forme exclusive par page.
- Logo vectorisé (OpenCV findContours sur le PNG agrandi ×6, `src/assets/logo-paths.json`) : toque et logo nets à toute taille, sans redessin.
- Pages : accueil (scène toque, sept assiettes, bande plissée des avis, appel), carte (index collant, vedette + 3 signatures sur plissé, 10 familles en `<details>`, vins sur fond papier), maison (ouverture plissée, trois engagements, carnet de 6 avis), infos (grille jours × services, plan stylisé SVG, téléphone en très grand une seule fois), 404 de marque.
- Données : `src/donnees.json` (copie filtrée de donnees.json) + `src/data.js` (normalisation casse, apostrophes, « 6scampis », « buratta », « d œuf »).
- Build OK (`scripts/q.sh ltn-build node scripts/build-site.mjs sites/la-toque-noire-raw-skills`), `verifier-livraison.mjs` OK (R19/R21, polices 55 Ko). 66 prix sur 66 lignes de carte (+ vedette et signatures).

## Reste (phases 2 et 3)
- R10 : séquence d'entrée (toque qui se pose sur le paraphe), révélation au défilement liée à la toque, interaction signature (filtre de carte par mots-clés : truffe, scampis, burrata), transition de page avec élément partagé (h1), tout coupé en reduced-motion.
- Filtre de carte (R11) : en amélioration progressive, au-dessus des familles.
- QA navigateur (section C de regles.md) : R3 (vides du premier écran 1440), R4 (h1 ≥ 88 px, attendu ~179 px), R17 (héros mobile 390×844 : toque + titre + CTA), R22 (toque débordante coupée par `.scene { overflow: hidden }`), contrastes, hauteur mobile de la carte (< 6 000 px attendu, seule la 1re famille ouverte).
- `CONTROLE.md` (tableau R1 à R22) et relecture R20.
- `pnpm index` non lancé (dist/index.html partagé) : à faire à la clôture du site.

## Décisions et hypothèses
- La seule photo fournie (raviolis Takeaway) est une banque d'images : écartée (R6). Aucune photo libre ajoutée (commun.md : photos du dossier seulement).
- Horaires : champ `horaires` de donnees.json (fermeture 22 h 30) retenu tel quel ; aucun statut « ouvert » calculé (R14).
- Réservation : téléphone (action principale), lien eatbu et commande Takeaway en liens externes.
- Histoire : seule la phrase réelle (« né de l'amour… ») est reprise ; déménagement, région d'inspiration et équipe non affichés (incertains).
- Vins : noms gardés tels que donnees.json (« Grecco di tufo »), casse normalisée seulement.
- Rouge d'accent assombri à #B3242A pour AA ; le rouge d'origine #BD282C reste dans le liseré.
