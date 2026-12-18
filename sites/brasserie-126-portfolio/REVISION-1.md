# Révision 1 · Brasserie 126 · portfolio

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `terrasse.astro`, `data/site.ts` : texte d'exemple, 4 puces et note de production supprimés ; phrase du dossier conservée | innerText terrasse : 0 occurrence « Chiens / Couverts / à remplacer » |
| F1-2 | corrigé | `motion/setup.ts` : libellés tirés des seules plages (« Ouvert jusqu'à 14:30 », « Fermé, rouvre à 12:00 », « Service à table interrompu, cuisine non-stop sauf grillades et fritures, rouvre à 18:00 », « Fermé ce soir, rouvre mercredi à 12:00 » ; « Fermé aujourd'hui » seulement le lundi) | 7 horloges `page.clock` relues, libellés conformes |
| F2-1 | corrigé | `site.ts` `heroTitre` = Brasserie / 126 ; « Chez Del et Geo » retiré (non sourcé) | h1 « Brasserie 126 », grep dist 0 |
| F2-2 | corrigé | `index.astro` : titre « Exemples d'avis (illustratifs) », étoiles retirées ; `base.css` grille 2 × 2 dès 48 em | grep dist : plus d'étoiles dans le HTML |
| F2-3 | corrigé | `histoire.astro` : tuiles vides remplacées par une ligne (rénovation par leurs soins) | grep source |
| F2-4 | corrigé | `site.ts` légendes : « Terrasses en ville », « Table sous les plantes », « Ruelle en guirlandes » | grep dist 0 « Parasols rouges » |
| F2-5 | traité avec F1-2 | | |
| F2-6 | corrigé | `site.ts` `horaireTexte` : espaces insécables dans chaque plage | 390 px : chaque plage = 1 rectangle de ligne (réservation) |
| F2-7 | corrigé | `Footer.astro` `<section aria-label>` ; `Marquee.astro` `role="region"` | axe 6 pages × 1440 / 390 : 0 violation ; 1 seul `<footer>` |
| F2-8 | refusé (hors périmètre) | décision orchestrateur (champ « preuve »), à rappeler avant remise au client | |
| F3-4 | corrigé en passant | meta description de la carte | |

Mesures : 0 débordement horizontal à 1440 et 390 sur 6 pages. Pas de capture complète (révision ciblée). F3-1, 2, 3, 5, 6 non traités (hors liste).
Bilan : 9 corrigés, 1 refusé, 0 impossible. Publiable : oui. Hypothèse : la cuisine non-stop 14 h 30 à 18 h vaut tous les jours de service.
