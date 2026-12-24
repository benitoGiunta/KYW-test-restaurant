Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction ARCIS, awwwards (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| ARC-AW-01 | lisibilite | corrige | Matières : bloc coordonnées (`Coords`) sous le chapô ; Rendez-vous : adresse ajoutée au chapô ; accueil sous 360 px de large et 640 px de haut : titre et marges resserrés (`site.css`) | `.shots-a4-apres-arcis-avocats-awwwards` (Matières et Rendez-vous bureau et mobile, accueil 320x568, regardés puis supprimés) ; `.logs/arcis-avocats-awwwards-mes2.log` |

## Contrôles
- Retouches de src postérieures à la revue 2 (liste d'ANTISLOP.md) relues : textes, alt du duo et JSON-LD sans écart.
- Scan brouillon : une seule occurrence, titre d'une publication (« règlement provisoire »), faux positif. Contrôle métier sans ALERTE ; les lignes § 9 sont sourcées (titre de spécialiste, titre d'ouvrage, intitulé de master).
- Formulaire : `method="post"` vers `mailto:`, bouton désactivé sans JavaScript, `noscript`, mise en garde présente.

## a_verifier
- Barreau : « Namur-Dinant » (annuaire AVOCATS.BE) ; la phrase du titre de spécialiste dit « barreau de Namur » (mots de la fiche du cabinet). Les deux sont sourcés.
