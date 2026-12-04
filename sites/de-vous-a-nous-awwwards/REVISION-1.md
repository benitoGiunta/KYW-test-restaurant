# Révision 1 · De Vous à Nous · awwwards

Ciblée : F1 et F2 (pas de QA complète). Rebuild OK via `scripts/q.sh` (`pnpm build:site`). F3 non traités (hors consigne), sauf F3-7 et F3-1 non faits.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `reservation.astro` : chapô « Pour réserver : 071 47 47 03. », meta sans « e-mail », bouton e-mail et consigne retirés (adresse e-mail gardée en contact) ; `index.astro` meta « Réservation au 071 47 47 03. » | grep dist : aucune occurrence de la procédure e-mail |
| F1-2 | corrigé | `carte.astro` « Un menu dégustation, et des suggestions… » ; commentaire `site.ts` corrigé | grep dist « quatre services » : 0 |
| F2-1 | corrigé | `histoire.astro` : `data-delay="0"` sur le cadre LCP | LCP mobile (CPU x4, 1,6 Mbit/s, 150 ms) : 2388 et 2300 ms (avant 2724/2672) |
| F2-2 | corrigé | photo « main » déplacée sous la photo de la salle, légende neutre sans crédit ; bloc « Le chef » sans image | lecture du source |
| F2-3 | corrigé | (a) « installé à Montigny-le-Tilleul depuis 2005 », repère sans rue ; (b) exégèse du nom retirée, « Poussez la porte » ; (c) « La terrasse pavée, sous les parasols, complète la salle » ; (d) « Prix par personne » retiré | grep dist : « portail » 0 |
| F2-4 | corrigé | réservation : « villa entourée de verdure » retiré du bloc maison, histoire : « une villa » (le pied la porte une fois) ; crédit photo de la main retiré. Bloc Horaires de la réservation gardé (page dédiée, doublon avec le pied accepté) | source |
| F2-5 | corrigé | `aria-label="ou"` retiré (index, carte) | grep dist : 0 |
| F3-7 | corrigé en passant | « Horaires à confirmer » (pied, réservation) | source |

Hypothèses : bloc Horaires conservé sur la réservation (utile au visiteur) ; DESIGN.md inchangé.
