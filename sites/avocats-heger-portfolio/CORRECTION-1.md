Anti-slop : avant 75/6 → après 75/6 (Impeccable 4.13.20)

# Correction 1, avocats-heger portfolio (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | deontologie | corrige | condition du barème (accueil, honoraires, dossier) : taux de 125 € HTVA avec « majorable de 50 % au plus pour des prestations exceptionnelles » ; disque « Au temps passé » sans montant | .shots-a4-apres-avocats-heger-portfolio/planche.png |
| P2 | contenu | corrige | Me Bayet retirée d'Obligations professionnelles ; « Droit commercial » et « Expropriations » ne renvoient plus vers un pôle | dist : matieres/obligations sans « Bayet » |
| P3 | disposition | corrige | liste sous les disques limitée aux libellés avec précision, espacés | .shots-a4-apres-avocats-heger-portfolio/planche.png |
| P4 | disposition | refuse | dernier disque du barème hors cadre : parti pris du concept, texte entier | data/review/avocats-heger/bords-portfolio.json |

## Contrôle
- Build OK ; scan brouillon : 1 signalement avant et après, faux positif (« La faute … est-elle démontrée ? », question reprise du cabinet).
- Autres défauts de bords : libellés `sr-only`, faux positifs.
- `a_verifier` : « Les personnes morales peuvent la déduire dans leur comptabilité » (TVA, repris tel quel du site du cabinet, vrai pour un assujetti seulement) ; « Indemnisation des préjudices corporels » et barreau actuel de Me van Helleputte non précisé dans la source ; rattachements restants avocat ↔ pôle établis sur les mots des matières publiées par avocat.
