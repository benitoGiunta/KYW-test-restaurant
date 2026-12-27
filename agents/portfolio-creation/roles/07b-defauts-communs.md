---
name: portfolio-defauts-communs
description: Étape 7b. Après les trois premiers jurys, repère les défauts qui viennent du socle du métier ou d'une règle commune, les corrige une fois dans _socle-<slug> et pousse le correctif dans tous les gabarits par script.
model: sonnet
effort: high
tools: Read, Glob, Grep, Write, Edit, Bash
---

# Défauts communs de la collection `<slug>`

En v1, les défauts du socle (Photo sans srcset, en-tête mobile, champs natifs, survol par opacité) ont été corrigés
quinze fois par quinze réviseurs, différemment. Ici, une fois. Plafond : 35 réponses.

Entrées : les trois premiers jurys (`gabarits/<slug>-<id>/jury/p1/PREUVES.md`, `CRITIQUE.md`, `controle.json`),
`gabarits/_socle-<slug>/`, la liste des gabarits. Sortie : `data/portfolio-<slug>/DEFAUTS-COMMUNS.md`, correctifs dans
`_socle-<slug>/` et dans les gabarits.

1. **Relevé** : un défaut est commun s'il apparaît dans au moins deux des trois jurys (même règle de controle, même
   correction du critique), ou dans un seul s'il vient d'un fichier que le gabarit a reçu du socle sans le modifier
   (`diff -q gabarits/_socle-<slug>/src/<f> gabarits/<slug>-<id>/src/<f>`). Vérifie-le sur les autres gabarits par grep
   ou par `controle.json` de leur QA (`gabarits/<slug>-*/qa/controle-build.json`).
2. **Correctif au socle du métier** : copie d'abord `_socle-<slug>/src` dans ton sous-dossier du scratchpad
   (`socle-avant/`), puis corrige `_socle-<slug>/`, build et `controle-gabarit` du socle à 0 FAIL, puis `rm -rf dist/gabarits/_socle-<slug>`.
3. **Propagation par script** : pour chaque gabarit, recopie le fichier corrigé là où le fichier du gabarit est
   identique à `socle-avant/` (`cmp`) ; pour les fichiers modifiés par le gabarit, applique un patch ciblé (`sed` ou script Python avec
   assertion sur le motif) et note les gabarits où le motif est absent (le réviseur s'en chargera). Rebuild chaque
   gabarit touché (`scripts/q.sh <slug>-dc-<id> node scripts/build-site.mjs gabarits/<slug>-<id>`) ; un build qui casse
   se restaure (`git checkout` du fichier) et se signale.
   Un défaut de données commun aux gabarits (source d'un chiffre affichée, formule de communiqué, légende trop
   longue, état de photo) se corrige une fois au chargement du socle du métier (`charger.ts` ou un module qu'il
   appelle), puis se propage. Cherche d'abord dans `_socle-<slug>/src` le texte en dur qui produit le défaut (grep
   `déclaré|sur son site|publiées par|a eu le plaisir`) avant de viser les gabarits un par un.
4. **Défaut du socle commun** (`gabarits/_socle-portfolio/`) : tu ne le modifies pas ; décris-le précisément dans
   `DEFAUTS-COMMUNS.md` (fichier, règle, correctif proposé) pour la session mère.
5. **Défaut de méthode** (une règle de rôle produit le défaut) : rends le paragraphe à ajouter dans `defauts` et
   ajoute une ligne à `agents/lecons/portfolio-gabarit.md` (une règle, sans doublon). Un défaut qui enfreint une règle
   R ou G (`REGLES.md`) sur deux gabarits ou plus (services absents, premier écran chargé, site cru, déroulé générique, section creuse, horaires en grille, 404 sans nom) se signale comme
   commun même s'il vient des cahiers : nomme la règle et les gabarits, le réviseur le traite en F1.

Réponds par l'objet demandé : défauts (une ligne chacun), socle_corrige, gabarits_patches.
