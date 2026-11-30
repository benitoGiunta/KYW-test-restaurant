# Revue portfolio · La Dolce Vita (Boninne) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une pizzeria de village en guinguette papier crème et rouge tomate, avec des « tirages » photo inclinés, des objets dessinés (parasol, pizza, bouteille) et une carte de 86 plats (inchangée depuis la passe 1).

Méthode : `QA-revue2.md` est INCOMPLET (build et audit seulement, aucun report.json ni planche) : captures et mesures refaites par moi sur le `dist/` actuel (dist 21:37 postérieur à `src/` 21:35 et au commit de correction db47b335 ; aucun build relancé, QA : build exit 0, 7 pages). Serveur 127.0.0.1:4617 (PID 5696) arrêté. Mesures : 7 pages x 3 largeurs (1440, 390, 320) = 21 cas avec console, réponses >= 400, débordement, h1, lang, noindex, mention, logo KYW, axe-core complet, cibles < 24 px (journal `.logs/pdb-relecteur-p2-mesure.log`, données `.shots-pizzeria-de-boninne-portfolio-revue2/r2/mesure.json`) ; 185 liens et sources internes confrontés aux fichiers de `dist/` ; planche `r2/planche-m.png` (accueil, histoire x5, bas de réservation) lue en entier ; grep du `dist/` pour chaque correction.

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constat | verdict |
|---|---|---|---|
| T-faux-1 (F1) | « Service midi et soir du mardi au samedi » | dist : 0 « Service du soir » sur 7 pages ; bandeau lu à 1440 : « Fermé aujourd'hui, prochain service mardi à 12:00 \| Service midi et soir du mardi au samedi \| Route d'Hannut 242… » ; libellé calculé dans `Marquee.astro:6-9` ; capture `m-home-0` | corrigé |
| T-incoh-1 (F2) | « Réservation par téléphone ou formulaire » | dist : 0 « Réservation en ligne via » ; même formule dans le bandeau et le pied de page (`m-home-1`) | corrigé |
| S-slop-1 (F2) | `em` retirés sauf hero et « Du four à la table » | 2 `<em>` restent sur l'accueil : « Du four à la <em>table</em> » (annoncé) et « Au feu de bois, en <em class="ital">famille</em> » (NON annoncé, listé dans REVUE-1) ; 0 `em` sur les 6 autres pages ; le hero n'a pas d'`em` (sa ligne italique rouge est un sous-titre). Eyebrows `p.meta` : 2 sur l'accueil (« La maison », « Horaires »), 0 ailleurs | corrigé en grande partie, voir F3-1 |
| S-slop-2 (F2) | trois cartes remplacées par une liste serrée | `histoire` : « Trois promesses » en titre + puces (`m-histoire-1`), plus de tuiles vides | corrigé |
| C-photo-1 (F2) | 3 tirages au lieu de 6, légende « Photo d'illustration » | 4 `<figure>` sur histoire (photo d'ouverture + 3 tirages), légende présente sur histoire, carte, terrasse (`m-histoire-2`, `-3`) ; c'est toujours la même photo du four recadrée | corrigé comme demandé, voir F3-2 |
| C-repet-1 (F2) | tableau des horaires retiré du pied de page | pied de page : « Du mardi au samedi, midi et soir » + lien « Horaires détaillés » sur les 7 pages ; bloc « Quand venir » 1 fois (accueil, réservation) ; plus de doublon de tableau | corrigé |

Non traités et hors liste de la passe 1 (F3) : espaces insécables avant « : » et « ! », `aria-hidden` du filigrane. Constats : le filigrane « Avis » est déjà dans un `aria-hidden="true"` (`p.display.avis__mot`, 232 px), donc A-deco-1 est clos ; l'espace avant ponctuation n'est plus mesurable à l'accueil (1 occurrence), mais les guillemets restent à espace ordinaire (F3-3).

## Scores /10
- Design : 7. Cohérence guinguette intacte, hero propre à 390 px (titre, sous-titre, deux CTA, trois objets, `m-home-0`) ; une seule photo recadrée partout.
- Usabilité : 8. 0 débordement sur 21 cas (`scrollWidth` = largeur), 0 cible < 24 px, pied de page lisible et sans doublon, 185 liens internes, 0 mort.
- Créativité : 7. Objets, tirages inclinés, mots en script ; motifs « meta + titre » encore sur 2 sections de l'accueil, acceptable.
- Contenu : 8. Fait faux et contradiction supprimés ; horaires et réservation cohérents entre bandeau, pied de page et page Réserver ; placeholders marqués.
- Technique : 9. 0 erreur console, 0 réponse >= 400, 0 débordement, h1 unique, `lang="fr"`, `noindex, nofollow`, 1 JSON-LD, description et OG sur 7/7 pages, un seul logo `.kyw-footer__logo` par page, mention « Maquette KYW… » sur 7/7.

## Findings

### F2 mineur
- **A-land-1 · axe (modéré) sur 21/21 cas : `landmark-no-duplicate-contentinfo` (`.footer` du site + `.kyw-footer`, deux `<footer>` de premier niveau) et `region` (`.marquee`, contenu hors landmark).** Preuve : mesure.json, 2 violations modérées x 21, 0 grave ni critique ; invisibles à `shoot.mjs` (leçon de revue 07/11). Présent depuis la passe 1, non touché par REVISION-1. Correction : passer `.footer` en `<div class="footer" role="presentation">` ou le garder comme `<div>` (le `kyw-footer` reste le seul `contentinfo`), et donner `role="region"` ou `<aside aria-label>` au bandeau `.marquee` (il a déjà un `aria-label`).

### F3 finition
- **F3-1 · S-slop-1 incomplet : « Au feu de bois, en <em>famille</em> » (accueil) reste en italique accentué**, non annoncé comme gardé dans REVISION-1 (qui cite « hero et Du four à la table »). Correction : retirer l'`em` ou corriger la note ; le seuil de 2 sections est dépassé d'une unité si l'on compte le sous-titre italique du hero.
- **F3-2 · Une seule photo (four/pizza) sur les 4 figures de `/histoire/` et sur terrasse, emporter, accueil** ; honnêtement marquée, mais la page « La maison » ne montre aucune autre image (`m-histoire-0`, `-2`, `-3`). Correction : photos libres variées (`photos.mjs`) si le lot le permet ; sinon assumer.
- **F3-3 · Légende « Photo d'illustration ILLUSTRATIF » : le badge illustratif et la légende disent deux fois la même chose** (`m-histoire-2`, `-3`). Correction : garder le badge seul.
- **F3-4 · Guillemets à espaces ordinaires : « Crée ta pizza » casse la ligne avant le » (`m-histoire-1`, « pizza / » : »).** `grep` du dist : `« ` + espace normale dans histoire, carte, terrasse, reservation. Correction : U+00A0 à l'intérieur des « » et avant « : ».

### Écartés
- QA revue2 « INCOMPLET » : pas un défaut du site.
- 404 : `/404.html` mesurée à part (title « Page introuvable | La Dolce Vita », h1 = 1, noindex, mention, 0 axe grave).
- Le dock mobile et les CLS/LCP n'ont pas été remesurés : aucune modification de REVISION-1 ne les touche (changements textuels, listes, pied de page) ; chiffres de la passe 1 conservés (LCP 1,1 s, CLS 0,021).

## Critères de PUBLIABLE
Build OK, 0 erreur console, 0 lien mort (185 liens), 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe critique, mention + logo + noindex présents sur 7/7. Tous remplis ; A-land-1 et les F3 sont des corrections recommandées, non bloquantes.

## Ce qui est bien (à ne pas casser)
1. Bandeau d'état calculé depuis `site.horaires` (aucune date ni service en dur), juste à 1440 et en mobile.
2. Pied de page allégé : une ligne d'horaires, un lien vers le détail, logo KYW et mention lisibles en bas de page à 390 px.
3. Page « La maison » : liste de trois promesses sobre à la place des trois cartes, et honnêteté des légendes (« Photo d'illustration »).
