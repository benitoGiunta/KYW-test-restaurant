# Révision portfolio · Boplaw Avocats · passe 1 (revue REVUE-1.md, F0 à F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | « Responsable du traitement » = le cabinet (SNC), adresse, contact (`mentions.astro`) | grep dist : plus de « Responsables du traitement » ; contrôle métier |
| F1-1 | corrigé | première option vide « Choisir une matière », non reprise dans l'e-mail (`rendez-vous.astro`) | sans `?matiere=` valeur vide ; `?matiere=droit-de-bail` présélectionne (390, 1440) |
| F2-1 | corrigé | tous les avocats d'un panneau nommés ; CSS des vignettes empilées retirée (`index.astro`, `pages.css`) | aucun panneau débordant à 320, 360, 390, 1024, 1280, 1440 ; capture panneau 02 |
| F2-2 | corrigé | lien « Les dix matières » vers `/matieres/` à côté de « 01 / 10 » (`index.astro`, `pages.css`) | 44 px de haut, visible au premier écran ; téléphone au premier écran aux 6 tailles |
| F2-3 | corrigé | description avec responsabilité, assurances et circulation routière (`site.ts`) | build |
| F2-4 | corrigé | h1 « Page introuvable », bouton « Revenir à l'accueil » (`404.astro`) | lu à 390 et 1440 |
| F2-5 | corrigé | pas de paragraphe quand le texte est absent ou égal au chapô (`matieres/[id].astro`) ; la liste reste | build |
| F2-6 | corrigé | e-mail, téléphone (Mentions) et « Conditions sur AVOCATS.BE » (Honoraires) seuls sur leur ligne | cibles de 44 px et plus à 390 et 1440 |

`public/og.jpg` régénérée (le premier écran a changé). Contrôle métier relancé après build.

A_verifier (pour la session mère, `data/avocats/boplaw/` non modifié) : le site source désigne les quatre associés comme « personnes responsables » du traitement ; la maquette écrit « responsable du traitement = le cabinet » (déontologie § 7).

F3 non traités (hors périmètre de la révision ciblée).
