# Révision 1 · La Cittadella · awwwards

Aucun F0. Hypothèses : le texte du dossier prime sur la revue ; le crédit photo devient « visuel du site de la maison ».

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `site.ts` (mobile retiré), `reservation.astro` (bouton retiré) | grep `0487` dans dist : 0 fichier |
| F1-2 | corrigé | `site.ts` (histoire, 2 phrases), `index.astro`, `reservation.astro` : « Nous livrons à … », phrase sur le nom retirée | grep « dit le site / écrit lui-même / cité par le site / Le site de la maison cite » : 0 |
| F2-1 | corrigé | `index.astro` hero : « midi et soir, soir seulement le samedi, fermé le mercredi » | grep dist |
| F2-2 | corrigé | `site.ts` description : « autour de l’avenue des Combattants » | grep « autour de la Citadelle » : 0 |
| F2-3 | corrigé | `reservation.astro` (« Horaires à confirmer auprès de la maison. »), `Pied.astro` (« (à confirmer) ») | grep dist reservation : 1 |
| F2-4 | partiel | `site.css` : photos limitées à 26 rem (~ taille native) ; pas de nouveau visuel placeholder (aucune source libre disponible ici) | build OK, non rechargé en capture fine |
| F2-5 | corrigé | `site.css` : en-tête opaque (`var(--c-bg)`) | mesure `.tete` = rgb(12, 34, 23), opaque |
| F2-6 | corrigé | U+00A0 avant `: ; ? ! » %`, nombre + `€`/`%`/`h` dans les .astro et la description | 59 U+00A0 sur l'accueil (3 à 5 avant), 404 : « anneau : » insécable |
| F2-7 | corrigé | `Base.astro` : pas de pied « À table » sur réservation et 404 ; ECO-10 une fois par page | grep : « À table » 0 sur ces 2 pages ; ECO-10 : accueil 1, réservation 1 |
| F3-1, F3-2 | corrigés | `404.astro` « jusque-là » ; `site.ts` « avant d’ouvrir » | grep |
| F3-3 | corrigé | `site.css` : « Ouvrir le plan » min-height 2,75 rem | mesure : 106 x 45 (1440), 101 x 44 (390), scrollWidth = fenêtre |
| F3-5 | corrigé | crédits « Visuel du site de la maison » (histoire, accueil, pied, `site.ts`) | grep |
| F3-4, F3-6, F3-7 | refusés (non faits) | libellés du client à valider ; robots sans effet (prompt § 3.3) ; survol du logo hors périmètre ciblé | — |

DESIGN.md inchangé. Build : `pnpm build:site` OK (5 pages). Serveur 4872 arrêté.
