# Anti-slop (avocat v1), BDS – Avocats, portfolio (24/12/2026)

## Mesures (Impeccable 4.13.20, dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 55 | 32 | 23 | 10 |
| après | 55 | 32 | 23 | 10 |
Les tells corrigés sont ceux que le détecteur ne voit pas. Tous les signalements restants sont gardés (ci-dessous).

## Changements
- Texte : intros des deux portes, amorce du formulaire, meta d'« Exposer » et phrase des honoraires sans chute à deux-points ;
  « qui citent cette matière / les matières qu'ils publient / le cabinet cite aussi » remplacés (récit de la collecte) ;
  « Voir » devient « Voir la matière » ; aperçu des portes en virgules (plus de « · »).
- UI : étiquette « Côté particulier / entreprise » retirée au-dessus du h1 des deux portes (répétait le titre) ;
  flèches décoratives après les liens de matière retirées.
- Qualité : « Exposer » (en-tête) et liens du menu à 44 px ; espace insécable avant « ? » dans le titre de l'actualité.
- Faux contenu : aucun trouvé ; grep déontologique sur les HTML : 0 occurrence.

## Signalements gardés
- cream-palette (16) : « craie », palette protégée (DESIGN.md).
- repeating-stripes-gradient (16) : la couture soufre, signature déclarée.
- gray-on-color (11) : #c9d8d8 (brume) sur pétrole, teinte de la palette, contraste AA tenu.
- cramped-padding (8) : faces pleine largeur et étiquettes de fil, texte non collé sur les captures (faux positifs).
- low-contrast (4) : fond en dégradé des deux portes lu comme un seul fond ; chaque texte est sur sa face (captures).
- Ombre soufre au survol des portraits (état de survol, couleur de la couture), « Partez de votre situation » : gardés.
- Texte repris du cabinet (priorités, domaines, honoraires) : voix conservée.
- 12 px : mention et « Réalisé par » du pied KYW (packages/, non modifié).

## Contrôles
Build 16 pages ; 1440 et 390 sur 4 pages : 0 débordement, 0 erreur console, boutons ≥ 44 px.
Aucun fait modifié. Restent à la correction : points F2/F3 de REVUE-2.md non liés au slop.
