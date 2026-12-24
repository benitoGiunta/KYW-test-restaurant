# Revue portfolio · Themisambre · passe 1

Verdict : BLOQUANT (F0 : 3, F1 : 3, F2 : 6, F3 : 4)

Idée du site, lue sur les captures : le cabinet présenté comme un dossier annoté au stylo rouge, feuille par feuille (§ 1 à 5), tout typographique, avec trois portraits en noir et blanc.

Mesures : build OK (16 pages, `QA-revue1.md`) ; 16 pages à 320, 390, 1024 et 1440 px : 0 erreur console, 0 débordement ; 52 liens, 0 mort ; CLS ≤ 0,001 ; LCP mobile < 1 s ; axe : 0 violation grave, 1 modérée (F2-6). Mention KYW, logo, `noindex`, `lang="fr"`, un seul `h1`, JSON-LD sans donnée inventée : présents. Formulaire `mailto:` avec mise en garde de confidentialité. Grep § 9 : occurrences sur `/honoraires/` seulement (conditions générales du cabinet), aucune à retirer.

## Scores /10
- Design : 7. Grille à marge et filets cohérents ; le bloc « 125 € » en très grand corps écrase la page Honoraires (F1-1).
- Usabilité : 7. Téléphone et adresse au premier écran de l'accueil ; « Demander à être rappelé » n'aboutit pas à un rappel (F1-2).
- Créativité : 7. Traits au stylo, notes de marge et feuille tournée donnent une identité ; les pages matières restent des colonnes de texte.
- Contenu : 5. Faits rattachés au dossier, mais mandat judiciaire en argument, généralités juridiques inexactes et notes de recherche affichées.
- Technique : 8. Ni erreur, ni lien mort, ni débordement ; restent cibles de 18 px et double `contentinfo`.

## Findings

### F0 (bloquants)

**F0-1 · deontologie · mandat de curateur utilisé en argument** (`src/data/site.ts:61-62`, `/matieres/societes-entreprises/`)
Preuve : « Au travers notamment du mandat de curateur de faillite… » et la puce « Curatelle de faillite (mandat exercé) ». `deontologie.md` § 2.9 : fonctions judiciaires dans la fiche de l'avocat seulement, jamais en argument. Aucun avocat n'est désigné comme curateur. « redressement judiciaire » est en plus un terme français (en Belgique : réorganisation judiciaire).
Correction : retirer la curatelle de la page (paragraphe et puce). Garder : « Themisambre accompagne votre entreprise ou société, quelle que soit sa forme, dans ses démarches administratives et ses éventuelles difficultés. » Retirer « redressement judiciaire » ou écrire « réorganisation judiciaire ».

**F0-2 · deontologie · mentions légales incomplètes** (`src/pages/mentions.astro:12`, fiches avocats)
Preuve : `mentions_-1440` : ni liste des avocats ni barreau d'inscription ; Me Canvat n'y est pas nommé. La fiche de Me Sohet ne dit pas « avocate au barreau de Namur » alors que `donnees.json` le prouve (§ 3 et § 7).
Correction : ajouter aux mentions « Me Isabelle Sohet, avocate au barreau de Namur ; Me Raphaël Canvat, avocat » (barreau individuel de Me Canvat non prouvé) et le barreau sur la fiche de Me Sohet.

**F0-3 · deontologie · généralités juridiques inexactes** (`src/data/site.ts:95` et `:68`)
Preuve : médiation : « le juge n'intervient ensuite que pour homologuer l'accord et lui donner autorité de chose jugée » ; l'homologation est une faculté, pas une étape obligatoire. Droit civil : « Il s'agit de trancher un conflit juridique entre deux parties » ; le droit civil ne se réduit pas au contentieux. § 1 : texte générique permis seulement s'il est exact.
Correction : « Les parties trouvent elles-mêmes la solution ; elles peuvent demander au juge d'homologuer leur accord. » ; supprimer la phrase « Il s'agit de trancher… ».

### F1 (majeurs)

**F1-1 · design et texte · bloc « 125 € »** (`src/pages/honoraires.astro`, `src/data/site.ts:112-113`)
Preuve : `honoraires_-1440` et `-390` : tout le paragraphe (taux, indice, note) est composé à environ 2 fois le corps, avec « 125 € » dans une autre police ; c'est l'élément le plus fort de la page, et il met en vitrine un taux de base 2018 non actualisé. « Le montant indexé actuel n'est pas publié » est une note de recherche.
Correction : paragraphe au corps courant (au plus le montant en gras, 1,25 em) ; « Taux de base : 125 € de l'heure hors TVA de 21 % (indice de septembre 2018), indexé chaque année. Demandez au cabinet le montant en vigueur. »

**F1-2 · parcours · rappel non présélectionné** (`src/pages/contact.astro:21`)
Preuve : clic mobile sur « Demander à être rappelé » : le formulaire s'ouvre avec « Une réponse par e-mail » cochée (lien sans paramètre).
Correction : lien `?souhait=rappel`, lu par le formulaire comme `?matiere=`, qui coche « Être rappelé ».

**F1-3 · texte · notes internes affichées** (`src/pages/mentions.astro:12`, `src/data/site.ts:52`, `src/pages/index.astro:43`, `src/pages/matieres/index.astro:12`)
Preuve : « (les informations légales du cabinet la désignent comme société civile à forme de SPRL) » ; « (non avocate) » ; « Le cabinet nomme aussi ». Un cabinet ne parle pas de son propre site à la troisième personne.
Correction : « Themisambre, SRL » seul ; « Secrétaire juridique et collaboratrice » (la rubrique « Au secrétariat » la distingue déjà ; à l'accueil, le titre « Deux avocats et une secrétaire juridique » aussi) ; « Autres domaines ».

### F2 (mineurs)

- **F2-1 · répétitions** (`src/components/Para.astro:14`, `src/pages/matieres/[id].astro:18`) : « → Préparer votre message » 4 fois sur l'accueil et sous les boutons « Écrire… » des fiches ; médiation : l'agrément de Me Sohet dit 2 fois et son nom 3 fois ; droit civil et famille : la liste « Ce que cela recouvre » recopie le paragraphe. Correction : pas de renvoi là où un bouton d'écriture existe ; retirer la note de marge ou le paragraphe d'agrément ; supprimer les listes redondantes.
- **F2-2 · textes de l'accueil** (`src/pages/index.astro:19, 48, 51`) : la note « Le cabinet reçoit Avenue Reine Astrid, à Namur. » répète l'adresse juste dessous, sans le numéro ; « Une façon de compter écrite » ne se comprend pas ; « figurent ensemble sur une seule page » parle du site ; le chapeau cite le droit des étrangers (sans page) mais ni pénal ni médiation. Correction : supprimer la note ; titre « Des honoraires expliqués par écrit » ; « Voir le taux, les frais et les conditions de paiement. » ; ajouter pénal et médiation au chapeau.
- **F2-3 · cibles tactiles** (mesure à 390) : « ← Les avocats » et « ← Toutes les matières » 18 px (sous le minimum WCAG 2.2 de 24) ; « Toutes les matières », « avocats.be », « Voir sur la carte » 21 px ; téléphone du haut de l'accueil 25 px ; liens du pied 32 px. Correction : `min-height: 44px` (inline-flex) sur ces liens isolés.
- **F2-4 · petits corps** (§ 8, ≥ 17 px) : mise en garde de confidentialité, message d'envoi, « Le cabinet nomme aussi : … », notes de marge à 14,4 px. Correction : corps courant au moins pour la mise en garde et la liste des domaines.
- **F2-5 · téléphone au premier écran mobile** : absent des pages intérieures (en-tête : « Sommaire » et « Nous écrire » seulement, `matieres_mediation_-390`, `honoraires_-390`). Correction : lien « Appeler » de 44 px dans l'en-tête sous 900 px.
- **F2-6 · axe `landmark-no-duplicate-contentinfo`** (16 pages, `src/components/Footer.astro:8` + `kyw-footer`). Correction : pied du site en `<section aria-label="Coordonnées du cabinet">`.

### F3 (finitions)

- **F3-1** : portraits de hauteurs différentes, légendes non alignées (accueil § 2, `/avocats/`). Correction : même ratio de cadre.
- **F3-2** : `og.jpg` en polices de repli, filet en escalier. Correction : régénérer avec Boska et Switzer.
- **F3-3** : `facade-brique.webp` (217 Ko) et `logo.webp` livrés dans `dist/` sans être utilisés. Correction : les retirer de `public/photos/`.
- **F3-4** : changement de page : page lisible environ 2 s après le clic (rideau « feuille suivante »). Correction : viser moins d'1 s.

## Ce qui est bien
1. Accueil : titre, quartier, téléphone, adresse et deux actions au premier écran, à 1440 comme à 390.
2. Honoraires complets et structurés (taux, résultat, frais, débours, aide juridique, paiement), tableaux lisibles à 390, renvoi vers avocats.be.
3. Sobriété déontologique d'ensemble : ni cliché ni argument chiffré du site actuel, secrétaire distinguée des avocats, formulaire honnête (rien n'est envoyé, mise en garde).

## Points ouverts (hors findings, pour le porteur)
Droits du portrait d'Isabelle Sohet à vérifier ; URL des réseaux sociaux non vérifiées ; lien avec Me Coline Blanquart (entrée KYN) à trancher avant démarchage.
