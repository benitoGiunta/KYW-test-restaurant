# Révision 2 · Brasserie 126 · awwwards

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0 | sans objet | aucun finding F0 | revue |
| F1-A | corrigé | `src/components/Header.astro` : `aria-label` retiré du lien `.tete__marque` (le `.tete__nom` visuellement masqué en mobile garde « , accueil » en sr-only) | axe complet, 4 pages (accueil, carte, histoire, réservation) à 1440 et 390 px : 0 violation, `aria-label` null ; `grep` de dist : 0 occurrence |
| F2-A | partiel (corrigé côté code, arbitrage laissé à la session mère) | `src/data/site.ts:3` : commentaire d'en-tête rendu exact. Décision de publier malgré l'alerte faillite : hors de mon périmètre | grep ligne 3 |

Build : `pnpm build:site` exit 0, 5 pages. DESIGN.md inchangé. Hypothèse : la page « histoire » partage le même en-tête, donc 4 pages mesurées sur 5.
Publiable : techniquement oui ; sans décision explicite de la session mère sur l'alerte d'activité (F2-A), ne pas publier.
