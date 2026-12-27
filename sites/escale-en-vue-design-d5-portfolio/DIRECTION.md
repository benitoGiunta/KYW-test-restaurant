# Direction artistique : Escale en Vue ! (D5, website-art-direction)

## Cadre et limites des preuves
- Site : vitrine de 4 pages + 404 (accueil, la carte, l'esprit, infos). Public : familles et promeneurs de la région namuroise qui cherchent une terrasse d'été avec vue. Décision : le parti pris visuel, choisi par l'agent sur critères écrits (l'étape « stop for approval » est remplacée par ce choix motivé).
- Preuves visuelles : `photos/` (13 fichiers, aucune au-dessus de 1 536 px, 7 exploitables), `site-actuel/` (captures WordPress, affiche `horaires-2026.jpg`), `dossier.md` (matière visuelle seulement). Faits : `donnees.json` uniquement.
- Limites : pas de carte ni de prix, pas de photo de plat soignée, pas de façade correcte (13 = 400 px), saison 2026 terminée au moment du build (27/12/2026), pas d'histoire ni d'équipe publiable, avis tiers non vérifiés (non utilisés).

## Audit de l'existant
Observations
- Logo `12-logo.png` : dessin au trait à main levée, vert olive #687C42, sur fond transparent : un arbre, trois personnages de dos qui regardent, une maison au toit en planche penchée et aux fenêtres tracées en double trait tremblé.
- Affiche suspendue au mur de pierre (`05-terrasse-mur-pierre.jpg`) : bâche blanche, « ESCALE EN VUE ! » en capitales manuscrites vertes, monolinéaires, et le même dessin.
- Photos fortes : la terrasse au parasol rouge devant la vallée (`01`), la planchette sur la table face au panorama (`02`), le mur de pierre (`05`). Ciel bleu franc sur 01, 02, 04 et 07 ; ligne d'horizon basse et presque plate (vallée), qui remonte à droite sur `04`.
- Site actuel : bandeau bleu ciel, serif capitale générique, aucune trace du logo dans l'en-tête, structure one-page.
- Affiche horaires : tableau à pictos (verre tulipe vert, couverts orange « MAISON », couverts bleus « LOCAL »).

Hypothèses de design
- Le seul objet graphique propre au lieu est le trait du logo et de l'affiche : il peut porter un système (cadres, toit, lettres), pas seulement une couleur.
- Les photos sont petites (≤ 1 279 px) : un héros à fond perdu les agrandirait. Il faut des cadres de taille moyenne composés avec la typographie, et la « vue » doit venir du dessin et du ciel plutôt que d'une photo géante.
- Le bleu du ciel est la couleur qui distingue ce lieu (une terrasse ouverte sur la vallée), mieux que le vert olive seul, qui tirerait vers le « terroir » attendu.

## Trois directions, chacune sur un objet réel
1. **« Le trait de l'affiche »** : objet = le dessin à main levée du logo et de l'affiche (`12-logo.png`, `05-terrasse-mur-pierre.jpg`). Les photos s'affichent dans des fenêtres aux bords tremblés, découpées comme celles de la maison dessinée. Les titres se posent sur la planche penchée du toit. La ligne d'horizon réelle de la vallée (relevée sur `04-table-panorama-biere.jpg`) se trace au trait olive entre les sections. Typographie : capitales manuscrites monolinéaires (comme l'affiche) + une sans lisible. Ciel bleu en grandes surfaces. Risque : un trait « fait main » peut faire kermesse si on l'applique partout ; il faut le limiter à 4 composants nommés.
2. **« Le parasol rouge sur la vallée »** : objet = le parasol rouge de `01-terrasse-parasol-vue.jpg`. Disque rouge comme repère, horizon en bandeau, photo de terrasse en héros. **Éliminée** : un parasol rouge devant un paysage vaut pour n'importe quelle terrasse ; la direction resterait valable chez un autre restaurant en changeant les textes.
3. **« L'affiche des horaires à pictos »** : objet = `site-actuel/horaires-2026.jpg` (tableau, verre tulipe, couverts). Site construit comme un tableau d'affichage à cases et à pictos colorés. **Éliminée** : la saison est terminée, un site centré sur le tableau des horaires afficherait d'abord une information inactive (R14), et le tableau à pictos est un gabarit générique ; les pictos ne disent pas le lieu.

## Comparaison et choix
| Critère | 1 Trait de l'affiche | 2 Parasol | 3 Affiche horaires |
|---|---|---|---|
| Singularité (refusé si transposable) | Oui : dessin propre au lieu | Non | Faible |
| Devient un système de composants (R1) | 4 composants (fenêtre, toit, horizon, silhouettes) | 1 (disque) | 2 (case, picto) |
| Faisable avec les photos (petites) | Oui : cadres moyens, dessin et ciel portent l'échelle | Non : exige un héros large | Oui |
| Lisibilité de la carte (< 15 lignes) | Une ardoise sous le toit | Neutre | Bonne mais froide |
| Compatible saison terminée (R14) | Oui | Oui | Non |

**Choix : direction 1, « Le trait de l'affiche ».** Concept en une phrase, tiré d'un fait du lieu : *une terrasse avec vue sur la vallée, dessinée comme son affiche : on regarde la vallée par les fenêtres de la maison du logo.*

Refero (sans MCP, références embarquées) sert seulement à l'exécution : guide anti-slop (pas de cartes partout, pas d'ivoire + olive « par sécurité » : le fond est le blanc de la bâche et la grande surface est le bleu du ciel), typographie (deux voix franches), mouvement (durées courtes, ease-out).

## Implementation principles
- Typographie : voix d'affiche = Amatic SC 700 (capitales manuscrites monolinéaires, au plus près du lettrage de la bâche), une seule apparition au-dessus de 100 px par page ; voix de lecture = Figtree 400/600, corps 17 px.
- Couleur : blanc bâche #F3F5F4 (fond), bleu ciel #A8D7F9 (relevé sur `01`, grandes surfaces), olive foncé #2C3A1C (texte, fond sombre unique), trait olive #687C42 (relevé sur `12-logo.png`, traits seulement), accent parasol #B23F26 (relevé sur `01`, actions seulement).
- Espacement : sections de 96 à 160 px, une grille de 12 colonnes à 1440 cassée volontairement par les fenêtres qui chevauchent les titres.
- Imagerie : aucune photo au-delà de largeur native / 1,5 ; fenêtres tremblées en masque (jamais de filet) ; un héros par page.
- Hiérarchie : le nom ou une phrase « quoi + où » domine chaque premier écran ; le toit penché signale un titre ; l'horizon signale un changement de section.
