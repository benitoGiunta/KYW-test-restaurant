# ETAT (phase 1, construction-1, avocat-v1, 24/12/2026)

## Fait
Concept « D'une rive à l'autre » (DESIGN.md), engine copié d'avocat-buy-awwwards, 3 polices, `src/data/site.ts`, pages `/`, `/matieres/`, `/cabinet/`, `/rendez-vous/`, `/honoraires/`, `/mentions/`, 404, favicon, og.jpg, build OK vers `dist/rive-avocats/awwwards/`.

## Reste
- Phase 2 : `src/motion/setup.ts` vide ; dérive de l'eau (`[data-eau]`), traversée, arches, hovers, transitions.
- Non fait ici (pas de navigateur en phase 1) : mesure h1, CTA, média à 1440x900, 1280x720, 1024x768, 390x844 et `left` des titres ; contrôle des ancres sous ClientRouter ; regard sur og.jpg.
- Phase 3 : QA, audit, sloplint, jury, RAPPORT.md.

## Décisions et hypothèses
- Site du cabinet (pas de page personnelle Dognies). Fiches détaillées : Richir et Velle seulement.
- Équipe : l'accueil et la page Richir divergent ; toutes les personnes citées sont listées. À confirmer avec le cabinet.
- Barreau non prouvé : « avocate » seul, aucun Ordre de barreau local cité.
- Portrait Gribomont : celui de sa page personnelle (l'accueil en montre un autre). À confirmer.
- Téléphone BCE de Me Dognies non affiché (non publié par le cabinet). Numéro de TVA et assureur non publiés : absents.
- Aucun formulaire (deux avocates, deux adresses) : liens `tel:` et `mailto:` avec mise en garde.
- « expertise » et « spécialités » du site actuel non reprises. Presse non reprise.
- Vue de Namur : auteur inconnu, reprise du site du cabinet, créditée « Photos : Rive Avocats ». Pas présentée comme le quartier du cabinet.
