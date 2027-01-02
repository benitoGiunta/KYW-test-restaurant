# RAPPORT · Le Méchoui (raw-skills)

## Livré
5 pages (accueil, carte, avis, infos et accès, 404), sortie `dist/le-mechoui/raw-skills/`. Build OK, `verifier-livraison.mjs` OK.

## QA
- Agent captures (avant corrections) : 0 erreur console, 0 requête en échec, CLS 0, audit 0 FAIL et 3 WARN.
- WARN traités : tirets des horaires sur infos. robots.txt et sitemap à la racine : hors du site (niveau dépôt).
- La violation de contraste relevée sur la « 404 » porte sur la 404 racine de `dist/`, pas sur celle du site.
- Corrections de phase 3 et tableau R1-R22 : CONTROLE.md. L'audit complet n'a pas été relancé après corrections (captures ciblées et mesures seulement).

## Non fait
DESIGN.md lint/export, Refero, web-typography, Modern Web Guidance, détecteur Impeccable ; Firefox et Safari non testés.

## Éléments illustratifs ou manquants (formule client)
- La photo des grillades est une image d'illustration : des photos de vos plats et de la salle la remplaceront.
- Téléphone affiché : 0494 48 83 89. Merci de confirmer que c'est le bon numéro.
- Horaires : merci de les confirmer ; le site invite à appeler en cas de doute.
- Histoire de la maison et équipe : à nous raconter si vous souhaitez une page dédiée.
- Réservation de table : aucune proposée ; l'action du site est la commande en ligne.
