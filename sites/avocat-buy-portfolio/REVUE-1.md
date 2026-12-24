# Revue portfolio · Julien Buy, avocat fiscaliste · passe 1

Verdict : BLOQUANT (2 F0, 6 F1, 6 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un dossier juridique paginé en « § », annoté à la main, qui met le tarif horaire publié au premier plan.

Scores /10 :
- design 6 : typographie et papier réglé cohérents, mais premier écran bureau sans portrait, moitié droite vide et pages intérieures uniformes (`v-honoraires-1440`, `d-01-hero`).
- usabilité 5 : l'accueil commence au « § 3 » avant le « § 1 », le téléphone disparaît du premier écran mobile intérieur, textes à 14,4 px.
- créativité 6 : l'idée du dossier annoté tient, mais la marge répète surtout des notes de production.
- contenu 6 : faits fidèles au dossier, mais tarif répété sans TVA ni mode de facturation des frais, notes internes visibles, deux auteurs perdus.
- technique 8 : 0 erreur console, 0 violation axe (11 pages × 1440/390/320), 38 liens internes et 0 mort, noindex, mention et logo présents.

Preuves complémentaires : `scripts/q.sh avocat-buy-r1-check` (journaux `.logs/avocat-buy-r1-*.log`), en plus de `QA-revue1.md`. Grep déontologie § 9 : seuls « 21 % » et des séquences d'URL encodées. Chemins ci-dessous relatifs à `sites/avocat-buy-portfolio/`.

## Findings

### F0 (bloquants)

**F0-1 · deontologie (§ 4) · la fiche envoie réellement les données au serveur sans JavaScript.**
`src/components/Fiche.astro:6` : `<form ... novalidate>` sans `action` ni `method`. Preuve : JavaScript désactivé sur `/ouvrir-un-dossier/`, envoi, l'URL devient `?profil=Particulier&matiere=Contentieux+fiscal&nom=Test&telephone=&situation=secret`. Nom, téléphone et situation finissent dans les journaux du serveur. Même risque si le script ne se charge pas. La page dit pourtant « rien n'est envoyé par ce site ».
Attendu : aucun envoi natif possible (bouton `type="button"` ou `disabled` activé par le script, `method="post"` vers `mailto:`, et message `<noscript>` avec téléphone et e-mail). Vérifier sur l'accueil (§ 6) et sur la page dédiée, JS coupé.

**F0-2 · deontologie (§ 2.7, OVB art. 87) · tarif mis en avant et répété sans la façon dont les frais et la TVA sont facturés.**
- Héros (`src/pages/index.astro:24-27`) : « 100 à 150 € HTVA » en grand, entouré à la main, comme accroche principale. La TVA de 21 % n'apparaît pas, alors que le formulaire présélectionne « Particulier » (`m-01-hero`, `d-01-hero`).
- Les 10 pages matière (`src/pages/matieres/[id].astro:18`, bloc « Le coût ») : taux et 125 € HTVA seuls, sans TVA, frais, débours ni provisions.
Attendu : partout où un montant figure, dans le même bloc : « TVA de 21 % en sus ; frais et débours comptés séparément ; facturation par provisions ». Dans le héros, ramener le tarif à un texte courant sans cercle (ou le laisser au § 3) : le premier écran dit qui, quoi, où et comment appeler. Le millésime « 2025 » reste tel quel (source).

### F1 (majeurs)

**F1-1 · numérotation incompréhensible.** L'accueil ouvre sur « § 3 Honoraires » (`src/pages/index.astro:13` et `:23`, en-tête, fil, sommaire surligné), puis passe à § 1, § 2, « § 3 Honoraires, suite ». Preuve : `d-01-hero`, `m-01-hero` (« Buy | § 3 »). Attendu : le héros n'a pas de numéro (ou « Dossier Buy »), les sections se suivent de 1 à 7, sans « suite ».

**F1-2 · notes de production dans le texte client.** « Les matières sont celles que le cabinet publie. » (`index.astro:57`), « Taux horaire publié pour 2025, hors frais… » (`note_taux`, accueil et honoraires), « La TVA s'ajoute : 21 %. » en doublon (`note_tva`), « Contributions signées J. Buy, telles que le site du cabinet les référence. » (`publications.astro:12` et sa méta description), « Photos : site du cabinet. » (`mentions.astro:19`), « honoraires publiés » (méta description de l'accueil). Attendu : supprimer les notes ou les remplacer par une information utile au visiteur, issue du dossier.

**F1-3 · deux publications ont perdu leur auteur et la plus récente est en bas de liste.** `src/data/publications.json:3` et `:47` : « Actualités 2016… » et « Les délais d'imposition et de recouvrement… » (4e édition, 2025) sans « BUY, J., », présent dans `donnees.json` et `site-actuel/textes/publications.txt`. La liste finit par 2016, 2019, 2019, puis 2025. Attendu : reprendre les 12 titres tels quels et trier sur l'année d'édition (renseigner aussi les deux « Manuel » de 2019, dont la date est nulle).

**F1-4 · corps de texte sous 17 px (déontologie § 8).** Mesures à 390 px : 14,4 px sur `.ligne__detail` (15 sur l'accueil), notes, `small`, `label`, `legend`, liens, adresse du pied ; légende à 12,5 px ; corps courant à 16,06 px (16 px à 320). `src/styles/tokens.css:27` (`--t-s: 0.9rem`). Attendu : corps ≥ 17 px, secondaire ≥ 15-16 px.

**F1-5 · cibles tactiles sous 44 px (§ 8).** À 390 px : titres de matières de l'accueil 25 px, « ou appeler le… » 32 px, sommaire § 1 à § 7 36 px, téléphones du pied 29 px sur toutes les pages, onglets de marge 24 px. Attendu : 44 px de hauteur cliquable, ligne de matière entière cliquable.

**F1-6 · téléphone et adresse absents du premier écran mobile des pages intérieures (§ 8).** `v-avocat-390`, `v-honoraires-390` : seuls « Sommaire » et « Ouvrir un dossier ». Attendu : un « Appeler » visible dans l'en-tête mobile et l'adresse accessible sans menu (au moins le téléphone en clair sous le titre).

### F2 (mineurs)

**F2-1 · titre coupé après l'élision à 1440.** « Une première réunion d' / une heure au plus » (`index.astro:82`, `d-05-scroll`). Attendu : « d'une heure » insécable (inclure « d' » dans le bloc annoté).

**F2-2 · numéros de page contradictoires.** Publications et Matières portent « § 2 » ; Contact et Mentions « § 7 » ; 404 « § 0 ». Attendu : un numéro par rubrique, ou aucun hors accueil.

**F2-3 · redites sur l'accueil.** § 4 « Situations types » reprend les 10 rubriques du § 2 ; la première réunion à 125 € apparaît dans le héros (note), le § 5 et les pages liées ; « § 6 Fiche d'ouverture » suit presque chaque section ; la grille § 1 à § 7 est répétée 7 fois (WARN de l'audit). Attendu : fusionner § 2 et § 4 (situations dépliées sous chaque matière), une seule mini-navigation collante, moins de renvois.

**F2-4 · premier écran bureau sans personne ni lieu.** Moitié droite vide hors la note ; le portrait (seule preuve qu'il s'agit d'un avocat réel) n'apparaît qu'en vignette de 200 px sous le pli (`d-01-hero`). Attendu : portrait dans le héros, en grand (place libérée par F0-2).

**F2-5 · rideau de transition à chaque navigation.** « Dossier Buy · feuille suivante » : le nouveau `h1` n'arrive qu'après environ 1,25 s (mesuré à 1440 et 390). Attendu : moins de 0,6 s.

**F2-6 · liste des situations en italique 14 px et listes à tirets sur une seule colonne étroite** (`d-04-scroll`, `m-04-scroll`) : lecture pénible pour le public visé. Attendu : romain, taille du corps.

### F3 (finitions)

- F3-1 · citation coupée sans « … » : « … traiter personnellement votre dossier. » alors que la phrase du site continue (`/avocat/`, accueil § 1). Ajouter « […] » avant le guillemet fermant.
- F3-2 · descriptions de matières faibles : « D'autres problèmes peuvent aussi être traités par Me Buy » (accueil, liste, méta) ; « Droit des entreprises et des personnes en difficulté financière » sous « Entreprises et personnes en difficulté » (tautologie) ; méta « Contentieux fiscal : Impôts… » (majuscule après les deux-points).
- F3-3 · fiche : « Contentieux fiscal » présélectionné ; commencer par « Je ne sais pas » ou « Choisir ».
- F3-4 · 404 : grand blanc entre « Pièce » et « manquante » (`v-404html-1440`) ; débordement de 1 px sur `/honoraires/` à 320 px.

## Ce qui est bien (à ne pas casser)
1. Fidélité : matières, parcours, adresses, téléphones, horaires et honoraires correspondent à `donnees.json` ; ni « spécialiste », ni promesse, ni chiffre inventé ; mentions avec BCE, barreau, lien déontologie et RGPD.
2. Fiche avec mise en garde de confidentialité au-dessus du bouton, erreurs « à compléter » claires et focus sur le premier champ vide.
3. Système visuel sobre et propre au cabinet (serif italique, papier réglé, soulignés au stylo, vraies photos en noir et blanc), sans cliché du métier, stable en mobile et en mouvement réduit.
