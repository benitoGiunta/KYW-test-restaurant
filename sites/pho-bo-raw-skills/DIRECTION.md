# Direction : Phở Bo (raw-skills, phase 1)

Skill `website-art-direction` appliquée (pas d'étape d'approbation : mode agent, décision notée).

## Cadre et limites de preuve
- Site vitrine 4 pages + 404 pour un comptoir de street food vietnamienne et thaïe **à emporter**, rue du Président 9, Namur. Décision à prendre : l'objet directeur et son système.
- Preuves visuelles : `photos/` (19 plats détourés sur transparence, 1 photo réelle, 3 logos), `site-actuel/desktop-haut.png`. Aucune photo de salle ni de façade. Aucun avis, aucune histoire datée exploitable (faits : `donnees.json` seulement).

## Audit de l'existant
**Observations**
- Logo script rouge cerise « Phở Bo » (`21-logo.png`, rouge mesuré #BE0D24), variante jaune #F9C73E avec baseline (`23-logo-jaune-baseline.png`).
- Titres en grotesque condensée grasse rouge sur fond rose pâle / beige ; bouton rouge plein.
- Plats détourés sur assiettes blanches à liseré doré, paniers vapeur en bambou (`03`, `04`, `05`, `20`).
- Une seule photo réelle : rouleaux de papier de riz dans une **barquette à emporter**, pots de sauce ronds à couvercle transparent, fond **carton kraft** (`13-rouleaux-emporter.png`, kraft mesuré #6D4624 à l'ombre).
- La carte porte des **codes** par plat (S1, M1, R1…R6, N1…N4, P1…P4, T1…T8, E1a…E9, D11, T10), comme sur un bon de commande.
**Hypothèses**
- Le client n'a pas de salle documentée : le geste central est la commande puis le retrait. Le système doit dire « à emporter » sans qu'on le lise.
- Les visuels détourés supportent mal la pleine largeur (600 à 1536 px) : ils vivent mieux posés sur un aplat, à taille mesurée.

## Trois directions (chacune sur un objet réel)
1. **La boîte kraft et son étiquette** (`13-rouleaux-emporter.png` + codes de `donnees.json`). Concept : « Chez Phở Bo, chaque plat a un code et part dans sa boîte. » Système : fond kraft tramé, couvercles ronds de pot de sauce comme masques des plats, étiquettes-codes rouges tamponnées (S1, R3), bord de ticket dentelé entre sections, carte lue comme un bon de commande. Risque : kraft trop sombre pour le texte (traité par un kraft clair + encre brune).
2. **Le panier vapeur en bambou** (`03-dimsum-bol-bambou.png`, `05`, `20`). Concept : étages empilés d'un panier de dim sum. Système : sections en étages circulaires, liseré tressé. Risque : valable pour n'importe quelle maison de dim sum ; le dim sum n'est qu'un extra de la carte ici. **Éliminée** (non singulière).
3. **Le crochet du « ở » de l'enseigne** (`21-logo.png`). Concept : le signe diacritique vietnamien du logo comme marque graphique répétée. Système typographique fort, crochet en ornement. Risque : dépend d'un glyphe que la police de lecture doit couvrir ; peu de composants (ornement seul) ; pas de lien avec le métier d'emporter.

## Comparaison et choix
| Critère | 1 Boîte kraft | 2 Panier vapeur | 3 Crochet ở |
|---|---|---|---|
| Singularité (codes réels + emporter seul) | forte | faible | moyenne |
| Faisabilité avec les photos (détourées) | forte : posées sur kraft et couvercles | moyenne | forte |
| Lisibilité de la carte | forte : bon de commande à codes | moyenne | moyenne |
| Aptitude à un système de composants (R1) | 4 composants | 2 | 1 |

**Choix : direction 1, « La boîte kraft et son étiquette ».** Objet directeur : la barquette à emporter en carton kraft avec ses pots de sauce ronds, photo `13-rouleaux-emporter.png` (montrée en entier sur la page « La boîte »).

## Principes d'exécution
- Typographie : Anton (condensée grasse, parente des titres du site actuel) pour l'affiche et les codes ; Literata (sérif de lecture, couvre le « ở ») pour le texte.
- Couleur : crème #F6EFE3, kraft clair #C8A57C, rouge enseigne #BE0D24 (accent unique), encre brune #2B1B10.
- Espacement : sections en « boîtes » à bords dentelés ; carte en grille régulière.
- Images : plats détourés posés dans un couvercle rond (aplat crème sur kraft), ombre portée douce commune.
- Hiérarchie : un code rouge + un nom en Anton + prix en Literata, jamais plus grand que le nom.
