# Café Fleuri · direction artistique D4 (website-art-direction)

## 1. Cadre
- Site : Café Fleuri, café-brunch, Rue des Fossés Fleuris 38, 5000 Namur. 4 pages : accueil, carte, la maison, infos.
- Public : Namurois et étudiants qui cherchent un brunch en ville (promo étudiants du mardi), visiteurs qui ont lu Le Vif Weekend.
- Décision : choisir une direction visuelle ancrée dans un objet réel du lieu, puis la traduire en principes.
- Contraintes : faits = `donnees.json` seul ; harnais D4 (socle S1–S17) ; Astro statique, vanilla.
- Propriétaire de la décision : l'agent (l'étape « stop for approval » est remplacée par un choix motivé sur critères écrits).

## 2. Inventaire des preuves et limites
| Pièce | Contenu | Limite |
|---|---|---|
| `photos/index.json` | `[]` | **Aucune photo du lieu, des plats ni de l'enseigne.** |
| `site-actuel/*.png` | page de blocage Cloudflare 403 | Aucune matière visuelle (ni logo, ni palette, ni typo). |
| `dossier.md` | « petit lieu cocooning », terrasse | Matière d'ambiance seulement, jamais affichée comme fait. |
| `donnees.json` | 3 brunchs détaillés, pancakes gravlax, plateau, limonades et thé glacé maison, limonade framboise (avis), 2 prix de formule, note Google 4,2 / 223, histoire 2020 / Bistro Bisou, presse Le Vif, promo mardi | Horaires inconnus (seul fait : brunch quotidien), prix des plats inconnus, pas de réservation en ligne, pas de réseaux. |

Conséquence : les « objets réels » disponibles sont **les plats et boissons nommés dans les données** et l'adresse. Aucun objet ne peut être appuyé par une photo : chaque direction le dit, et la photo est remplacée par une illustration de nourriture dessinée (S4 l'autorise si elle montre de la nourriture).

## 3. Audit de l'existant
- Observations : le site officiel est inaccessible (403) ; il n'existe aucune identité visuelle récupérable ; le nom « Fleuri » reprend celui de la rue (Rue des Fossés Fleuris).
- Hypothèses de design : sans photo, le risque est double : (a) retomber sur le gabarit « café crème + serif », (b) poser des aplats de texte à la place d'images. La nourriture doit donc exister visuellement, en couleur pleine, dès le premier écran.

## 4. Trois directions, chacune sur un objet réel nommé
1. **« Le verre de limonade framboise »** — objet : la limonade maison à la framboise (`donnees.json` → `extraits_avis[2]`, `specialites[2]`). Concept : le site comme un verre de limonade : fond citron, framboise en accent plein, bandes verticales de couleur comme des couches de sirop. Typo grotesque grasse, gaie, sans serif. Risque : une limonade framboise existe ailleurs ; seule, elle est transposable.
2. **« La pile de pancakes, sirop d'érable »** — objet : les deux pancakes au sirop d'érable du brunch sucré (`carte[0].plats[1]`) et les pancakes au saumon gravlax (`carte[1].plats[0]`). Concept : empilement ; sections posées l'une sur l'autre comme des crêpes épaisses, couleur érable. Risque : la pile de pancakes est l'image générique du brunch ; transposable à n'importe quel café-brunch. **Éliminée.**
3. **« Sucré, salé, mixte : le brunch en trois versions »** — objet : la formule de brunch déclinée en salé (avocado toast, œufs Benedict, gravlax maison), sucré (pancakes, pain perdu, granola maison) et mixte (`carte[0]`). Concept : la page coupée en deux champs de couleur, saumon gravlax et érable, qui se rejoignent au milieu (le mixte). Risque : salé / sucré est le découpage de beaucoup de brunchs ; la grille en deux moitiés devient un gimmick sur la carte. **Éliminée** (transposable et nuit à la lisibilité de la carte).

## 5. Comparaison et choix
| Critère | 1 Limonade framboise | 2 Pancakes | 3 Sucré/salé/mixte |
|---|---|---|---|
| Singularité (ce lieu seul ?) | moyenne seule ; **forte combinée** au gravlax rose et au nom de rue | faible | faible |
| Faisabilité sans photo | forte : un verre et des plats se dessinent en aplats francs | forte | moyenne |
| Lisibilité de la carte | forte (couleur hors de la grille de carte) | moyenne | faible |

**Choix : direction 1, resserrée.** La limonade framboise maison (citée par les clients) donne le couple de couleurs **framboise + citron** ; le gravlax maison et l'avocado toast donnent les couleurs secondaires, réservées aux illustrations. Ce qui la rend propre au Café Fleuri : les trois choses « maison » des données (gravlax, granola, limonades) dessinées ensemble, le nom de la rue qui a donné son nom au café, le mardi étudiant. Aucune autre adresse n'a ce trio.

Directions rejetées : « Pile de pancakes » (image générique du brunch, transposable) ; « Sucré, salé, mixte » (découpage commun à tous les brunchs, gimmick qui casse la carte).

## 6. Principes d'implémentation
- Typographie : une grotesque grasse à largeur variable (Bricolage Grotesque, wdth 75–100) pour le nom en affiche et les titres ; une sans humaniste lisible (Figtree) pour le texte. Aucun italique de mise en valeur, aucun serif.
- Couleur : framboise `#B5123D` = action et grandes surfaces (bandes d'appel, panneau des signatures) ; citron pâle `#FFF2A6` = fond clair principal ; rose framboise pâle `#FCE3EA` = second fond clair ; framboise noire `#3A0A19` = texte et pied (seul fond sombre) ; citron vif `#F4D232` = un bandeau. Érable, gravlax, avocat : seulement dans les illustrations.
- Espacement : sections franches, bords à bord, sans cartes arrondies ; marges verticales 96–160 px à 1440.
- Imagerie : illustrations de nourriture en aplats francs (sérigraphie à 5 couleurs), sans dégradé ni flou ; une illustration héros par page, jamais la même deux fois.
- Hiérarchie : le nom crie une seule fois (accueil) ; prix des formules en chiffres d'affiche framboise ; le reste en corps de texte calme.

## 7. Refero (exécution seulement)
Pas de MCP Refero (abonnement). Références embarquées lues : `anti-ai-slop.md` (pas d'indigo, pas de cartes partout, pas de serif éditorial crème par défaut, pas de mot en italique coloré), `typography.md`, `color.md`. Retenu pour l'exécution : grotesque grasse en affiche bord à bord, couleurs franches en bandes pleines, aucun conteneur arrondi, un détail mémorable : le sirop qui coule de la pile de pancakes dans l'illustration du héros, et les prix en chiffres d'affiche.
