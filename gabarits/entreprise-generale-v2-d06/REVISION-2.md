# REVISION-2 · entreprise-generale-v2-d06 (JURY-2 → révision)

Build : `pnpm build:site gabarits/entreprise-generale-v2-d06` (21 pages). Contrôle final :
`controle-gabarit.mjs … --json qa/controle-revision.json` → **0 FAIL, 23 WARN** (page-pauvre 17, cliche-metier 4,
formulaire-champ-fichier 1, phrases-copiees-accueil 1 ; `epinglage-trop-long` a disparu). Mesures : script Playwright
`<scratchpad>/entreprise-generale-v2-r2/mesure.mjs` (port 6330, journal `.logs/entreprise-generale-v2-d06-r2-mesure.log`).
`apercu.png` recopié (onglet 02 qui dépasse sous le héros).

## Règle de couleur (changée)
Une teinte = un **métier** (service) : toiture-façade sapin, rénovation brique, neuf ardoise, extensions ocre,
intérieur prune, extérieur **olive** (#4d5a22, 6,6:1 sur crème, sixième aplat uni ajouté aux tokens). Chaque
engagement de la pile prend la teinte du métier du chantier qui l'appuie (`APPUIS` dans `src/data/collection.ts`).

## Corrections
| # | Niv. | Fait ? | Ce qui a été fait · preuve |
|---|---|---|---|
| 1 | F1 | fait | `legendeCourte` : « rénové / posé » ne valent plus état fini, seule la phase d'actifs.json compte. Héros : « Longère en brique rénovée : toiture neuve en tuiles noires, en cours » ; fiche : « Grange rénovée : parement en pierre, en cours » (mesure + capture). |
| 2, 9 | F1, F0 | fait | Cause : la règle `.intercalaire:first-child > .intercalaire__corps { position: relative }` était à portée Astro et ne touchait pas l'intercalaire du composant ; en flux la photo se calait sur l'écran. Passée en `:global` + `overflow: clip`. Débord photo/panneau en réduit : 77 → 0 (1440×900), 166 → 0 (1024×900), 34 → 0 (1024×768) ; aplat 02 commence au bas du panneau. |
| 3, 10 | F2, F1 | fait | Rangée d'onglet d'un aplat empilé : fond uni à la teinte de l'aplat recouvert (`--aplat-avant`, prop `avant` d'Intercalaire). elementFromPoint à droite de chaque onglet à 0/25/50/75/100 % : la rangée elle-même partout (« net »), plus de lamelle ni de « Const… ». Onglet 01 reste à y 76 (sous l'en-tête de 76 px) à 100 %. |
| 4 | F2 | fait | /devis/ étape 2 = `methode[1].texte` (« Un devis gratuit, clair et détaillé. ») : gratuité dite une fois. |
| 5, 24 | F3, F2 | fait | Champ fichier facultatif « Photos ou plans » (prop `fichier` du Formulaire, `multiple`, images et PDF, aide avec l'e-mail en recours). Présent à 390 et 1440. Le contrôle garde un WARN `formulaire-champ-fichier` (son heuristique). |
| 6 | F3 | fait | Pile calée sous l'en-tête jusqu'à la fin de course (onglet 01 à y 76 à 100 %). |
| 7, 14 | F3, F2 | fait | Course 4 × (22 + 11) + 10 = **142 vh** à l'accueil (204 avant) ; /realisations/ n'est plus épinglé (`Classeur flux`). WARN `epinglage-trop-long` disparu. |
| 8, 26 | F3 | fait | Grille 640–1279 : 2 colonnes, carte seule sur sa rangée en pleine largeur. |
| 11 | F1 | fait | Fiche : ouvre sur la photo finie et nette (« Résultat »), sinon l'étape la plus avancée (« Chantier en cours »), puis « Le chantier, étape par étape » avec étiquettes Avant / Pendant / Après (triées). Vignettes de liste : `autreVue` (finie, nette). |
| 12 | F1 | partiel | Engagement recopié retiré des 10 fiches ; ligne type · photos · étapes. Commune, demande, durée, matériaux, difficulté : `null` au dossier, rien inventé ; ajoutés à `client/a-demander-au-client.md`. Fiches 113 à 142 mots (WARN page-pauvre, pas de FAIL). |
| 13 | F1 | fait | Chaque engagement 02-05 est adossé à un chantier réel : photo de ce chantier, « Sur le chantier : <titre lié> » + sa phrase, lien vers le métier. (Écoute → grange en pierre, présence → garage et piscine, transparence → annexe en brique foncée, passion → salle de bain.) |
| 15 | F2 | fait | Couleur = métier ; mention « Engagement 0x » retirée des cartes de métiers. |
| 16 | F2 | fait | `typeDe` : terrasses et allées, abords en pierre bleue → type « Aménagements extérieurs » (olive) sur /realisations/ et dans les fiches. |
| 17 | F2 | partiel | L'onglet 02 dépasse sous le héros (56 px) à 1440×900 ; photo et légende s'arrêtent au-dessus. Cadrage `object-position: 50% 62%` ; la longère reste coupée à droite (photo plus large que la demi-page ; pas de photo entière du bâtiment au dossier). |
| 18 | F2 | fait | Photos floues jamais en pleine largeur : suite en 3 colonnes ; une photo d'ouverture floue est bornée à 40 rem. |
| 19 | F2 | fait | /realisations/ : légende retirée des vignettes, ordre photo / titre (sans soulignement, flèche) / description, marges 1 rem et 0,5 rem. |
| 20 | F2 | fait | Fiches : « Autres réalisations » en cartes (photo, titre, flèche) ; services : « Les autres travaux » en cartes teintées (photo, nom, flèche). |
| 21 | F2 | partiel | Bloc engagement remplacé par « Comment se déroulent ces travaux » (3 étapes tirées des inclus, de la méthode et de la FAQ). Délais et permis : `null`, demandés au client. |
| 22 | F2 | non fait | /entreprise/ : portrait et parcours d'Eric Depasse absents du dossier (photo `null`) ; demandés au client. Plafond de réponses atteint pour la recomposition des aplats. |
| 23 | F2 | non fait | /zone/ : aucune commune de chantier au dossier pour une carte ; demandées au client. |
| 25 | F2 | fait | Vignette de liste de l'annexe bois : vue finie (`autreVue`, la sous-face floue n'est plus prise). |
| 27 | F3 | fait | 404 : marge de 4 u sous l'en-tête (écart h1/en-tête 33 px à 390, 52 px à 1440). |
| 28 | F3 | non fait | Logotype : hors budget de la passe. |

## Reste pour la passe suivante
- /entreprise/ (resserrer les aplats, registre en mentions) et /zone/ (titre, chantiers par lieu) ; logotype mobile.
- Vérification visuelle à 390 des nouvelles cartes « autres travaux » et des fiches (mesures : aucun débord à 390).
