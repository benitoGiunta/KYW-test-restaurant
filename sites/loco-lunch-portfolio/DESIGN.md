# Loco (portfolio) : DESIGN.md

Gabarit de départ : **Affiche** (`gabarits/affiche/`). Phase 1 : concept, contenu, pages, mise en page statique.

## Choix du gabarit (matrice /5)

| Gabarit | Positionnement | Ambiance | Contenu dispo | Carte | Réservation | Signature | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| affiche | 5 (street food, carte courte, joyeux) | 5 (lettres L-O-C-O en aplats francs) | 4 | 5 (15 recettes, prix lus d'un coup) | 4 (téléphone, pas d'outil) | 5 (« ça s'empile » = le sandwich) | **28** |
| collage | 4 (multi-activités : lunch, business) | 5 (aplats colorés) | 3 | 3 | 3 | 3 (post-it, tasse) | 21 |
| cahier | 4 (local, fait maison) | 3 (kraft, trop sage) | 3 | 4 | 3 | 3 | 20 |
| guinguette | 3 | 4 | 2 (objets à attraper, terrasse absente) | 3 | 3 | 3 | 18 |
| comptoir, velours, encre, nocturne, ardoise, braise, forno, journee, maree, quatre-mains, verger | 1 à 3 (tables gastronomiques, bars, feu, mer) | 1 à 3 | | | | | ≤ 16 |

Décision : **affiche**. Une sandwicherie à carte courte, drôle, à horaires serrés (11 h à 14 h) ; le plat signature qui
s'empile devient le Club en cinq couches ; la palette en aplats rejoint celle des lettres de la marque. Déjà utilisé une
fois (makimono), pas de gabarit libre aussi adapté : aucune raison de se rabattre sur un second choix.

## Concept Card

- Idée : la vitrine de Loco comme un mur d'affiches de rue, chaque écran un aplat de la marque.
- Signature : « Ça s'empile » : le Club se monte au scroll (pain, jambon et gouda, tartare et cornichons, œuf, crudités), puis le prix claque (6,50 €).
- Verbe de motion : claque (hérité du gabarit, phase 2).
- Capture-écran : la section horaires, jaune, « 11h → 14h » en cinq cartes, samedi et dimanche fermés.

## Art direction (adaptation)

- Palette de la marque, lue dans les motifs : `--rouge` = orange vermillon #F06030, `--jaune` #F0D800, `--vert` sapin #306048, **`--rose` #F0A8A8 ajouté** (ton d'affiche `rose`, encre ink), `--bleu` #307890 (réservé, non utilisé en aplat), crème #F7F0E1, ink #1A1512. Les noms de jetons sont ceux du moteur ; seules les valeurs changent.
- Typographie inchangée : Archivo variable, display 125 / 900.
- Les quatre motifs de marque (L, O, C, fleur) en mosaïque 4 cases sous la définition.
- Favicon (logo blanc sur orange) et OG (façade + bandeau orange + logo) générés depuis les fichiers du client.

## Sections

- Conservées : hero, définition (« loco », réelle : « fou » en espagnol), ça s'empile, carte bento, horaires, comment ça marche, galerie inclinée, visite.
- Retirées : équipe avec photos (aucune photo nommée), avis cités (aucun avis réel), page « À emporter » (tout Loco est à emporter, remplacée), formulaire de réservation (aucun outil en ligne : téléphone).
- Ajoutées : mosaïque des motifs, notes publiques tierces (Restaurant Guru 4,8 / 5, Nonoresto 9,4 / 10, « à confirmer »), ardoise de saison avec la photo 12, page Business lunch (réelle : dès 5 personnes, e-mail la veille avant 14 h, livraison possible), page Commander (téléphone avant 11 h, retrait au comptoir).

## Pages

`/` · `/carte/` (15 recettes en 3 niveaux de prix, ardoise) · `/loco/` (histoire, Antoine et Clément, notes) · `/business/` · `/commander/` · `/404`.

## Composants créés ou modifiés

`Plat.astro` (Club en 5 couches SVG), `Bento.astro` (ligne de formats wrap / salade sous le prix du sandwich), ton `rose`, `.motifs`, `.notes`.

## Adéquation estimée : 82 %

1. Gabarit, palette et ton (joyeux, direct) collent à l'identité Loco et à sa carte courte aux noms décalés.
2. Contenu 100 % issu du dossier : 15 recettes, prix, horaires, adresse, téléphone, Business lunch.
3. La signature « ça s'empile » raconte vraiment le produit.

Limites : aucune photo de plat fini (galerie de cuisine seulement, photos libres à ajouter en phase suivante si utile),
couches du sandwich dessinées, pas d'avis cités, soupes absentes de la carte, année d'ouverture inconnue.
