# Révision 1 (REVUE-1.md)

| id | décision | ce qui a été changé (fichier) | preuve de vérification |
|---|---|---|---|
| F1-1 | corrigé | « Pour toute question sur vos données : privacy@thales.be », en `mailto:` (`pages/mentions.astro`, `data/site.ts`) ; adresse et source notées dans `data/avocats/davreux-avocats/donnees.json` (`mentions.rgpd`, fichier non commité) | page thales.be/politique-vie-privee relevée le 24/12 (HTTP 200, adresse décodée) ; grep `dist/` |
| F2-1 | corrigé | portée dans les deux titres, phrase de note supprimée, lien « En savoir plus sur thales.be », chapô des autres domaines (`data/site.ts`, `matieres/[id].astro`, `matieres/index.astro`) | grep `dist/` : 0 « Présentation commune » ni « présente aussi » |
| F2-2 | corrigé | liste « Autres matières » complète (`matieres/[id].astro`) | capture `matieres/immobilier` 1440 |
| F2-3 | corrigé | « à notre bureau, Rue du Lombard 67, 5000 Namur » (`rendez-vous.astro`) | capture rendez-vous 1440 |
| F2-4 | corrigé | `.wrap.prose` sur la gouttière, h2 de section unique (`styles/base.css`) | x = 96 sur immobilier, sociétés, matières, mentions ; h2.section__title 48 px (mentions : intertitres de prose inchangés) |
| F2-5 | corrigé | 500 px de haut au plus : roue horizontale, en-tête non collant ; 801-999 px : une rangée, sans le bouton « Écrire » (`base.css`, `Roue.astro`) | 844x390 : en-tête 65 px, matière choisie de 256 à 304 px ; 801, 900, 999x700 : 65 px ; 0 débordement ; téléphone visible |
| F2-6 | corrigé | mouvement réduit au bureau : hauteur libre, carte collante, boutons Précédente / Suivante retirés (`base.css`, `Roue.astro`) | 1440x900 : 1130/1130 px, `overflow: visible`, carte à 96 px après la touche Fin |
| F2-7 | corrigé | classe `.link.seul` (44 px) sur les liens isolés | 8 pages à 390 et 320 px : 0 lien `.seul` sous 44 px, 0 débordement |
| F3-1 à F3-6 | non traités | hors révision ciblée (F0 à F2) ; F3-1 vaut aussi pour l'écran bas | |

Contrôle métier après build : aucune ALERTE ; grep § 9 : « Expertise immobilière » seulement (matière). Console : 0 erreur.
Image OG inchangée (aucun texte du premier écran modifié).
Reste, antérieur à la révision : à 667x375, la barre Appeler / Écrire recouvre le bas de l'écran (en-tête sur deux rangées, non collant désormais).
