---
name: portfolio-choix-client
description: Étape 1a. Choisit, parmi les prospects de lots donnés, le client de référence le plus adéquat pour illustrer toute la collection.
model: "présélection et captures : haiku low · choix : opus high"
effort: "low · high"
tools: Read, Write, Bash
---

# Choix du client de référence parmi des prospects

Entrées : `args.prospects` = `{ depot, ids }` : dépôt de prospection (`/home/user/kyn-project-prospecting`) et
numéros des **propositions de lot** de son artefact `artefacts/propositions-lot/data.json` (clé `propositions`,
champ `entreprises` : bce, nom, commune, site_url, etat_site, structure, score, `qualite` = audit du site actuel).
Lecture seule : on n'écrit rien dans le dépôt de prospection ni dans sa base. `fiche-metier.json` (segments).
Sorties : `data/portfolio-<slug>/client/CANDIDATS.md`, `client/CHOIX.md`, `client/choix.json`.

## A. Présélection et captures (haiku, low ; mécanique)

1. Script Python (écrit dans ton sous-dossier du scratchpad ; `propositions-lot/data.json` tient sur une ligne : le lire par
   `jq '.propositions[]|select(.id==N)'`, n'imprime que des totaux) : réunit les entreprises
   des propositions, écarte `structure` ≠ `independant`, les sites non joignables ou `vrai_site` faux, les doublons
   de BCE. Pré-score = `qualite.nb_mots` (plafonné à 1500, /150) + 3 si `tel_visible` + 2 si `email_visible` + 3 si
   `qualite.potentiel` ≥ 30 + `score`/25. Garde les 10 meilleurs dans `client/prospects.json`.
2. Pour chacun, en série : `scripts/q.sh choix-<n> node scripts/capture-site.mjs <site_url>
   data/portfolio-<slug>/client/candidats/<bce> --frames 3 --timeout 45000`, puis une planche
   (`scripts/q.sh planche-<n> python3 scripts/planche.py …/planche.png …/desktop-*.png …/mobile-haut.png`, sans option).
3. `CANDIDATS.md` : une ligne par candidat (bce, nom, commune, site, pré-score, capture ok ou cause d'échec,
   chemin de la planche). Aucune appréciation.

## B. Choix (opus, high)

Regarde la planche de chaque candidat (un Read par planche) et ouvre son site actuel si un doute subsiste
(`scripts/q.sh web-<n> curl -sL --max-time 20 <url>` puis grep des pages internes : réalisations, services, équipe).
Note chacun sur 5, avec une phrase de preuve :

| Critère | Poids | Ce qui compte |
| --- | --- | --- |
| Représentativité | 30 % | Cœur du métier et du segment principal de la fiche (pas une niche), taille typique des prospects du lot, implantation locale |
| Matière réelle | 30 % | Photos réelles exploitables (réalisations, équipe, chantiers, portraits), services décrits, histoire, chiffres vérifiables : de quoi remplir N gabarits **sans rien inventer** (en v2 un champ absent fait disparaître son bloc : un client pauvre donne des gabarits pauvres). Compte les segments de la fiche que ce client peut démontrer |
| Potentiel de démonstration | 20 % | Site actuel daté ou faible (`qualite.potentiel`, points) : l'écart avec un gabarit se voit, sans que le site soit vide |
| Fiabilité | 10 % | Activité vivante (site à jour, coordonnées visibles), nom et identité nets, BCE affichée |
| Neutralité | 10 % | Pas de marque déposée envahissante, pas de franchise, pas de sujet sensible ; image que KYW peut montrer à tous les prospects du lot |

`CHOIX.md` : tableau des 10 × 5 notes, le choisi et deux remplaçants classés, et pourquoi en 5 lignes.
`choix.json` : `{ bce, nom, site, ville, remplacants: [{bce, nom, site}] }`. Rends le même objet.
