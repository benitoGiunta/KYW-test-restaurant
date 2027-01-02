# Direction · Sushi World Namur (raw-skills)

## Cadre et limites des preuves
- Site vitrine de 4 pages + 404 : accueil, carte, maison, infos. Public : Namurois et étudiants qui réservent, emportent ou mangent sur place rue de la Monnaie.
- Preuves visuelles : 20 photos + logo SVG (`photos/`), captures du site de chaîne (`site-actuel/`), `dossier.md`. Les faits viennent uniquement de `donnees.json`.
- Limites : aucune photo de la salle de Namur (seule la façade `01-facade-namur.jpg`, 600 × 800) ; photos de plats de l'enseigne, pas propres à Namur ; aucun avis textuel.

## Audit
Observations
- Le hero du site de chaîne (`site-actuel/desktop-haut.png`, photo `03-plats-fond-rose-large.jpg`) montre des **assiettes en céramique crème, en forme de galet irrégulier, mouchetées**, posées sur un fond fuchsia, avec des ombres portées dures (lumière de plein soleil), des coupelles rondes de soja, wasabi et gingembre, et des baguettes en bois foncé.
- Les mêmes assiettes reviennent en `02`, `04`, `05` ; les plateaux en bois strié en `13`, `14`, `16`, `17`.
- Façade (`01`) : store fuchsia, terrasse à chaises fuchsia, lettrage blanc SUSHI WORLD.
- Logo (`00-logo.svg`) : capitales géométriques larges et fines, trait blanc.
- Néon « Enjoy your meal ! » sur mur végétal (`19`), Ramune devant néon rose (`18`).
- Carte : 286 lignes en 9 familles, tous les prix connus.
Hypothèses de design
- Le fuchsia est l'identité, mais seul il ressemble à n'importe quelle enseigne rose ; c'est la **forme de l'assiette** posée sur ce fuchsia qui est propre au lieu.
- La carte très longue (286 lignes) est le vrai contenu : elle doit rester lisible sans noyer le mobile.

## Trois directions
1. **L'assiette galet** (objet : assiette céramique crème irrégulière, `03-plats-fond-rose-large.jpg`, `02-plats-fond-rose.jpg`). Concept : « le site est une table rose vue d'en haut, chaque contenu est servi dans une assiette ». Système : masque galet des photos, coupelle ronde pour les prix et repères, émail moucheté en matière, ombre portée dure, baguettes en séparateur. Risques : formes organiques répétées = effet « blob » si mal dosées. Forces : forme tirée d'une vraie photo, se décline en masque, cadre, fond de titre.
2. **Le store de la rue de la Monnaie** (objet : store fuchsia et lettrage blanc, `01-facade-namur.jpg`). Concept : vitrine de rue ; bandeau de store en en-tête, lambrequin en séparateur. Risque : photo de façade 600 px seulement, impossible en grand ; le store est un motif de toute vitrine de quartier.
3. **Le néon « Enjoy your meal ! »** (objet : néon rose sur mur végétal, `19-neon-enjoy-your-meal.jpg`). Concept : bar de nuit, tubes lumineux. Risque : fond sombre qui trahit la lumière de plein jour des photos de plats ; le néon rose est un cliché de bar à sushis, valable pour tout autre restaurant : **éliminée**.

## Choix
| Critère | Galet | Store | Néon |
|---|---|---|---|
| Singularité | forte (forme et ombre de LA photo de l'enseigne) | moyenne | faible (éliminée) |
| Faisabilité photos | 11 photos de plats en haute définition | façade 600 px | 2 photos |
| Lisibilité de la carte | assiettes = familles, coupelles = prix | bonne | sombre |
| Système de composants (R1) | 5 composants | 2 | 2 |

**Retenu : l'assiette galet.** Objet directeur : l'assiette céramique crème mouchetée de `03-plats-fond-rose-large.jpg` (visible en entier dans la photo et reprise sur la scène d'accueil). Le store (direction 2) fournit seulement la façade de la page infos.

## Exécution (Refero, lecture après choix)
Références d'exécution retenues : tables vues d'en haut en flat lay (compositions éclatées, objets qui débordent du cadre), menus de restaurants à index collant. Pas de reprise de gabarit.
