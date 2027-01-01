# ETAT : pho-bo-raw-skills (fin de phase 1 sur 3, 01/01/2027)

## Fait
- Direction (`DIRECTION.md`) : 3 directions sur objets réels, choix « La boîte kraft et son étiquette » (objet : barquette kraft + pots de sauce, `13-rouleaux-emporter.png` ; codes de la carte S1, R3…).
- Système (`DESIGN.md`, avec front matter design.md) : palette du lieu (crème, kraft, rouge #BE0D24 du logo, encre), Anton + Literata, 4 composants (Couvercle, Étiquette-code, Bord de ticket, Trame kraft), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O7, O8 sans statut, O9, O12 retenus).
- Plan (`PLAN-SECTIONS.md`) : accueil (scène couvercle), carte (bon de commande + index collant), la boîte (trois étapes), infos (grille horaire + plan stylisé), 404 (boîte vide).
- Contenu : `src/data/site.ts` lit `donnees.json` et normalise les libellés (œ, fautes évidentes : menthe, pousses de soja, concassées…). Le superlatif « charale numéro 1 de France » est omis (non vérifiable). 40 prix sur 40 sur la carte.
- Pages statiques : `/`, `/carte/`, `/la-boite/`, `/infos/`, `404`. En-tête sticky avec logo réel, pied du restaurant complet + `@kyw/footer`, noindex, mention KYW unique.
- R19 : og 1200×630 composées (PIL) × 4, favicon.svg/.ico, apple-touch-icon, canonical, JSON-LD Restaurant (horaires, géo), polices woff2 en sous-ensemble `text=` (Anton 400 + Literata 400, 40,9 Ko), préchargées. `verifier-livraison.mjs` : OK.
- Build : `scripts/q.sh pho-bo-raw-skills-build node scripts/build-site.mjs sites/pho-bo-raw-skills` passe (dist/pho-bo/raw-skills/).

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée, révélation des couvercles au défilement, interaction signature sur les étiquettes, `view-transition-name` sur le h1, survols à 2 propriétés sur tous les liens, reduced motion), index de carte qui suit la lecture (état actif).
- Phase 3 : contrôle section C (captures 1440/390, R3 vides, R4 taille h1, R5 naturalWidth, R8 contrastes : vérifier vert `#2f6b2a` « végétarien » sur #fffaf2 et encre sur kraft, R17 héros mobile 390×844 — l'en-tête mobile passe sur deux lignes, vérifier le pli, R22 largeurs), `CONTROLE.md`, relecture R20.
- `pnpm index` non lancé (dist/index.html partagé, phase de test) : à faire par la session de correction.
- Socle D non téléchargé (Refero, design.md lint/export, web-typography, Modern Web Guidance, Emil) : budget de réponses ; lint DESIGN.md à faire en phase 2.

## Décisions et hypothèses
- Aucune réservation (le lieu n'en prend pas) : action principale = « Commander en ligne » (boutique Order & Eat, `reservation.url`), signalée externe.
- Numéro en très grand une seule fois : ouverture de la page infos.
- Pas de statut ouvert/fermé (jours fériés inconnus, R14) ; horaires en grille sur infos seulement, une ligne au pied.
- Aucune histoire (champ `histoire` inconnu) : la page d'esprit raconte le geste à emporter (faits : commande en ligne, retrait, pas de livraison) et le phở spécial (description de la carte).
- Moyens de paiement cités par le dossier mais absents de `donnees.json` : omis.
- Jaune du logo (23) écarté : un seul accent (rouge).
- Photos 01, 04, 06, 09, 12 écartées (doublons ou sujet incertain).
