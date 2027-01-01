# ETAT grill-des-amis raw-skills · publication (01/01/2027)

## Fait
- Build de contrôle OK (scripts/build-site.mjs), elaguer-dist puis verifier-livraison OK (R19).
- REVUE-2 PUBLIABLE (0 F0, 0 F1) : F2 et F3 non traités, laissés au suivi.
- index.mjs régénéré ; commit 5a633220e poussé sur claude/laughing-wozniak-vxc1fo (pas sur « publication »).
- Vérification locale (port 4620, arrêté) : footer KYW présent, lien dans l'index.

## Reste
- Rien de bloquant. Corriger F2-1 (cocktail dans « Trois plats ») et F2-2 (L'ENTRECÔTE à 320 px) si une passe future le demande.

## Pièges
- git pull --rebase échoue si l'arbre est sale : les fichiers générés (suivi, dist/index.html) entrent en conflit ; les régénérer avec scripts/index.mjs.
- dist/portfolio/cdm.json n'est pas à committer (régénéré, fichier JSON corrompu lors d'un autostash).
