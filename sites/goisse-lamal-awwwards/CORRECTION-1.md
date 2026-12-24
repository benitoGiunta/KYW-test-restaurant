# Correction 1 (avocat v2), 24/12/2026

Anti-slop : avant 1/1 → après 1/1 (Impeccable 4.13.20)

Planche après correction : `.shots-a4-apres-goisse-lamal-awwwards/planche.png` (cabinet, honoraires, matières ; supprimée après lecture).

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | deontologie | corrige | Cabinet, chapô : « La devise du cabinet : évite le procès après » (attribution sans source, effet affirmé) remplacé par la phrase du cabinet sur la part du conseil | qui-sommes-nous.txt:28 ; planche d-01/m-01 cabinet |
| P2 | contenu | corrige | Honoraires : « comparutions aux audiences pour remise, jugement par défaut ou plaidoiries, démarches et devoirs habituels » | honoraires.txt:30 ; planche honoraires |
| P3 | langue | corrige | Droit réel immobilier : deux phrases, comme la source | specialites-avocat-droit-reel-immobilier.txt:23 |
| P4 | lisibilite | corrige | Liens de matières des fiches : padding vertical 0,2 rem (environ 28 px de haut) | `src/styles/site.css` |
| P5 | contenu | corrige | JSON-LD : `jobTitle` reprend le titre de chaque avocat | `src/layouts/Base.astro` |
| P6 | lisibilite | refuse | Pied KYW à 12 px : paquet partagé `packages/kyw-footer`, à traiter par la session mère | REVUE-2 F3-4 |

Contrôles après correction : build, scan brouillon 0, contrôle métier sans ALERTE (« expertises », « experts » : texte des honoraires du cabinet).

## a_verifier
- Devise « Être conseillé avant évite le procès après ! » (`citation_cabinet`) : retirée ; à rétablir seulement si le cabinet le demande.
- Gaëtan Goisse « enseigne aux Facultés agronomiques de Gembloux » : présent tiré d'une page non datée.
- Bureau de Bruxelles : publié par le cabinet, absent de la BCE.
