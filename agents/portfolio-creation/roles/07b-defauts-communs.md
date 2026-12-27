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
`gabarits/_socle-<slug>/`, la liste des gabarits, `data/portfolio-<slug>/DECISIONS.md` (une correction commune ne
défait jamais une décision du propriétaire). Sortie : `data/portfolio-<slug>/DEFAUTS-COMMUNS.md`, correctifs dans
`_socle-<slug>/` et dans les gabarits.

0. **État des copies (v5, H02)** : `scripts/q.sh <slug>-propager node scripts/propager-socle.mjs <slug> --json
   data/portfolio-<slug>/propagation-avant.json` (lecture seule) : pour chaque composant commun, les gabarits dont la
   copie est identique, ancienne (n'a pas reçu une correction du socle), divergente (modification locale non marquée)
   ou marquée `habillage local`. Une copie divergente est la première cause d'un défaut répété : lis-la avant de
   relever les défauts.
1. **Relevé** : un défaut est commun s'il apparaît dans au moins deux des trois jurys (même règle de controle, même
   correction du critique), ou dans un seul s'il vient d'un fichier que le gabarit a reçu du socle sans le modifier
   (`diff -q gabarits/_socle-<slug>/src/<f> gabarits/<slug>-<id>/src/<f>`). Vérifie-le sur les autres gabarits par grep
   ou par `controle.json` de leur QA (`gabarits/<slug>-*/qa/controle-build.json`).
2. **Correctif au socle du métier** : copie d'abord `_socle-<slug>/src` dans ton sous-dossier du scratchpad
   (`socle-avant/`), puis corrige `_socle-<slug>/`, build et `controle-gabarit` du socle à 0 FAIL, puis `rm -rf dist/gabarits/_socle-<slug>`.
3. **Propagation par script** : pour un composant commun, `scripts/q.sh <slug>-propager node scripts/propager-socle.mjs
   <slug> --appliquer --json data/portfolio-<slug>/propagation.json` recopie la version corrigée du socle dans toutes
   les copies anciennes ou divergentes non marquées (une copie divergente de plus de 40 lignes est retenue : lis-la,
   puis marque-la `// habillage local : <raison>` si l'écart est voulu, ou relance avec `--forcer`). Pour une copie
   marquée `habillage local` ou un fichier propre au gabarit, applique un patch ciblé (`sed` ou script Python avec
   assertion sur le motif) et note les gabarits où le motif est absent (le réviseur s'en chargera). Relance ensuite
   `propager-socle.mjs <slug>` en lecture : 0 copie ancienne ou divergente non marquée. Rebuild chaque
   gabarit touché (`scripts/q.sh <slug>-dc-<id> node scripts/build-site.mjs gabarits/<slug>-<id>`) ; un build qui casse
   se restaure (`git checkout` du fichier) et se signale. Puis `controle-gabarit.mjs` **strict** de chaque gabarit touché
   (0 FAIL) et, pour chaque gabarit, une **planche avant / après du premier écran** (H03) : une correction commune qui
   fait perdre la signature d'un gabarit ou défait une décision de `DECISIONS.md` y est annulée (`git checkout` du
   fichier, marque `habillage local`) et signalée. Chaque correction se prouve sur le build (mesure ou capture, H01).
   **Garde-fou anti-slop (v5.1)** : mesure Impeccable de chaque gabarit touché avant la propagation et après son
   rebuild (`DO_NOT_TRACK=1 scripts/q.sh <slug>-dc-imp-<id> node scripts/impeccable-distincts.mjs dist/gabarits/<slug>-<id>
   --json <ton sous-dossier>/imp-<id>-avant.json`, puis `-apres`) : les défauts distincts après ne dépassent pas ceux
   d'avant, sinon corrige ou déclare le faux positif (`qa/impeccable-faux-positifs.json`) et remesure une fois ; un
   élément que `ANTISLOP.md` d'un gabarit déclare retiré n'y est jamais remis par la correction commune.
   Un défaut de données commun aux gabarits (source d'un chiffre affichée, formule de communiqué, légende trop
   longue, état de photo) se corrige une fois au chargement du socle du métier (`charger.ts` ou un module qu'il
   appelle), puis se propage. Cherche d'abord dans `_socle-<slug>/src` le texte en dur qui produit le défaut (grep
   `déclaré|sur son site|publiées par|a eu le plaisir`) avant de viser les gabarits un par un.
4. **Défaut du socle commun** (`gabarits/_socle-portfolio/`) : tu ne le modifies pas ; décris-le précisément dans
   `DEFAUTS-COMMUNS.md` (fichier, règle, correctif proposé) pour la session mère.
5. **Défaut de méthode** (une règle de rôle produit le défaut) : rends le paragraphe à ajouter dans `defauts` et
   ajoute une ligne à `agents/lecons/portfolio-gabarit.md` (une règle, sans doublon). Un défaut qui enfreint une règle
   R, G ou H (`REGLES.md`) sur deux gabarits ou plus (services absents, premier écran chargé, site cru, déroulé générique, section creuse, horaires en grille, 404 sans nom) se signale comme
   commun même s'il vient des cahiers : nomme la règle et les gabarits, le réviseur le traite en F1.

Dans `DEFAUTS-COMMUNS.md`, un tableau « défaut | règle | gabarits | correction (socle ou patch) | preuve ». Réponds
par l'objet demandé : défauts (une ligne chacun), socle_corrige, gabarits_patches.
