# Bilan — campagne raw-skills-3 (01/01 – 02/01/2027)

Variante raw-skills (développement A9.1, correction A6) ajoutée aux restaurants déjà faits en 3 variantes hors lot 6 :
20 premiers (rangs 1-20, « lot 1 ») puis 23 du lot 7 (test-4). Mode figé, 5 en parallèle (créneaux partagés avec
raw-skills-2 jusqu'à sa fin), heure limite 03/01 23:00 UTC (non atteinte). Session mère : session_01CZvTL5wfKXFaQYkGxYE8Kg.
Run KYN 24, suivi des items : https://claude.ai/artifact/43RVSYGUUNZV1uJax2iqX1. Registre : `sessions.json`
(93 entrées), interventions : `interventions.json` (17), stockage : `stockage.json`.

## Résultat

**42/43 développés, corrigés et en ligne** (dernière publication 1fe3cff76, lunch-garden, 02/01 04:31 UTC).
foodzilla-zaventem n'est pas développable (aucune activité de restauration, société en faillite le 20/05/2025) ; ses
autres variantes n'ont pas de dist non plus : il n'aurait pas dû entrer dans la file.

- Revue 1 du développement : 16/42 BLOQUANT (F0 ≥ 1), 26/42 A_CORRIGER (F1 de 3 à 7).
- Dernière revue : 0 F0 ; 32 PUBLIABLE ; 8 A_CORRIGER F1=0 (brasserie-126, casa-mia-vedrin, grains-de-folie,
  le-mechoui, li-micougni, lunch-garden, makimono, pizza-mania-florennes) ; 2 avec F1=1 restant (le-myconos, déclaré
  publiable par son orchestrateur ; le-servais).
- Correction : **185 problèmes trouvés, 157 corrigés** (les autres refusés, impossibles ou hors périmètre, détail dans
  les `CORRECTION-1.md`). Couverture complète (toutes les pages cibles, desktop et mobile) sur les 42, aucune passe 2.
- **Anti-slop inchangé par la correction sur les 42 sites** (aucune baisse, aucune hausse) : la correction A6 ne
  touche pas aux tics relevés par Impeccable ; seule la révision du développement les fait baisser.

## Heures, coût, utilisation hebdomadaire

- 01/01 14:21 → 02/01 04:33 UTC (14 h 10), sans pause. Un restaurant : ≈ 74 min de développement (8 min pour
  foodzilla à 100 min) + ≈ 11 min de correction (6 à 19 min).
- Coût (`usage.cost_usd` de get_session, estimation, pas une facture) :

  | | Développement (Opus) | Correction (Haiku) |
  | --- | --- | --- |
  | Lot 1 (rangs 1-20) | 255,26 $ pour 20 (12,76 $ ; 10,82 à 14,64) | 22,15 $ (26 sessions, dont 6 reprises) |
  | Lot 7 (test-4) | 266,31 $ pour 23, dont foodzilla 4,20 $ (12,71 $ hors foodzilla ; max 14,27) | 22,10 $ (22 sessions ; 0,75 à 1,42) |
  | Total | 521,58 $ | 44,25 $ |

  - Reprises de correction (environnement, voir plus bas) : les-potes-au-feu (4 sessions), brasserie-du-quai,
    chez-guillaume, incorrect (2 chacune).
  - Pilotage : session mère cumulée, moins 112,32 $ à la fin de raw-skills-2 = **≈ 116 $** (228,70 $ à 04:40 le 02/01) (comprend les réponses au
    porteur et la fin de raw-skills-1/2 après le 01/01 15:47).
  - **Total ≈ 682 $**, soit 13,5 $ par restaurant hors pilotage, 16,2 $ avec.
- Utilisation hebdomadaire : ≈ 0,04 → 0,39 (+0,35 pour 42 restaurants et la fin de raw-skills-2, ≈ 0,8 % par
  restaurant).
- Stockage : 46 publications et 39 purges journalisées ; fin : 1 déploiement conservé (lunch-garden).

## Interventions de la session mère (17, détail dans `interventions.json`)

- **Défaut d'environnement** (depuis le 01/01 ≈ 15:45) : les sessions filles démarrent sans les agents ni les hooks du
  dépôt (`identifier-rectifier-site` absent, marqueur impossible). Parade v1 puis v2 dans chaque message de
  correction (agent general-purpose avec le prompt du fichier d'agent, marqueur noté « impossible ») ; 6 sessions de correction
  supplémentaires. Tous les comptes rendus portent « marqueur impossible (hooks non chargés) ».
- Orchestrateurs bloqués sur une demande d'autorisation (send_later, tâche planifiée, envoi du compte rendu) : 3 ;
  interruption puis consigne ; ligne « Environnement » ajoutée aux messages de développement.
- **Sources non commitées par l'agent publication du workflow** : 8 cas (chez-guillaume, le-54, atelier-terroirs —
  src/ retrouvé dans un autostash —, la-cittadella, pizzeria-treviglio, sushi-world-namur, brasserie-126,
  lunch-garden). Parade : commit par le développement après vérification que le build reproduit le dist commité
  (identique à chaque fois), ou étape « 0 bis » dans la correction.
- **Publication interdite** : l'agent publication (Haiku) du développement de brasserie-le-bovesse a lancé
  `scripts/publier.sh` (405d4aaa7, sites non corrigés de bovesse et bos-taurus mis en ligne avant leur correction), guidé par
  `agents/lecons/publication.md` qui cite le script. Non annulé ; les deux corrections ont republié.
- Consignes ajoutées aux corrections : points signalés par chaque développement (photos de tiers, adresses, dates).
- Décision du porteur relayée : onglets raw-skills retirés de la page d'accueil (« Ok » du 01/01).

## Points à trancher par le porteur

- Pas des restaurants ou plus en activité : brasserie-126 (faillite de la SRL GODELFRAY le 06/03/2026), le-mechoui
  (« temporairement fermé »), grains-de-folie (traiteur), foodzilla-zaventem (faillite). À retirer ou non.
- Photos à filigrane dans les variantes **awwwards** (hors campagne) : le-darville (« © Morgane Ball ») et
  ferme-blanche-d-asie (« Find Your Place ») ; corrigées dans raw-skills, pas dans awwwards.
- lunch-garden : téléphone 0490 47 59 25 (page Jambes du site officiel) ou 081 30 97 72 (annuaire).
- Modifier le prompt de l'agent publication (workflow, ligne 115) : voir défaut 2.

## Défauts à corriger dans l'outillage (hors rôle de la mère, mode figé)

1. Agent publication du workflow A9.1 : `pull --rebase --autostash` et commit limité à dist/ laissent les sources hors
   commit (8/42). Commiter explicitement `sites/<slug>-raw-skills` et `data/restaurants/<slug>` avant le rebase.
2. Même agent : interdire `scripts/publier.sh` et la purge dans son prompt, dire « à clôturer » plutôt que « à publier »,
   et retirer la mention du script de `agents/lecons/publication.md` pour ce rôle.
3. Pas de garde de développabilité : le workflow a tout lancé sur foodzilla (recherche vide). Arrêt après la recherche
   si aucune activité n'est trouvée ; vérifier en amont que les 3 autres variantes existent.
4. La correction A6 ne fait pas baisser l'anti-slop (42/42 inchangés) et laisse souvent ≈ 10 défauts du contrôle des
   bords non traités : à revoir si ces deux mesures doivent compter.
5. Environnement des sessions filles sans `.claude/` : à rétablir, ou intégrer la parade v2 au générateur de messages.
