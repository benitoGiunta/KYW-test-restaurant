# Revue awwwards · Wallaw · passe 2 (24/12/2026)

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le carré et le sourire du logo encadrent le portrait
des associés, sur fond clair et brun brique, et « Wallonie + Law = Wallaw » signe le pied de chaque page.

Scores /10 :
- design 7 : palette et grotesque tenues, sans cliché du métier (`home/planche.png`, montages bureau) ; les pages
  intérieures sont sobres, proches de listes.
- usabilité 9 : téléphone à 60 px du haut de 320 à 1366 px et en 844x390 ; toutes les ancres cliquées arrivent entre 15
  et 20 px de leur cible.
- créativité 6 : la signature carré et sourire et la formule de pied portent l'ensemble ; matières et honoraires restent
  des listes.
- contenu 8 : libellés de matières limités à la source, 0 écart sur les couples avocat et matière, textes du cabinet.
- technique 9 : 0 erreur console, 0 requête en échec, 43 liens sans lien mort, axe 0 violation à 390 et 1440 sur 7 pages,
  0 débordement de page à 320, 390, 768, 1024 et 1440.

## Corrections de la passe 1, vérifiées

| Finding | Résultat | Preuve |
|---|---|---|
| F0-1 libellés de matières | corrigé | fiches et `/matieres/` contre `donnees.json` et `equipe.txt` : « (droit pénal) », « (droit de la famille) », « Successions », « (faillites et entreprises en difficulté) », « (droit judiciaire) » ; 0 écart sur 16 matières |
| F0-2 « préférentielles » | corrigé | grep `dist/` : 0 ; chapô « …qui la citent parmi leurs matières » |
| F0-3 crédit « Photos : Wallaw. » | corrigé | grep `dist/` : 0 ; pied sans crédit (planches) |
| F1-1 ancre après navigation | corrigé | clics réels à 1440x900, 390x844, 768x1024, 1280x720 : 4 cartes, 2 matières de l'accueil, 2 liens matière vers fiche, 2 liens fiche vers matière (15 à 20 px) ; « Venir au cabinet » depuis 3 pages (`#acces` à 0 px, titre visible sous la marge de section) |
| F2-1 jeunesse | corrigé | `#jeunesse` : Steinier, Leblanc (« au sein du droit de la famille »), Bothy |
| F2-2 aide juridique | corrigé | `rendez-vous-390.png` : « En deuxième ligne, le Bureau d'aide juridique (BAJ) de Namur désigne un avocat ; … » |
| F2-3 « de Alix » | corrigé | `alt="Portrait d’Alix Embrechts"` (accueil et cabinet) |
| F3-1 « Rue » | corrigé | 0 « rue Thémis » en tête de phrase ou de bloc |
| F3-2 404 à 768 | corrigé | débordement 0 |
| F3-3 pied KYW | corrigé | 0 texte sous 17 px sur 7 pages à 5 largeurs |
| F3-4 `jobTitle` | corrigé | JSON-LD : « Avocat » pour Me Steinier, « Avocate » pour les trois avocates |
| F3-5 `noscript` | corrigé | `tel:+3281213221` et `mailto:` présents |
| F3-6 en-tête étroit | corrigé | 76 px à 320, 360 et 390 |

## Contrôle métier et contrôles du § 9

- Contrôle métier (`QA-revue2.md`) : aucune ALERTE, aucun montant ; liens avocats.be en 200, code de déontologie lié,
  0 police tierce. La ligne « à juger » (« Diplôme d'études spécialisées en droit international et européen ») est le nom
  d'un diplôme publié (`equipe.txt` 20) : conservée.
- Grep § 9 élargi (notes de travail, « stagiaire », « maquette » hors pied, « article 459 ») sur le texte, les `alt` et
  les méta des 7 pages : seulement ce diplôme et la mention du pied KYW.
- Honoraires contre `honoraires.txt` : taux horaire, forfait, pourcentage en complément d'un honoraire de base,
  provisions, TVA 21 %. Aucun montant.
- Mentions : CEKAVOCAT SRL et les 3 BCE, 4 avocats avec barreau, adresse, 2 téléphones, 2 e-mails, Ordres,
  `https://avocats.be/deontologie`, vie privée. TVA et assureur non publiés. Aucun cookie ni stockage (mesuré).
- Formulaire : JS coupé, bouton `disabled`, aucune requête à la soumission ; `mailto:` composé avec
  `encodeURIComponent` (lu dans `src/motion/setup.ts`) ; mise en garde au-dessus du bouton ; aucun placeholder.
- Clavier : 0 focus masqué (Tab et Maj+Tab) sur cabinet (1440), matières (390) et rendez-vous (1280). Menu mobile :
  Échap rend le focus au bouton, navigation et défilement corrects. Mouvement réduit : 0 texte caché, 0 animation.
- Les ALERTE « WARN » de `audit.mjs` (phrases répétées entre fiches, sitemap) ne sont pas des défauts : fiches
  individuelles, `sitemap-index.xml` présent.

## Findings (aucun ne bloque la publication)

### F3-1 · français · « : » rejeté en début de ligne à 320 px
`src/pages/cabinet.astro:41` : « …depuis le 1er octobre 2022. Langue / : français. » (mesure par rectangles de texte,
trois fiches à 320 px). Correction : espace insécable devant le « : » (vérifier qu'il survit au build).

### F3-2 · typographie · blocs collés
`cabinet-1440.png` et `cabinet-390.png` : le nom de chaque avocat touche la ligne « Avocat … au barreau » ;
`rendez-vous-1440.png` : « Cabinet accessible aux personnes à mobilité réduite… » touche le filet de la liste d'accès.
Correction : un espace `var(--s-1)` sous `.fiche__texte h2` et au-dessus du paragraphe après `.chemin`.

### F3-3 · contenu · « barreau » répété dans la même ligne
`src/pages/cabinet.astro:41` : « Avocate au barreau de Namur-Dinant. Inscrite au barreau de Namur depuis… ». Les deux
sont sourcés (annuaire, site), mais la suite se lit comme une contradiction. Correction : « Inscrite depuis le
1er octobre 2022. »

## Ce qui est bien (à ne pas casser)
1. Le cadre carré et sourire autour du portrait des associés, repris par `og.jpg`.
2. Premier écran à 320 px complet : téléphone, adresse, « Appeler » et « Prendre rendez-vous ».
3. Honoraires et formulaire sobres et conformes : pourcentage en complément seulement, rien ne part sans JavaScript.

## À signaler au cabinet (hors site, `a_verifier`)
- « vous représentons devant toutes les juridictions » (phrase du cabinet, `index.txt` 23) à faire confirmer.
- Lien actuel de Mes Bothy et Embrechts avec Wallaw (dossier, « Base KYN »).

## Preuves
`.shots-wallaw-awwwards-revue2/` (captures QA) et `.shots-wallaw-awwwards-revue2-cible/` (7 pages à 390 et 1440, premiers
écrans, menu) ; journaux `.logs/wallaw-awwwards-revue2-{mesure,comport,comport2,typo}.log`.
