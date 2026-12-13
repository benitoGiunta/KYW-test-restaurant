# ETAT · gecko-thai-legacy · fin de la phase 3 (QA)

## Fait
- Planches lues, mesures de QA-build triées : 1 correction (polices de repli contre le CLS mobile), 2 faux positifs (focus tel namur, 404 brute), le reste non bloquant.
- Rebuild OK (`pnpm build:site`), `pnpm index`, noindex et kyw-footer sur toutes les routes, entrée `.hallmark/log.json` ajoutée, RAPPORT.md écrit.

## Reste
- Sweep sloplint complet et finish review non relancés (hero stage seul passé en phase 2) ; jury non fait.
- Photos de salle ou façade chez le client.

## Pièges
- Reveal par script : défiler avant capture pleine page. Jour courant dépend de la date.
- Polices Google chargées en ligne : CLS mesuré avec repli, à reconfirmer avec réseau réel.
