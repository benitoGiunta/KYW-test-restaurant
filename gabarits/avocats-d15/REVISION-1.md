# avocats-d15 « Nom en mémos » : révision 1 (corrections de JURY-1.md)

23/12/2026. Build final OK (18 pages) : `scripts/q.sh d15-rev1-build3 node scripts/build-site.mjs gabarits/avocats-d15`.
Preuves : scratchpad `d15-rev1/` (captures `hero-1440b.png`, `hero-1024.png`, `hero-1440-reduit.png`, `hero-1440-vol.png`,
`filtre-circulation.png`, `f-questions.png`, `m390_.png`, `m390-menu.png`, `m390_contact_.png`, `d_contact_.png`,
`d_avocats_parcours.png`, `d_question_ouverte.png`), journaux `.logs/d15-rev1-verif.log` et `.logs/d15-rev1-final.log`.

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | F1 · filtre vide sur /questions/ | **fait** | Au changement de filtre, les tuiles retenues perdent l'état d'attente du stagger (`gsap.killTweensOf` + `clearProps`), puis `ScrollTrigger.refresh()` ; compteur `aria-live` « Droit pénal : 13 questions ». Sonde : pénal 13/13 visibles, famille 20/20, circulation 16/16 (`filtre-circulation.png`). |
| 2 | F1 · hero bureau (étalon) | **fait** | HEG de 33 à 1407 px à 1440 (95 % de la largeur ; gouttière du système), ER justifié à gauche sous HEG, accroche sous le nom (813-875 px, dans le premier écran 900). Module `mw = (100cqw − 2 gouttières) / 9,6`, `mh` par la hauteur ; jour de 2 px ; texte des pavés `#8F8F89` (5,8:1) : de loin la lettre est une masse noire (`hero-1440b.png`, `hero-1024.png` : 26 → 998 px). **Bug trouvé et corrigé** : les titres déplacés de la mosaïque vers les lettres gardaient le `y: 28` d'attente du stagger (pavés décalés d'une demi-rangée, lettres brouillées, aussi sur l'initiale « ? ») ; `noms.ts` nettoie désormais ces propriétés. Sonde finale : 0 pavé transformé sur 5 pages × 4 largeurs. Détachement vérifié (39 → vol → 39 au retour). |
| 3 | F2 · « ? » orphelins | **fait** | U+202F avant ? ! : ; dans toutes les chaînes de `memos.ts` (113) et `site.ts` (89), espaces doubles retirées ; l'estimation de build ne coupe plus sur U+202F/U+00A0. Sonde : 0 « ? » seul en fin de pavé à 1440. |
| 4 | F2 · titres en double | **fait** | 3 entrées « -2 » du site client retirées (contrat de bail, Chambre du Conseil, faute médicale) : 107 titres. Sonde : 0 doublon sur accueil, questions, contact, famille (1440, 1024, 390, 360). |
| 5 | F2 · chrome mobile | **fait** | En-tête sur une ligne (56 px) avec « Menu » (navigation repliée, `aria-expanded`) ; initiale des pages intérieures à 46 px de module. H1 à 326 px (au lieu de ~800) sur les 7 pages intérieures à 390 et 360 ; `scrollWidth − innerWidth` = 0 partout (`m390-menu.png`, `m390_contact_.png`). |
| 6 | F2 · réponses creuses et chapeaux | **fait** | 6 réponses vides de sens (« peut varier… », « question complexe… », « voici… » sans suite) passent en lien vers le mémo : 37 réponses ouvrables. Chaque réponse ouverte porte « Le mémo entier sur avocatsheger.be ↗ ». Les 10 chaînes finies par « : » (chapeaux Circulation, Voisinage, Famille, Pénal, textes des services) finissent par une phrase entière. |
| 7 | F2 · parcours des avocats collés | **fait** | `parcours` rendu en liste, un jalon par ligne avec filet (`d_avocats_parcours.png`). |
| 8 | F2 · accès et premier rendez-vous | **fait** | Contact : colonne « Accès » avec le texte du cabinet cité et attribué, puis stationnement, transports, accès en fauteuil « à confirmer », pastille « à convenir avec le cabinet ». Rendez-vous : bloc « Le premier rendez-vous » (au cabinet, adresse ; durée, coût, visio précisés par le secrétariat, même pastille). Rien d'inventé : le dossier n'a ni plan géolocalisé, ni parking, ni PMR. |
| 9 | F3 · Honoraires et Contact à moitié vides | **partiel** | Contact passe à 4 colonnes sur toute la largeur (`d_contact_.png`). Honoraires : barème et forfait restent à gauche (plus d'une ligne à changer). |
| 10 | F3 · césures dans les tuiles larges | **fait** | `hyphens: manual` sur les titres de tuiles, `auto` sous 600 px seulement. |
| 11 | F3 · survol portrait et tuiles externes | **partiel** | Portrait-lien : bandeau du nom au citron et contraste au survol. Tuiles vers avocatsheger.be : déjà citron au survol (`a.tuile:hover`), non retouchées. |

## Restes pour la passe 2
- Honoraires bureau : barème et forfait côte à côte pour occuper la largeur.
- Lettre « C » de Contact à 46 px de module en mobile : lisible mais tassée.
- Page « Accès » : le texte du cabinet dit « à quelques pas du Palais de Justice » alors que l'adresse est route de Louvain-la-Neuve ; cité tel quel et attribué, à confirmer avec le cabinet.
