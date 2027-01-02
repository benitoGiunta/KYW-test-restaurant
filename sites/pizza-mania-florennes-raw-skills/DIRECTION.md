# DIRECTION · Pizza Mania (Florennes) · raw-skills

Skill appliquée : `website-art-direction` (lue depuis `~/.claude/skills/`, appliquée à la lettre ; étape 6 « stop for approval » remplacée par la consigne de l'orchestrateur : décider sans poser de question).

## 1. Cadre
- Site vitrine de 4 pages (accueil, carte, la maison, infos) + 404, pour une pizzeria de livraison et de vente à emporter, Place Baurain 3 à Florennes.
- Public : habitants de Florennes et des villages voisins qui commandent le soir (17 h 30 – 22 h), souvent sur mobile.
- Décision : quel objet du lieu devient le système graphique, alors qu'**aucune photo de plat ni de salle** n'existe.

## 2. Preuves disponibles
| Fichier | Contenu | Limite |
|---|---|---|
| `photos/01-logo.png` (465 × 320) | Logo : toque de chef tracée d'un seul coup de pinceau noir, « Pizza Mania » en graphie manuscrite italique | Seule image exploitable |
| `site-actuel/desktop-haut.png` | Gabarit Takeaway, bandeau pizza de stock, logo en vignette blanche | La photo de stock n'est pas au lieu : écartée |
| `donnees.json` | 75 lignes de carte avec prix, horaires, téléphone, lien Takeaway, 10 extraits d'avis (4,5/5 sur 92) | Histoire, équipe, photos : absentes |

## 3. Audit (observations / hypothèses)
**Observations**
- Le seul signe propre du lieu est la toque : un trait plein et délié, calligraphique, qui se referme en calotte puis descend en plis.
- La signature « Pizza Mania » est manuscrite, inclinée, à la brosse.
- Le site actuel n'a aucune identité : gabarit générique, orange Takeaway, pas de téléphone visible.
- La carte est la vraie richesse : 40 pizzas en 5 familles, pâtes, Mini Mania, accompagnements, desserts, boissons.
- Presque chaque pizza commence par « base sauce tomate et mozzarella » (39 pizzas sur 40).

**Hypothèses**
- Le client commande surtout depuis un téléphone, le soir : carte et appel doivent être atteints en un geste.
- Le logo noir sur blanc est imprimé sur les boîtes et les sacs (non prouvé : ne sera jamais affirmé dans le texte).

## 4. Trois directions
1. **La toque au pinceau** — objet : la toque du logo (`photos/01-logo.png`). Le trait vectorisé devient masque, séparateur, cadre de prix et repère d'index. Encre noire sur papier chaud, un rouge tomate pour l'action. Voix d'affiche à la brosse, voix de lecture grotesque.
   - Pour : 100 % propre au lieu (c'est son logo, pas un motif de pizzeria) ; système riche (calotte, plis, bandeau) ; fonctionne sans photo.
   - Risque : un site « noir et blanc » froid ; compensé par le rouge tomate et la matière papier.
2. **La signature manuscrite** — objet : le mot « Pizza Mania » tracé (`photos/01-logo.png`, bas). La graphie devient titre de chaque page, soulignement, pagination.
   - Pour : forte typographie. Contre : un script seul donne peu de composants (titres et soulignés), et la lecture de 75 lignes en script est exclue ; système pauvre pour R1.
3. **La Place Baurain, le soir** — objet : l'adresse et la plage 17 h 30 – 22 h ; frise horaire de la soirée comme système.
   - Pour : ancrage géographique. Contre : **aucune photo de la place ni de la façade** ; la frise serait décorative, et le motif « soirée » vaut pour n'importe quelle pizzeria du soir. **Éliminée** (transposable à un autre restaurant).

## 5. Choix motivé
| Critère | 1 Toque | 2 Signature | 3 Place |
|---|---|---|---|
| Singularité (objet propre au lieu) | forte | forte | faible, éliminée |
| Faisabilité avec les photos | totale (logo vectorisé) | totale | nulle |
| Lisibilité de la carte | voix de lecture séparée | script gênant | neutre |
| Aptitude au système (R1) | 5 composants | 2 composants | 1 |

**Retenue : 1, « La toque au pinceau »**, avec la signature de la direction 2 en logo d'en-tête.

Concept en une phrase : *le coup de pinceau de la toque Pizza Mania dessine tout le site — il ouvre la calotte sur le nom, plisse la carte et ferme chaque page.*

Objet directeur : la toque du logo, `data/restaurants/pizza-mania-florennes/photos/01-logo.png`, vectorisée par potrace (hors dépôt) dans `src/assets/traces.js` et **montrée en entier** sur l'accueil (scène pleine page) et dans la 404.

## 6. Refero (exécution)
Socle D non téléchargé dans cette phase (budget de réponses) ; références d'exécution retenues de mémoire de métier, à confirmer en phase 2 : affiches de pizzerias new-yorkaises à lettrage peint (contraste brosse / grotesque), menus d'épicerie italienne imprimés en deux couleurs (noir + rouge sur papier).
