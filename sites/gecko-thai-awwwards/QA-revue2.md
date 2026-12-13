# QA revue 2 : gecko-thai / awwwards (partiel)

Statut : INCOMPLET. Build OK (dist/gecko-thai/awwwards/). Serveur sur port 4512 (4502 déjà occupé). Capture crawl encore en cours au moment de l'écriture (PID 12112, journal .logs/gecko-thai-awwwards-revue2-shoot.log). Audit non relancé après échec du premier essai (serveur 4502 absent) : à refaire.

## Page d'accueil (/gecko-thai/awwwards/)
- Captures : .shots-gecko-thai-awwwards-revue2/home/ (report.json présent)
- Planche : non générée
- Console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation, 0 sérieuse, 28 contrastes à vérifier (needs review)
- CLS : 0 (bureau et mobile)
- LCP : bureau 96 ms (img) ; mobile 1380 ms (img, throttled)
- Débordement horizontal : aucun (bureau et mobile)
- Petites cibles tactiles : lien e-mail info@geckothai.be (bureau 153x22, mobile 137x20)
- Éléments WebGL cachés : aucun
- Clavier : ordre des arrêts relevé dans report.json (keyboard.stops)
- Hover : cibles relevées (h-01 « Commander », primary)
- Reduced motion : 0 texte caché, pas de mouvement

## Autres pages
- Page carte (/gecko-thai/awwwards/carte/) : capture en cours, pas de report.json au moment de l'écriture.
- Autres pages du crawl : non encore traitées.

## Audit (audit.mjs)
- Non disponible : première exécution impossible (serveur 4502 absent). Relance à faire après fin de la capture.

## Planches
- Non générées (python3 scripts/planche.py à lancer par dossier une fois les captures finies).
