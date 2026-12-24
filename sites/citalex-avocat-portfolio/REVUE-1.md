# Revue portfolio · CITALEX · passe 1

**Verdict : BLOQUANT** (1 F0, 4 F1, 10 F2, 2 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un « dossier » annoté au stylo bleu, découpé en paragraphes §, qui s'ouvre sur les honoraires publiés.

Base : QA-revue1.md et planche de l'accueil ; mesures ciblées en plus sur 11 pages à 1440, 768, 390 et 360 px (axe, console, requêtes, débordement, liens), formulaire, menu, sans JavaScript, mouvement réduit.

Contrôles passés : 0 erreur console, 0 requête en échec, 0 lien ou ancre morte (42 liens), 0 débordement, 0 violation axe, un `h1` par page, mention KYW, logo et `noindex` partout, aucun `POST`, rien de masqué en mouvement réduit. Le grep du § 9 de la déontologie ne remonte que des emplois légitimes (« sans toutefois pouvoir garantir », « Garanties (biennale, décennale) », « Expertise et évaluation de dommages », « 10 % de la dactylographie »). Aucun fait inventé trouvé.

## Scores /10

- **Design : 6.** Typographie et geste du stylo tenus ; mais la composition bureau laisse le tiers droit presque vide, la photo des avocates est petite (313 px à 1440) et les index « § 1 à § 7 » se répètent sur deux lignes (d-02-scroll.png).
- **Usabilité : 6.** Téléphone et adresse au premier écran à 390 et 360 px, menu utilisable sans JavaScript ; mais textes à 14,4 px, une phrase incompréhensible sur le rendez-vous et un ordre mobile cassé sur les pages intérieures.
- **Créativité : 7.** Parti pris identifiable (dossier annoté, transition « feuille suivante »), loin des clichés du métier.
- **Contenu : 6.** Faits fidèles au dossier ; tarif isolé sur les pages matières, fautes de français et titres en jargon.
- **Technique : 8.** CLS 0,001 au plus, LCP mobile 916 ms au plus, 0 violation axe, JSON-LD `LegalService` avec adresse, téléphone et horaires.

## Findings

### F0 (bloquant)

- **F0-1 · deontologie · tarif isolé** (`src/pages/matieres/[id].astro:23-30`, bloc « § 2 Coût » des 7 matières).
  - Preuve : « Ce que cela coûte / 150 € de l'heure, hors frais. / D'autres modes de calcul existent. » avec 150 € entouré en très grand. La page ne dit ni ce que le tarif couvre, ni quels frais s'ajoutent (simple lien et note « détaillés au § 3 »). La déontologie § 2.7 exige un tarif repris avec les services couverts et le mode de facturation des frais. Le titre présente en outre 150 € l'heure comme « ce que cela coûte ».
  - Correction attendue : titre « Comment se calculent les honoraires ». Citer les trois modes dans les mots du cabinet. Ajouter la phrase de couverture déjà présente sur `/honoraires/`, puis les frais (le tableau `Frais`, ou au minimum la liste des postes avec montants). Ne pas entourer le montant seul. Sur l'accueil (`src/pages/index.astro:26-28`), remplacer « 150 € de l'heure, hors frais » par « 150 € par heure de travail presté, hors frais » et réduire l'emphase du cercle.

### F1 (majeur)

- **F1-1 · phrase sans antécédent** (`src/components/Rdv.astro:7` ; accueil § 5 et `/rendez-vous/`).
  - Preuve : « Le rendez-vous se prend au téléphone, au +32 (0)81 23 01 07. Le choix est opéré à l'ouverture du dossier, en concertation entre l'avocat et le client. » On ne sait pas de quel choix il s'agit (celui du mode d'honoraires).
  - Correction : supprimer `h.choix` de `Rdv.astro`, ou écrire « Le mode de calcul des honoraires est choisi à l'ouverture du dossier, en concertation entre l'avocat et le client. »
- **F1-2 · ordre mobile cassé sur les pages intérieures** (`src/styles/base.css:111-113`, `.para--premier`).
  - Preuve : à 390 px, le repère « § 1 Situation », « § 1 Qui tient le dossier », « § 5 Premier rendez-vous », « § 7 Contact et accès » ou « § 0 Pièce manquante » s'affiche sous le contenu qu'il devrait introduire, orphelin, parfois juste avant le pied de page (404, contact). Sur la fiche Dancot, les notes de marge et le portrait s'intercalent après le lien de rendez-vous.
  - Correction : sous 900 px, laisser l'ordre du DOM pour le folio (repère avant le `h1`) et garder la marge après le texte ; ou masquer le folio du premier paragraphe, que l'en-tête affiche déjà.
- **F1-3 · corps de texte sous 17 px** (`src/styles/tokens.css:26-28`).
  - Preuve : sur 5 pages, à 390 px, les paragraphes courants sont à 16,1 px et 43 blocs de 30 caractères ou plus à 14,4 px ; à 1440 px, 35 blocs à 14,4 px (détails des matières, matières des avocates, pied). La déontologie § 8 impose au moins 17 px.
  - Correction : `--t-body: clamp(1.0625rem, …, 1.125rem)` ; `.ligne__detail`, `.petit` de lecture, mise en garde du formulaire et pied à 1rem au moins. Garder 14,4 px pour les seuls repères courts.
- **F1-4 · faute et adresse incomplète** (`src/pages/avocats/index.astro:24`).
  - Preuve : « son siège est au Avenue Baron Louis Huart, à Namur » (le numéro 29 manque).
  - Correction : « son siège est établi Avenue Baron Louis Huart 29, à Namur, depuis le 1er septembre 2025. »

### F2 (mineur)

- **F2-1 · français du premier écran** (`src/pages/index.astro:28`). « Le cabinet calcule aussi un pourcentage sur l'enjeu du litige, également fonction du résultat obtenu, ou un forfait. » Correction : « Les honoraires peuvent aussi prendre la forme d'un pourcentage sur l'enjeu du litige, également fonction du résultat obtenu, ou d'un forfait. »
- **F2-2 · titres en jargon** (`src/pages/index.astro:51` et `:66`). « Sept matières, des questions nommées » parle de la maquette, pas au visiteur ; « Quand le tribunal désigne » n'a pas de complément. Correction : « Sept matières » et « Les mandats judiciaires ».
- **F2-3 · « demande » alors que rien ne part** (`src/data/site.ts:156`, `src/pages/index.astro:77`, `rendez-vous.astro:18`, `Para.astro`). « § 6 Demande de rendez-vous » (lien répété jusqu'à 5 fois sur l'accueil) mène à une fiche qui n'envoie rien. De plus, « le cabinet vous recontacte » est suivi de « Rien n'est envoyé depuis cette page ». Correction : renommer « Préparer votre appel » ; garder la mise en garde imposée mot pour mot et écrire ensuite « Sur cette maquette, rien n'est envoyé : appelez le cabinet avec votre fiche. »
- **F2-4 · repères § redondants et incohérents** (`src/components/Para.astro`, option `onglets`, et les numéros des pages). L'index « § 1 … § 7 » est répété dans chaque section de l'accueil et se casse en deux lignes à 1440 px. L'accueil commence au § 3, montre un « § 3.1 » sans 3.2 ; `/matieres/` numérote les mandats « § 2.1 » quand l'accueil les numérote § 4. Correction : retirer les onglets par section (le sommaire du haut et l'en-tête suffisent) et aligner les numéros.
- **F2-5 · soulignements au stylo sur presque chaque titre** (`Annot`). Même bleu que les liens : « nommées », « poste par poste », « désigne », « appel », « Meuse » ont l'air cliquables, et le mot souligné dans chaque `h2` devient un tic. Correction : réserver le geste à deux endroits au plus par page et aux survols.
- **F2-6 · « Matière pratiquée par »** (`src/pages/matieres/[id].astro:28`). Le rattachement vient des matières préférentielles de l'annuaire, non exclusives ; avec un seul nom, le titre suggère que l'autre associée ne pratique pas la matière. Correction : « Matière préférentielle de » (ou « Voir aussi »).
- **F2-7 · lien de déontologie générique** (`src/data/site.ts:132`). « Règles de déontologie sur avocats.be » pointe vers la page d'accueil `https://avocats.be`. Correction : lien direct vers la page du code de déontologie, à vérifier avant de l'écrire (déontologie § 7).
- **F2-8 · cibles tactiles sous 44 px** (390 px). Téléphone 32 px (accueil, rendez-vous, mentions) et 28 px (matières), « toutes les matières » et « les avocates et l'équipe » 29 px. Correction : `min-height: 44px` en `inline-flex` sur ces liens. Ne pas toucher à `kyw-footer`.
- **F2-9 · transition de page longue** (`src/motion/feuille.ts:19-45`). Environ 1 s de sortie puis 0,9 s d'entrée à chaque navigation, avec un écran presque vide (d-90-transition-b.png et c.png). Public souvent pressé. Correction : 0,6 à 0,8 s au total.
- **F2-10 · meta description identique sur 9 pages** (`src/layouts/Base.astro`, `description` de `site.ts:163`). Correction : une description propre pour matières, avocats, honoraires, rendez-vous, contact et mentions.

### F3 (finition)

- **F3-1 · premier écran sans « qui » ni « quoi ».** L'accueil ne nomme ni les avocates ni les matières au premier écran (d-01-hero.png), et le tiers droit reste vide. Piste : une ligne « Maîtres Véronique Dancot et Géraldine Ledoux » sous le surtitre, et la photo à droite en grand écran, sans abandonner l'ouverture sur les honoraires.
- **F3-2 · petites redites.** Sur `/honoraires/`, le tarif horaire est dit deux fois de suite et la note renvoie « au § 3 », c'est-à-dire à la page elle-même. Légendes photo à 12,5 px.

## Ce qui est bien

1. Contenu factuel et retenu : aucun superlatif, avis, chiffre ou photo de banque repris du site actuel ; BCE corrigé, TVA douteuse omise, rien sur l'aide juridique.
2. Formulaire honnête et robuste : champs étiquetés, erreurs « à compléter », fiche récapitulative avec bouton d'appel, mise en garde présente, aucun envoi.
3. Socle technique propre : CLS quasi nul, menu en `details` qui marche sans JavaScript, aucun débordement de 360 à 1440 px.
