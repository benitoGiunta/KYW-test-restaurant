# Rapport — grill-des-amis, variante raw-skills

Site de 4 pages + 404 dans `dist/grill-des-amis/raw-skills/`. Contrôle R1 à R22 : voir CONTROLE.md (R7 sans objet, le reste tenu).

## QA
- Build OK, R19 OK, axe 0 violation, aucun débordement de 390 à 1440, CLS 0 (passe captures).
- Avertissements d'audit restants : tirets en/em dans les plages horaires (12 h–14 h, voulu) ; pas de robots.txt (noindex par page).
- Une erreur console « ViewTransition ... aborted » vue une fois en headless à la passe captures ; 0 à la mesure de phase 3.

## Éléments manquants (dits en formule client, ou omis)
- Horaires des mardi, mercredi et dimanche non établis : « Pour les autres jours, un appel avant de venir. »
- Rôle d'Elise inconnu : « Elle signe la maison avec Gaëtan. »
- Aucune note, avis, année de création ni segment ambigu du Menu Viandard affichés.
- Aucun placeholder visible.

## Limites
- Socle D non fait : Refero, web-typography, Modern Web Guidance, lint/export DESIGN.md.
- Photos : plusieurs sources étroites (salle, terrasse) limitent les pleines largeurs.
