# Van de Laer, Gilson & Associés · variante legacy · 24/12/2026

## 1. Approche conservée et site d'origine

| Élément | Origine | Legacy |
|---|---|---|
| Type | accueil d'information et pages | gardé, mêmes routes |
| Hero | bannière de colonnes, texte en image | titre, appel et mosaïque des 7 portraits (cliché et texte en image retirés) |
| Nav | rang de liens | masthead : nom, adresse, numéro, rang de liens ; menu `popover` sous 60rem |
| Matières | liste | index sur l'accueil, rangs détaillés sur `/competences/` |
| Avocats | liste avec coordonnées | grille et une fiche par avocat ; signature « deux portes » (nouveau client, dossier ouvert) |
| Animations | aucune utile | aucune au défilement ; états de survol et de focus seulement |

Dérogations : page Mentions ajoutée ; bannière retirée.

## 2. Axes traités (AUDIT.md)

- Accessibilité et débordement : fait. Aucun débordement, cible sous 44 px, texte sous 17 px, image cassée ni erreur console sur les 15 pages à 320, 390, 1024 et 1440 (`.logs/gilson-avocat-legacy-pages.log`) ; axe sans violation sur l'accueil et les compétences (QA-build.md, pas mesuré ailleurs).
- Deux chemins d'appel dès le premier écran : fait (captures de l'accueil).
- Une phrase par écran, bannière remplacée par les personnes : fait.
- Non traités : photo du cabinet, horaires (non publiés).

## 3. Sloplint

- Avant : 21 FAIL, 13 REFLEX. Après, `--render` sur 8 routes : 0 FAIL, 0 REFLEX, 13 WARN, 9 waivés, 9 NOTE.
- WARN écartés : 77 (4 sections, 6 fois : pages courtes par nature) ; 49 (2 fois : bouton d'appel, aucun repli mesuré à 320) ; F6 (un seul numéro en grand, pas de colonne de chiffres) ; F20 (7 avocats sur 2 colonnes et 3 listes de publications : les nombres sont des faits). NOTE 58 : phrases d'en-tête reprises du cabinet.
- `--kept` : rien à comparer en rendu (« nothing recorded ») ; câblage et retraits suivis à la main dans DESIGN.md § Reformulé ou retiré. `.hallmark/compare.html` non produit.
- Build : passe, 15 pages.

## 4. Reviews et QA

- Hero : `self` (pas d'outil Agent), 1 point, réglé. Finale : `self`, non indépendante, 3 points, réglés.
- QA phase 3, corrigés et vérifiés par capture ou mesure :
  1. Fiche de Guillaume Van de Laer : « 5000Namur » devient « 5000 Namur ».
  2. Adresses e-mail coupées en plein mot à 390 px (liste des avocats) : coupure après « @ ».
  3. Quatre graisses à l'écran : 500 passé à 600.
- Ce que l'ancien site faisait mieux : rien relevé sur les contenus gardés.
- Jury : non lancé.

## 5. Faits manquants, sections retirées, déontologie

Placeholders : aucun. Seule la mention du pied KYW dit illustratif.

Absents et donc non affichés : horaires, photo du cabinet. Omis : assureur et consultation à 80 € (documents de 2014 et 2017), SRL d'Olivier Van de Laer (hors site), Justine Nienhaus (activité arrêtée), Raphaëlle Coomans de Brachène (ancienne fiche).

Contrôle métier : aucune ALERTE ; code de déontologie lié (200), aucune police tierce, 404 présente.

Grep § 9 sur `dist/gilson-avocat/legacy/`, tout est légitime :

| Occurrence | Décision |
|---|---|
| « spécialis » (fiche Gilson) | intitulé de diplôme |
| « 30 ans » (publications) | titre d'un ouvrage |
| « garanti » (compétences) | « revenu garanti aux personnes âgées » |
| « 4% », « 1% » (contact) | encodage de l'URL d'itinéraire |

À vérifier avec le cabinet : coordonnées de Guillaume Van de Laer divergentes selon les sources ; Clara Degueldre peut-être stagiaire (affichée « Avocate »).

## 6. Demande de matériel

- Une photo du cabinet, façade ou salle d'accueil, paysage, 1600 px de large au moins : c'est elle qui améliorerait le plus la page.
- Les horaires du secrétariat, s'il veut les publier.

## 7. Leçons structurelles

Ajoutée à `data/usage/avocats-2/lecons-proposees/gilson-avocat.md` (mode figé).
