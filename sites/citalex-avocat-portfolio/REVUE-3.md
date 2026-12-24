# Revue portfolio · CITALEX · passe 3

**Verdict : PUBLIABLE** (0 F0, 0 F1, 0 F2, 8 F3)

Lecture en une ligne de l'idée du site : un dossier découpé en paragraphes §, annoté au stylo bleu, qui s'ouvre sur les honoraires publiés.

Base : REVISION-2.md, QA-revue3.md et ses planches (build exit 0, 21 pages, `dist/` postérieur à `src/`). Le QA ne couvrait que l'accueil, `/matieres/` et la 404 brute du serveur. Mesures ajoutées : les 21 pages à 1440, 768, 390 et 320 px (84 cas : axe, console, requêtes, débordement, texte rogné, cibles, `h1`, `noindex`, mention, logo), 52 liens et ancres, captures de 12 pages à 1440 et 390, formulaire, mouvement réduit, sans JavaScript, menu.

## Vérification de REVISION-2.md

| id | état | preuve |
|---|---|---|
| F0-1 | **confirmé** | Bloc « Matière préférentielle de » : Dancot sur commercial et familial, Ledoux sur biens et construction, absent des 7 autres pages (droit civil, immobilier et bail, pénal, 4 mandats). Fiches Dancot et Ledoux : liste de l'annuaire seule, puis « Les matières du cabinet » vers `/matieres/`, sans lien vers une matière précise. Listes conformes à `donnees.json`. |

L'hypothèse de la révision est retenue : « Sociétés et personnes morales » n'attribue pas à Maître Ledoux la matière de droit commercial.

## Contrôles passés

- 0 erreur console, 0 requête en échec ou autre que GET, 0 lien ou ancre interne morte, 0 violation axe, 0 débordement, 0 texte hors fenêtre, 0 cible sous 44 px hors pied KYW à 390 et 320.
- Un `h1`, `noindex`, mention maquette et logo KYW sur les 21 pages.
- Grep du § 9 : « garantir » (« sans toutefois pouvoir garantir »), « Garanties (biennale, décennale) », « Expertise », « 10 % de la dactylographie » et l'encodage de l'URL du plan. Aucun emploi interdit.
- Honoraires conformes à `donnees.json` et `tarification.txt`, sans TVA inventée.
- Formulaire : envoi vide, 3 champs signalés et focus sur « Nom » ; envoi rempli, fiche récapitulative sans rien transmettre ; mise en garde présente.
- Mouvement réduit et sans JavaScript : contenu visible, menu « Sommaire » fonctionnel.
- PDF de déontologie sur avocats.be : HTTP 200. `kyngroup.be` (pied KYW commun) non vérifiable depuis le conteneur.
- QA-revue3 : CLS 0,002 au plus, LCP mobile 892 ms au plus, 0 FAIL à l'audit.
- La violation de contraste et la cible de 20 px du dossier « 404 » du QA viennent de la 404 racine du dépôt, pas de ce site. `dist/citalex-avocat/portfolio/404.html` passe.

## Scores /10

- **Design : 6.** Typographie et geste du stylo tenus ; à 1440 px le tiers droit reste vide et les photos sont petites (planches 1440).
- **Usabilité : 8.** Corps lisible, parcours appel et rendez-vous clairs, aucune cible trop petite ; le téléphone manque au premier écran mobile des pages intérieures.
- **Créativité : 7.** Dossier annoté et transition « feuille suivante » identifiables, sans cliché du métier.
- **Contenu : 8.** Faits rattachés au dossier, attributions de matières corrigées ; quelques redites.
- **Technique : 9.** 0 violation axe et 0 débordement sur 84 cas, CLS et LCP bas.

## Findings

Aucun F0, F1 ni F2.

### F3 (finition, non bloquants)

- **F3-1 · numérotation §** (reporté de la passe 2). Accueil : § 3, § 1, § 2, § 3.1, § 4. Pages matière : § 1 puis § 3.
- **F3-2 · redites et renvoi sur les honoraires** (reporté ; `src/data/site.ts:159`). « détaillés au § 3 » renvoie à la page elle-même sur `/honoraires/`, vise le § 3.1 sur l'accueil, et les frais de procédure ne sont que nommés. Proposition : « Hors frais de dossier et frais de procédure. »
- **F3-3 · premier écran bureau** (reporté). Ni les avocates ni les matières, tiers droit presque vide (`.shots-citalex-avocat-portfolio-revue3/home/planche.png`, `d-01-hero`).
- **F3-4 · prise de rendez-vous** (reporté ; `src/components/Rdv.astro:7`). « Le rendez-vous se prend au téléphone » ; `donnees.json` cite aussi un formulaire. Proposition : « Appelez le cabinet pour prendre rendez-vous, au … ».
- **F3-5 · téléphone hors du premier écran mobile des pages intérieures** (reporté). L'en-tête à 390 px n'offre que « Sommaire » et « Prendre rendez-vous ».
- **F3-6 · ponctuation orpheline.** Un « ; » ou un « : » passe seul à la ligne : à 1440 px dans les listes de `/` et `/matieres/` (« (accidents, dommages) ; », « propriété et bornage ; », « vous appartient : ») ; à 320 px sur les deux fiches (« Langue : »). Correction : U+00A0 avant « : ; ? ! ».
- **F3-7 · mise en garde contradictoire** (`src/data/site.ts:160`). « le cabinet vous recontacte » est suivi de « Rien n'est envoyé depuis cette page ». La phrase vient de la déontologie § 4 : la garder en maquette, à adapter quand le formulaire enverra réellement ou à trancher par le porteur.
- **F3-8 · « désigne régulièrement le cabinet »** (`src/data/site.ts:106`, repris à l'accueil). Le mot vient du site du cabinet (« Nous assumons également régulièrement la mission de liquidateurs judiciaires »), mais c'est une indication de fréquence. Par prudence : « désigne le cabinet comme liquidateur judiciaire ».

## Ce qui est bien

1. Attributions de matières strictement limitées aux listes de l'annuaire.
2. Honoraires complets : trois modes, couverture, frais, sans montant isolé ni promesse.
3. Socle propre de 320 à 1440 px : ni débordement, ni violation axe, ni lien mort.
