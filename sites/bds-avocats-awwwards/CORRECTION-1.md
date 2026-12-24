# Correction 1 (avocat-v1, 24/12/2026)

Anti-slop : avant 4/1 → après 4/1 (Impeccable 4.13.20). Seul signalement : `low-contrast` au survol, faux positif déjà expliqué dans ANTISLOP.md (dégradé de remplissage du bouton ignoré).

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| F1-1 (REVUE-3) | disposition | corrige (déjà fait par la passe anti-slop) | aucun nouveau changement | mesure dist local : 8, 11, 16, 15 px entre logo et « Menu » à 360, 365, 375, 390 ; 0 débordement |
| C1 | contenu | corrige | tiers payant : « ex. : assurance protection juridique », formule du cabinet | scan brouillon : `{}` |
| D1 | disposition | corrige | espace insécable avant « € » (ligne Archivage, `site.ts`) | `.shots-a4-apres-bds-avocats-awwwards/planche.png` (390 px), regardée puis supprimée |
| D2 | disposition | corrige | marge basse sous la liste des avocats (`site.css`) | même planche (mentions desktop et mobile) |

Déontologie : aucun manquement relevé (grep § 9 : seules les occurrences de « % » des URL encodées et la TVA de 21 % publiée par le cabinet).

## a_verifier (valeurs présentes dans la source, gardées)
- Honoraires : 145,00 € et 72,50 € HTVA, frais, et « commission supplémentaire » en cas de gain : à faire confirmer comme tarifs en vigueur.
- Jean-Louis David : barreau non indiqué dans `donnees.json`, donc non affiché.
- « baux à loyers » (fiches) et « baux à loyer » (Matières) : deux graphies, toutes deux du site du cabinet.
