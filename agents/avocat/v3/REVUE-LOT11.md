# Revue indépendante du lot 11 avocats (campagne avocats-2) → agents avocat v3

Reviewer à contexte neuf, 25/12/2026. Sources : `data/usage/avocats-2/` (dev- et corr-resume, ETAT-ORCHESTRATION, 143
lignes de leçons proposées), `REVUE-1.md` et `ANTISLOP.md` des sites, historique git, et les nouveaux contrôles
(`v3/controle-metier.sh` § 9 à 12) passés sur les 27 `dist/` du lot.

## Constats chiffrés (v2, lot 11, contre v1, lot 10)

- **Périmètre** : 9 cabinets, 27 sites ; 30 à 38 agents par cabinet (33 en moyenne, ~35 au lot 1) ; 13:26-20:45 avec
  une coupure de la limite de 5 h (≈ 16:00-17:20).
- **Revue 1** : 14 BLOQUANT sur 27 (52 %, contre 76 %) ; 24 F0 (0,89 par site, contre 1,07). Fin du développement :
  26 sites publiables sur 27 (arcis portfolio : 2 F1, réglés en correction).
- **Correction** : 47 problèmes (1,74 par site, contre 2,64 : −34 %), dont 3 `deontologie` (0,11 par site, contre
  0,33 : −67 %) ; Impeccable identique avant et après sur les 27 sites. Liens du code, Google Fonts, placeholders et
  notes de travail du lot 1 ont disparu : le contrôle métier v2 marche.
- **Les 24 F0 de revue 1** : libellés de matières composés attribués au-delà de la fiche de chaque personne, 9 (gilson,
  terra, wallaw ; cause : `donnees.json` range des personnes sous un libellé du cabinet que leur fiche ne dit qu'en
  partie) ; « matières préférentielles » sans l'annuaire, 3 ; « Photos : <cabinet> » sans auteur, 3 ; Mentions sans
  protection des données ou responsable mal nommé, 3 ; effet ou procédure non sourcés, 3 ; focus perdu (`autoAlpha`), 1.
- **F1 récurrents** (5-6 cabinets) : focus caché au Maj+Tab sous l'en-tête collant ; moteur ClientRouter + Lenis (retour
  arrière en haut, ancres ratées après navigation) ; scripts de mesure clavier tués à 290-540 s sans rien imprimer.
- **Pied KYW** : 19 sites sur 27 à 12 px (`packages/kyw-footer`, `.75rem`) sous les 17 px du § 8 ; un correcteur l'a
  refusé (paquet partagé) ; aucun contrôle ne le voyait.
- **Incidents** : (1) boplaw : `captures-pages.sh` tirait un port 4500-4899, dans la plage des serveurs des workflows ;
  son serveur mourait en EADDRINUSE, la capture passait sur celui d'un autre agent, tué ensuite, et `capture-page.mjs`
  ignore l'échec du `goto` : planches d'erreur déclarées `complete`. (2) arcis awwwards/legacy, proesmans awwwards : les
  « retouches après la dernière revue » sont celles de l'anti-slop, sans liste des textes réécrits (une définition de la
  médiation absente de la source y a été écrite). (3) Coupure de 5 h : reprises sans perte. (4) Index git en conflit
  (UU) d'une autre session. (5) `node --check` laisse passer une erreur de syntaxe d'un script de workflow.
- **Faux positifs** : « expert » sur « expertise(s) », « spécialisée » d'un diplôme, « Administrations provisoires ».
- **Identité** : 3 cabinets sur 9 où le prospect n'est pas le titulaire du site (gilson : BCE arrêtée ; wallaw :
  « stagiaire » au site, cabinet propre à l'annuaire ; davreux : bureau namurois de THALES). « Barreau de Namur-Dinant »
  (annuaire) contre « Namur » : `a_verifier` dans 5 cabinets faute de règle.

## Décision : v3 (changements ciblés, chaîne reconduite)

1. **Contrôle métier** § 9-12 : « préférentiel », crédit photo, protection des données (Mentions ou page vie privée),
   pied KYW sans surcharge ≥ 17 px ; § 8 resserré (`expert(e|s|es)`). Sur le lot 11 : 19 pieds, 9 « préférentiel » et
   5 crédits à juger.
2. **Déontologie « (v3) »** : libellé par personne ; « préférentielles » par l'annuaire de la personne ; aucun crédit
   sans auteur ; photos à dossiers lisibles exclues ; barreau au libellé de l'annuaire ; statut actuel ; réseau
   multi-villes ; responsable du traitement aux mots de la politique du cabinet ; pied surchargé ; § 9.6 et 9.7.
3. **Recherche** : bloc `identite`, matières aux mots de chaque fiche (`avocats_partiels`), responsable du traitement,
   e-mails Cloudflare, `wp-json`.
4. **Construction et revue** : pied à 17 px et `scroll-padding-top` dès la phase 1 ; trois défauts du moteur awwwards en
   phase 2 ; pièges des gabarits d04, d07, d09, d10, d15 (d03/d06/d13 corrigés à la source : vérifier avant de
   contourner) ; la revue teste Maj+Tab, ancre + retour arrière, pied.
5. **Anti-slop tracé** : aucun fait, définition ou étiquette nouvelle ; tableau avant → après et fichiers touchés dans
   `ANTISLOP.md` ; contrôle métier relancé ; la publication ne signale plus ces retouches, la correction les relit.
6. **Outillage** : mesures navigateur par largeur (580 s, écarts au fil de l'eau), commit par index temporaire,
   `donnees.json` complété commité avec le site, captures refaites sur page d'erreur. Leçons : `v3/lecons/avocats-lot2.md`.
7. **`scripts/captures-pages.sh`** (rétrocompatible : mêmes arguments et sorties) : port 9600-9999, serveur vérifié
   vivant, HTTP 200 exigé avant et après chaque capture (sinon page ratée, `complete: false`), sortie 1 si une page
   manque. Testé sur une copie (page en 404 : ratée, exit 1 ; cas normal : 2/2, exit 0).
8. **Correctif v3** : pages d'erreur = manquantes, réécritures anti-slop relues, nouvelles catégories, pied corrigé dans
   le site (jamais refusé), faux positifs connus listés.

**Reconduits** (résultats v2 bons ; changer les modèles brouillerait la mesure) : chaîne, modèles, efforts, plafonds.

## Décisions laissées au porteur

1. **Pied KYW** : corriger `packages/kyw-footer` (1.0625rem, restaurants compris) plutôt que par site ; retoucher les
   19 sites du lot 11 (et le lot 1) avant publication.
2. **En attente, comportement gardé** : `scan-brouillon.py`, prospect absent du site (v3 le consigne seulement dans
   `identite`), critique indépendant du jury awwwards.
3. **À confirmer** : « Barreau de Namur-Dinant » ; responsable du traitement aux mots du cabinet (n'est plus un F0).
4. **Cabinets** : photos à dossiers nominatifs de boplaw ; lien d'Alix Embrechts avec Wallaw ; statut de F. Davreux.
5. **Sources partagées** : moteur awwwards de la skill et gabarits d04, d07, d09, d10, d15 à corriger à la source ;
   `capture-page.mjs` devrait échouer sur un `goto` raté.
6. **À juger dans le lot 11** : « préférentiel » (arcis legacy, gilson ×3, terra portfolio et awwwards, proesmans ×3).
