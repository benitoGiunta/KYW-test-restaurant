# avocats-d04 « Prenons le temps »

## Pour qui
- Cabinet qui a une accroche à lui, courte et jouable, et qui publie des réponses aux questions de ses clients. Gamme G1.
- Segments : entreprise et PME, patrimoine immobilier ; urbanisme et secteur public : structure prête, non démontrée (absent chez le client de référence).
- Ambiance : posée, affirmée, lettrée.
- Parcours principal V2 (exposer son dossier par écrit) ; secondaires V1 (rendez-vous) et V3 (appel). « Exposer votre dossier » et « Appeler » sur toutes les pages.

## Pages (19)
Accueil, entreprises, particuliers, 9 matières, mémos, avocats, honoraires, exposer, contact, mentions, 404.

## Sections
Phrase empilée (interligne qui s'ouvre au défilement), questions d'entreprise avec photo, entreprises et particuliers, mémos, honoraires et barème, équipe, cabinet.

## Composants
`Empile` (signature, sur toutes les pages), `Questions`, `Matieres`, `Registre`, `Tarifs`, `Methode`, `Equipe`, `Photo`, `Header`, `Footer`. Mouvement : `src/motion/empile.ts`. Contenu dans `src/data/site.ts`.

## Limites
- La signature demande une accroche de trois mots forts au plus, le plus long court (taille plafonnée par sa longueur).
- Scrub de l'accueil à partir de 1024 x 600 ; en dessous et en mouvement réduit, interligne ouvert et statique.
- Monochrome garance : photos virées par `scripts/prep-photos.mjs`, à relancer pour un autre client.
- Formulaire en `mailto:` (pas de serveur).

## Données exigées
Accroche, phrases du cabinet, matières par public, questions publiées et réponses, équipe (nom, rôle, portrait, parcours), honoraires (taux, barème, frais), adresse, téléphone, e-mail, horaires, barreau.
