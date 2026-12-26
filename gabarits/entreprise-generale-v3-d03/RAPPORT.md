# Rapport · entreprise-generale-v3-d03

## Concept
Le sommaire d'un catalogue d'entreprise : une table de six services, groupés en trois catégories, dont la ligne ouverte s'écarte sur ses photos et la liste de ce qu'elle comprend.

## Contrôle (QA phase 3)
`controle-gabarit` (`qa/controle-build.json`) : 20 pages, 0 FAIL, 7 WARN. `capture-gabarit` : 20 pages, 0 erreur de page (`qa/captures/`, non commité).

WARN conservé :
- `cliche-metier` (7) : « Devis gratuit, clair et détaillé. » et ses reprises. Fait présent dans les données et texte du cahier (voir `DESIGN.md`, arbitrages).

Corrigé en phase 3 : l'intertitre « Des chantiers de ce type » des pages service devient « Des chantiers avec ces travaux » quand la rangée contient des chantiers rattachés à un autre service (liés par une photo).

## Leçons structurelles
- Une rangée « du même type » alimentée aussi par les photos doit choisir son intertitre selon le contenu réel.
- La table ouvrable demande trois vues nettes par service : la vérifier sur `actifs.json` avant de retenir la direction.
