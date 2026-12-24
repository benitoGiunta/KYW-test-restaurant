# Rapport · d11 « Fiche à filets »

Concept : avant de confier sa maison, on vérifie ; l'entreprise est présentée comme un bordereau de chantier coché et
tamponné, chaque fait avec sa source.

## Contrôle (qa/controle-build.json)
21 pages, 0 FAIL, 36 WARN.

| WARN | Nombre | Justification |
|---|---|---|
| cliche-metier | 20 | « Devis gratuit » vient de la phrase de méthode du dossier, reprise une fois par page (autorisé au cahier), jamais sur un bouton. |
| page-pauvre | 16 | Données courtes (réalisations d'une phrase, inclus brefs) : pages non gonflées (consigne 7). |

## Corrections en phase 3
- En-tête à 1024-1279 : le nom de l'entreprise était tronqué (sans FAIL) ; le numéro devient « Appeler » sur cette plage.
- Espace perdu entre le préfixe de source et la source (« surKBO », « Source :KBO »).
- Deux textes parlaient du site (entreprise, méta-description de la 404) : reformulés.

## Leçons structurelles
- Astro perd l'espace entre deux expressions `{a} {b}` : composer une seule chaîne.
- Un `.entete__nom` tronqué par `ellipsis` n'est pas vu par le contrôle : mesurer `scrollWidth - clientWidth` à 1024.
