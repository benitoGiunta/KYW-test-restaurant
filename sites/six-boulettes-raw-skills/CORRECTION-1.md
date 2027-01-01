Anti-slop : avant 11/3 → après 11/3 (Impeccable 4.13.20)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| P1 | contenu (photos générées) | refuse (légende visible) | Aucun changement du site. Les scènes générées (retrait au comptoir, comptoir mobile) gardent leur `alt` « Illustration d'un… » et la mention du pied KYW « certaines données sont illustratives ». Une légende « Illustration » a été essayée puis retirée : `scan-brouillon.py` la compte comme libellé de brouillon. À remplacer par des photos du lieu ; arbitrage possible si une légende visible est voulue. | scan : 1 libellé avec légende, 0 sans ; `src/pages/infos.astro`, `src/pages/maison.astro` |

Incident : un `git checkout` fait pour retirer la légende a aussi effacé les modifications anti-slop non commitées de `infos.astro`, `maison.astro` et `global.css`. Elles sont reconstituées : `dist/six-boulettes/raw-skills/` rebuildé est identique au `dist/` de HEAD, le texte des 4 pages est identique au relevé d'avant, scan 0, mesure 11/3.
