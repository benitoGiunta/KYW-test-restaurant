# Révision legacy · Terra Law · passe 1

3 corrigés (1 F0, 1 F1, 1 F2), 0 refusé, 0 impossible. Les F3 (R4 à R7) sont hors de la liste F0-F2 de cette passe : non traités.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 · F0 | corrigé | Fiche Baudoin « Droit administratif », lien vers la même section (`src/data/donnees.json`, `src/data/site.ts` `partiel`, `src/pages/avocats/[slug].astro`) ; page Matières « Sophie Baudoin (droit administratif) » (`src/pages/matieres.astro`) | rendu lu au navigateur ; « communal » ne reste sur la fiche que dans l'ancre du lien |
| R2 · F1 | corrigé | « À l'adresse du cabinet. » (`src/pages/contact.astro`) ; bouton « Adresse du cabinet » (`[slug].astro`) | texte lu sur `/contact/` et sa fiche ; 0 « formulaire ci-dessous » |
| R3 · F2 | corrigé | Mobile publié sous chaque associé sur l'accueil (`src/components/Portraits.astro`, option `mobiles` ; `src/pages/index.astro` ; `src/styles/page.css`) | 320, 360, 390, 1024, 1440 px : 3 liens `tel:` de 44 px de haut, dans leur colonne, débordement 0 ; captures à 390 et 1440 |

Build passé, contrôle métier sans ALERTE. Premier écran inchangé : image OG conservée.

Hypothèse : la copie `data/avocats/terra-law/donnees.json` garde le libellé composé (hors périmètre) ; à reporter pour les autres variantes.
