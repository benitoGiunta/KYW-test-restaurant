# Rapport QA, pepite raw-skills (01/01/2027)

## QA
Audit agent captures : 0 FAIL, 2 WARN (robots.txt, sitemap : faux positifs sous base). 404 capturée = réponse brute du serveur ; la 404 du site (404.html) a été contrôlée à part.
Plan de sections : rendu conforme à PLAN-SECTIONS.md. Détail des règles et des corrections : CONTROLE.md.

## Reste à faire (une commande)
`bash scripts/elaguer-dist.sh dist/pepite/raw-skills` puis `node sites/pepite-raw-skills/verifier-livraison.mjs` : le build réémet les originaux .jpg non référencés dans dist (environ 9,8 Mo au total) et le contrôle R19 échoue tant qu'ils y sont.
Le dossier temporaire `sites/pepite-raw-skills/dist/` n'a pas été supprimé. La suppression a été refusée par le contrôle de sécurité de la session.

## Placeholders et éléments absents (formules client)
- Fêtes : « les horaires peuvent changer : un message avant de venir ».
- Colis cadeaux : composition et prix en boutique.
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.
