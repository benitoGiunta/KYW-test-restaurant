# Bilan · campagne avocats-2 (lot 11, agents avocat v2)

Run KYN 19 (dev + debug), collecte run 18. Du 24/12/2026 13:26 UTC au 24/12/2026 20:45 UTC.
Orchestratrice : session_01CZvTLAByR43rpcX5yRTBB6. Mesures en base : saisie KYN 085.

## Résultat

- **9 cabinets × 3 variantes = 27 sites** développés (agents avocat v2) et corrigés (identifier-rectifier-site-avocat-v2), commités avec `dist/` sur la branche de travail.
- 21 entreprises → 9 sites : 3 déjà produits au lot 10 (avocat-buy.be, avocatsheger.be pour HEGER et AVOLEX INVEST, englebert.info) ; UCM de la Province de Namur retirée (hors métier) ; 5 sites partagés par plusieurs BCE.
- **Publication : en attente**, comme le lot 1 (publier.sh refusé par le classifieur du mode auto).

| Cabinet | Problèmes trouvés (P/A/L) | Déontologie |
|---|---|---|
| arcis-avocats | 7/1/0 | 0 |
| gilson-avocat | 1/0/2 | 0 |
| terra-law | 2/3/2 | 0 |
| goisse-lamal | 0/6/0 | 1 |
| andre-ghesquiere | 2/3/1 | 0 |
| boplaw | 0/1/6 | 2 |
| davreux-avocats | 3/0/3 | 0 |
| wallaw | 1/0/1 | 0 |
| proesmans-avocat | 1/0/1 | 0 |
| **Total** | **47** (42 corrigés) | **3** |

**Effet de la v2** : 5,2 problèmes par cabinet en correction (lot 1 en v1 : 7,9), 0,3 déontologique par cabinet (lot 1 : 1,0). Plus aucun lien de déontologie faux, aucune police Google, aucun placeholder ni note de travail à la correction (le contrôle métier les arrête au développement).

## Points d'identité et à vérifier avant envoi

- **gilson-avocat** : prospect Justine Nienhaus retirée (BCE arrêtée au 01/10/2026, absente de l'annuaire).
- **davreux-avocats** : thales.be est THALES Lawyers (Bruxelles, Anvers, Namur) ; maquette du seul bureau de Namur (SRL Davreux) ; statut de François Davreux.
- **wallaw** : cabinet de Karl Steinier et Céline Leblanc ; lien actuel du prospect Alix Embrechts (et de Charline Bothy) avec Wallaw à vérifier.
- **boplaw** : le site actuel montre des noms de clients sur des photos de dossiers (maquette : versions recadrées, vérifiées illisibles) ; à signaler au cabinet.
- **arcis-avocats** : e-mail principal de Me Preumont (collecte : adresse de sa consœur) ; article DH « Me Preumont quitte le barreau » (homonymie ?).
- **andre-ghesquiere** : adresse 343 bte 4 (BCE) / 317 (site) ; GSM 0475 / 0495.
- **proesmans-avocat** : structure responsable (personne physique ou SRL) ; téléphone site / annuaire.
- Détail : `<slug>/corr-resume.json` (`a_verifier`).

## Coût et durée

- Durées cumulées : développement 19,3 h, correction 3,7 h ; durée réelle 7 h 20 (3 cabinets en parallèle), une coupure par la limite de 5 h (≈ 16:00 → 17:20), reprise par `resumeFromRunId` sans perte.
- Coût : la session mère est passée de 333,88 $ (13:45) à 623,41 $ (20:45), soit 289,5 $ pour le lot entier, retouche du lot 1, revue v2, début de la collecte du lot 12 et de la revue v3 compris : majorant d'environ 32 $ par cabinet.
- Limite hebdomadaire : non relevée (pas de rate_limit_event).

## Incidents

- `scripts/captures-pages.sh` : planches ERR_CONNECTION_REFUSED avec une couverture « complete » (boplaw) ; recapturées par les correcteurs ; contrôle md5 ajouté par l'orchestratrice ensuite. À corriger dans l'outil (v3).
- Retouches de src postérieures à la dernière revue du développement (arcis, proesmans) : relues en correction, sans écart.
- Pied KYW à 12 px (paquet partagé, sous les 17 px de la déontologie § 8) : non modifié (paquet commun).
- Leçons proposées : `lecons-proposees/<slug>.md` (9 fichiers), entrée de la revue v3.
