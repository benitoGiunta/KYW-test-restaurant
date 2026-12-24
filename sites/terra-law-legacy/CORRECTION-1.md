Anti-slop : avant 19/2 → après 19/2 (Impeccable 4.13.20)

# CORRECTION-1 · terra-law legacy (24/12/2026)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | langue | corrige | « stop béton« → “stop béton” (2 publications), espace avant la virgule retirée (`src/data/publications.json`) | .shots-a4-apres-terra-law-legacy (planche regardée, puis supprimée) ; grep dist |
| P2 | langue | corrige | titres d’articles à l’affichage : insécable avant « : » après CoDT, « Conseil d’État » (`src/data/site.ts`) | même planche ; grep dist |

Signalements non retenus : scan brouillon « Une installation démontable… » (titre d’article du cabinet, faux positif « démo ») ; contrôle métier § 9 « Expertise » (intitulé de situation du cabinet) ; `cramped-padding` « pied » et « bande » (faux positifs déjà notés dans ANTISLOP.md).

a_verifier (hérité de donnees.json, rien affiché à tort) : la fiche du cabinet de Loïc Anciaux de Faveaux liste seulement « Droit de la construction », contre sa biographie et l’annuaire (non retenu).
