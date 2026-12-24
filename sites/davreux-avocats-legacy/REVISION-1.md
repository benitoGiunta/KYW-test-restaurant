# Révision 1 · davreux-avocats · legacy (avocat v2)

Revue traitée : REVUE-1.md (F0 0 · F1 2 · F2 7). Résultat : 9 corrigés, 0 refusé, 0 impossible. F3 non traités (hors périmètre).

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 index de Namur incomplet | corrigé | 5 matières ajoutées avec le seul avocat nommé par sa fiche (`src/data/contenu.json`, `namur`) | 26 entrées dans `.index`, accueil et /matieres/ |
| F1-2 « Questions traitées » sans marqueur | corrigé | case +/− sur `summary` (`src/styles/page.css`) | contenu `+` fermé, `−` ouvert ; hauteur 44 px ; capture 390 |
| F2-1 portrait Leprince agrandi | corrigé | `max-width: 200px` (`Gens.astro`, `avocat/[slug].astro`, `avocats-namur.astro`) | 200 px au plus aux 5 largeurs |
| F2-2 accroche limitée aux langues | corrigé | phrase de `presentation` avant les langues (`pages/index.astro`) | boutons dans le premier écran à 320x640 (553 px) et 1024x700 (602 px) |
| F2-3 salle associée à Namur | corrigé | luminaires au héros, salle sur /vision/, `public/og.jpg` typographique | captures accueil 1440 et og.jpg |
| F2-4 h1 coupé à 320 | corrigé | `font-size: 11vw` sous 24rem (`pages/vision.astro`) | « pluridisciplinaire » sur 1 ligne à 320, 360, 390, 1024, 1440 |
| F2-5 mise en garde loin du bouton | corrigé | déplacée sous les deux boutons (`pages/contact.astro`, `.garde`) | écart 16 px, 1 occurrence |
| F2-6 portée de « Expropriation » | corrigé | entrée distincte « (sites à réaménager et sites contaminés) » pour Me Leprince ; Me Baum seul sous « Expropriation » | `contenu.json` |
| F2-7 pas de JSON-LD | corrigé | `LegalService` : nom, URL, adresse, téléphone, e-mail (`layouts/Base.astro`) | présent dans `dist/` |

Contrôles : build vert ; contrôle métier sans ALERTE (seul le faux positif « Expertise immobilière ») ; aux 5 largeurs, 0 débordement dans `main` sur accueil, vision, contact, matières ; 0 erreur JS, 0 réponse >= 400 ; sloplint 0 FAIL, 1 WARN (28a, déjà relevé en revue) sur accueil, vision, contact, matières.
