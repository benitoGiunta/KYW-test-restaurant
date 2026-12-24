# Revue portfolio · CITALEX · passe 2

**Verdict : BLOQUANT** (1 F0, 0 F1, 0 F2, 5 F3)

Lecture en une ligne de l'idée du site : un dossier découpé en paragraphes §, annoté au stylo bleu, qui s'ouvre sur les honoraires publiés.

Base : REVISION-1.md, QA-revue2.md, build refait (21 pages, OK). Mesures ciblées : 21 pages à 1440, 768, 390, 360 et 320 px (axe, console, requêtes, débordement, cibles, corps de texte, balises), liens et ancres, captures défilées à la molette (accueil bureau, mobile et sans JavaScript, droit civil, honoraires, fiche Ledoux, rendez-vous, 404, faillites en mouvement réduit), formulaire, transition.

Contrôles passés : 0 erreur console, 0 requête en échec, 0 lien ou ancre interne morte (52 liens), 0 débordement, 0 violation axe (le contraste du pied KYW signalé par le QA sur sa 404 n'est pas reproduit sur `/404.html`), un `h1` par page, mention, logo et `noindex` partout, aucune requête autre que GET au formulaire. Grep du § 9 : seuls des emplois légitimes (« sans toutefois pouvoir garantir », « Garanties (biennale, décennale) », « Expertise et évaluation de dommages », « 10 % de la dactylographie »).

## Scores /10

- **Design : 6.** Typographie et geste du stylo tenus, 2 gestes au plus par page ; à 1440 px le tiers droit reste vide et la photo des avocates petite.
- **Usabilité : 8.** Corps à 17 px, aucune cible sous 44 px dans le contenu à 390, 360 et 320 px, repère § avant le titre sur mobile, fiche d'appel qui fonctionne.
- **Créativité : 7.** Parti pris identifiable (dossier annoté, transition « feuille suivante » mesurée à 0,6 s), sans cliché du métier.
- **Contenu : 5.** Français et tarif corrigés, mais des matières préférentielles sont attribuées aux avocates sans source.
- **Technique : 9.** 0 violation axe, 0 débordement, CLS 0,022 au plus (QA), LCP mobile 908 ms au plus (QA).

## Vérification de REVISION-1.md

| id | état | preuve |
|---|---|---|
| F0-1 | confirmé | 7 pages matière : trois modes, couverture, tableau des frais, pas de cercle ; accueil « par heure de travail presté, hors frais » souligné ; les 4 pages de mandat n'ont plus de bloc de coût |
| F1-1 | confirmé | `/rendez-vous/` et accueil § 5 sans la phrase orpheline |
| F1-2 | confirmé | 390 px : repère avant le `h1` (fiche Ledoux, rendez-vous, 404, faillites) |
| F1-3 | confirmé | seuls textes longs sous 17 px : pied KYW (12 px, paquet commun) et une légende (12,5 px) |
| F1-4 | confirmé | « Avenue Baron Louis Huart 29 » sur `/avocats/` |
| F2-1, F2-2, F2-3 | confirmés | texte du `dist/` ; mise en garde présente ; « Demande de rendez-vous » absent |
| F2-4 | partiel | onglets retirés ; numérotation encore irrégulière (F3-1 ci-dessous) |
| F2-5 | confirmé | 2 annotations par page sur les captures |
| F2-6 | **régression** | le nouvel intitulé rend le fait faux (F0-1 ci-dessous) |
| F2-7 | confirmé | PDF avocats.be en HTTP 200 |
| F2-8 | confirmé | 0 cible sous 44 px hors pied KYW |
| F2-9 | confirmé | 582 ms du clic à la page découverte |
| F2-10 | confirmé | descriptions distinctes (sauf accueil et 404) |

## Findings

### F0 (bloquant)

- **F0-1 · deontologie · matières préférentielles attribuées sans source** (`src/data/site.ts:55` droit civil, `:80` immobilier et bail ; `src/pages/matieres/[id].astro`, bloc « Matière préférentielle de » ; `src/pages/avocats/[id].astro`, liens sous « Matières préférentielles »).
  - Preuve : `/matieres/droit-civil/` affiche « Matière préférentielle de » Maître Dancot et Maître Ledoux, alors que les listes imprimées juste en dessous ne contiennent « Droit civil » ni pour l'une ni pour l'autre. `/matieres/droit-immobilier-bail/` l'attribue à Maître Ledoux, dont la liste dit « Droit des biens » et « Baux à loyer et baux commerciaux », pas « Droit immobilier ». Sur les fiches, les liens « Droit civil » (les deux) et « Droit immobilier et du bail » (Ledoux) suivent la liste sous le titre « Matières préférentielles ». `donnees.json` a `matieres[].avocats = []` partout et `dossier.md` ne donne que les listes de l'annuaire. « Activité préférentielle » est une déclaration à l'Ordre : on ne l'étend pas (déontologie § 1 et § 3).
  - Correction attendue : `avocats: []` pour `droit-civil` ; pour l'immobilier et le bail, ne rien attribuer, ou un intitulé limité au fait (« Baux à loyer et baux commerciaux : matière préférentielle de Maître Ledoux »). Sur les fiches, ne garder que la liste de l'annuaire, ou placer les liens sous un titre distinct qui ne dit rien de la personne (« Les matières du cabinet »). Vérifier de même « Droit commercial, des sociétés et contrats » pour Maître Ledoux (seule entrée proche : « Sociétés et personnes morales »).

### F3 (finition)

- **F3-1 · numérotation §.** L'accueil va § 3, § 1, § 2, § 3.1, § 4 ; les pages matière passent de § 1 à § 3 ; « § 1 » désigne « Qui tient le dossier » à l'accueil et « Situation » sur une matière. La note « détaillés au § 3 » vise sur l'accueil le § 3.1.
- **F3-2 · redites sur `/honoraires/`** (F3-2 de la passe 1, non traité) : « 150 € de l'heure, hors frais » puis « Tarif horaire. 150 € par heure de travail presté » ; la note marginale renvoie « au § 3 », la page elle-même.
- **F3-3 · premier écran bureau** (F3-1 de la passe 1, non traité) : ni les avocates ni les matières, tiers droit presque vide.
- **F3-4 · prise de rendez-vous** (`src/components/Rdv.astro`) : « Le rendez-vous se prend au téléphone » ; `donnees.json` `rendez_vous.modes` cite aussi le formulaire en ligne. Écrire « Appelez le cabinet pour prendre rendez-vous, au … ».
- **F3-5 · téléphone hors du premier écran mobile des pages intérieures** (390 px : faillites, fiche Ledoux) : l'en-tête n'offre que « Sommaire » et « Prendre rendez-vous ». L'accueil, lui, l'affiche.

## Ce qui est bien

1. Honoraires désormais complets partout : modes, couverture, frais, sans montant isolé.
2. Socle propre de 320 à 1440 px : ni débordement, ni violation axe, ni lien mort ; cibles et corps de texte corrigés.
3. Fiche d'appel honnête : mise en garde, erreurs « à compléter », récapitulatif, aucun envoi.
