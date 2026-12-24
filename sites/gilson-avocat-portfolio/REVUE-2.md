# Revue portfolio · Van de Laer, Gilson & Associés · passe 2

Verdict : **PUBLIABLE** (F0 0, F1 0, F2 1, F3 6)

Lecture en une ligne de l'idée du site : une affiche bordeaux et rose numérotée par matière, avec portrait et noms des avocats, qui bascule en lamelles au défilement.

## Scores /10
- Design : 7. Affiches d'accueil nettes (portraits réels, deux tons) ; pages intérieures réduites à un grand glyphe (`5000`, `€`, `§`, `RDV`).
- Usabilité : 7. Téléphone et adresse au premier écran à 17 tailles mesurées, affiches en flux en écran bas ; liens de matières des fiches invisibles (F2-1).
- Créativité : 7. La bascule par matière avec sommaire collant reste identifiable.
- Contenu : 8. Faits tirés du cabinet, aucun montant, aucune note de travail, couples avocat-matière conformes.
- Technique : 8. Build OK, 0 erreur console, 0 violation axe (15 pages à 1440 et 390), 0 débordement (1440, 1024, 390, 320), 0 lien interne mort, LCP mobile 1,0 s, CLS 0,03 (QA-revue2).

## Vérification des corrections de REVISION-1
| id | état | preuve (mesure de cette passe) |
|---|---|---|
| F0-1 G. Van de Laer et droit commercial | corrigé | affiche 03 : Olivier seul ; page matière : « Avocat, droit des contrats et du bail » ; fiche : contrats et bail |
| F1-1 écran bas | corrigé | 844x390, 640x400, 720x450, 320x568 : vue `static`, aucun texte ni lien couvert, sommaire 04 atteint l'affiche |
| F1-2 320x640 | corrigé | 320x640, 360x640, 375x610, 390x667, 360x700 : rien sous l'en-tête sur les 7 affiches |
| F2-1 fonction publique | corrigé | fiche de France Lambinet |
| F2-2 mission codification | corrigé | « commission chargée d'étudier la faisabilité d'une codification » |
| F2-3 focus sous la barre | corrigé | 390x844, Tab sur /avocats/, /rendez-vous/, /mentions/ : 0 élément masqué par la barre |
| F2-4 « Lire : … » | corrigé | « Voir le droit social », etc. |
| F3-2 boutons 17 px | corrigé | aucun texte du site sous 17 px (hors pied KYW) |
| F3-6 prépension | corrigé | 0 occurrence dans `dist/` |

## Contrôle métier et contrôles croisés (§ 9)
- Aucune ligne ALERTE. Les deux lignes §9 sont des faux positifs (intitulé de diplôme, « revenu garanti aux personnes âgées »). Le grep ne remonte en plus que « 30 ans » (titre d'ouvrage) et des `%20` d'URL.
- Couples avocat-matière (7 matières, pages et affiches, contre `donnees.json` et fiches) : 0 écart.
- Coordonnées des 7 fiches : identiques à `donnees.json`. Aide juridique : les quatre avocats de l'annuaire.
- Mentions : 7 avocats avec barreau, 4 BCE, TVA, adresses, 7 `mailto:`, `tel:`, Ordre, code, vie privée. Aucun formulaire. Mention, logo KYW et noindex sur 15 pages sur 15.

## Findings

### F2-1 · Liens de matières indiscernables du texte sur les fiches (nouveau, présent dès la passe 1)
- Où : `src/pages/avocats.astro:31` ; `src/styles/base.css:73` ; `src/styles/engine.css:27` (`a { text-decoration: none }`).
- Preuve : 15 liens de `/avocats/` ont même couleur et même graisse que la puce voisine, sans soulignement ni fond ni bordure, au repos comme au survol (`getComputedStyle` identique avant et après `hover`). QA : `hover.noHoverChange` sur « Droit fiscal ». Rien ne dit qu'on peut cliquer.
- Attendu : `.puces a { text-decoration: underline; text-underline-offset: 0.2em; } .puces a:hover { text-decoration-thickness: 3px; }`.

### F3
1. Fenêtre de 900 à 1100 px de large sur 601 à 620 px de haut : la pastille « Rendez-vous » couvre la fin de « Voir le droit social » (affiche 01).
2. Écran bas (affiches en flux) : le sommaire garde `aria-current` et l'aplat sur « 01 Social » quelle que soit l'affiche lue (`panneau.ts:150`, `montrer(0)` sans suivi), et il vient après la 7e affiche. Ne pas poser `aria-current` quand `empile.matches`.
3. 390 px au clavier : les entrées « 04 Biens » et « 07 Amiable » du sommaire reçoivent le focus presque hors champ (30 et 15 px visibles).
4. Reliquats de la passe 1, non traités : apostrophes droites et courbes mêlées ; pastille sur « Ordre des avocats du barreau de Namur-Dinant » sur la 404 à 1440x900 (`404-site/planche.png`) ; vide en haut des affiches au téléphone ; glyphes géants sans information sur les pages intérieures.
5. « Pratiques du commerce » (`/matieres/contrats-droit-commercial/`) : libellé mot pour mot du cabinet, mais ancien (la loi parle de pratiques du marché depuis 2010). À signaler `a_verifier` au cabinet.
6. Hors site : le pied `packages/kyw-footer` est à 12 px (sous le seuil de 17 px du § 8) ; à traiter dans le paquet, pas ici.

Hors périmètre, déjà signalé par REVISION-1 : `data/avocats/gilson-avocat/donnees.json` rattache encore Guillaume Van de Laer à « droit des contrats et droit commercial ».

## Non vérifié
- Liens externes vers gilson-avocat.be : vérifiés en passe 1 (200), pas retestés.
- Performance non bridée de mon côté : chiffres de `QA-revue2.md`.

## Ce qui est bien
1. Aucun contenu inventé, aucun montant, aucun avis ; aide juridique exacte et limitée aux avocats désignés.
2. Numéro « Nouveaux clients » et adresse visibles d'emblée partout ; sans JavaScript et en mouvement réduit, les affiches s'empilent et restent lisibles.
3. Le repli en flux sous 601 px de haut règle le téléphone couché sans toucher à la signature ailleurs.
