# Heger Association, variante awwwards : « Le constat »

## Brief
Sujet : cabinet d'avocats à Namur (route de Louvain-la-Neuve), pôle fort en responsabilité, roulage, assurances. Publics : particulier victime ou mis en cause (accident, erreur médicale, chantier, bail), personne pressée par une audience ou une détention, entreprise, confrère ou assureur qui oriente. Métier : appeler, prendre rendez-vous, trouver sa matière, venir. Ressources : textes du site, 5 avocats, 3 portraits (dont un de 172 px), une photo de bureau, le logo. Contraintes : statique, `base`, déontologie avocat v1. Retirés faute de preuve : horaires, déroulé du premier rendez-vous, aide juridique, années d'expérience (30, 80 et 90 contradictoires), PMR, parking, paragraphe « Palais de Justice » (ancienne adresse).

## Concepts (originalité, adéquation, faisabilité, portabilité : bas = mieux)
| Concept | Territoire | Phrase et ancre | O | A | F | P |
|---|---|---|---|---|---|---|
| Le constat | métier et matière | Le site se lit comme un constat amiable à deux colonnes ; ancre : situations écrites à la première personne par le cabinet, roulage et responsabilité au coeur, défense « pénale ou civile » | 4 | 5 | 5 | 1 |
| De Namur au Luxembourg | lieu | Panneaux et distances vers les juridictions citées ; ancre : liste des tribunaux | 3 | 2 | 4 | 3 |
| La farde | objet du greffe | Les matières sont des intercalaires ; ancre : photo des piles de dossiers | 2 | 3 | 4 | 5 |

Choix : le constat (seul à porter la matière dominante ET le parcours d'appel). Test de l'échange : sans les phrases « J'ai... » et sans le poids du roulage et des responsabilités, l'idée ne tient plus pour un autre cabinet. Détail repris aux écartés : la liste des juridictions (accueil). Aucun exemple travaillé de concepts.md.

## Concept Card
- Idée : ce qui vous arrive se coche, dans la colonne de ceux qui demandent ou de ceux qu'on met en cause.
- Métaphore : le constat amiable, ses colonnes A bleue et B jaune, ses cases numérotées.
- Signature (et recette) : la croix tracée à la main dans la case (tracé SVG `stroke-dashoffset`, motion.md, phase 2) et le relevé qui nomme les matières cochées.
- Émotion (3 premières secondes) : on me demande ce qui m'arrive, et le numéro est là.
- Verbe : cocher.
- Capture : les deux colonnes bleue et jaune couvertes de cases.
- Ancre : 23 situations publiées par le cabinet à la première personne.
- Théâtre : loader non (personne pressée, rien à charger) ; GL non (un formulaire imprimé est plat).

## Système
- Palette : ground #fdfdfb (feuille), ink #171c26 (stylo), muted #465064 (imprimé secondaire), accent #294e72 (bleu du logo), A #d3e4f6 et B #f8e794 (colonnes du constat), curtain = accent. Ni crème et terracotta, ni marine et or : aucun serif, aplats pâles de formulaire.
- Typo : Archivo variable (1 fichier, 34 Ko, préchargé). Titres 800, interlettrage -0,035 à -0,045em, interligne 0,94 ; corps 17 à 19 px ; échelle fluide `--t-mega` à `--t-xs` ; chiffres tabulaires pour montants ; insécables.
- Grille : 12 colonnes, lignes fortes 1 / 7 (accueil) et 1 / 6 (matières) ; humeurs `--serre/normal/aere/entracte` ; rayon 0.
- Mouvement prévu (phase 2) : easing de l'engine ; hover : CTA aplat accent, nav et liens soulignement, cases et matières anneau ou aplat A ; la croix se trace au cochage. Repos : immobilité décidée (un formulaire attend qu'on écrive), sauf une case vide dont le contour se repasse au stylo à étudier en phase 2.
- Composition : accueil = titre plein cadre / paire texte + index 1 à 6 / constat A | B + relevé / étapes en paire 5:7 (responsabilités, dommages, indemnisation) / bande juridictions / pied A téléphone, B e-mail. Matières = registre à deux colonnes. Cabinet = fiches. Honoraires = chiffre + échelle. 390 px : colonnes A puis B empilées, nav sur une ligne.
- Classement A / B : éditorial (A : vous agissez ou demandez ; B : on vous reproche, réclame ou refuse de vous défendre) ; à faire valider par le cabinet.
- Généricité : « hero avec photo de banque » (remplacé par la question et l'index coché), « grille d'icônes » (registre), « pied sombre à 4 colonnes » (pied A / B).

## Sur-utilisation de la skill
- [x] 1 Trois concepts notés : tableau ci-dessus.
- [x] 2 Aucun exemple travaillé : idem.
- [x] 3 Concept Card : ci-dessus.
- [x] 4 Concept au pied (`Base.astro`, A / B), matières (`matieres.astro`, fonds A / B et cases), rendez-vous (`.voie--a/--b`), 404 (`404.astro`).
- [ ] 5 Signature animée : phase 2 (statique en place : `index.astro`, `Case.astro`).
- [x] 6 Palette 6 rôles : `tokens.css`.
- [x] 7 Aucun défaut à éviter : voir Système.
- [x] 8 Généricité : ci-dessus.
- [ ] 9 Détails 7 à 8 : sélection, focus, favicon, 404 faits ; OG = capture du hero (`public/og.png`) ; vérification navigateur en phase 3.
- [x] 10 Polices : `public/fonts`, préchargement `Base.astro`.
- [x] 11 à 14 Échelle, display, corps, typographie française : `tokens.css`, `site.css`, `site.ts`.
- [x] 15 et 16 Grille et familles : `site.css`, `index.astro`.
- [x] 17 et 18 Hero en 3 s et 390 recomposé : mesure Playwright 1440, 1280, 1024, 390, 320 sans débordement ni CTA sous la flottaison.
