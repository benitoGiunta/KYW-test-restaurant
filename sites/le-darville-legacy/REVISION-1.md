# REVISION-1 · Le D'Arville · legacy

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| T-invente-1 (F1) | corrigé | `src/pages/seminaires.astro` : « Piscine chauffée. Terrasse et parking privé : à confirmer. » | grep dist. Hypothèse : le pied de la source liste ces mots sous Barabas, mais l'attribution reste ambiguë, donc « à confirmer » |
| F2-1 JSON-LD | corrigé | `src/layouts/Base.astro` : bloc `Restaurant` (adresse, tél., jours sans heures) sur accueil et réservation | `grep -c ld+json` = 1 sur ces deux pages, 0 ailleurs |
| F2-2 note interne | corrigé | `menus-et-carte.astro` : « Prix des desserts : à confirmer. » | grep dist |
| F2-3 lisibilité | corrigé (partiel) | `page.css` : `.prose p` et `.fill` à 1 rem. Le texte courant mesurait déjà 16 px ; seuls les `.fill` étaient à 14 px | getComputedStyle : p 16, fill 16, pied du site 14 (à 1440 et 390). Pied `kyw-footer` (12 px) non modifié : paquet commun |
| F2-4 pages creuses | corrigé | `.pagehead` padding-bas 64 → 24 px ; `cheque-cadeau.astro` : phrase tirée du dossier (chèque cadeau existe, sans montant) | écart sous-titre/contenu mesuré 24 px (1440 et 390) ; pas de fusion de pages |
| F2-5 landmark | corrigé | `SiteFooter.astro` : `<footer>` remplacé par `<section aria-label>` | 1 seul `<footer>` par page (4 pages mesurées, 9 par grep), scrollWidth = fenêtre |

Rebuild via q.sh OK (9 pages). F3 non traités (hors périmètre). Corrigés 6, refusés 0, impossibles 0. Publiable : oui.
