# ETAT · makimono-raw-skills · publication (01/01/2027)

## Fait
- Build `sites/makimono-raw-skills` OK (5 pages, footer KYW présent), `scripts/index.mjs` OK (135 restaurants, 60/60 variantes).
- Commit `37190264d` « Termine makimono : raw-skills » poussé sur `claude/laughing-wozniak-vxc1fo` (fast-forward vérifié). Branche « publication » non touchée.
- Vérification locale (serveur port 4620, arrêté) : footer présent sur `/makimono/raw-skills/`, lien présent sur l'index.

## Reste
- Rien pour la publication. Revue REVUE-3 : A_CORRIGER, sans F0/F1 restant (F2-1 : débordement 3 px à 320 px, non traité).
- Ouvrir `pickup.deliverect.com/makimono/` dans un navigateur (REVISION-2).

## Pièges
- Le `pull --rebase --autostash` a conflit sur `dist/index.html` (généré). Un autostash (stash@{0}) reste dans le dépôt : contient les modifications non commitées d'avant (donnees.json, dossier.md, pnpm-lock.yaml, suivi et cdm régénérés). À examiner avant de le supprimer.
