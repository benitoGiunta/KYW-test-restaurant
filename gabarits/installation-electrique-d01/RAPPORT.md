# Rapport · installation-electrique-d01

**Concept** : le site commence dans le noir d'une panne, avec le numéro pour repère, et un levier de différentiel rend la lumière.

## QA (phase 3)
- 10 pages et la 404 à 1440, 1024, 390 et 360 px : aucun débordement, aucune erreur console ; axe (WCAG A/AA) sans violation à 1440 et 390 px.
- Audit : 0 FAIL, 3 WARN (prix répété sur Services ; `robots.txt` et `sitemap` cherchés à la racine du serveur).
- Mesures de l'agent « captures » avant corrections (accueil, dépannage, 404) : LCP mobile 356 à 1808 ms, CLS 0.
- Glisser tactile sur le levier, parcours au clavier et retour à l'accueil par le routeur (sans flash) vérifiés.
- Corrigé : mots gris de la phrase trop pâles (1,5:1) ; « Conformité » et « Contact » hors écran dans la navigation mobile ; deux-points en début de ligne dans des titres.

## Placeholders
- Textes composés par KYW : accroche, consigne, phrase, titre de zone, symptômes et consignes de sécurité.
- Inconnus, affichés « à confirmer » : plages d'urgence, frais de déplacement, certifications et agréments.
- Autres champs non prouvés : liste `nonProuves` de `src/data/site.ts`.

## Ce qui manque
Plages et délais d'urgence, frais de déplacement, certifications, envoi réel du formulaire, validation des consignes de sécurité par le client.

## Leçons structurelles
- Une navigation mobile en bande défilante cache des rubriques sans le signaler ; six liens tiennent en grille de trois colonnes.
- Un texte révélé au défilement part d'un gris d'au moins 3:1 (grand texte), sinon axe échoue dans l'état de départ.
