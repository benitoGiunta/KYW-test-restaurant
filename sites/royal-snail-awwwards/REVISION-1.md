# Révision 1 · royal-snail awwwards

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | site.css : sous 900 px, `.tete` en `mix-blend-mode: normal`, fond rgb(10 59 66 / .94) + flou | mesure 390 px : fond 0,94, blend normal ; capture mobile après défilement : en-tête lisible, texte ne le traverse plus ; 1440 inchangé (difference) |
| F1-2 | corrige | histoire.astro : `.histoire__bande` avec tabindex=0, role=region, aria-label | mesure : role=region présent ; scrollWidth 390 = fenêtre |
| F1-3 | corrige | index.astro (lieu), site.ts (quand, acces), carte.astro (légende) | grep dist : 0 occurrence de « rez-de-chauss », « prévenez », « Midi et soir », « murs végétaux » |
| F2-1 | corrige | site.css : `.menu-carte__prix .petit` | mesure : Figtree, letter-spacing normal, marge 5,6 px |
| F2-2 | refuse | aucun | faux positif du QA reconnu par la revue |
| F2-3 | corrige | index.astro | libellé « Horaires relevés le 30 novembre 2026 ; dimanche à confirmer par téléphone. » |
| F2-4 | corrige | histoire.astro | lede mesuré = fait du dossier (Agathopède, Gillain, terrasse) |
| F3-1 | corrige | reservation.astro | grep dist : R%C3%A9servation présent |

Build OK, 0 erreur console sur histoire (390 et 1440). Non refait : QA complète (hors périmètre). Hypothèse : le role=region reste aussi à 1440 (sans effet néfaste). Site estimé publiable.
