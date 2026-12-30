Anti-slop : avant 17/10 → après 17/10 (Impeccable 4.13.20)

# CORRECTION-1 · brasserie-francois · raw-skills (30/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| RS-01 | fonctionnel | corrige | `site.ts` : au retour au-dessus de la première famille, surlignage retiré et bande d'index ramenée au début | Playwright 390/1440 : retour haut, scrollLeft 0, aucun actif |
| RS-02 | disposition | corrige | `global.css` : `scroll-padding-inline: var(--gout)` sur la bande d'index | scrollLeft au chargement 20/48 → 0 ; `.shots-a4-apres-brasserie-francois-raw-skills/planche.png` (regardée puis supprimée) |
| RS-03 | langue | corrige | `etage.astro` : « Une salle classée du XIXe siècle » (virgule retirée) | même planche, page étage, 1440 et mobile |

Build OK ; scan brouillon : 0 libellé. Aucun horaire, prix, jour de fermeture ni nom modifié.

À noter : la mention du brunch « 75 € / 50 € jusqu'au 31 décembre 2026 » dépend de la date du build (ANTISLOP.md) ; reconstruire à partir du 01/01/2027.
