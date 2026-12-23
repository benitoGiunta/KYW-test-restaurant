# Pierre Lothe, avocat : DESIGN.md (variante awwwards)

## Brief
- Sujet : cabinet d'un seul avocat (SRL), barreau de Namur, Saint-Servais. Généraliste : pénal, famille, civil et biens, étrangers, circulation routière, occasionnellement social et commercial.
- Publics : particulier cité à comparaître, parent en conflit familial, personne en procédure de séjour, victime d'accident, confrère ou proche qui oriente.
- Métier : écrire, prendre rendez-vous, trouver sa matière, venir au cabinet. Pas de téléphone affiché (conflit de numéros).
- Ressources : textes à la première personne par matière, parcours daté au barreau, honoraires publiés, aide juridique, 2 petits portraits N&B (255 px), 1 vue aérienne de Namur.
- Contraintes : statique, base `/avocat-lothe/awwwards/`, déontologie avocat v1, aucun contenu inventé.

## Concepts (3 territoires)
| Concept | Règle, verbe, voix, palette, signature, ancre | Orig. | Adéq. | Fais. | Port. |
|---|---|---|---|---|---|
| **Le rôle** (métier) : « devant qui devez-vous vous présenter ? » | chaque contenu est rangé par lieu de comparution ; comparaître ; grotesque étroite ; robe, rabat, pierre ; nom du tribunal qui se remplace ligne à ligne (motion.md, révélation masquée) ; les juridictions citées dans ses textes et l'attestation art. 425 | 4 | 5 | 5 | 2 |
| La vue des lieux (lieu) : « aller voir sur place » | plan et relevé sur la vue aérienne ; arpenter ; mono de géomètre ; ardoise ; zoom cadré ; vues des lieux (droit civil) | 4 | 3 | 3 | 2 |
| L'écoute (travail) : « écouter d'abord » | alternance question et réponse, grands blancs ; écouter ; humaniste ; craie ; lignes qui cèdent la place ; « Je mets l'écoute au centre » | 2 | 4 | 5 | 4 |

Choisi : **Le rôle**, le seul qui organise tout le site à partir de faits du cabinet et aide à s'orienter sous stress. Test de l'échange : la liste des lieux vient de ses textes (SAJ, SPJ, Salduz, cassation pénale, vues des lieux) ; un cabinet d'affaires ne pourrait pas la reprendre. Détail repris d'un concept écarté : la citation sur l'écoute en plein cadre sombre.

## Concept Card
- Idée : un avocat se choisit par l'endroit où l'on doit se présenter.
- Métaphore : le rôle d'audience, lu depuis le justiciable.
- Signature (et recette) : « À vos côtés devant le [Tribunal de la famille] », le nom du lieu se remplace par lignes masquées (motion.md, SplitText lines, yPercent) ; la liste complète du rôle reste lisible dessous. Phase 1 : état statique.
- Émotion (3 premières secondes) : « mon cas a un nom et cet avocat y va ».
- Verbe : comparaître (la ligne se lève et prend sa place).
- Capture : le titre sur deux lignes, noir puis bleu, posé sur un filet épais.
- Ancre : ses textes nomment les juridictions une à une ; attestation art. 425 C.i.cr. depuis le 22 janvier 2016.
- Théâtre : loader non (urgence, accès au rendez-vous immédiat) ; GL non (le concept est typographique).

## Système
- Palette : `ground` #eceeec plâtre de salle ; `ink` #15191c drap de robe ; `muted` #48535b ; `line` #bcc5ca joint de pierre ; `accent` #254e7e bleu du logo du cabinet assombri ; `curtain` #222e38 pierre bleue mouillée ; blanc du rabat pour les bandes. Pas d'or ni de serif : le bleu est l'identité du client, pas un réflexe.
- Typo : Sofia Sans Extra Condensed 750 (display, écho du sans condensé du site actuel) et Sofia Sans (corps 17 à 19 px). 2 fichiers variables, 2 préchargés.
- Échelle : `--t-mega` à `--t-xs` dans tokens.css ; interligne display 0,88 à 0,92.
- Grille : 12 colonnes, repère 1 à 4, contenu 5 à 12 ; rayon 0 ; marges `--gutter`.
- Mouvement (phase 2) : `ease.out` pour les lignes (0,8 s), `ease.inOut` pour le rideau. Hover : boutons (fond encre), lignes du rôle (le lieu avance de 0,75 rem et passe au bleu), liens texte (soulignement épaissi). Repos : immobile hormis la rotation lente du lieu dans le hero, arrêtée en mouvement réduit.

## Composition
```
Accueil   [qui, matières]          Matières  [De quoi s'agit-il ? + sommaire]
          [À VOS CÔTÉS DEVANT LE]            [nom + lieux | texte + situations] x6
          [TRIBUNAL ______________]  Cabinet  [nom | portrait] [écoute] [parcours] [formation]
          [CTA             adresse]  Honoraires [registre 7 lignes] [aide juridique]
          [Le rôle : registre]       RDV      [e-mail géant] [au cabinet | formulaire]
          [hors audience : 3 lignes] Pied     [Devant qui ? + CTA + coordonnées]
          [portrait | citation, sombre]  404  [Affaire non inscrite au rôle]
          [Namur plein cadre]
```
390 px : une colonne, titre sur 4 lignes, rôle empilé (lieu puis matière), nav sur sa propre ligne.
Test de généricité : un modèle générique poserait une photo de palais et six cartes à icônes ; ici le titre est un lieu, les matières un registre.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts notés, ancre, test de l'échange : ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md repris.
3. [x] Concept Card avec verbe.
4. [x] Concept au pied (`Base.astro`, « Devant qui »), matières (`matieres.astro`, `.lieux`), rendez-vous (objet du formulaire), 404 (`404.astro`).
5. [ ] Signature animée : état statique seul (`index.astro`, `data-lieu`), recette à coder en phase 2.
6. [x] Palette 7 valeurs, 6 rôles et blanc : `tokens.css`.
7. [x] Aucun des défauts listés : `tokens.css`, pas d'eyebrow ni de numérotation.
8. [x] Test de généricité ci-dessus.
9. [ ] Sélection, focus, favicon, OG (`public/og.png`), pied, 404 faits ; à vérifier en QA.
10. [x] Polices : `public/fonts/`. 11. [x] Échelle unique : `tokens.css`. 12. [x] Display réglé : `base.css` `.display`, `.mega`. 13. [x] Corps 17 px minimum. 14. [x] « », apostrophes courbes, aucun tiret long.
15. [x] Grille `.split`, gouttière mesurée (left 20 à 47 px). 16. [x] Une famille de section par page. 17. [x] Hero : CTA à 640 px sur 900, 580 sur 844. 18. [x] 390 px : scrollWidth 390 sur 7 pages.
