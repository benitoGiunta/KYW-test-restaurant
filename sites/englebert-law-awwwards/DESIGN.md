# Englebert, variante awwwards : DESIGN.md

## Brief
- Sujet : ENGLEBERT (SRL ENGLEBERT VLF), cabinet d'avocat à Namur, Jacques Englebert. Liberté d'expression et droit de l'information, droit de la création, procédure civile et exécution.
- Publics : journalistes, éditeurs, auteurs et créateurs, particuliers et entreprises mis en cause ou visés par une publication, confrères qui orientent.
- Métier : appeler ou écrire, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site actuel, CV (juin 2020), conditions d'intervention, 9 photos retenues (© Alexis Haulot), tableau de Botticelli, logo à trois traits.
- Contraintes : statique, base /englebert-law/awwwards/, déontologie avocat v1.
- Hypothèses : l'entrée de la base « De Backer » n'apparaît nulle part ; Me Audrey Adam n'est pas présentée (statut douteux) ; « Mes causes » (clients, résultats) non repris ; « plus de 20 ans » d'enseignement, « faire gagner », montant au kilomètre, honoraire de résultat et intérêt de retard non repris.

## Concepts
| Concept | Territoire | Phrase, règle, verbe, voix, palette, signature, frame, ancre | Orig. | Adéq. | Fais. | Port. |
|---|---|---|---|---|---|---|
| A. Le trait qui se lève | métier (censure) et logo | Un des trois traits du logo couvre un mot puis se retire. Règle : tout commence sous un trait. Verbe : découvrir. Archivo lourd et Newsreader. Orange du logo, encre. Signature : bande orange qui glisse hors du mot (clip reveal, motion.md). Frame : « liberté d'expression » sur orange. Ancre : logo à trois traits, pratique de la censure et du délit de presse. | 4 | 5 | 5 | 2 |
| B. Sans papier | méthode du cabinet | Le site est un dossier numérisé ligne par ligne. Verbe : numériser. Mono et grotesque. Blanc et gris bleuté. Signature : balayage de scanner. Ancre : « virtuel mais aussi réel et rationnel ». | 3 | 3 | 4 | 3 |
| C. Rempart de la Vierge | lieu (Namur) | La mise en page monte par assises comme un rempart. Verbe : bâtir. Serif de pierre, pierre bleue. Signature : empilement au scroll. Ancre : l'adresse, et « la procédure est le rempart contre l'arbitraire ». | 3 | 2 | 4 | 4 |

Choix : A, parce qu'il réunit la matière principale, le logo et l'identité orange. Test de l'échange : la phrase ne tient pas pour un cabinet de droit de la famille ou des affaires, ni sans ce logo. B ne fournit qu'un détail (registre virtuel, réel, rationnel).

## Concept Card
Idée : trois traits, trois matières ; ce que l'on couvre finit par se lire.
Métaphore : le caviardage et sa levée.
Signature (et recette) : bande orange `.trait[data-trait]` qui couvre puis découvre le mot (reveal par scaleX/clip-path, motion.md), à coder en phase 2.
Émotion (3 premières secondes) : franchise, on lit « liberté d'expression » avant tout.
Verbe : découvrir.
Capture : le titre posé sur ses deux bandes orange, à côté de la carte gravée tenue par une pince.
Ancre : logo à trois barres, carte orange du cabinet, pratique de la censure et du délit de presse.
Théâtre : loader non (personne pressée, site court) ; GL non (la signature est typographique, le GL ne dirait rien de plus).

Tenue du concept : accueil (titre, index « trois traits », citation), matières (mots soulignés d'un trait), rendez-vous (mise en garde bordée d'un trait), pied (trait en tête puis nom en grand), 404 (« rien à lire sous ce trait »).

## Système
Palette (références : carte gravée et tasse orange du cabinet, robe noire, brochure De la liberté de la presse, gris bleuté du site actuel) : ground #F3F5F6, ink #121214, muted #474F56, line #C5CDD3, accent et curtain #FC4E15 ; #A93000 pour le focus sur fond clair. L'orange ne porte jamais de texte blanc : texte encre sur orange.
Typo : Archivo 400 à 900 (display, UI), Newsreader 400 à 600 (lecture). Échelle `--t-mega` à `--t-xs` (tokens.css). Corps de 17 à 19 px, interligne 1,55, mesure 62ch.
Grille : 12 colonnes ; lignes fortes colonne 1, colonne 7 (paires `.duo`), colonne 4 (registres). Espacements `pad-s`, `pad-m`, `pad-l`. Rayon 0.
Mouvement (phase 2) : easing engine ; levée du trait 0,9 s `ease.inOut` ; hovers en trois rôles : bouton (bande basse qui monte), navigation (soulignement qui se tire), ligne de matière (orange qui balaie). Repos : immobile, décision (public en situation de stress), seule la signature bouge à l'arrivée.

## Plan de composition
```
Accueil : [H1 col 1-8 | carte col 9-12]  poster
          [===== matière 1 =====]        index aux trois traits
          [ citation sur encre ]          statement
          [portrait | faits]              paire asymétrique
          [mot | texte] x3                registre
          [ Parlons-en | CTA ] orange     appel
          [ adresse | nav / ENGLEBERT ]   pied final
Matières : en-tête, puis texte | Botticelli ; bande encre ; photo | texte ; média plein cadre
Cabinet : registre, média large, portrait | CV, lignes datées, doctrine sur encre
390 px : une colonne, carte en 3/2 sous les actions, titre réglé à 12vw
```
Test de généricité : un modèle générique mettrait du marine et or, une balance et trois cartes à icônes ; ici trois barres pleines largeur, orange du cabinet, ses photos.

## Sur-utilisation de la skill
1. [x] Trois concepts, territoires, notes, ancre, échange : § Concepts.
2. [x] Aucun exemple travaillé (braise, pavage, gril, cadre, solde, phrase unique) : § Concepts.
3. [x] Concept Card exacte avec verbe : § Concept Card.
4. [x] Concept au pied, matières, rendez-vous, 404 : base.css `footer.pied`, `.mots li`, `.garde`, 404.astro.
5. [ ] Moment signature : posé en statique (index.astro `data-trait`), animation en phase 2.
6. [x] Palette par rôles et références : tokens.css, § Système.
7. [x] Aucun défaut à éviter : fond froid, ni serif contrasté, ni terracotta, ni marine et or, ni numéros décoratifs, ni eyebrow.
8. [x] Test de généricité : § Plan.
9. [ ] Détails 7 vers 8 : sélection et focus faits (base.css), favicon du logo (public/favicon.png), pied et 404 faits ; image OG provisoire (recadrage de la carte), à composer.
10. [x] Polices : public/fonts (2 fichiers, 2 préchargés).
11. [x] Échelle fluide : tokens.css.
12. [x] Display réglé : base.css h1 à h3.
13. [x] Corps et UI : base.css body, `.ui`.
14. [x] Typographie française : apostrophes courbes, « », insécables des numéros (site.ts).
15. [x] Grille et cadre : § Système.
16. [x] Une famille de section par page : § Plan.
17. [x] Hero en 3 s : mesuré 1440, 1024, 390 (CTA visibles).
18. [x] Mobile 390 recomposé : index.astro `@media`, débordement nul mesuré.
