Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction 1 : gilson-avocat / portfolio (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | contenu | corrige | Accueil, bloc « Compétence » : ajout de « Il est, par contre, nécessaire de se concentrer sur certaines d'entre elles. » (suite de la phrase du site du cabinet, « se spécialiser » remplacé) dans `src/data/site.ts` | `.shots-a4-gilson-avocat-portfolio/correction-valeurs.png` ; `site-actuel/textes/index.txt` |

## Contrôles après build
- Scan brouillon : 0. Contrôle métier : une ALERTE « lien 000 https://avocats.be/deontologie » non avérée (échec réseau passager, 200 avant et après par curl) ; les deux lignes « §9 » sont fausses (diplôme « études spécialisées », terme légal « revenu garanti aux personnes âgées »).
- Accueil recapturé (desktop et mobile) : mise en page inchangée.

## a_verifier (non affiché)
- Guillaume Van de Laer : fiche `guillaume.vandelaer@avocat.be` et 081/73.10.93 ; page contact du cabinet `g.vandelaer@avocat.be` et 081/73.10.91. La maquette garde les valeurs de la fiche.
- Assureur RC (ETHIAS) tiré de fiches légales de 2014 et 2017 : non repris dans les Mentions.
