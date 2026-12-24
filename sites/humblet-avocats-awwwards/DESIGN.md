# Cabinet Humblet, variante awwwards

## Brief
- Sujet : cabinet d'avocats à Saint-Servais (Namur), bureau secondaire à Bois-de-Villers ; deux avocats, une juriste.
- Publics : particuliers (famille, dettes, pénal, accident), entreprises, personne pressée par une audience, confrère ou notaire qui oriente.
- Métier : appeler, prendre rendez-vous (secrétariat ou agenda Meetlaw par lieu), trouver sa matière, venir (parking derrière le Hall Octave Henry).
- Ressources : photos originales noir et blanc (Olivier Gilgean, Sophie Lex), logo BH noir et or, honoraires et frais publiés, sous-matières. Aucun texte de matière.
- Contraintes : statique, `base`, déontologie avocat v1, aucun contenu inventé.

## Concepts (originalité, adéquation, faisabilité de 1 à 5 ; portabilité : bas = mieux)
| Concept | Territoire | Orig. | Adéq. | Faisa. | Port. |
|---|---|---|---|---|---|
| A. La quatrième chaise : la photo d'équipe montre trois personnes sur trois chaises blanches, la suivante est pour vous. Ancre : cette photo. | métaphore du travail (écouter) | 5 | 5 | 5 | 1 |
| B. Deux portes : tout se lit entre la rue de Gembloux et la rue Fernand Louis. Ancre : les deux adresses et agendas. | lieu | 3 | 3 | 4 | 2 |
| C. La double serrure : la ferrure de porte en deux moitiés, parler puis négocier. Ancre : photo de porte (lieu non précisé). | système formel | 3 | 2 | 3 | 3 |

Choix : A, la seule phrase qui tombe si on change de cabinet (test de l'échange). De B reste le choix « Choisissez votre chaise » par lieu. Exemples travaillés de la skill écartés. Territoires des frères avocats (plan de bornage, rôle d'audience, fil matière vers avocat) évités.

## Concept Card
Idée : le cabinet montre trois chaises occupées, la quatrième attend le visiteur.
Métaphore : s'asseoir en face, à la même table.
Signature (et recette) : les trois chaises de la photo, nommées une à une, puis la chaise au trait d'or qui se dessine (motion.md, line draw sur `[data-trait]`, `pathLength=1`) ; au survol d'un nom, les deux autres places s'assombrissent.
Émotion (3 premières secondes) : des personnes, pas une institution ; on peut s'asseoir.
Verbe : prendre place (les éléments descendent et se posent, `ease.spring` bref).
Capture : « Prenez place. » au-dessus des trois chaises.
Ancre : la photo d'équipe aux chaises du cabinet.
Théâtre : loader non (personne pressée, photo = LCP) ; GL non (photographie nette, rien à déformer).

## Système
- Palette : `ground` #e9e9e6 (mur mouluré des photos), `ink` #0d121a (noir du logo), `muted` #4a4d52, `line` #b9b9b4, `accent` #735610 (or du logo assombri pour AA sur clair), `or` #d3af53 (or du logo, sur noir), `curtain` = ink. Noir et or justifiés : couleurs du logo ; ni serif ni capitales espacées, ni bleu marine.
- Typo : Hanken Grotesk variable seule (1 fichier, préchargé) ; 800 pour le display, 400 corps (17 à 19 px), 700 titres ; `tabular-nums` pour heures et montants.
- Grille 12 colonnes, lignes fortes aux colonnes 1 et 7 ; rayon 0 ; cadre à double filet « moulure » réservé aux lieux et au taux.
- Humeurs d'espacement : héros serré, sections amples (`.section`), sections serrées (`.section--serre`), bloc noir final.

## Mouvement (phase 2)
- Famille `ease.out|inOut|soft|spring` de l'engine ; durées du tableau Timing.
- Rôles de hover (3) : CTA `.bouton` se soulève puis se pose ; matières et noms en inversion ou or ; liens texte et nav en filet épaissi.
- Repos : immobilité décidée (site sobre, public sous stress) ; la vie vient des chaises au survol.

## Composition
```
Accueil   [PRENEZ PLACE. (1-7)][texte + CTA (8-12)]
          [ photo pleine largeur : 3 chaises ]
          [   nom      nom      nom        ]
          [ registre des matières (index 6/6) ]
          [ texte (1-5) | photo de réunion (7-12) ]
          [ deux cadres : Saint-Servais | Bois-de-Villers ]
          [ NOIR : chaise au trait (2-4) | La quatrième chaise (6-12) ]
          [ pied : adresses, puis « Prenez place. » en or ]
Matières  titre + ancres ; paires titre (1-5) | situations (7-12)
Cabinet   portraits alternés gauche / droite + CV ; photo de bureau
RDV       titre + CTA ; 2 lieux ; horaires | formulaire mailto
Honoraires cadre du taux | trois méthodes ; barème en tableau
404       « Cette chaise est vide. » + chaise au trait
```
Mobile 390 : bande `scroll-snap` d'une chaise par écran, la quatrième carte (noire, chaise au trait, « Votre place ») au bout ; type re-réglé.

Test de généricité : un modèle générique poserait un héros plein écran sombre et trois cartes de matières ; ici titre court, photo réelle découpée par personne, registre de matières.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé : § Concepts.
3. [x] Concept Card au format, verbe compris.
4. [x] Concept au pied (`layouts/Base.astro` `.pied__mot`, `.appel`), matières (`pages/matieres.astro`, h1), rendez-vous (`pages/rendez-vous.astro`, « Choisissez votre chaise »), 404 (`pages/404.astro`).
5. [x] Signature et recette : `components/Chaise.astro` (`data-trait`), `pages/index.astro` `.chaises` (état statique ; animation en phase 2).
6. [x] Palette 4 à 7 rôles : `styles/tokens.css`.
7. [x] Aucun « default to avoid » : pas de héros centré, pas de trois cartes, pas de crème et terracotta, pas d'eyebrow.
8. [x] Test de généricité : ci-dessus.
9. [x] Sélection or (`site.css` `::selection`), focus accent, favicon à l'identité, OG composée (`public/og.jpg`), pied composé, 404 dans le concept.
10. [x] Police : `public/fonts/hanken-100_900-normal.woff2`.
11. [x] Échelle fluide `--t-mega`…`--t-xs` : `tokens.css`.
12. [x] Display : 800, -0,035em, interligne 0,95, `balance` ; gouttière mesurée (aucun `left` < 15 px).
13. [x] Corps ≥ 17 px, mesure ≤ 62ch ; UI ≥ 13 px.
14. [x] Typographie française : apostrophes ’, « », insécables sur les montants du cadre, aucun tiret long (grep sur `dist/`).
15. [x] Grille 12 colonnes : `site.css`.
16. [x] Une famille de section au plus une fois par page : wireframe.
17. [x] Héros en 3 s à 1440×900 : h1 108-399, CTA 347-399, photo dès 439 ; 1280×720 et 1024×768 : CTA à 339 px.
18. [x] Mobile 390 recomposé : bande `.chaises__bande`, CTA à 436-488 px, aucun débordement sur les 7 pages.
