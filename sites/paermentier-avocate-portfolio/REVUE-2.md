# Revue portfolio · Christine Paermentier & Aline Comps · passe 2

Verdict : **A_CORRIGER**. F0 : 0. F1 : 1. F2 : 0. F3 : 6 (reportés de la passe 1).

Idée du site : un panneau à lamelles bascule d'une matière à l'autre, sous l'esperluette des deux noms, en turquoise et prune du cabinet.

## Scores /10
- Design : 7. Deux aplats et une typographie cohérents ; écrans intérieurs encore vides autour des marques géantes.
- Usabilité : 7. En-tête présent pendant le panneau, paysage réparé ; l'affiche déborde entre 501 et environ 570 px de haut.
- Créativité : 7. Bascule en lamelles pilotée par molette, sommaire et clavier.
- Contenu : 6,5. Aucun fait inventé relevé ; pages matière toujours minces et répétitives.
- Technique : 8. 12 pages x 320/390/768/1440 : 0 erreur, 0 débordement horizontal, 0 lien interne mort ; LCP mobile 868 ms, CLS 0,02 (QA).

## Vérification des corrections annoncées (mesures Playwright sur dist/)
| id | résultat | preuve |
|---|---|---|
| P1 | corrigé | Page mentions : lien `https://avocats.be/deontologie` (HTTP 200, PDF du code au 30/04/2026) et « Ordre de rattachement : … (AVOCATS.BE) ». |
| P2 | partiel | 844×390, 720×450, 667×375, 932×430, 568×320 : affiches empilées, rien de masqué (les seuls signalements sont les liens du menu fermé). Au-delà du seuil de 500 px, voir R1. |
| P3 | corrigé | `<title>` « Règlement collectif de dettes \| … ». |
| P4 | corrigé | 720×450 : nom de l'en-tête lisible, esperluette dessous. |
| P5 | corrigé | Pied de page à la taille du corps à 390 px (planche QA, m-06), liens aérés. |
| P6 | corrigé | 1440×900 et 390×844, crans 0 à 6 : liens ou Menu cliquables (`elementFromPoint`). |
| P7 | corrigé | Phrase présente, conforme aux conditions de l'art. 1675/2 C. jud. (de mémoire, texte officiel non rouvert) ; elle allonge l'affiche 04, voir R1. |

## Contrôles repassés
- Grep déontologie § 9 : seuls des `%20` de l'URL de carte (faux positifs). Pas de « spécialiste », tarif, formulaire, avis ni cas client.
- `noindex`, mention KYW, `lang="fr"`, un seul `h1` sur les 12 pages.
- La violation de contraste du QA sur la « 404 » vient de la page d'erreur brute du serveur local, pas du `404.html` du site.

## Findings

### F1 (majeur)
**R1 · F1 · L'affiche du panneau ne tient pas entre 501 et environ 570 px de haut** (`src/styles/signature.css` `@media (min-height: 501px)` et `(max-height: 500px)`, `src/motion/panneau.ts:31`)
- 375×548 (petit iPhone, barres de Safari affichées) et 320×568, affiche 04 : « Règlement » passe sous l'en-tête fixe, 18 à 20 px (`p-375x548-4.png`, `p-320x568-4.png`). 720×501 : 4 px.
- 1280×505, affiches 04 et 05 : « Prendre rendez-vous » et « Lire : … » sous le sommaire, incliquables (`p-1280x505-4.png`) ; affiche 06 : la pastille recouvre ces liens.
- 960×540 (zoom 200 % d'un écran 1920×1080), affiche 04 : « Lire : règlement collectif de dettes » masqué (`p-960x540-4.png`).
- Contrôle : à 375×560 le titre mord encore de 6 px, à 1280×560 le texte de 3 px sur le sommaire ; à 580 px tout tient.
- Correction : porter le seuil d'empilement à 580 px (CSS `min-height: 581px` / `max-height: 580px` et `matchMedia` de `panneau.ts`, ensemble), puis vérifier les crans 4 à 6 à 375×548, 320×568, 960×540, 1280×505 et 375×581.
- Preuves : `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue2/preuves/` (planche `planche-preuves.png`).

### F3 (finition, non traités, hors périmètre de la révision 1)
P8 (paramètre `?matiere=` non lu), P9 (axe `landmark-no-duplicate-contentinfo` sur 12 pages, `region` sous 390 px), P10 (français et répétitions), P11 (marques géantes de remplissage), P12 (deux liens de carte identiques), P13 (`og.jpg` avec la pastille). Détail dans `REVUE-1.md`. En plus, à traiter avec P10 : titre de 71 caractères sur la page règlement collectif de dettes.

## Ce qui est bien (à ne pas casser)
1. Palette et esperluette reprises du cabinet, en typographie seule, sans cliché.
2. Contenu sobre et sourcé ; mentions maintenant complètes.
3. En-tête qui prend la couleur de l'affiche montrée, et repli empilé lisible en écran bas.
