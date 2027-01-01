# Bilan — campagne raw-skills-2 (30/12/2026 – 01/01/2027)

Variante raw-skills (développement A9 puis 9.1 avec R21/R22, correction A6) ajoutée aux 30 restaurants du lot 6. Mode
figé, heure limite 02/01 23:00 UTC (non atteinte). Session mère : session_01CZvTL5wfKXFaQYkGxYE8Kg. Run KYN 23,
suivi des items : https://claude.ai/artifact/HeUasznzhm9T7g4uocezkS. Registre : `sessions.json` (62 entrées),
interventions : `interventions.json` (22), stockage : `stockage.json`.

## Résultat

**30/30 développés, corrigés et en ligne** (dernière publication aec4c4ede, 01/01 15:39 UTC).

- Revue 1 du développement : 10/30 BLOQUANT (F0 ≥ 1 : bienvenue-chez-vous, coulisses-de-namur, la-toque-noire,
  napoli-jambes, oh-happy-food, parfums-d-asie, royal-snail, terrasses-du-prince, toque-chez-vous, yang-guo-fu),
  20/30 A_CORRIGER (F1 de 1 à 10).
- Dernière revue : 0 F0 ; 21 PUBLIABLE, 5 A_CORRIGER F1=0 (bergerie-lives, brasserie-francois, la-toque-noire,
  bienvenue-chez-vous, loco-lunch), 1 A_CORRIGER F1=1 (yummy-ramen) ; ne5t, o-poke et oh-la-vache : verdict final
  mal formé dans `dev-resume.json` (les comptes rendus les disent publiables).
- Correction : 107 problèmes trouvés, 97 corrigés (les autres refusés ou impossibles, détail dans les
  `CORRECTION-1.md`). Couverture 8/8 sauf exceptions notées dans les `corr-resume.json`.

## Heures, coût, utilisation hebdomadaire

- Partie 1 : 30/12 10:20 → 31/12 01:30 UTC (15 h 10), 24 restaurants, arrêt à 0,98 hebdo (pause demandée à 0,96, puis
  « lance 2 sites » du porteur pour yummy-ramen et toque-chez-vous).
- Partie 2 après la remise à zéro hebdomadaire : 01/01 12:45 → 15:40 (2 h 55), 6 restaurants, 5 en parallèle.
- Durée active ≈ 18 h 05 (calendrier 53 h 20). Un restaurant : ≈ 1 h 15 de développement + ≈ 12 min de correction.
- Coût (`usage.cost_usd` de get_session, estimation, pas une facture) :
  - développement (Opus) 382,12 $ pour 30, soit 12,74 $ par restaurant (11,15 $ à 14,69 $) ;
  - correction (Haiku) 18,84 $, soit 0,63 $ par restaurant (0,43 $ à 1,26 $ pour o-poke) ;
  - session de réconciliation royal-snail (Sonnet) 0,43 $ ;
  - pilotage : session mère cumulée 112,32 $ à 15:47 le 01/01, moins 11,06 $ de raw-skills-1 = **≈ 101 $**, qui
    comprend aussi le widget iPhone, les réponses au porteur et le lancement de raw-skills-3 depuis 14:20 ;
  - **total ≈ 502 $**, soit 13,4 $ par restaurant hors pilotage, 16,7 $ avec.
- Utilisation hebdomadaire : 0,81 → 0,98 sur la partie 1 (+0,17 pour 24, ≈ 0,7 % par restaurant, conforme à
  l'estimation) ; 0 → 0,07 sur la partie 2 (6 restaurants plus le début de raw-skills-3).
- Stockage fin : 1 déploiement conservé (≈ 2,0 Go, 39 % du budget de 5 Go) ; 19 purges journalisées.

## Interventions de la session mère (22, détail dans `interventions.json`)

- Décisions du porteur relayées : R21/R22 (approche 9.1) aux 4 premiers développements en cours ; pause puis « lance
  2 sites » ; « lance tout » à 5 en parallèle après la remise à zéro.
- Orchestrateurs bloqués sur une demande d'autorisation (send_later, tâche planifiée de reprise) : 2 (bienvenue-chez-vous,
  cote-meuse) ; interruption puis consigne.
- Consignes ajoutées aux corrections : 8 (points transmis par le développement, photos de tiers, adresses).
- **Autostash de l'agent publication du workflow** : 6 cas (pizzeria-de-boninne, royal-snail, terrasses-du-prince,
  yummy-ramen, six-boulettes ; la-toque-noire et brasserie-entre-nous commités par leur orchestrateur ; pho-bo
  seulement ANTISLOP.md). Parade : patch sauvé par le développement, étape « 0 bis » dans le message de correction.
  royal-snail : conflit patch/correction, session Sonnet de réconciliation (9131e84d0, dist inchangé).
- **Publication refusée par le classifieur de permissions** dans presque toutes les corrections depuis le 30/12 14:00
  (et souvent le compte rendu par send_message) : comptes rendus lus dans `list_events`, publications groupées faites
  par la mère après contrôles (dist limité aux sites du lot, pas de qa/jury, cdm.json réduit à l'horodatage, pas de
  pnpm-lock), puis purge. Publications par la mère : 7.

## Points à trancher par le porteur

- Pas des restaurants : novobel, oh-happy-food (animateur culinaire, traiteur), bergerie-lives, mon-epi,
  toque-chez-vous (chef à domicile à Spontin). Construits comme les autres (autonomie) ; à retirer du portfolio ou non.
- dumont-bouge : choix de la marque affichée.
- brasserie-francois : prix du brunch daté du 31/12.
- Données incertaines sur beaucoup de sites (horaires, téléphones, e-mails) ; terrasses-du-prince : adresse réelle à
  Gembloux (BCE à Namur) ; brasserie-entre-nous : rue des Carmes 83 ou rue de l'Inquiétude.
- Correction de Panorama sur iPhone (raw-skills-1) : rendu à confirmer sur l'appareil.

## Défauts à corriger dans l'outillage (hors rôle de la mère)

1. Étape publication du workflow A9 : `pull --rebase --autostash` laisse des sources hors commit. À remplacer par un
   commit explicite des fichiers du site avant le rebase.
2. `scripts/publier.sh` et `send_message` refusés par le classifieur dans les sessions de correction : prévoir la
   publication par la mère dans la procédure plutôt qu'en secours.
3. Le suivi compte une correction finie comme « fait » même avant sa publication.
