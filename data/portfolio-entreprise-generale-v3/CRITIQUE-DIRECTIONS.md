# Critique des directions : entreprise générale v3, tour 3 (25/12/2026)

**Verdict global : OK.** 15 directions OK, 0 à reprendre, 0 à remplacer. Aucune reprise de cahier n'est demandée : les points restants sont les consignes de construction ci-dessous, qui priment sur le cahier quand elles le contredisent (le constructeur lit la section de sa direction).

## Contrôle automatique et vérifications

- `matrice-diversite.py` : 15 directions, 0 FAIL, 0 WARN. Aucun `A_REMPLACER` automatique.
- Les 7 reprises du tour 2 (d14, d01, d05, d11, d04, d12, d02) sont faites dans les champs ; les consignes contradictoires visées ont disparu. Restent les scories traitées ci-dessous.
- Segment principal : 4 directions sur 15 au plus (rénovation globale), sous le tiers.
- Vu en simulation à 1440×900 : nouveau cadrage de d05 (`exterieur-04` tient la découpe, sans copie de son étalon dinesen), photos de d06 et d14 (vignettes distinctes par la couleur et le corps du h1), recadrage de `neuf-01` pour d04.
- Deux consignes de mon tour 2 étaient mauvaises et sont corrigées ici : « sur la même ligne » (d04, intenable en trois colonnes) et la grille 3 × 2 prise pour signature (d11, trop proche des grilles de d02 et d12).

## Consignes de construction (rang de priorité)

### d04 · Le nom en façade : OK sous consignes
- Le `resume` de chaque service va **sous** son nom, en une seule phrase (deux lignes de texte au plus à 1440×900) ; ne pas le forcer sur la même ligne que le nom, ni réduire les noms sous le corps des résumés. Cette consigne remplace « nom et resume sur une ligne » partout.
- `neuf-01` : `object-position: 50% 30%`, l'arc de la baie entier à 1440×900 et 1366×768 ; l'enseigne « Depasse » ne masque pas l'arc (capture aux deux tailles).

### d11 · Panneau de chantier : OK sous consignes
- La signature majeure est le **panneau du premier écran** (double filet, cases, ombre sur sable) ; la grille 3 × 2 des réalisations en est l'écho. Ne lui ajouter ni effet ni titre qui la présente comme un second moment.
- La grille fait 1200 px de large au plus : à 1440×900, les deux rangs tiennent dans la fenêtre.
- « Registre à colonnes nommées, tri par service » ne concerne que `/realisations/` ; aucun tri, filtre ni colonne sur l'accueil.

### d14 · Vous avez : OK sous consignes
- Le h1 réserve la hauteur de la fin de phrase la plus longue (mesurée à 1440×900, 1366×768 et 390) : à chaque changement, les six choix, les boutons et la photo ne bougent pas.

### d12 · Bandes pleine largeur : OK sous consignes
- Ignorer la phrase de `risques` « seules des sources ≥ 3 000 px » (aucune n'existe) : les six photos listées dans la consigne du tour 2 font foi.

### d02 · Cadres emboîtés : OK sous consignes
- À 1440×900 et 1366×768, h1 et boutons à gauche (5 colonnes), cadres à droite (7 colonnes) ; « cadres sous le h1 » ne vaut qu'à 390 px.

### OK sans consigne nouvelle
d01, d03, d05, d06, d07 (référence positive), d08, d09, d10, d13, d15. Les consignes de leur cahier (`consignes_construction`, tours 1 et 2 compris) s'appliquent.

## Reprises, dans l'ordre

Aucune.

## Historique
- Tour 3 (25/12/2026) : OK (0 à reprendre, 0 à remplacer, 15 OK dont 5 sous consignes nouvelles).
- Tour 2 (25/12/2026) : A_REPRENDRE (7 à reprendre, 0 à remplacer, 8 OK sous consignes).
- Tour 1 (25/12/2026) : A_REPRENDRE (9 à reprendre, 0 à remplacer, 6 OK sous consignes).
