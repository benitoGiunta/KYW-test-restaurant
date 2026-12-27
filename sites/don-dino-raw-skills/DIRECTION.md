# Don Dino · raw-skills · direction (phase 1, 27/12/2026)

Méthode : `website-art-direction` (SKILL.md lu dans `agents/variante-raw-skills/skills/`, la copie dans `~/.claude/skills/` a été refusée par le mode auto). Faits : `data/restaurants/don-dino/donnees.json` seulement. Visuel : `photos/`, `site-actuel/desktop-haut.png`.

## 1. Cadre
Site vitrine de 4 pages + 404 pour une brasserie-pizzeria familiale de Naninne (chaussée de Marche 826). Public : familles, groupes, habitués de la route de Marche. Décision : quelle direction porte une carte de 115 lignes et un lieu ouvert 7 jours sur 7.

## 2. Audit
Observations (vues sur fichiers) :
- Logo (`photos/13-logo-don-dino.png`) : écriture manuscrite monoligne vert vif `#11b14b`, un trait vert qui part du bord gauche et entre dans le « D », un filet rouge `#ed1c24` qui court sous le nom jusqu'au bord droit. Lisible seulement sur fond sombre ou très clair.
- Site actuel (`site-actuel/desktop-haut.png`) : bandeau rouge vif, logo sur blanc, mise en page générique de plateforme, photo de spaghetti en couverture.
- Photos : plats bien éclairés sur fonds bois ou assiette blanche (01, 02, 03, 04, 08, 10, 12) ; four Cuppone et pizzaïolo à la pelle (07) ; bar à tireuses chromées (06) ; salle claire à chaises grises (11) ; patron en chemise blanche, pizza en main (09, 510 px).
- Carte : 115 lignes en 12 rubriques, prix de 1,00 € à 35,70 €.
Hypothèses (non prouvées) :
- Le vert-rouge du logo lit « drapeau italien » sans le blanc : la crème des assiettes et le blanc de la salle le complètent.
- La clientèle vient pour l'abondance (carte large) plus que pour une signature unique.

## 3. Trois directions
1. **Le trait de l'enseigne** — objet : le logo Don Dino, `photos/13-logo-don-dino.png`. Le trait vert qui entre par la gauche et le filet rouge qui sort par la droite deviennent la grammaire du site : chaque titre est « tenu » par un trait vert venu du bord, chaque séparation et chaque ligne de carte est un filet rouge qui relie le nom au prix. Écriture manuscrite pour les mots de Dino, linéale robuste pour lire.
2. **La bouche du four Cuppone** — objet : le four à gaz à deux étages de `photos/07-pizzaiolo-four.jpg`. Masques d'image en ouverture de four (rectangle large à coins bas), rubriques empilées comme les deux étages, lueur orangée. Risque : la photo du four est la seule preuve, le motif « four » vaut pour toute pizzeria.
3. **La rangée de tireuses** — objet : les tireuses chromées du bar, `photos/06-bar-tireuses.jpg`. Colonnes verticales comme des becs, carte en « robinets » par rubrique. Risque : parle de bière alors que les boissons manquent dans donnees.json ; carte peu lisible en colonnes étroites.

Élimination : la direction 2 pourrait servir à Pizzeria Doria ou à toute pizzeria à four (motif interchangeable) ; la direction 3 n'a pas de contenu (aucune boisson connue).

## 4. Choix motivé
| Critère | 1 Trait | 2 Four | 3 Tireuses |
|---|---|---|---|
| Singularité (propre à Don Dino) | forte : tracé du logo réel | faible | moyenne |
| Faisabilité avec les photos | toutes les photos y entrent (le trait encadre, ne masque pas) | 1 photo porteuse | 1 photo porteuse |
| Lisibilité de la carte (115 lignes) | forte : filet nom → prix = ligne de lecture | moyenne | faible |
| Aptitude à devenir un système (R1) | 4 composants nets (voir DESIGN.md) | 2 | 2 |

**Retenue : 1, « Le trait de l'enseigne ».** Concept en une phrase : *chez Don Dino, tout part du trait vert de l'enseigne et finit sur son filet rouge, comme la signature de Dino au bas de la carte.*

Objet directeur : logo Don Dino (`data/restaurants/don-dino/photos/13-logo-don-dino.png`), montré en entier dans l'en-tête de chaque page.

## 5. Refero / Socle D
Téléchargement du socle D vers `~/.claude/skills/` refusé par le mode auto (écriture hors dépôt) : Refero, design.md lint, web-typography et Emil Kowalski non installés. Exécution faite à partir des règles R1 à R20 et des SKILL.md du harnais. Voir ETAT.md.
