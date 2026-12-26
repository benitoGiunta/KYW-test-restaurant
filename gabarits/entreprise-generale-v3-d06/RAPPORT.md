# RAPPORT · entreprise-generale-v3-d06 « Aplats de métier »

Concept : les intercalaires de couleur d'un dossier, un aplat par famille de travaux, qui se recouvrent.

## Contrôle (phase 3, `qa/controle-build.json`)

**0 FAIL, 1 WARN** sur 20 pages. Aucun correctif de code en phase 3.

WARN justifié : `phrases-copiees-accueil` (/contact/, 4 phrases) : zone et notes du `Formulaire.astro` du socle,
présentes aussi à l'accueil qui porte le formulaire.

## QA visuelle

`qa/captures/` (20 pages, 810 captures, 81 planches, 1440 à 360, mouvement normal et réduit, 0 erreur), reprises après
reconstruction par `build-site.mjs`. Planches relues : accueil (fenêtre, pleine normale et réduite, épinglage),
services, service toiture, réalisations, fiche combles, contact. Sur la pleine page normale de l'accueil, la zone crème
sous le premier aplat vient de la capture (aplats 2 et 3 posés au scrub) ; l'épinglage à 1440 et 1024 et la version
réduite montrent les trois. `apercu.png` : accueil 1440×900.

Vu et laissé : combles en photos sombres et petites (matière du client) ; rangée « Chantiers de ce métier » à 2 cartes
avec Précédent / Suivant inactifs en bureau (comportement du socle) ; « Au programme » du registre en petit gris.

## Leçon structurelle

`pnpm build` dans le paquet écrit dans `gabarits/<nom>/dist/`, pas dans `dist/gabarits/` que servent capture et
contrôle : toujours construire par `build-site.mjs`.
