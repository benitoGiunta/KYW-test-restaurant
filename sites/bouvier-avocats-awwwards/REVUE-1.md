# Revue awwwards · Cabinet d’avocats Bouvier · passe 1

Verdict : A_CORRIGER (0 F0, 1 F1, 4 F2, 3 F3)

Lecture en une ligne de l’idée du site : la plaque de rue, le cabinet raconté par ses trois adresses et le numéro 40, posé en plaque d’émail du hero au pied de page.

Scores /10 :
- design 7,5 : typographie condensée et plaques cohérentes (accueil 1440) ; les pages Matières et Honoraires retombent en listes.
- usabilité 7,5 : adresse et téléphone au premier écran de 320x640 à 1440x900 sur les 7 pages, aucun focus masqué (Tab et Maj+Tab, 390, 900, 1440), ancres et retour arrière exacts (écart 0 px) ; famille en double et Lise Roiseux absente de la ligne familiale.
- créativité 6,5 : la signature (plaques, filet des trois adresses, rideau nommé) vit surtout sur l’accueil.
- contenu 8 : texte rattaché aux sources, aucun chiffre ni montant ajouté ; une attribution de la page des domaines perdue.
- technique 8 : build OK, 0 erreur console, axe 0 violation (390 et 1440), 0 débordement ; LCP mobile de /cabinet/ à 3,06 s.

## Contrôles faits

- Contrôle métier relancé : aucune ALERTE ; liens avocats.be en 200 ; 0 police tierce ; pied KYW à 17 px mesuré ; noindex sur les 7 HTML.
- Grep § 9 : les seules occurrences de « spécialis » sont des intitulés de diplômes (« Licence de spécialisation… »), conformes aux fiches ; « 40% » est dans l’URL de la carte.
- Couples avocat ↔ matière (script, dist contre `donnees.json`, deux vues) : aucune matière de fiche perdue ; « Droit du travail » de Henri Lesne vient de l’annuaire (note de `donnees.json`), admis ; un rattachement de la page des domaines perdu (F1-1).
- Honoraires : aucun montant ; méthode, règlement et prestations conformes à `frais-et-honoraires.txt`.
- Mentions § 7 : SRL, BCE 0740.852.544, adresse, `tel:`, `mailto:`, six avocats, Ordre, code de déontologie, protection des données et délégués (conformes à `privacy.txt`). Aucun cookie ni stockage dans `src/`.
- Formulaire : sans JS, bouton désactivé et aucune requête à la soumission ; avec JS, `mailto:` encodé (« Zoé & fils » correct).
- Photos : portraits confrontés un à un aux fichiers sources ; aucun dossier lisible, aucun crédit inventé.
- Pied KYW, mention, `404.html` du site, menu mobile, lien d’évitement, mouvement réduit : conformes.

## Findings

### F1-1 · F1 · Lise Roiseux absente du droit familial, rubrique en double
- Fichiers : `src/data/site.ts:81-84` et `:113-115`, `src/pages/index.astro:10` et `:48-55`.
- Preuve : la page des domaines du cabinet nomme Geoffroy, Justine, Lise et Claire sous « Droit familial » (`site-actuel/textes/domaines-expertise.txt:101-110`), comme `donnees.json > matieres > Droit familial`. L’accueil affiche « Droit familial : Geoffroy, Justine, Claire » ; `/matieres/` montre « Droit familial » (sans Lise) puis « Droit de la famille » (Lise seule). Un visiteur venu pour le droit de la famille ne la voit pas depuis l’accueil.
- Correction : une seule rubrique « Droit familial » avec les quatre noms (rattachement prouvé par la page de la matière, déontologie § 3) ; supprimer la rubrique « Droit de la famille » et son entrée de sommaire ; garder « Droit de la famille » sur la fiche de Lise. Vérifier l’ancre `#droit-familial`.

### F2-1 · F2 · « Administrateur de biens » présenté comme matière, « Curateur » comme mandat (à trancher)
- Fichiers : `src/data/site.ts:35` et `:105`.
- Preuve : `/matieres/` a une rubrique et une puce de sommaire « Administrateur de biens » (Thibault), alors que « Curateur », listé au même endroit sur la fiche du cabinet, est sorti des matières. Si c’est le mandat judiciaire, le § 2.9 le réserve à la fiche. La page des domaines le décrit toutefois comme une gestion d’actifs.
- Correction : le traiter comme « Curateur » (ligne « Mandat » de la fiche, pas de rubrique) et noter `a_verifier`.

### F2-2 · F2 · Deux mises en garde presque identiques sur le formulaire
- Fichier : `src/pages/rendez-vous.astro:40` et `:50`.
- Preuve : captures 390 et 1440 de `/rendez-vous/` : « Ce formulaire prépare un message… n’y indiquez pas d’informations confidentielles » à côté du titre, puis « N’indiquez pas ici d’informations confidentielles… le cabinet vous recontacte » au-dessus du bouton. À 390 px, la seconde répète la première quelques champs plus bas.
- Correction : une seule, au-dessus du bouton, avec le texte du § 4 pour un formulaire qui prépare un e-mail ; retirer la ligne 40.

### F2-3 · F2 · LCP mobile de /cabinet/ à 3,06 s
- Fichier : `src/pages/cabinet.astro:18-19`.
- Preuve : CDP, CPU x4, 1,6 Mbit/s, 150 ms, 390 px DPR 2, une passe : LCP = la photo de groupe, 3 064 ms (accueil 2 320, rendez-vous 1 552). Page la plus lourde (environ 1 Mo).
- Cause probable : l’image du premier écran est sous `data-reveal="clip"` (masquée par `clip-path` jusqu’au script) et en `fetchpriority="auto"`.
- Correction : retirer `data-reveal` de cette figure, ajouter `fetchpriority="high"`, remesurer.

### F2-4 · F2 · Page Matières très longue et monotone
- Fichiers : `src/pages/matieres.astro`, `src/styles/site.css:113-117`.
- Preuve : 8 811 px à 1440 px ; 27 rubriques, la plupart réduites à un titre et une puce, séparées par 2 x `--s-3` ; aucune trace de la signature entre le titre et le pied.
- Correction : resserrer les rubriques sans situations (une ligne : matière à gauche, noms à droite, comme le registre de l’accueil). Ne pas composer de libellés ni de familles de matières.

### F3-1 · F3 · Titres `.titre-l` collés au paragraphe
- Fichier : `src/styles/site.css:8`. « Le règlement » (`/honoraires/`) et « Écrire au cabinet » (`/rendez-vous/`) touchent leur texte à 1440 et 390. Ajouter `margin-bottom: var(--s-1)`.

### F3-2 · F3 · Bouton « Menu » sans effet quand JavaScript est coupé
- Fichiers : `src/styles/site.css:39-42`, `src/layouts/Base.astro:63`. Sous 40rem sans JS, la navigation d’en-tête est cachée et le bouton n’ouvre rien (le pied garde les liens). Sous `html:not(.js)`, montrer `.tete__nav` et masquer `.menu-btn`.

### F3-3 · F3 · Lignes de statut maladroites
- Fichiers : `src/pages/cabinet.astro:48`, `src/pages/mentions.astro:12-13`. « Collaboratrice · Avocate » et « Lise Roiseux, collaboratrice, avocate » sous « Les avocats et leur barreau » se lisent comme une donnée manquante : écrire « avocate, collaboratrice » et titrer « Les avocats ». Henri Lesne : « Barreau de Namur-Dinant · Au barreau de Namur depuis 2021 » répète le barreau sous deux noms ; garder une seule mention.

## Ce qui est bien (à ne pas casser)

1. Les plaques d’adresses (1967, 1986, 2008) et le 40 du pied : signature propre au cabinet, sourcée, lisible à 320 px et en mouvement réduit.
2. La navigation : ancres à 0 px de l’en-tête depuis une autre page et dans le sommaire, position rendue au retour arrière, focus jamais masqué.
3. La sobriété du contenu : mots du cabinet sans « experts » ni « spécialisés », aide juridique limitée aux trois avocats que l’annuaire désigne, aucun montant.

## Non vérifié

Fiches de l’annuaire AVOCATS.BE non rouvertes (prises de `donnees.json`) ; LCP mesuré en une seule passe.
