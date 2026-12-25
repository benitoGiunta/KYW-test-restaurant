# Correction 1, Bouvier awwwards (25/12/2026)

Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

Contrôles après correction : build passe, scan brouillon 0, contrôle métier 0 ALERTE (lignes « § 9 » : « Licence de spécialisation », nom de diplômes, faux positif).

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | lisibilite | corrige | marge entre un h2 `.titre-l` et le paragraphe qui suit (`site.css`) | capture après regardée puis supprimée (Honoraires) |
| P2 | fonctionnel | corrige | sans JavaScript à 40rem et moins : liens dans l'en-tête, bouton Menu masqué, en-tête non collant | capture après regardée puis supprimée |
| P3 | contenu | corrige | « Avocate · collaboratrice » ; Henri Lesne : « A rejoint le barreau en 2021 » | planche après (cabinet, mentions) |
| P4 | contenu | refuse | « Droit de la circulation » (Henri Lesne) et « Droit de la circulation routière » restent séparés : libellés de chaque fiche | textes `henri-lesne`, `justine-bouvier` |
| bords (6) | lisibilite | refuse | faux positif : texte `.sr-only` du lien de marque, invisible | `data/review/bouvier-avocats/bords-awwwards.json` |

a_verifier :
- Statut de Henri Lesne : « Collaborateur » gardé (page Le cabinet et « En 2024 : Collaborateur » de sa fiche) ; le bandeau de sa fiche dit « Associé au cabinet Bouvier ».
