# avocats-d11 « Panneau de roulage »

## Pour qui
- Segments : cabinets à clientèle de particuliers dont le roulage, le pénal, le dommage corporel et l'assurance sont des portes d'entrée (situations urgentes : pro justitia, citation, accident, refus d'assureur).
- Gamme : indépendant ou petite association qui assume un ton direct et frontal. À éviter pour un cabinet d'affaires ou un notariat.
- Parcours : panneau (situation reconnue) puis volet ou page message (question, réponse, qui appeler) puis appel (principal) ou rendez-vous.

## Sections
Accueil en 12 lignes : panneau des 9 messages, volet, roulage, pénal, victime, indemnisation, assurances, autres matières, honoraires, cabinet, premier rendez-vous, téléphone géant. Pages : 9 `message/<slug>/`, matières, victimes, avocats, honoraires, rendez-vous, contact, mentions, 404 « Sens interdit ».

## Composants
`Panneau.astro` (signature : points, voyants, flèches, pause, glisser, volet), `Ecran.astro` (mini-panneau de chaque page), `Appel.astro`, `Header`, `Footer` (KywFooter), `Photo.astro`. Données dans `src/data/site.ts` (`messages`, `defenseurs`).

## Limites
- La signature demande des situations client courtes (trois lignes d'environ 12 caractères). Sans elles, le gabarit ne tient pas.
- Portraits au format bandeau recadrés ; une photo d'équipe portrait demande un recadrage.
- Fond sombre uniquement, pas de variante claire.

## Données exigées
Nom, adresse, téléphone, e-mail, horaires (« 08h30 à 17h30 »), matières avec résumé et situations, FAQ publiées, avocats et leurs matières, honoraires, portraits autorisés.
