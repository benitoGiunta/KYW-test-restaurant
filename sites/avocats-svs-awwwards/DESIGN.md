# SVS Avocats, variante awwwards : « Le trait »

## Brief
- Sujet : cabinet de trois avocats, Rue Saint-Jacques 32, Namur, à 500 m du Palais de Justice. Site actuel : page d'attente.
- Publics : particuliers (famille, bail, séjour, travail), employeurs, personne pressée par une audience, confrère ou notaire qui oriente.
- Métier : appeler ou écrire, prendre rendez-vous, trouver sa matière et son avocat, venir au cabinet.
- Ressources réelles : logo (141 x 99), coordonnées, BCE, trois noms, matières et titre de spécialiste (annuaire AVOCATS.BE), aide juridique. Ni photos, ni textes, ni horaires, ni honoraires.
- Contraintes : statique, `base`, déontologie (aucun contenu inventé).

## Concepts

| Concept | Territoire | Phrase | Règle de page, verbe, typo, palette, signature, frame | Ancre | Orig. / Adéq. / Faisab. / Portab. |
|---|---|---|---|---|---|
| Le trait (retenu) | identité (logo) | Le trait framboise qui part du V mène de votre question à l'avocat. | Un fil par relation ; relier ; une grotesque nette ; gris et framboise du logo ; tracé SVG des fils (motion.md, line draw) ; hero barré du grand trait | le trait du logo, trois avocats, matières déclarées | 4 / 5 / 5 / 2 |
| Les 500 mètres | lieu | Le site se lit comme le chemin vers le Palais de Justice. | Règle graduée verticale ; marcher ; chiffres tabulaires ; pierre bleue ; règle qui avance au défilement | « à 500 m du Palais de Justice » | 3 / 3 / 4 / 2 |
| La farde | métier | Chaque matière est une farde qu'on ouvre. | Onglets empilés ; ouvrir ; condensée ; papiers de couleur ; fardes collantes | sept matières | 2 / 4 / 4 / 5 |

Test de l'échange : « Le trait » vient du logo et de la répartition réelle des matières, il ne tient pas pour un autre cabinet. Les 500 mètres ne fournissent qu'un détail (la règle cabinet, Palais sur l'accueil). La farde est écartée (style interchangeable). Aucun exemple travaillé de concepts.md n'est repris.

## Concept Card
- Idée : on part de sa question, un trait mène à l'avocat du cabinet qui la déclare.
- Métaphore : le trait qui souligne et qui désigne.
- Signature (et recette) : plan « matière, fil, avocat » ; fils SVG, fil actif en framboise ; phase 2 : tracé par `stroke-dashoffset` (motion.md, line draw), ressort vers le haut comme dans le logo.
- Émotion (3 premières secondes) : clarté, on sait où aller.
- Verbe : relier.
- Capture : « Quel avocat pour votre question ? » et le grand trait framboise.
- Ancre : le trait rouge du logo SVS et la répartition réelle des sept matières entre les avocats.
- Théâtre : loader non (personne pressée, rien à charger) ; GL non (le trait est vectoriel).

## Système
- Palette : `ground` #FFFFFF (fond du logo), `ink` #1E262B (gris du logo assombri), `muted` #4C565C (gris exact du logo), `line` #C5CCD0, `tint` #EEF0F1, `accent` #B20042 (framboise exacte du logo), `curtain` = ink. Références : logo du cabinet, encre et correction au feutre rouge sur une pièce. Ni marine et or, ni crème et terracotta.
- Typo : Switzer (Fontshare) 400 et 600, deux fichiers préchargés. Échelle fluide `--t-mega` à `--t-xs`, corps 17 à 19 px, display interligne 0,93 à 1,08, interlettrage de -0,045em à -0,012em. Téléphone en `tabular-nums` et `nowrap`, insécables avant « ? : » et dans « 500 m », apostrophes courbes.
- Grille : 12 colonnes, lignes fortes à la gouttière, à la colonne 5 (index et contenu) et à la colonne 7 ou 9. Espacements `serre`, `normal`, `aere`, `entracte`. Rayon 0.
- Mouvement (phase 2) : eases de l'engine seulement. Traduction de « relier » : le trait se tire de gauche à droite.
  - Hover, rôle CTA : le tiret du bouton s'allonge. Rôle nav et liens : soulignement framboise. Rôle matières : décalage du nom et fil actif.
  - Repos : immobilité décidée (public en stress) ; le fil actif par défaut tient la composition.
- Composition :
```
Accueil     [ H1 mega.........][ grand trait ]   affiche
            [ accroche + 2 CTA ]
            [ matières ]~~fils~~[ avocats ]      index relié (signature)
            [ H2 500 m ........]
            [ cabinet ______________ Palais ]    donnée
            [ pied : téléphone souligné ]        pied final
Matières    [ H1 ] / [ index collant ][ sections ]
Cabinet     [ H1 ] / [ PV ][ identité ][ matières ] x3 / bande source
Rendez-vous [ H1 ] / [ téléphone ] [ liste ][ aide ] / honoraires / formulaire
404         trait interrompu, H1, deux retours
```
- Mobile 390 : le trait passe au-dessus du titre, les fils SVG deviennent un tiret framboise suivi du nom de l'avocat sous chaque matière, navigation visible sur sa propre ligne, boutons pleine largeur.
- Test de généricité : grille d'icônes de matières (remplacée par le plan relié), hero « votre partenaire » (remplacé par la question), portraits (initiales, aucune photo de banque).

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : § Concepts.
2. [x] Aucun exemple travaillé : § Concepts.
3. [x] Concept Card au format, verbe « relier » : § Concept Card.
4. [x] Concept au pied (`layouts/Base.astro`, `.pied__tel`), matières (`pages/matieres.astro`, `.qui::before`), rendez-vous (`.coord aside`), 404 (`pages/404.astro`).
5. [x] Un moment signature : `pages/index.astro` `.relier__plan` (tracé animé en phase 2).
6. [x] Palette par rôles et références : `styles/tokens.css`, § Système.
7. [x] Aucun défaut à éviter : une famille sans serif, pas de crème, pas d'eyebrow, pas de 01/02/03, pas de verre dépoli.
8. [x] Test de généricité : § Système.
9. [x] Sélection et focus dans l'accent (`site.css`, `engine.css`), favicon et OG de l'identité (`public/`), pied composé, 404 dans le concept.
10. [x] Polices : `public/fonts/switzer-{400,600}-normal.woff2`.
11. [x] Échelle fluide unique : `tokens.css`.
12. [x] Display réglé : `site.css` `.display`, `.mega`, `.l`, `.m`.
13. [x] Corps et UI : `--t-body` 17 px minimum, `--t-xs` 14 px.
14. [x] Typographie française : pages.
15. [x] Grille et lignes fortes ; cadre quatre coins écarté (site sobre, en-tête et pied suffisent).
16. [x] Familles de section uniques par page : § Composition.
17. [x] Hero en 3 s : mesuré, CTA à y=675 (1440x900), 635 (1280x720), 662 (390x844).
18. [x] Mobile 390 recomposé, sans débordement à 320 et 390 (mesure Playwright).
