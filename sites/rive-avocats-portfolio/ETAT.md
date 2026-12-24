# ETAT : rive-avocats portfolio (phase 2 sur 3, 2026-12-24)

## Fait
- Gabarit d02 copié et adapté (src/data/site.ts réécrit, toutes les pages), 14 pages, build OK dans
  dist/rive-avocats/portfolio/. Liens et assets internes vérifiés, noindex et mention maquette partout.
- DESIGN.md, ligne dans data/avocats/UTILISATION-gabarits.md.

## Phase 2 faite (2026-12-24)
- Motion et signature du gabarit vérifiées avec le vrai contenu (390, 1440), transition de page, reduced motion (rien de
  caché, pas de html.motion) ; 14 pages sans débordement (360, 390, 768, 1440) ni erreur console.
- Ajouts : adresse et deux lignes au premier écran mobile (arche réduite), cibles 44 px, texte secondaire à 17 px,
  états (:active, survol des arches, :user-invalid), message après « Préparer mon e-mail », e-mail avec libellés
  lisibles, barre mobile effacée devant tout bouton, deux avocates côte à côte sur les pages Matière, og.jpg refaite
  avec les polices du site.
- Build OK, audit 0 FAIL (2 WARN sitemap/robots sous base), grep §9 : seuls les %20 de l'URL d'itinéraire.

## Reste
- Captures complètes (agent « captures »), puis phase 3 : QA sur captures, RAPPORT.md, DESIGN.md (ajouts ci-dessus),
  index général, commit, push.

## Pièges
- Captures pleine page : l'en-tête et « Aller au contenu » apparaissent au milieu (artefact, pas un défaut).
- Accueil bureau : « L’HÉBERGEMENT » seul sur la 2e ligne laisse un vide à gauche (découpe assumée, texte inchangé).

## Décisions et hypothèses
- Site du cabinet Rive Avocats (et non d'une page personnelle de Rosalie Dognies).
- Aucun barreau prouvé : « avocate » seul. Pas de numéro général : lignes Richir et Velle.
- Lisa Signore listée (page Richir), sans fiche ; composition de l'équipe à confirmer par le cabinet.
- Gribomont en initiales (deux photos différentes sur le site) ; photo duo non légendée non utilisée.
- BCE 1013654255 attribué à Rosalie Dognies seulement ; aucun tarif, TVA non citée.
- Phrases « je » : formulations d'interface des situations listées par le cabinet (à faire valider).
- Formulaire sans envoi (mailto), mise en garde exacte de la déontologie §4.
- Vue aérienne de Namur : photo du site actuel, auteur non indiqué.
