# REVISION-1 · yummy-ramen · awwwards

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/data/site.ts` : retrait de « à deux pas du centre » et « Au comptoir comme à table, » | grep `dist/` : 0 occurrence |
| F2-1 | corrigé | `src/components/Footer.astro` : `<footer class="pied">` devient `<section class="pied" aria-label="Contact">` (kyw-footer intact) | 1 seul `<footer>` par page (5 pages, 4 mesurées à 390 et 1440 px) ; axe complet non relancé |
| F2-2 | corrigé | `src/styles/site.css` : `.lien, .lien-util` en inline-block, min-block-size 24px, padding-block 0.2rem | mesure Playwright : 0 lien < 24 px sur accueil, carte, a-propos, reservation à 390 et 1440 px |
| F2-3 | corrigé | `src/pages/reservation.astro` : « La réservation est conseillée (à confirmer par le restaurant). » | grep `dist/` : « heures de pointe » absent |

Build OK. Aucune décision de design modifiée. Hypothèse : `.lien` en inline-block n'altère pas la mise en page des liens isolés (non vérifié visuellement). Page 404 non mesurée.
