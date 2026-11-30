# Revue awwwards · Les Coulisses · passe 2
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : un restaurant vu comme un théâtre (« À l'appel du mardi au samedi », « Feuille de service », « Hors scène », pied « Rideau » en velours bordeaux), noir et crème, très grand display à empattements fins, carte en lignes typographiques.

Scores /10 :
- Design 7,5 : palette et hiérarchie tenues sur 5 pages (`1440-home`, `1440-reservation`), mais « La maison » à 1440 px reste un grand vide noir avec deux vignettes flottantes (`1440-histoire-01`).
- Usabilité 8 : 0 débordement sur 5 pages x 1440, 390, 320 ; téléphone et « Réserver » à un clic ; reste 2 cibles de 23 px de haut sur Venir à 390 et 320 px.
- Créativité 7,5 : métaphore du théâtre tenue sans slop ; les photos (351 à 400 px natifs) portent peu l'identité.
- Contenu 7,5 : la phrase « a quitté Namur » et les inventions de la passe 1 sont retirées ; reste la légende et l'origine des photos, et « depuis 2010 » non nuancé sur l'accueil.
- Technique 8 : axe-core complet = 0 violation sur 5 pages x 3 largeurs, 0 console, 0 requête en échec, 1 seul `<footer>`, LCP mobile accueil 2476 ms (QA, limite).

## Vérification des corrections annoncées (REVISION-1.md)
Dist (21:43) postérieur à src (21:03) : build à jour. Mesures propres : serveur port 4639 (arrêté), axe-core de `node_modules` après défilement, 5 pages x 1440 / 390 / 320 ; captures histoire, réservation, accueil à 1440 et 390 lues par planche (6 planches) ; texte du dist confronté.
- F1-1 « a quitté Namur » : CONFIRMÉ. `histoire` : « Le restaurant est installé Rue Emile Lessire, à Floreffe », 0 occurrence de « quitté » sur les 5 pages du dist.
- F1-2 `aria-prohibited-attr` : CONFIRMÉ. axe = 0 violation sur l'accueil à 1440, 390 et 320 après défilement et 2,5 s de repos.
- F2-1 doublon `contentinfo` : CONFIRMÉ. 1 `<footer>` par page, 0 `role=contentinfo` explicite, 0 violation axe sur les 5 pages. La violation `color-contrast` de la 404 vue par le QA (4,36:1, `.kyw-footer__note`, fondu en cours) est absente à l'axe complet (0), faux positif conservé comme en passe 1.
- F2-3 (a)(b)(c) : CONFIRMÉ (0 « service compris », « Le plus simple », « envers du décor » dans le dist). (e) : CONFIRMÉ sur « La maison » (« depuis 2010 (date à confirmer) ») mais PARTIEL ailleurs, voir F2-4. (d) e-mail : « Ouvrir mon e-mail (à confirmer) » présent, correction appliquée à la lettre.
- F2-2 photos : NON TRAITÉ (assumé par la révision). Maintenu ci-dessous.
- F3 : non traités (hors liste du lot) ; reconstatés ci-dessous.

## Findings (par gravité)

### F0 (bloquant)
Aucun. Build OK (5 pages), 0 console, 0 lien interne mort (5 pages x 3 largeurs, 0 réponse >= 400), 0 débordement, mention « Maquette KYW, certaines données sont illustratives », logo KYW et `noindex, nofollow` sur les 5 pages (conforme au prompt § 3.3).

### F1 (majeurs)
Aucun.

### F2 (mineurs)
- **F2-2 · Photos : origine et définition (inchangé).** Légende « photos : Les Coulisses » sur toutes les pages alors que le dossier dit « probablement le local de Namur antérieur au déménagement (à confirmer) » ; le texte « Sur place : une salle et une terrasse » les rattache à Floreffe. Mesure à 390 px (DPR 2) : `comptoir-mauve` natif 351 px rendu 353 (x2), `ardoise-nom` 351 pour 358, `table-fenetre` 234 pour 226 ; floues sur `390-histoire-02` / `-03`. Correction : légende « photos : site actuel des Coulisses, local à confirmer » (`creditPhotos`) ; limiter les cadres mobiles à 1,5 x la largeur native ou assumer la définition.
- **F2-4 · « depuis 2010 » non nuancé (nouveau, reste de F2-3 e).** `donnees.json` : « depuis 2010 (visuel Noël du site, à confirmer) ». Dist : accueil `Floreffe, depuis 2010` (hero) et « Un restaurant depuis 2010 » (section Maison), et la meta description (`site.ts:12` : « restaurant depuis 2010 ») sans « à confirmer », alors que `histoire` le marque. Correction : même formulation partout, ou retirer l'année du hero et de la description.

### F3 (finitions)
- **F3-1 · Ponctuation** : espace sécable avant « : » toujours présente (13 occurrences dans le dist : accueil 4, carte 2, histoire 4, réservation 2, 404 1, ex. « saison : ris », « photos : Les Coulisses », « fériés : le soir »). U+00A0 attendu.
- **F3-2 · Cibles tactiles (inchangé)** : « Ouvrir le plan » 98 x 23 px et « Facebook » 71 x 23 px à 390 et 320 px (`reservation.astro`) ; +1 px de padding vertical.
- **F3-3 · Tuile e-mail** : le trait d'union est insécable, mais « Ouvrir mon e‑mail (à / confirmer) » se coupe sur deux lignes avec la parenthèse orpheline à 1440 et 390 px (`1440-reservation-00`, `390-reservation-00`) ; mettre « (à confirmer) » en petit libellé à part ou U+00A0 entre « à » et « confirmer ».
- **F3-4 · `<h1>` « Venir » vs `<title>` « Réserver et venir »** (inchangé) ; titre « Réserver, venir » ou « Réservation ».
- **F3-5 · LCP mobile accueil 2476 ms (QA revue 2)**, élément `p` : à 24 ms de la limite 2,5 s ; non remesuré ici (une seule passe du QA) ; précharger la police du héros.
- **F3-6 · « La maison » à 1440 px** (inchangé) : colonne de texte étroite, deux vignettes de 226 et 400 px et grand vide noir (`1440-histoire-01`).
- **F3-8 · Guillemets (nouveau)** : « Tartare de bœuf « au couteau » » (accueil, aperçu de la carte) laisse le « » » seul sur une ligne à 1440 px (`1440-home-03`) ; U+00A0 à l'intérieur des « » (règle commune).
- Non revérifié : F3-7 (accents fins du display).

## Ce qui est bien (à ne pas casser)
1. La métaphore du théâtre tenue de bout en bout, palette noir / bordeaux / rouge sans motif d'IA générique.
2. L'exactitude des faits (18 plats et prix, horaires, adresse, téléphone) et la sobriété du contenu une fois les inventions retirées.
3. La solidité technique : axe 0 sur 15 contextes, 0 console, 0 débordement jusqu'à 320 px, un seul `h1` par page, `lang="fr"`, un seul `<footer>`.

## Méthode
Réutilisés : `QA-revue2.md` (chiffres LCP, CLS, clavier, survol, audit : 0 FAIL, 2 WARN robots/sitemap = faux positifs connus). Non mesuré : LCP et CLS propres, clavier, survol, liens externes. Aucune modification hors REVUE-2.md.
