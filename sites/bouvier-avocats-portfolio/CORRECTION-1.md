Anti-slop : avant 20/5 → après 20/5 (Impeccable 4.13.20)

# Correction 1 : bouvier-avocats, portfolio (25/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | langue (mineur) | corrige | espace insécable avant « : » et « ; » (honoraires, mentions, avocats, rendez-vous, site.ts, liste d'avocats) | .shots-a4-apres-bouvier-avocats-portfolio/planche.png (honoraires, mentions, le cabinet, rendez-vous ; dossier supprimé après lecture) |

## Vérifications
- Matières préférentielles de Thibault (5), Geoffroy (4) et Henri (5) : listes rendues égales à donnees.json et aux fiches de l'annuaire AVOCATS.BE relues le 25/12/2026. Justine n'en a aucune à l'annuaire, le site n'en affiche pas.
- Couples avocat / matière de la page Matières et des fiches relus contre donnees.json : aucun écart relevé.
- Premier écran (téléphone, adresse, débordement) à 320, 390, 1000, 1440 sur 8 pages, et focus au Maj+Tab à 390 et 1440 : aucun écart.

## Faux positifs
- Contrôle métier « préférentiel » (3 alertes) : terme des fiches d'annuaire des trois personnes.
- Grep § 9 « spécialisation » : intitulés de diplômes.
- Scan brouillon « fictif » (avocats) : « procès fictif » du Moot Court, fait de la fiche de Henri Lesne.

## À vérifier avec le cabinet
- Statut de Henri Lesne : « Collaborateur » affiché (page Le cabinet du cabinet et « 2024 : Collaborateur » sur sa fiche) ; l'en-tête de sa fiche dit « Associé ».
- Lise Roiseux : aucune fiche à l'annuaire, donc « avocate » sans barreau.
