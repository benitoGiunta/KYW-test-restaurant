Anti-slop : avant 55/10 → après 55/10 (Impeccable 4.13.20)

# Correction 1, bds-avocats portfolio (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | deontologie | corrige | lien du code de déontologie : https://avocats.be/deontologie (`mentions.astro`) | grep dist ; capture .shots-a4-apres-bds-avocats-portfolio/mentions (supprimée après contrôle, 1440 et 390 regardés) |
| P2 | contenu | corrige | « BE 0446.030.249 » (`site.ts`) | grep dist ; capture mentions |
| P3 | langue | corrige | « baux à loyer » (`site.ts`) | grep dist ; captures avocats et matieres-biens (1440 et 390), baux à loyer affiché |

Contrôles : build OK, scan brouillon 0, grep déontologique sans occurrence à retirer. Captures après correction regardées sur mentions, avocats, matières/biens (desktop et mobile), rendu correct.

## a_verifier
- Honoraires : « article 459 du Code judiciaire » est repris tel quel du site du cabinet ; la règle de modération des honoraires figure à l'article 446ter.
- Honoraires : « commission supplémentaire » en cas de gain (texte du cabinet) ; à confirmer compatible avec l'art. 446ter.

## Faux positifs
- Contrôle des bords (12 défauts) : h1 masqué visuellement, menu fermé, faces pleine largeur ; rien de visible sur les planches.
