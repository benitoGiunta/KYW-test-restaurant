# ETAT · le-ponti-2 · raw-skills · publication (test)

## Fait
- Build de contrôle OK (build-site.mjs), index regénéré (dist/index.html, suivi).
- Commit f8f9080de poussé sur claude/laughing-wozniak-vxc1fo (site, dist/le-ponti-2/raw-skills, index, suivi).
- Vérification locale (serve.mjs port 4620) : page raw-skills contient kyw-footer ; index contient le lien. Serveur arrêté (PID noté).
- Gate : REVUE-3 = PUBLIABLE (0 F0, 0 F1).

## Reste
- Rien pour la publication. F2-11 (indicateur téléphone) à corriger à la prochaine retouche.

## Pièges
- Rebase : conflits sur data/suivi.html, dist/index.html, dist/suivi/index.html (fichiers générés) ; résolus en relançant scripts/index.mjs.
- Arbre sale hérité : dist/portfolio/cdm.json modifié, non commité (hors périmètre).
