# Critique des directions · Installation électrique · tour 4 (23/12/2026)

Historique :
- tour 1 (23/12/2026) : A_REPRENDRE ; 2 OK (d04, d10), 13 A_REPRENDRE, 0 A_REMPLACER.
- tour 2 (23/12/2026) : A_REPRENDRE ; 3 OK (d05, d11, d15), 12 A_REPRENDRE, 0 A_REMPLACER.
- tour 3 (23/12/2026) : A_REPRENDRE ; 14 OK, 1 A_REPRENDRE (d02, nombre de situations faux), 0 A_REMPLACER.

**Verdict global : OK.** 15 directions OK, 0 A_REPRENDRE, 0 A_REMPLACER. La reprise de d02 est faite.

## Contrôles recalculés depuis `directions.json`

| règle | résultat |
|---|---|
| 1. Au plus un code commun (P, T, S, M, verbe) sur 105 paires | OK : maximum 1 (46 paires à 1), 15 verbes distincts |
| 2. 8 valeurs de S, 4 claires, 4 sombres ou évolutives | OK : 9 valeurs de S ; P1/P2 = 5, P3/P4 = 5 |
| 3. V2, V3, V5 principaux d'au moins 2 directions | OK : V2 = 10, V3 = 2, V5 = 3 |
| 4. Segments et gammes | OK : minimum 3 par segment ; G1 = 3, G2 = 9, G3 = 3 |
| 5. Vignette 320 px | OK, jugé sur les premiers écrans décrits : aucune maquette n'existe, les étalons ne montrent que les références |

Niveau : les 15 étalons (7,5 à 8,0) concordent avec `scores.total` des `eval-*.json`, leurs captures existent. Planche des 15 captures étalons et planche des 16 photos du client regardées. M5 : d05 et d10 seulement.

## Verdict par direction

| id | verdict | preuve |
|---|---|---|
| d01, d03 à d15 | OK | Verdict du tour 3 maintenu ; codes, étalons, captures et photos d'ouverture revérifiés, règles 1 à 4 recalculées. |
| d02 | OK | « quatorze » et « 14 » partout, comme les 14 `services[].situation` de `donnees.json` ; 16 tirages pour 16 photos ; « moitié basse droite » dans `concept.screenshot` ; `DIRECTIONS.md` régénéré. |

## Reprises

Aucune.

## Consignes de construction (ne changent pas les verdicts)

L'agent gabarit ne lit que le cahier, pas ce fichier (`roles/06-gabarit.md`, Entrées) : à recopier dans les cahiers ou à passer au lancement de la construction.

- « Appeler » avec le +32 468 23 09 94 atteignable depuis chaque page : d05, d08, d11 et d13 n'écrivent ni le numéro, ni « Appeler », ni « téléphone ». d13 n'a pas de page Contact : numéro dans l'en-tête ou le pied.
- Devis en étapes avec pièces jointes (PV de contrôle, photo du tableau) et échéance, champs de `devis.champs` : contenu obligatoire de la fiche, que la plupart des cahiers ne détaillent pas.
- Réalisations filtrables par type partout où la page existe.
- `strip-led-cuisine.jpg` (d01, d03, d05, d11) : un outil traîne sur le plan de travail ; couper les 18 % inférieurs, aussi en 4:5.
- d08 : module éclairage avec `strip-led-mur-magasin.jpg` (typée `tertiaire`) plutôt que `spots-bureau.jpg` (typée `renovation`) ; photo du module maintenance légendée « Tableau électrique ».
- d09 : seul le slogan du lot 01 est écrit. Lots : « Tableau », « Éclairage », « Réseau », « Recharge » ; slogans sans fait nouveau.
- d12, d14 : la conformité apparaît deux fois sur l'accueil ; la seconde section ne garde que garanties et certifications.
