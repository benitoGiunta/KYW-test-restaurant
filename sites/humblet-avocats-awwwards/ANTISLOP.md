# Passe anti-slop (avocat v1, 24/12/2026)

## Mesure Impeccable 4.13.20 (dist/humblet-avocats/awwwards/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 8 | 1 | 7 | 2 |
| Après | 0 | 0 | 0 | 0 |

## Changements
- Texte (4 réécritures) : accueil, « approche personnalisée et humaine… dialogue, confiance, écoute » devient « Le cabinet commence
  par vous écouter et dialogue avec vous… » ; « avec conviction » retiré ; honoraires, « en toute franchise » (redit) retiré et
  chute à deux-points sur les provisions réécrite. Aucun fait ajouté ni retiré.
- UI : rebond retiré (`--ease-pose` sans dépassement ; `ease.spring` remplacé par `ease.out` dans `motion/chaises.ts`). Le verbe
  « prendre place » reste : les éléments descendent et se posent (DESIGN.md mentionne encore `ease.spring`).
- Qualité : 2rem sous la grille du pied (`cramped-padding`) ; marge entre le barème et le paragraphe qui le suit.

## Gardé (DA ou signature)
- « Prenez place. », « Choisissez votre chaise », « La quatrième chaise est pour vous. », « Cette chaise est vide. » : concept.
- « Qu’est-ce qui vous amène ? » : question directe au visiteur, titre du registre des matières.
- Palette, police, mise en page, chaises au trait : inchangées.
- Texte à 12 px dans le pied KYW (`packages/kyw-footer`) : composant partagé, non modifié.

## Contrôles
- 7 pages à 1440 et 390 : aucun débordement, aucune erreur console. Captures de l'accueil et des honoraires relues.
- Grep déontologie : seules restent la « prime de réussite » publiée et sa limite légale, « expert » dans les débours publiés,
  la TVA de 21 % et les codes d'URL des liens de plan. Aucun manquement.
- Faits : aucune incohérence relevée, aucun corrigé.
