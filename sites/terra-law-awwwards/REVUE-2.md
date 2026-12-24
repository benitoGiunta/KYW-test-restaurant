# Revue awwwards · Terra Law · passe 2

Verdict : A_CORRIGER (F0 : 0 · F1 : 1 · F2 : 0 · F3 : 7)

Lecture en une ligne de l'idée du site : un trait orange de géomètre et sa borne séparent les repères (adresse, lignes directes, avocats) du contenu, et les blocs viennent s'aligner contre lui.

Scores /10 :
- Design : 7. Système tenu (Archivo large, trait continu, fond clair) sur les six pages ; grandes marges vides en bas des bandes au bureau.
- Usabilité : 7,5. Tab atteint tout, ancres sous l'en-tête réglées ; Maj+Tab au bureau perd encore le focus sous l'en-tête (F1-1).
- Créativité : 6,5. Signature cohérente (trait, borne, rideau, 404) ; pages intérieures en listes sobres.
- Contenu : 8. Mots du cabinet, rien d'illustratif, les deux libellés non prouvés sont retirés.
- Technique : 8. axe 0 violation et 0 erreur sur 6 pages à 1440 et 390, 0 lien interne mort, 0 débordement de 320 à 1920, contrôle métier sans ALERTE.

## Corrections de REVISION-1 vérifiées

| id passe 1 | état | preuve (24/12/2026) |
|---|---|---|
| F0-1 clavier | tenu | Tab sans molette, 6 pages, 1440 et 390 : tous les éléments atteints, 0 élément focalisé à opacité < 0,9 |
| F0-2 Baudoin « communal » | tenu | bloc source : Marchés publics, Droit immobilier, Construction, Urbanisme ; « Droit administratif et communal, 4 avocats » |
| F0-3 Gattucci | tenu | « préférentielles » seulement sur la fiche Conroux (annuaire) |
| F1-1 ancres | tenu | titre à 88 px ou plus, en-tête 69 px : 4 URL directes, 5 clics inter-pages, sommaire |
| F1-2 script bloqué | tenu | bundles bloqués, 390 px : accueil 37/37 et cabinet 89/89 visibles ; rendez-vous : seul le bouton désactivé reste atténué |
| F1-3 dénomination | tenu | « Gautier Beaujean, SRL » ; Mentions contre § 7 par script : 0 manque |
| F2-1 insécables | tenu | 0 espace ordinaire avant `: ; ? ! »` dans les 6 pages (texte et méta) |
| F2-2 autres matières | tenu | entrée à l'index et au sommaire, clic jusqu'à la section (titre à 160 px) |
| F3-6 | tenu | couvert par F1-1 |

## Findings

### F1

**F1-1 · accessibilité · En remontant au clavier (Maj+Tab) au bureau, le focus disparaît entièrement sous l'en-tête collant.**
- Fichier : `src/styles/site.css:29` (en-tête collant) et `:66` (`scroll-margin-top` limité à `.fiche` et `.bande[id]`).
- Preuve : 1440x900, Maj+Tab depuis le pied. Éléments focalisés entre y = 0 et 61 sous un en-tête de 69 px : accueil 3, Matières 10, Mentions 2, Rendez-vous 1 (le `select` « Destinataire »). Cabinet à 1024 : 0. À 390 : aucun arrêt masqué. WCAG 2.2 AA 2.4.11.
- Correction attendue : `main :is(a, button, input, select, textarea), .talon a { scroll-margin-top: 5.5rem; }` (essayé par injection de style : 0 arrêt masqué sur les 4 pages, 144 arrêts). Contrôle : Maj+Tab depuis le pied sur chaque page.

### F3 (non bloquants ; les cinq premiers étaient déjà signalés ou dérivés de la passe 1, non traités)

- F3-1 : 404 à 390 px, le « H » de « Hors alignement » chevauche le trait (texte à x = 10, trait à x = 12) : `src/pages/404.astro:9`, supprimer le `translate` au téléphone.
- F3-2 : « Langue : français. » répété sur les 8 fiches (`cabinet.astro:30`).
- F3-3 : Mentions, « Terra Law, SRL » et son numéro figurent deux fois (`mentions.astro:13-14`).
- F3-4 : à 961-1024 px, l'adresse du premier écran colle à « Me Julien Bouillard » (écart 0 px) et se coupe « 5000 / Namur ».
- F3-5 : rendez-vous, « elle est gratuite ou partiellement gratuite » : antécédent flou.
- F3-6 : à 320x568, l'adresse est au premier écran mais le premier numéro dépasse le bas (bas du lien à 614 px) ; conforme à 360x640, 390x844 et de 901 à 1366.
- F3-7 : mention du pied KYW et « Réalisé par » à 12 px (paquet `packages/kyw-footer`, commun à tous les sites : hors périmètre du site).

## Contrôles métier (jugements)

- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE. « §9 … Expertise » est une situation listée par le cabinet (droit de la construction) : conforme, seule occurrence du grep § 9.
- Couples avocat ↔ matière par script sur les 8 fiches : hors bloc « Spécialités de » seulement Droit locatif (J. Bouillard, « contentieux locatif »), Droit administratif et Droit des biens (S. Baudoin, bio) et les 4 matières de L. Anciaux (bio) : tous prouvés par le texte de la fiche.
- 59 matières et situations comparées à `fr_matieres.txt` : écarts de typographie seulement (« État », « Évaluation », deux-points au lieu du tiret, majuscules).
- Titres d'actualités retrouvés dans les textes source. Aucun montant, pas de page Honoraires ; paragraphe général conforme au § 5.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et URL inchangée ; « Zoé & fils » encodé dans le `mailto:` après navigation cliente.
- `noindex`, mention maquette, logo KYW chargé, un seul `h1`, `lang="fr"`, titre et description sur les 6 pages ; JSON-LD `LegalService` avec adresse, sans donnée ajoutée.
- Mouvement : repos arrêté (aucune animation à 9 s et 10,5 s) ; mouvement réduit : 0 élément atténué.

## Faux positifs écartés

- Lien OpenStreetMap signalé « ancre morte » par le script : lien externe avec `#map=`.
- « aide juridique » à 19-20 px de haut : lien dans une phrase (exception WCAG 2.5.8).
- `skipLinkFirst: false` du rapport QA : le premier arrêt est bien « Aller au contenu ».

## Ce qui est bien (à ne pas casser)

1. État initial en `opacity` seule avec alignement au `focusin`, et filet de 5 s si le script manque.
2. Lignes directes et adresse en tête à partir de 360 px, `tel:` partout.
3. Contenu strictement tiré du cabinet et formulaire honnête.
