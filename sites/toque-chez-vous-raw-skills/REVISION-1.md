# Révision 1 · Toque & Chez Vous · raw-skills

Build OK. Vérifications ciblées : mesures Playwright à 320, 360, 390 et 1440 px, captures, contrôle des 6 HTML de `dist/`.

| Finding | Décision | Ce qui a été changé (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | Offre des fêtes retirée de l'accueil (Toque Box à la place), de Cadeaux (étiquette, chapeau, meta) et de `data.js` ; plus de condition sur la date de build | aucune mention « des fêtes », « En ce moment », « 24, 25 » dans `dist/` ; image OG sans texte |
| F1-1 | corrigé | Lien « Contact », 4 liens répartis sans masque ; sous-navigation Menus resserrée sous 400 px (`global.css`) | débordement interne 0 px à 320, 360, 390 |
| F1-2 | corrigé | Section « Comment ça se passe », 4 étapes du dossier (`index.astro`) | « cuisine propre » présent dans `dist/` |
| F2-1 | corrigé | `typo.mjs` pose U+00A0 dans les textes du HTML construit (textes et données) | 0 espace sécable avant `? ! : ; »` ou après `«` |
| F2-2 | corrigé | Figure limitée à 1066 px, largeur de la source, sans marges noires | capture 1440 |
| F2-3 | corrigé | Chapeau formation et maisons, « Son parcours », étape 2022 retirée, devise en citation, article réduit à un lien (`chef.astro`) | capture 1440 |
| F2-4 | corrigé | Au bureau, seule la première fiche de chaque famille est ouverte (`mouvement.js`) | 3 fiches ouvertes ; page Menus 8 295 → 5 593 px |
| F2-5 | corrigé | Bloc La Salle sur Demande sur l'accueil (entreprises, 40 personnes, écran, Wi-Fi, parking) | captures |
| F2-6 | corrigé | Surtitres redondants retirés (accueil, ouvertures, chef, menus, « Pour offrir ») | captures |
| F2-7 | corrigé | Plan inventé retiré ; lien OpenStreetMap sous l'adresse (`devis.astro`) | capture 1440 |
| F2-8 | corrigé | « Contact » en en-tête et pied ; au téléphone, la première rangée défile et seule la navigation reste collée | collé à 390 : navigation 0 à 49 px, sous-navigation 47 à 106 px |

F3 non traités (hors périmètre de la révision ciblée).

Hypothèse : au téléphone, le bouton « Devis » de l'en-tête sort de l'écran au défilement ; « Contact » reste accessible.
