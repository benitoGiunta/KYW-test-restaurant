# Pépite, cave à manger · direction (raw-skills, phase 1)

Méthode : `website-art-direction` (skill du harnais, copiée dans `~/.claude/skills/`). Faits : `donnees.json` seulement. Photos, `site-actuel/` et `dossier.md` : matière visuelle seulement.

## Cadre
Site vitrine de 5 pages (accueil, assiettes, cave, maison, venir) + 404. Public : Namurois et visiteurs qui cherchent une table le jeudi, le vendredi ou le samedi soir, et clients de la boutique de vins. Décision : une direction tirée d'un objet réel du lieu, qui devient le système graphique (R1).

## Audit
Observations (captures `site-actuel/desktop-haut.png`, photos) :
- Site actuel blanc, noir et cuivre ; titres en serif gras, corps en machine à écrire ; cadre noir à filet ; logo cuivre « pépite » avec une boucle sur le t (14-logo-officiel.png).
- Photos fortes : cave voûtée en pierre avec longue table et casiers à bouteilles (09, 2400 px, la meilleure) ; planche de charcuteries vue de dessus (10) ; assiette dressée (11) ; table au mur blanc (12).
- Matières récurrentes : pierre calcaire de la voûte, cuivre (logo, tabouret 05), lumière de bougie (01, 06), bois des tables (04, 11).
Hypothèses :
- La voûte est ce qui distingue Pépite d'un bar à vins de rue : c'est l'image que le client garde.
- Le cuivre du logo est l'identité déjà payée par la maison (Studio Otamendi) : le garder comme accent.

## Trois directions
1. **La voûte** (photos 09, 01). Concept : « On mange sous la voûte de pierre de la rue Notre-Dame. » Le profil en berceau de la voûte masque les images, dessine chaque changement de section et coiffe les niches des casiers à bouteilles. Palette pierre / ombre de cave / cuivre.
2. **Le tabouret cuivré** (photo 05). Concept : le cuivre martelé du mobilier comme matière : aplats cuivre, reflets, tubes. Risque : photo 05 faible (683 px, qualité 2), et le cuivre seul pourrait servir à n'importe quel bar.
3. **L'étiquette de vin vivant** (photo 03). Concept : chaque page comme une étiquette de cuvée (vignette, millésime, cépage). Risque : l'étiquette appartient aux vignerons, pas au lieu ; carte des vins inconnue (manques de donnees.json).

## Choix : la voûte
| Critère | Voûte | Tabouret | Étiquette |
|---|---|---|---|
| Singularité (propre à ce lieu) | forte : la cave 09 est le lieu | moyenne | faible |
| Faisabilité avec les photos | 09 q5, 01 q4 | 05 q2 | 03 q4 |
| Lisibilité de la carte | ardoise cintrée lisible | bonne | bonne |
| Système de composants (R1) | masque, arc de section, niches de casier, lueur | aplats seulement | cadre seulement |

La direction 2 est éliminée (cuivre générique), la 3 aussi (objet des vignerons, pas du lieu). **Objet directeur : la voûte en berceau de la cave, photo `data/restaurants/pepite/photos/09-cave-voutee-longue-table.jpg`**, visible en entier dans la scène d'accueil. Le cuivre du logo (14) reste l'accent.

Refero (exécution) : non téléchargé dans cette phase (budget de réponses) ; références d'exécution tenues par la skill `section-layout-systems` et le plan de sections. À faire en phase 2 si besoin.
