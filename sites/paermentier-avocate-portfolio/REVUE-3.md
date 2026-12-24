# Revue portfolio · Christine Paermentier & Aline Comps · passe 3

Verdict : **PUBLIABLE**. F0 : 0. F1 : 0. F2 : 0. F3 : 9 (3 nouveaux, 6 reportés).

Idée du site : un panneau à lamelles bascule d'une matière à l'autre, sous l'esperluette des deux noms, en turquoise et prune du cabinet.

## Scores /10
- Design : 7. Deux aplats et une typographie tenus ; pages intérieures encore vides autour des marques géantes (planche `avocats`, « Me »).
- Usabilité : 7,5. L'affiche tient aux tailles annoncées (R1) ; restent quelques pixels à des fenêtres rares (R2, R3).
- Créativité : 7. Bascule en lamelles pilotée par molette, sommaire et clavier.
- Contenu : 6,5. Aucun fait inventé relevé ; pages matière minces (le cabinet ne publie aucun texte).
- Technique : 8. 12 pages x 320/390/768/1440 : 0 erreur, 0 débordement horizontal, 37 liens internes, 0 mort ; LCP mobile 896 ms, CLS 0,02 (QA-revue3).

## Vérification de REVISION-2
| id | résultat | preuve (Playwright sur `dist/`, crans 0 à 6) |
|---|---|---|
| R1 (F1) | corrigé | 375×548, 320×568, 720×501, 960×540, 1280×505, 1280×560, 375/720/960/1280×581, 320×581/600/620/621, 360×581/600/621, 374×581 : rien sous l'en-tête, rien sur le sommaire, liens cliquables, pas de débordement horizontal. |
| DESIGN.md | à jour | « Jusqu'à 580 px de haut […] affiches empilées ». |

Régressions cherchées : redimensionnement 1440×900, 560, 900, 960×540, 1280×700 (affiches visibles, 0 erreur) ; clic du sommaire en mode empilé ; reduced motion (aucune affiche masquée) ; 1440×900, 390×844, 768×600, 1024×600, 1366×620, 1440×650 : rien à signaler.

## Contrôles repassés
- Grep déontologie § 9 : seuls des `%20` de l'URL de carte (faux positifs). Aucun formulaire. « aide juridique » : paragraphe général permis (§ 5).
- 12 pages sur 12 : `noindex`, mention KYW, `lang="fr"`, un seul `h1`, réponse 200.
- Axe : aucune violation serious ni critical sur les vraies pages (dont `404.html`) ; seuls `landmark-no-duplicate-contentinfo` et `region` (P9).
- Titre de la page règlement collectif : 67 caractères affichés ; le WARN « 71 » de l'audit compte `&amp;` pour 5 caractères (faux positif).

## Findings

### F3 (finition, non bloquants)
- **R2** · Fenêtre très large et basse, affiche 04 : « Prendre rendez-vous » passe sous le sommaire de 21 px à 1920×581, 12 px à 1600×581, 2 px à 1920×600 ; le centre du bouton reste cliquable. 1440×581 et 1920×620 : rien. Preuve : `.shots-paermentier-avocate-portfolio-revue3/preuves/e-1920x581-4.png` (`src/styles/signature.css`). Correction possible : limiter le corps du titre et du texte par `vh` entre 581 et 620 px de haut.
- **R3** · Affiche 04 à 581 px de haut : la boîte des liens mord de 2 à 4 px sur le sommaire entre 768 et 1024 px de large (texte entier visible, `e-768x581-4.png`) ; à 480×581 la boîte du titre passe de 5 px sous celle de l'en-tête (`e-480x581-4.png`, lisible).
- **R4** · Après rotation ou redimensionnement sous 580 px (390×844 vers 844×390), la classe `header--colle` reste jusqu'au premier défilement : la bande d'en-tête couvre 68 px, puis disparaît (`preuves/redim-1440x560.png`). `src/motion/panneau.ts` : appeler `coller()` au redimensionnement.
- Reportés, hors périmètre des révisions (détail dans `REVUE-1.md`) : P8 (`?matiere=` non lu), P9 (axe, confirmé cette passe), P10 (français et répétitions), P11 (marques géantes), P12 (deux liens de carte identiques), P13 (`og.jpg` avec la pastille). P8 et P10 à P13 non re-mesurés.

## Pour la suite du pipeline
Les corrections de la révision 2 (`src/`, `DESIGN.md`, `dist/paermentier-avocate/portfolio/`) et les fichiers `QA-revue2/3`, `REVUE-2/3`, `REVISION-2` ne sont pas encore commités.

## Ce qui est bien (à ne pas casser)
1. Palette et esperluette reprises du cabinet, en typographie seule, sans cliché.
2. Contenu sobre et sourcé ; mentions complètes avec ce qui est prouvé.
3. Repli empilé lisible en écran bas, et panneau qui tient aux tailles de téléphone courantes.
