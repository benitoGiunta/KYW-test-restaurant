# Passe anti-slop · loco-lunch · raw-skills (30/12/2026)

Impeccable 4.13.20 sur `dist/loco-lunch/raw-skills/` :

| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 14 | 6 | 8 | 5 |
| Après | 14 | 6 | 8 | 5 |

Les chiffres ne bougent pas : les 5 défauts restants touchent la DA ; les tells retirés ne sont pas détectés.

## Changements
- UI : 6 surtitres retirés (« Lunch · Sandwichs · Salades », « La carte », « La maison », « Loco », « Infos pratiques », « Business lunch et événements », ce dernier reporté dans la liste des plateaux).
- UI : capitales espacées passées en casse de phrase (`.etiquette`, `.formule__prix dt`, jeton `letterSpacing` retiré de DESIGN.md).
- Texte : chutes et triades réécrites (h1 de la carte, h2 « Avant 11 h… » de l'accueil, h2 et récit de Loco, appel de fin, titres et descriptions meta, plateaux, réservation).
- Faux contenu : aucun. Faits : aucun modifié ni corrigé, textes des recettes intacts.
- Contrôle : build OK ; captures 1440 et 390 de 4 pages, aucun débordement ni erreur JS ; palette, polices, mise en page et carreaux inchangés.

## Gardés
- `cream-palette` (5) : fond crème de la DA (R9, site actuel).
- `hard-offset-shadow` (6, une seule règle) : survol et « carreau enfoncé » du bouton déclarés dans DESIGN.md (R10).
- `cramped-padding` (2) : mur de carreaux et grille des tarifs à joints de 4 px, voulus.
- `flat-type-hierarchy` (1) : échelle des titres protégée.
- « Le lunch fou », « Ce carreau manque au mur », « Loco veut dire fou » : concept du nom.

## Hors périmètre (déjà en REVUE-3)
- Pied KYW : débordement de 14 px entre 484 et 520 px (`packages/kyw-footer`), à corriger par la session mère.
