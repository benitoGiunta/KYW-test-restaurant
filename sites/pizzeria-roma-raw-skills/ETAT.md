# ETAT : pizzeria-roma-raw-skills, phase 1 sur 3 (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur des objets réels (gravure du Colisée du logo, plan en granit, camionnettes), choix motivé : **l'arcade du Colisée** (`photos/01-logo.jpg`).
- `DESIGN.md` : front matter au format design.md (lint `@google/design.md` : 0 erreur, 1 avertissement `colors.neutral` orphelin, sans effet), principes, palette mesurée sur les photos (R9), deux voix Jost + Source Serif 4 (R8), 4 composants de l'objet (Arcade, Gradins, Corniche, Anneau) avec leurs pages (R1), table photo → emplacement (R5), R1 à R22 en Do's and Don'ts, « Outils raw-skills » (O7, O8, O9, O11 adapté, O12 retenus ; les autres écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page, R11 (94 lignes → repliables, filtre, sélection illustrée, index collant).
- Site Astro statique : accueil (scène à trois étages d'arcades, pizza 02 dans l'arche centrale ; anneau 33/50 cm en proportion réelle ; 5 pizzas à l'affiche avec prix ; appel livraison), carte (94 plats, tous les prix 33 cm / maxi 50 cm sur la ligne du plat, filtre JS progressif, index en arcades collant, rubriques `<details>`, nouveautés en vedette), maison (histoire en « trois portes », valeurs réelles, salle), infos (grille horaires, anneaux de livraison dès 2 / dès 3 plats, plan stylisé, numéro géant unique), 404 de marque.
- Données : uniquement `donnees.json` via `src/lib/donnees.mjs` (normalisation : « chaire »→« chair », « olives noire »→« noires », virgules, apostrophes, casse ; heures fr-BE).
- R19 : contrôle dans `Base.astro` (build bloquant) + `verifier-livraison.mjs` : OK (og 1200×630 par page, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, polices 43,7 Ko préchargées, noindex, mention KYW unique via `@kyw/footer`, aucun glyphe d'icône).
- Build : `scripts/q.sh pizzeria-roma-raw-skills-build node scripts/build-site.mjs sites/pizzeria-roma-raw-skills` passe.

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée de la scène, révélation des arches au défilement, interaction signature sur l'anneau 33/50 cm ou l'index en arcades, transition de page à élément partagé sur l'arche de tête), survols à 2 propriétés partout (vérifier pied et KYW).
- Phase 3 : QA navigateur complète (section C de regles.md) : R3 (vides du premier écran 1440), R4 (h1 ≥ 88 px : accueil à 7,4 vw ≈ 106 px, maison 6,6 vw ≈ 95 px, infos 6,4 vw ≈ 92 px, carte 7 vw ≈ 100 px : à mesurer), R8 (un seul effet > 100 px par page : sur infos le h1 est ~92 px et le numéro ~120 px ; vérifier l'accueil et la carte), R11 hauteur mobile de la carte < 6 000 px, R17 premier écran 390×844 (arche 62 vw + h1 + CTA), R22 largeurs 390/768/1280, `CONTROLE.md` à écrire.
- Points à surveiller : chevauchement du h1 sur l'arche (marge négative −7 rem à l'accueil, −9 rem maison, −5 rem infos) ; frise `.gradins` dessinée en dégradés radiaux (rendu à vérifier) ; anneaux de livraison imbriqués en mobile.
- Socle D (Refero, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargé en phase 1 (budget de réponses) : à installer en phase 2 pour le mouvement.
- `pnpm index` non lancé (dist/index.html partagé avec les sessions sœurs) : à faire par la session mère.
- Astro copie aussi les JPEG originaux non référencés dans `_astro/` (≈ 2 Mo, non servis) ; le vérificateur ne compte que les images citées par les pages.

## Décisions
- Héros accueil : 02-pizza-capricciosa (R6 produit principal) bien que rang 3 en qualité ; la meilleure photo (04 carpaccio, 1536 px) va au plus grand emplacement de la carte. 07-salle-entree écartée (très penchée).
- Pas de frise datée sur la maison (moins de 3 dates réelles) : séquence en trois portes sans dates hormis 2003.
- Aucun statut ouvert/fermé (pas de jours fériés dans les données, R14) ; dates de la nouveauté Salsiccia (09/11 au 22/11/2026, expirées) non affichées, la mention « Nouveauté » vient du champ `nouveaute` de donnees.json.
- Réservation : lien vers le formulaire du site actuel (`reservation.url`), signalé externe ; action principale = Commander par téléphone (activité de livraison).
- Notes Google / Tripadvisor non affichées (marquées « à confirmer », `null` côté site).
- Plan stylisé sans rues inventées : ellipse de l'arène + repère + lien Google Maps sur les coordonnées GPS.
