# Révision legacy · Avocats Evrard · passe 1

9 findings F0 à F2 corrigés, 0 refusé, 0 impossible. F3 (R10 à R13) hors périmètre de la révision ciblée.
Vérification : build `pnpm build:site`, grep sur `dist/evrard-avocat/legacy/`, Playwright 390 et 360 px sur les 7 pages (0 erreur console, 0 requête en échec ou externe, 0 débordement, 0 ponctuation en début de ligne), sloplint sur `src` : 0 FAIL.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | condition « véhicule automoteur impliqué » (`data/site.ts`) | dist : nouvelle phrase 1, « indemnisation automatique » 0 |
| R2 | corrigé | recours limité à l'ivresse ou état analogue (`data/site.ts`) | dist : 1 / « dont vous êtes responsable » 0 |
| R3 | corrigé | « Les sanctions dépendent des circonstances… » (`data/site.ts`) | ancienne phrase 0 |
| R4 | corrigé | lien vers le PDF du code AVOCATS.BE (`mentions.astro`) | HTTP 200, application/pdf ; ancien lien 0 |
| R5 | corrigé | phrase du délit de fuite reformulée (`data/site.ts`) | ancienne phrase 0 |
| R6 | corrigé | U+00A0 avant « : » et « ? » (Contact, Mentions, Infractions, descriptions) | aucune ponctuation orpheline à 390 et 360 |
| R7 | corrigé | JSON-LD `LegalService` (2 adresses, téléphone, e-mail, horaires), balises `og:*` (`Base.astro`), `public/og.jpg` typographique | 7/7 pages, JSON valide |
| R8 | corrigé | Overpass et PT Sans auto-hébergées (`public/fonts/`, preload, `font-display: optional`), phrase Google Fonts retirée | 3 polices chargées, « googleapis » 0 |
| R9 | corrigé | lignes courtes propres à l'accueil (`ligne` dans `site.ts`), chapeau reformulé ; phrase d'examen sur Accueil et Contact seulement | « Nous examinons votre dossier » : 2 occurrences |
