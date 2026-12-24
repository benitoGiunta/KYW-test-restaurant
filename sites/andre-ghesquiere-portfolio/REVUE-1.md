# Revue portfolio · Julie André et Blaise Ghesquiere · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : les trois mots du cabinet (Respect, Écoute, Transparence) empilés en très grand, dont les interlignes s'ouvrent au défilement pour laisser entrer des phrases réelles.

Bilan : F0 = 0, F1 = 1, F2 = 4, F3 = 9. Aucun manquement déontologique bloquant.

## Scores /10
- Design : 7,5. Hero typographique net, palette brune et rose cohérente, photos réelles du cabinet (`home/d-01-hero.png`, planches des pages avocats et contact).
- Usabilité : 7. Téléphone visible au premier écran à 8 largeurs sur les 6 pages, ancres justes (top = 72 après 8 clics réels), mais focus caché sous l'en-tête au clavier (R1-1).
- Créativité : 6,5. La pile qui s'espace est lisible et propre au cabinet ; les pages intérieures répètent le même motif avec moins d'effet.
- Contenu : 7. Tout se rattache aux sources ; une liste de matières incomplète (R1-2), des répétitions (R1-4).
- Technique : 8. 0 erreur console, 0 requête en échec, 0 violation axe (QA sur 3 pages), LCP mobile de 1,0 s au plus, CLS 0, aucun débordement de 320 à 1440 px.

## Contrôles métier et déontologie (§ 9)
- `controle-metier.sh` (QA-revue1) : aucune ligne ALERTE, « à juger » ou « montant ». Les 3 liens avocats.be répondent 200, code de déontologie lié, 0 police tierce.
- Grep § 9 sur `dist/` : seules occurrences « 3% », « 20343% » et « 205000% » dans l'encodage de l'URL d'itinéraire (faux positifs).
- Couples avocat / matière, par script contre `donnees.json` : fiches 12/12, page matières 12/12, accueil 12/12, 0 en trop, 0 manquant.
- Tarifs : aucun montant sur le site. Le paragraphe général « Honoraires » est permis par le § 5.
- Mentions : 2 avocats, barreau, 2 BCE, adresse, 3 `tel:`, `mailto:`, ordres et code présents. TVA : voir R1-5.
- Annuaire relu le 24/12 : barreau de Namur-Dinant et « Accepte l'aide juridique » pour les deux.
- Aucun formulaire, avis, chiffre, promesse, « spécialiste » ni cas client. noindex et mention maquette sur les 6 pages.
- Pages non capturées par le QA (`/avocats/`, `/contact/`, `/mentions/`) : capturées à 1440 et 390, rien de cassé.

## Findings

### F1
- **R1-1 · Focus clavier entièrement masqué sous l'en-tête fixe en remontant (WCAG 2.4.11 AA, déontologie § 8).**
  - Fichier : `src/styles/base.css:8` (`[id] { scroll-margin-top }` ne couvre que les éléments à `id`).
  - Preuve : en Maj+Tab, l'élément actif reste à `top = 0` sous l'en-tête de 72 px. Mesuré sur `/matieres/` (« Blaise Ghesquiere », « Julie André »), `/avocats/` (liens de matières) et l'accueil (lignes de matières), à 1440 et à 390 px. La capture ciblée ne montre aucun focus à l'écran.
  - Correction : remplacer la règle par `html { scroll-padding-top: var(--header-h); }`. Retirer le `scroll-margin-top`, sinon le décalage des ancres double.
  - À vérifier : Maj+Tab donne `top >= 72`, et les ancres restent à 72.

### F2
- **R1-2 · La liste du hero « Les matières » oublie le droit patrimonial.**
  - Fichier : `src/pages/matieres.astro:12`.
  - Preuve : « Famille, jeunesse, droit pénal, internement et circulation routière. », puis « Médiation et droit collaboratif avec Julie André. » La liste juste en dessous contient « Droit patrimonial ».
  - Correction : « Famille, jeunesse, droit pénal, droit patrimonial, internement et circulation routière. »
- **R1-3 · « elle » sans antécédent dans le texte sur l'aide juridique.**
  - Fichier : `src/pages/matieres.astro`, section « Aide juridique ».
  - Preuve : « En deuxième ligne, un avocat est désigné par le Bureau d'aide juridique (BAJ) de Namur ; elle est gratuite ou partiellement gratuite… » (`andre-ghesquiere-item` m-04). « elle » se lit comme la première ligne ou le BAJ.
  - Correction : « … de Namur ; cette aide est gratuite ou partiellement gratuite selon les revenus. »
- **R1-4 · Sur l'accueil, le hero répète le paragraphe « Le cabinet » placé juste en dessous.**
  - Fichier : `src/pages/index.astro`, `inserts` du composant `Empile`.
  - Preuve : « Une prise en charge personnalisée de votre défense juridique. » et « Le cabinet a été fondé à Namur en 2003. », puis « Situé à Namur et fondé en 2003… la prise en charge personnalisée de votre défense juridique… » (`home/m-01-hero.png`, `m-02-scroll.png`).
  - Correction : garder la première phrase et remplacer la troisième par un fait non répété, par exemple « Julie André et Blaise Ghesquiere, barreau de Namur-Dinant. » Ne pas toucher à la présentation, qui est la citation du cabinet.
- **R1-5 · Les Mentions n'indiquent pas le numéro de TVA que le site actuel affiche.**
  - Fichier : `src/pages/mentions.astro`.
  - Preuve : le pied du site actuel porte « BE0817612901 » (`site-actuel/textes/accueil.txt`). `donnees.json` dit à tort « aucun numéro TVA publié ». Les Mentions ne le donnent que comme numéro BCE. Classé F2 et non F0 : le numéro n'est pas libellé « TVA » à la source et les mêmes chiffres figurent sur la page.
  - Correction : ajouter « TVA : BE 0817.612.901 » à la ligne de Julie André. Ne rien déduire pour Blaise Ghesquiere et signaler `a_verifier`.

### F3
- **R1-6** · `mentions.astro`. Le GSM est collé au BCE sans libellé (« 0817.612.901. 0485 74 05 37 »). Le titre professionnel manque avant « barreau de ». Écrire « Julie André, avocate au barreau de… », « Blaise Ghesquiere, avocat au barreau de… », puis « GSM : … ».
- **R1-7** · `contact.astro`. « et ont lieu au cabinet » est une procédure déduite : le site actuel n'a que « Appeler » et « E-mail ». « Par téléphone ou par e-mail » se lit aussi deux fois (hero et « Rendez-vous »). Écrire « Vous pouvez aussi appeler chaque avocat sur son GSM. »
- **R1-8** · `avocats.astro`. « Tous deux exercent à Namur. » est du remplissage, et l'adresse manque au premier écran de `/avocats/` (mesuré à 320, 360, 390, 1024 et 1100 px). La remplacer par l'adresse. Même ajout possible sur `/matieres/`.
- **R1-9** · « Médiation » et « Droit collaboratif » sont rangés sous « Matières » (accueil, fiches, page), alors que ce sont des modes amiables (déontologie § 3). Titre proposé : « Matières et modes amiables ».
- **R1-10** · `src/data/site.ts:7,12`. Apostrophes droites (« d'avocats », « d'assurer », « l'écoute ») alors que le reste du site emploie « ’ ».
- **R1-11** · `.trame::after` (`base.css:106`). La trame de points grise et granule les portraits, surtout celui de Blaise Ghesquiere dont la source est sombre (capture ciblée à 1440). La retirer des portraits.
- **R1-12** · `photos/porte-pierre.webp` pèse 346 Ko, sans `srcset`, et sert à l'accueil comme au contact. La passer à 200 Ko au plus.
- **R1-13** · Signature à mi-défilement (1440x900, défilement de 700 px) : « Famille, jeunesse et droit pénal, notamment. » est coupée à mi-hauteur par « TRANSPARENCE ». Ne faire apparaître la phrase qu'une fois le vide assez haut (`src/motion/empile.ts:62`).
- **R1-14** · Pied KYW : mention et « Réalisé par » en 12 px (§ 8 demande 17 px). Cela vient du paquet partagé `packages/kyw-footer` : à traiter par la session mère, pas dans ce site.

## Ce qui est bien (à ne pas casser)
1. Contenu strictement factuel : aucun remplissage inventé, couples avocat / matière exacts, médiation limitée à l'agrément prouvé (matière familiale).
2. Premier écran : nom, adresse et téléphone sur l'accueil à toutes les largeurs. Sans JavaScript, en mouvement réduit et au menu mobile, tout reste lisible.
3. Ancres après transition de page exactes à 1440 et 390, portraits réels bien attribués, et `og.jpg` à jour avec le hero.

## Note hors findings
L'adresse (343 boîte 4, BCE et annuaire) diffère de celle du site actuel (317). C'est déjà dans `a_verifier` : à confirmer avec le cabinet avant toute mise en ligne.
