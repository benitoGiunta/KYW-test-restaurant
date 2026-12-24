# Revue indépendante du lot 1 avocats (campagne avocats-1, lot 10) → agents avocat v2

Reviewer à contexte neuf, 24/12/2026. Sources : `data/avocats.json`, `data/usage/avocats-1/` (dev-resume, corr-resume,
lecons-proposees, ETAT-ORCHESTRATION), `sites/<slug>-<variante>/REVUE-*.md`, `data/review/<slug>/<variante>.json`, et
un contrôle mécanique des 45 `dist/` (script `v2/controle-metier.sh`, état de l'arbre au 24/12 vers 14 h UTC).

## Constats chiffrés

- **Périmètre** : 19 sites au lot 10, 15 cabinets produits (45 sites), 4 retirés hors métier (be-the-boss, fja,
  business-assistance, caroline-pire, plus avocate depuis 2022). Environ 35 agents par cabinet ; 2,3 revues par site.
- **Développement, revue 1** : 34 BLOQUANT, 11 A_CORRIGER, 0 PUBLIABLE sur 45 ; 48 F0 et 105 F1. Les F0 portent
  surtout sur la déontologie : tarif isolé ou amputé de ses conditions (7 cabinets), lien du code de déontologie (5),
  fait inventé (consigne, procédure, « sur rendez-vous », crédit photo : 5), matière non prouvée ou mal attribuée (3),
  Mentions incomplètes (3), formulaire qui envoie sans JS (2), droit inexact (2), démarchage d'une victime (1), mandat en
  argument (1). Fin du développement : 44 sites publiables sur 45 (bds-avocats legacy bloqué par un lien en 404).
- **Correction** : 119 problèmes encore trouvés (31 bloquants, 22 importants, 66 mineurs) : contenu 32, brouillon 19,
  disposition 17, déontologie 15, fonctionnel 13, langue 11, lisibilité 10, slop 2. Récurrents : note de travail ou
  « maquette » visible (11 cabinets), lien du code de déontologie (8), valeur fictive de formulaire (4), tarif ou prime
  de réussite hors de ses conditions (3), condition juridique perdue (3), images de banque (1 cabinet, 3 sites).
- **État en fin de lot (contrôle mécanique)** : 15 sites de 6 cabinets sans lien valide au code de déontologie (6 en
  404 : `/fr/deontologie`, `/index.php/fr/deontologie` ; les autres vers la racine), 4 legacy avec Google Fonts, 8 sites
  (7 cabinets) avec un placeholder fictif, 5 sites avec une note de travail (« pas encore relié », « site actuel »),
  12 titres en question à juger. Les premiers cabinets corrigés n'ont pas bénéficié de ce que le lot a appris ensuite.
- **Causes dans les prompts v1** (pas seulement dans l'exécution) : legacy phase 2 imposait le message « ce formulaire
  n'est pas encore relié » et le placeholder « 081 00 00 00 », legacy phase 1 le `<link>` Google Fonts ; la leçon commune
  recommandait `pathLength` + `non-scaling-stroke` (7 cabinets aux traits coupés) et `git pull --rebase --autostash` ;
  l'état de repos awwwards n'était pas borné (5 boucles sans fin) ; `sites/_test-legacy`, l'URL d'annuaire `/fr/…` et
  une leçon « build-site.mjs absent » étaient faux ; aucune adresse exacte du code de déontologie n'était donnée.
- **Outillage** : journaux q.sh génériques écrasés entre variantes (6 cabinets), ports fixes partagés (4 cabinets ont
  mesuré le site d'un autre agent), refus du hook sur `cat` > 80 lignes (6), commandes composées annulées par un refus
  (5), sloplint sur `dist/` à `base` (faux FAIL, 13 cabinets), 404 racine prise pour celle du site (8), publication en
  conflit (`pull --rebase`, autostash, stash resté en plan : 11 sur 15), un jeton Mapbox copié qui bloque le push,
  3 coupures de la limite de 5 h, un redémarrage du conteneur, index principal en conflit (UU) laissé par une autre
  session, `publier.sh` refusé par le classifieur (15 publications en attente d'autorisation).

## Ce qui change en v2 et pourquoi

1. **Contrôle métier mécanique** (`controle-metier.sh`, lancé par captures, construction 3, revue, révision, publication
   et correction) : il trouve en quelques secondes ce que le grep § 9 et shoot/axe ne voient pas et que la correction a
   dû rattraper (liens, polices, notes, montants, placeholders, titres en question, pied KYW).
2. **Déontologie précisée** (ajouts « (v2) ») : lien exact du code ; montant seulement avec ses conditions ; honoraire
   de résultat seulement en complément (C. jud. art. 446ter) et traité de même dans les 3 variantes ; aucune note de
   travail ni valeur fictive ; aucune question à une personne en difficulté ; effet juridique avec sa condition ;
   rattachement avocat ↔ matière et barreau seulement sourcés ; personne de la base KYN absente du site jamais présentée ;
   titre de spécialiste prouvé par l'annuaire (site seul = `a_verifier`) ; aide juridique sourcée aussi par l'annuaire ;
   formulaire inerte sans JS ; contrôles croisés dès la passe 1.
3. **Outillage** : noms `<slug>-<variante>-<étape>`, ports dérivés du slug et vérifiés, lecture par Read, aucun
   `stash`/`pull`/`rebase`/`autostash`/`checkout`/`reset`/`restore`, commits par chemins, push en avance rapide seulement.
4. **Prompts corrigés à la cause** (legacy formulaire et polices, SVG, état de repos, ancres ClientRouter, SplitText,
   chemins et URL faux) et **pièges des gabarits avocats** listés pour la variante portfolio.
5. **Leçons** : `lecons/avocats-lot1.md` (~330 lignes proposées → leçons générales retenues, avec leur fréquence).

## Ce qui ne change pas, et pourquoi

- Chaîne, rôles, modèles, efforts, plafonds de réponses, passes (2), test B, mode figé : les verdicts finaux sont bons
  (44/45) et le coût n'a pas été mesuré ici de façon comparable ; changer les modèles en même temps que les règles
  rendrait le lot 2 illisible. La fiche `agents/production/campagnes/avocats-2.json` pointe déjà sur `agents/avocat/v2/production`.
- Anti-slop : peu de signalements (2 « slop » à la correction) ; seul ajout, les boucles invisibles au détecteur.
- Jury awwwards en auto-notation : aucun agent du workflow n'a l'outil Agent ; le regard indépendant reste le relecteur.
- Leçons propres à un seul site (Bodoni opsz, onglets d'intercalaire, rideau d06…) : gardées dans les leçons proposées.

## Points à décider par le porteur

1. **Retouche du lot 1** avant toute publication : 15 sites sans lien valide au code, 8 placeholders fictifs, 5 notes de
   travail, 4 legacy sur Google Fonts (liste : `bash agents/avocat/v2/controle-metier.sh <slug> <variante>`).
2. **Publication** : `scripts/publier.sh` (purge comprise) est refusé par le classifieur du mode auto ; autorisation
   durable ou publication par le porteur.
3. **Gabarits avocats** (d06, d13, d03, socle) : corriger les pièges à la source (session gabarits), hors agents v2.
4. **Scan brouillon partagé** (`scripts/scan-brouillon.py`, aussi utilisé par les restaurants) : ajouter « cette maquette »,
   « site actuel », « pas encore relié » et retirer les faux positifs « par exemple », « démo » dans « démontrer »,
   « Administrations provisoires ».
5. **Règles à confirmer** : aide juridique sourcée par la seule fiche de l'annuaire ; titre de spécialiste affirmé par
   le seul site (repris avec `a_verifier`) ; prospects de la base KYN absents du site du cabinet (6 cabinets : qui
   contacter).
6. **Jury indépendant** pour awwwards : ajouter un agent critique au workflow (coût) ou accepter l'auto-notation.
