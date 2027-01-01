# Rapport : incorrect / raw-skills

## QA (phase 3)
Audit initial : 0 FAIL, 3 WARN. Contrôle détaillé : `CONTROLE.md`.

Corrigé :
- bouton « Réserver une table » recouvert par la section suivante à 1440 ;
- titre peu lisible sur la photo (voile) et adresse en doublon sous le bouton ;
- photos agrandies au-delà de leur source (hero, maison) ;
- h1 infos et maison trop bas (R18) ;
- Я invisible sur fond ambre, puces invisibles sur les plaques ;
- flèche étirée sur « Ouvrir le plan », frise avec numéros parasites ;
- légende de méthode sous le plan.

Restes assumés :
- illustration de la 404 affichée à 200 px pour une source de 213 px ;
- lien du pied KYW à un seul effet de survol (paquet partagé) ;
- la 404 signalée par l'audit (contraste) est la page racine `dist/404.html`, pas la 404 du site ;
- robots.txt et sitemap à la racine : hors périmètre du site (`sitemap-index.xml` est bien dans `dist/incorrect/raw-skills/`).

## Éléments manquants (dits en formule client)
Aucun emplacement factice ni placeholder visible.
- Service du midi : « Pour un midi, les tables disponibles sont sur la réservation en ligne. »
- Horaires affichés : la seule partie concordante des sources (mardi au samedi soir, 18 h à 21 h). À confirmer avec le restaurant avant mise en ligne réelle.
