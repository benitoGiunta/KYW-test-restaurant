# CITALEX, variante awwwards : le fil de la Meuse

## Brief
- Sujet : CITALEX SRL, Maîtres Véronique Dancot et Géraldine Ledoux, avocates à Namur, deux collaboratrices administratives.
- Publics : particuliers (famille, bail, construction, pénal, dettes), indépendants et sociétés, personne pressée par une audience, confrère ou notaire qui oriente.
- Métier du site : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site actuel (superlatifs écartés), annuaire AVOCATS.BE, BCE, photos du cabinet (la Meuse vue d'en haut derrière presque chaque portrait).
- Contraintes : statique, `base`, déontologie avocat v1 (rien d'illustratif, aucun e-mail publié donc aucun formulaire maison).

## Trois concepts
Notes : originalité / adéquation / faisabilité / portabilité (bas = mieux).

| Concept | Territoire | Règle, verbe, typo, palette, signature, frame | Ancre | Notes |
|---|---|---|---|---|
| A. Le fil de la Meuse | lieu | une seule ligne d'eau sépare la vue du texte ; suivre ; grotesque à contraste optique et police de lisibilité ; eau, ardoise, brique ; tracé du fil au défilement (`motion.md`, dessin SVG) ; le duo au-dessus du fleuve | les portraits du cabinet pris au-dessus de la Meuse | 4/5/5/2 |
| B. La farde | métier | chaque matière est un intercalaire ; feuilleter ; kraft ; onglets qui se soulèvent ; la pile | les piles de fardes visibles sur les deux bureaux | 3/4/4/5 |
| C. Le décompte | système formel | tout tient en lignes de compte ; détailler ; tabulaire ; papier et encre ; total qui ne s'additionne jamais | le tarif publié jusqu'à la page de copie | 4/2/4/3 (risque de prix d'appel) |

Choix : A, seule ancre visuelle propre au cabinet et compatible avec la sobriété du métier. Test de l'échange : avec un autre cabinet, les photos au-dessus de la Meuse disparaissent et le fil n'a plus d'origine. Portabilité : un cabinet d'une autre ville fluviale pourrait le reprendre, ce qui justifie la note 2.

## Concept Card
- Idée : le cabinet se lit au fil de l'eau qu'on voit derrière ses avocates.
- Métaphore : le cours de la Meuse.
- Signature (et recette) : un fil unique, tracé entre les chapitres et jusqu'au pied (`motion.md`, dessin de tracé SVG lié au défilement, phase 2).
- Émotion (3 premières secondes) : de l'air, une vue, deux visages, un numéro.
- Verbe : suivre.
- Capture : les deux avocates sur le muret, le fil sous elles.
- Ancre : photos `11-avocates-muret`, `02`, `03`, `08`.
- Théâtre : loader non (personne pressée, texte en LCP) ; GL non (le fil est un trait SVG, les visages ne se déforment pas).

## Système
- Palette : `ground` #E9EEEC (brume sur la vallée), `ink` #14262A (ardoise mouillée), `muted` #47595C, `line` #BCCAC7 (pierre bleue claire), `accent` #8E3720 (toits de brique de Namur), `curtain` #1F4147 (eau profonde). Références : ciel couvert, fleuve et toitures des photos du cabinet.
- Typo : Bricolage Grotesque (display, 600 à 800) et Atkinson Hyperlegible Next (corps ; conçue pour la lisibilité, public âgé ou stressé). 2 fichiers, 2 préchargés.
- Grille : 4 colonnes au téléphone, 12 au-delà ; lignes fortes aux colonnes 1, 5 et 7. Rayon 2 px partout.
- Mouvement prévu (phase 2) : `ease.inOut` pour le fil, `ease.out` pour les entrées ; hover : boutons virent à la brique, nav et matières se soulignent d'un trait (le fil), liens texte épaississent. Repos : immobilité décidée (public sous stress), le fil ne bouge qu'au défilement.

## Plan de composition
```
Accueil    [h1 + matières + 2 CTA + adresse | photo muret]   hero asymétrique
           ~~~~~~~~~~~~~~~~~ fil ~~~~~~~~~~~~~~~~~
           index des matières (rangs en quinconce)            index
           [titre | Dancot | Ledoux décalée]                  paire décalée
           première consultation en grand                     statement
           ~~~ fil ~~~ eau : numéro, adresse, horaires, CITALEX   pied final
Matières   sommaire collant | registre par matière
Cabinet    h1 | toge ; fil ; bureaux alternés ; équipe
Rendez-vous numéro géant ; fil ; 4 blocs
404        "Cette page a dérivé." + fil
```
Mobile 390 : une colonne, h1 puis CTA puis photo, nav sur une seconde ligne, fil conservé.

Test de généricité : un hero centré avec grille de cartes à icônes serait le réflexe ; remplacé par le hero asymétrique et l'index en rangs.

## Sur-utilisation de la skill (phase 1)
- [x] 1. Trois concepts, trois territoires, notés, ancre, échange : § Trois concepts.
- [x] 2. Aucun exemple travaillé de concepts.md : § Trois concepts.
- [x] 3. Concept Card au format, verbe compris : § Concept Card.
- [x] 4. Concept au pied (`Base.astro`, `<Fil />` dans `.pied`), matières (liens du cours), rendez-vous (`rendez-vous.astro`, `<Fil />`), 404 (`404.astro`, titre et fil).
- [ ] 5. Signature animée : phase 2 (tracé statique dans `Fil.astro`, `data-fil`).
- [x] 6. Palette 6 rôles : `tokens.css`, § Système.
- [x] 7. Aucun défaut à éviter : ni crème et terracotta (fond gris d'eau, pas de serif), ni marine et or, pas d'eyebrow ni de 01/02/03, pas d'Inter.
- [x] 8. Test de généricité : ci-dessus.
- [ ] 9. Sélection, focus, favicon, og, pied, 404 en place (`site.css`, `public/`) ; à vérifier en capture.
- [x] 10. Polices : `public/fonts/`, `tokens.css`.
- [x] 11. Échelle fluide : `tokens.css` `--t-mega` à `--t-xs`.
- [x] 12. Display réglé : `site.css` `.display`, `.titre`.
- [x] 13. Corps 17 px minimum : `--t-body`.
- [x] 14. Typographie française : insécables et apostrophes dans `data/site.ts`.
- [ ] 15 à 18. Grille, familles, hero en 3 s, mobile 390 : écrits dans `site.css`, à prouver en capture (phase 3).
