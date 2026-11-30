# Révision 1 · Les Coulisses · awwwards

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0 | aucun finding | - | build OK, 5 pages |
| F1-1 | corrigé | `src/data/site.ts` : « est installé Rue Emile Lessire, à Floreffe » (plus de « a quitté Namur ») | grep dist : 0 « quitté Namur » |
| F1-2 | corrigé | `src/engine/reveal.ts` : `aria: 'none'` dans `SplitText.create` | axe-core complet accueil 1440 px après défilement + 5 s : 0 violation |
| F2-1 | corrigé | `src/components/Footer.astro` : `<footer class="pied">` devient `<section class="pied" aria-label="Coordonnées">` ; `kyw-footer` inchangé | 1 seul `<footer>` dans index et carte ; axe 0 violation sur accueil, carte, réservation |
| F2-2 | non traité (hors liste ciblée du lot : F0-F2 hors légendes photo non demandées) | - | décision ouverte : légende « local à confirmer » et cadres mobiles à revoir |
| F2-3 | corrigé (a)(b)(c)(d)(e) | `site.ts` (a, e : « restaurant depuis 2010 (date à confirmer) »), `carte.astro` (b), `reservation.astro` (c, d : « Ouvrir mon e‑mail (à confirmer) », trait d'union insécable) | grep dist : 0 « service compris », « Le plus simple », « ouvrent en 2010 » |

Hypothèse : F2-2 (photos) laissé car il demande un choix de design (cadres) ; à traiter en passe 2 si la revue le maintient.
Build final : `scripts/q.sh revision-build pnpm build:site sites/coulisses-de-namur-awwwards` OK. Serveur de test arrêté.
