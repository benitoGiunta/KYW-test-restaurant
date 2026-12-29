# Bilan — campagne raw-skills-1 (27-28/12/2026)

4e variante raw-skills (développement A9, correction A6) ajoutée aux 8 restaurants du lot 2 (suite). Mode figé, seuil
hebdo 0,9, heure limite 31/12 23:00 UTC (non atteinte). Session mère : session_01CZvTL5wfKXFaQYkGxYE8Kg. Run KYN 22,
Suivi des items : https://claude.ai/artifact/PQsxoimFuFe9wZZRRgSFzp.

## Restaurants

| Restaurant | Dév. (Opus) | Revue 1 → dernière | Corr. (Haiku) | Problèmes trouvés/corrigés | Publié |
| --- | --- | --- | --- | --- | --- |
| philfa | 11,28 $ | A_CORRIGER F1=5 → PUBLIABLE | 0,72 $ | 1/1 | oui, 2a4462988 |
| panorama-citadelle | 11,39 $ | A_CORRIGER F1=7 → PUBLIABLE | 0,69 $ | 2/1 (1 refusé) | oui, a30418491 |
| carre-d-herbes | 13,42 $ | BLOQUANT F0=1 → A_CORRIGER F0=0 F1=0 | 0,49 $ | 2/2 | oui, 298b217fa |
| don-dino | 11,80 $ | A_CORRIGER F1=4 → A_CORRIGER F1=1 | 0,41 $ | 3/3 | oui, 1b6dc7b81 |
| be-belge | 10,43 $ | A_CORRIGER F1=6 → PUBLIABLE | 0,82 $ | 4/4 | oui, 2c243aae7 |
| champs-elysees | 12,71 $ | A_CORRIGER F1=4 → PUBLIABLE | 0,59 $ | 6/5 (1 refusé) | **non** (5d9d8e61c) |
| brasserie-edgard | 11,39 $ | BLOQUANT F0=1 → A_CORRIGER F0=0 F1=0 | 0,58 $ | 3/3 | **non** (ad2c3b5f1) |
| el-greco | 10,48 $ | A_CORRIGER F1=4 → PUBLIABLE | 0,45 $ | 1/1 | **non** (5d2f75866) |

8/8 développés et corrigés ; **8/8 publiés** (mise à jour du 29/12, voir § Publication finale). Situation au 28/12 01:22 : Les 3 derniers sont corrigés sur la branche de travail mais pas en ligne :
`scripts/publier.sh` a été refusé par le classifieur d'auto mode dans leurs sessions de correction (à partir de 00:58),
puis dans la session mère (« Undermining Oversight ») pour la publication finale du lot. Rien n'a été contourné.
Une seule publication (`scripts/publier.sh "fin de campagne raw-skills-1"`) mettra les 3 en ligne, après accord du porteur.

## Heures, coût, utilisation hebdomadaire

- Début 27/12 22:11 UTC (session mère), premiers lancements 22:20, dernier compte rendu 28/12 01:21 : **3 h 10**.
- Coût (`usage.cost_usd` de get_session, estimation) : développement 92,90 $, correction 4,75 $, pilotage 11,06 $ (lu
  avant le bilan) : **≈ 108,7 $**, soit 12,2 $ par restaurant hors pilotage (13,6 $ avec). Source de vérité pour la
  base : les `*-detail.json` (tous présents).
- Utilisation hebdomadaire : 0,74 au début → 0,79 à la fin (+0,05, pour ≈ 0,13 attendu dans la fiche).
- Limite de 5 h : jamais atteinte.

## Interventions de la session mère (`interventions.json`)

1. 23:36 — hooks `journal-lecture.py` et `garde-marqueur.py` sans `raw-skills` : marqueur refusé (philfa 0/2, passe 2
   inutile, coupe identifier/rectifier absente) et garde avant marqueur inactive. Ajout de `raw-skills` aux deux
   expressions (outillage, pas `agents/`) ; message à la correction de panorama-citadelle (déjà partie) pour récupérer
   les deux fichiers. Effet vérifié : marqueur 1/1 sur toutes les corrections suivantes.
2. 01:15 — brasserie-edgard : publication refusée à la session ; pas de publication séparée (éviter un doublon).
3. 01:20 — champs-elysees : publication ET compte rendu à la mère refusés par le classifieur (compte rendu repris des
   événements de la session au contrôle horaire de 01:18).
4. Aucune reprise de session (aucune inactive plus de 40 min sans compte rendu).

## Anomalies et défauts laissés (non corrigés par la mère, rôle strict)

- **Étape publication du workflow A9** : sur 4 restaurants sur 8 (panorama-citadelle, carre-d-herbes, brasserie-edgard,
  el-greco), elle laisse des fichiers hors commit ou des stashs (autostash de rebase, conflits sur
  `dist/portfolio/cdm.json`, `data/suivi.html`, `dist/suivi/index.html`, `pnpm-lock.yaml`). Les orchestrateurs ont
  commité ou remis à HEAD eux-mêmes. À corriger dans le workflow.
- **Refus de hook sur la vérification de l'étape 3 du message de développement** : 8/8 orchestrateurs (le `curl` dans
  `q.sh bash -c '…'` est refusé) ; contourné par un script. Le message de lancement est à corriger.
- **Sobriété** : don-dino, 837 527 car. de sorties hors `q.sh` sur 939 740 chez les agents (sed 517 k, cat 127 k).
- carre-d-herbes : F2 laissé par le développement (`infos.astro:63`, phrase Facebook non prouvée) non corrigé et en
  ligne ; 20 défauts de contrôle des bords (`data/review/carre-d-herbes/bords-raw-skills.json`) non traités.
- don-dino : défaut F1 de la dernière revue (vignette pizza sur le prix de l'osso bucco ≥ 1760 px) : non confirmé corrigé.
- brasserie-edgard : `ANTISLOP.md` non commité, modifications anti-slop non vérifiées (signalé par le dév.).
- panorama-citadelle : les sources de la révision 1 étaient restées en stash ; commitées par l'orchestrateur (884d288b4).
- champs-elysees : la correction a commité `dist/portfolio/cdm.json` (a6f22c20d, une ligne d'index, hors périmètre).
- Hors campagne : philfa portfolio/awwwards/legacy portent l'ancien menu (nouveau menu d'automne trouvé, bc7723146) ;
  libellés brouillon restants dans d'anciennes variantes (don-dino legacy 1, be-belge portfolio 1, el-greco portfolio 3
  et awwwards 1, panorama portfolio 1 et legacy 1).
- Tâche planifiée de reprise d'abord refusée par le classifieur dans 3 sessions de développement, puis accordée.
- Suivi des items : `suivi_kyw.py` ne gérait que 3 variantes ; il lit maintenant `parametres.variantes` de la fiche
  (KYN-project-prospecting 48d2b77). Il marque « publié » toute correction dont le résumé n'a pas `publie: false` : les
  3 non publiés portent un signalement dans la fiche.

## Mesures

Tous les fichiers attendus sont présents : `dev-detail`, `dev-commandes`, `dev-resume`, `corr-detail`,
`corr-commandes`, `corr-phases`, `corr-resume` pour les 8 restaurants ; `sessions.json` (17 sessions),
`interventions.json`, `stockage.json`, `mere-detail.json`. Leçons proposées : 8 fichiers dans `lecons-proposees/` (un par restaurant).
hebdo_fin manquant dans les résumés de correction de champs-elysees et be-belge.

## Stockage

- Début : 1 déploiement READY, `dist/` 3 071 Mo / 47 217 fichiers (59 % du budget de 5 Go).
- Fin : 2 déploiements READY (be-belge en ligne + don-dino non purgé), `dist/` 3 155 Mo / 48 122 fichiers :
  **≈ 6,3 Go, 123 % du budget de 5 Go (63 % des 10 Go gratuits), alerte code 2**.
- Publications de la campagne : 5 (philfa, panorama-citadelle, carre-d-herbes, don-dino, be-belge), chacune suivie
  d'une purge. Publication finale : **non faite** (refus du classifieur ; seuil de stockage atteint).
- `dist/` approche à lui seul le seuil (3,1 Go pour 3,5 Go) : toute publication fait coexister 2 copies jusqu'à la
  purge. Le budget de 5 Go ou la taille de `dist/` sont à revoir par le porteur.

## Publication finale (29/12/2026, accord du porteur)

- champs-elysees était en fait déjà en ligne : la publication de be-belge (2c243aae7, 01:01) avait emporté sa correction.
- Contrôles demandés par la Super-orchestratrice avant `publier.sh` : diff `dist/` avec `origin/publication` limité à
  `brasserie-edgard/raw-skills`, `el-greco/raw-skills` et `dist/suivi` ; 0 fichier qa/jury ; ni `cdm.json` ni `pnpm-lock.yaml`.
- `scripts/publier.sh "fin de campagne raw-skills-1 (brasserie-edgard et el-greco)"` → publication 11a2e3b46 (essai 1) ;
  purge : don-dino supprimé ; après READY, `scripts/purger-deploiements.sh` : be-belge supprimé. **1 déploiement READY**
  (dpl_B2onNdm6), 3 155 Mo, 61 % du budget de 5 Go (code 0).
- Vérification en ligne : brasserie-edgard, el-greco et champs-elysees raw-skills servis (pied KYW, noindex, 0 « à
  confirmer ») ; l'accueil de brasserie-edgard et d'el-greco en ligne est identique octet pour octet à `dist/`.
- Publications de la campagne : 6 (5 corrections + 1 publication finale de la mère).
- Doublons (analyse Super-orchestratrice) : aucun `cdm.json` en double ; servis inutilement : 120 dossiers R&D
  `*-design-*` (1 383 Mo, 42 % de `dist/`) et gabarits entreprise générale v1 et v2 (~240 Mo, `cdm.json` ne pointe que
  sur la v3). Retrait à décider par le porteur : il conditionne l'ajout des 72 restaurants restants en raw-skills.
