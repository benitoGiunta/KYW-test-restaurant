# Revue awwwards · Julie André et Blaise Ghesquiere, avocats · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 4)

Lecture en une ligne de l'idée du site : une porte de pierre à deux montants, un par avocat ; chaque matière est posée sur celui qui la pratique, ou traverse les deux.

Scores /10
- Design : 8. Palette, lettrage et photo de porte cohérents, noms du linteau désormais lisibles comme des boutons (`extra/planche-cibles.png`) ; quelques détails d'espacement restent (F3-1).
- Usabilité : 8,5. Téléphone et adresse au premier écran de 320x568 à 1366x768, écart d'au moins 20 px entre nom et bouton téléphone, ancres à 16 px du haut après transition.
- Créativité : 7. La baie des matières reste la seule signature forte ; les pages intérieures sont sages.
- Contenu : 8,5. Aucun fait inventé, couples avocat / matière exacts (7 et 5), internement complet.
- Technique : 9. 0 erreur console, 0 violation axe (6 pages x 320, 390, 1440), 0 débordement sur 54 cas, 27 liens sans lien interne mort, LCP mobile 1,96 s, CLS 0,006 (`QA-revue2.md`).

## Corrections de la révision 1 (toutes vérifiées)

| id | vérification | résultat |
|---|---|---|
| F1-1 en-tête | écart nom / téléphone à 320, 340, 352, 353, 360, 390 px : 64, 84, 96, 20, 27, 56 px | corrigé |
| F1-2 internement | texte de `/matieres/#internement` : crime ou délit contre l'intégrité, trouble mental, risque, conditions de la loi | corrigé |
| F2-1 légende | langage clair ; consigne masquée sans JS ; aucun « pierre » ni « baie » dans le texte | corrigé |
| F2-2 boutons | bordure au repos, `aria-pressed` et fond jaune après appui, 320 / 390 / 1440 | corrigé |
| F3-1 404 | `.baie-vide` : 253 px à 390x844 | corrigé |
| F3-2 rendez-vous | phrase sur le lieu retirée | corrigé |
| F3-3 TVA | deux numéros sur `/mentions/` (celui de Me Ghesquiere est déduit du numéro BCE d'un assujetti) | corrigé |
| F3-4 « Au cabinet » | 20 px entre titre et texte | corrigé |
| F3-5 transition | 0,45 + 0,55 s dans le code ; rideau refermé en 0,6 s environ après le clic ; méta « circulation routière » | corrigé |

## Contrôles métier (déontologie § 9)

- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE ; les deux liens avocats.be répondent 200, 0 police tierce.
- Grep § 9 sur `dist/` : 0 occurrence. Aucun `sessionStorage`, `localStorage` ni cookie.
- Couples avocat / matière (accueil, Matières, Cabinet contre `donnees.json`) : 0 écart.
- Tarifs : aucun montant.
- Mentions contre le § 7 : complet (avocats et barreau, adresse, BCE, `tel:`, `mailto:`, Ordre, AVOCATS.BE, code de déontologie, responsable du traitement, formulaire décrit).
- Formulaire : mise en garde au-dessus du bouton ; sans JS, bouton désactivé, URL inchangée, `<noscript>` présent ; avec JS, `mailto:` bien encodé (« Zoé & fils »).
- Mention KYW et logo présents, `noindex, nofollow` sur les 6 pages.

## Findings

### F3-1 · Rendez-vous : le bouton carte colle à l'adresse
- `src/pages/rendez-vous.astro:18` : écart mesuré de 0 px entre `address` et le bouton « Voir l'adresse sur la carte », à 390 et 1440 (`extra/rendez-vous-1440.png`) ; 22 à 28 px sur l'accueil.
- Correction : marge basse de 1rem à 1,5rem sur `.colonnes address`.

### F3-2 · « internement » coupé en trois lignes à 320 px
- `extra/planche-cibles.png` (2e vue) : « Droit de / l'interne- / ment » dans la pierre (`src/styles/site.css:69`, `overflow-wrap: anywhere; hyphens: auto`).
- Correction : réduire le corps ou le remplissage de `.pierre strong` sous 22rem.

### F3-3 · Espaces sécables avant « : » et « ; »
- Espaces ordinaires dans le `dist/` : accueil (1), Matières (3), Mentions (6), Rendez-vous (1) ; un signe peut passer seul à la ligne.
- Correction : U+00A0 avant ces signes (`index.astro`, `data/site.ts`, `mentions.astro`, `rendez-vous.astro`), puis vérifier le `dist/`.

### F3-4 · Page Matières : formulation
- `src/pages/matieres.astro:9` et `:6` : « le nom de celui ou celle qui la pratique » et « l'avocat qui pratique chacune » au singulier alors que quatre matières sont pratiquées par les deux ; la méta finit par « et plus ». La phrase de l'internement (`src/data/site.ts:64`) compte plus de 60 mots.
- Correction : « Sous chaque matière, les avocats qui la pratiquent » ; méta sans « et plus » ; couper l'internement en deux phrases sans retirer de condition.

## Hors périmètre du site
- Le pied partagé `packages/kyw-footer` affiche la mention maquette en 12 px, sous les 17 px du § 8 : à traiter dans le paquet, pas ici.
- À confirmer auprès du cabinet (rien à corriger sur le site) : adresse 317 ou 343 boîte 4, GSM 0475 ou 0495, agrément de médiation civile et commerciale.

## Ce qui est bien
1. La baie des matières répond d'un regard à « qui s'occupe de quoi », au repos comme après appui.
2. Contenu sobre et fidèle : aucune invention, aucun chiffre ni promesse, aide juridique exacte.
3. Contact robuste : téléphone dans l'en-tête à toutes les largeurs, formulaire honnête, repli sans JS.

## Preuves
Captures QA : `.shots-andre-ghesquiere-awwwards-revue2/{home,andre-ghesquiere-item,404-site}/planche.png`. Captures ciblées (dont Cabinet, Rendez-vous, Mentions) : `.shots-andre-ghesquiere-awwwards-revue2/extra/`. Mesures : `.logs/andre-ghesquiere-awwwards-revue2-{mesure,cibles,typo}.log`.
