# Rapport QA · le-54 · raw-skills (2027-01-01)

Build : OK (5 pages), `verifier-livraison.mjs` OK. Contrôle R1-R22 : `CONTROLE.md`.

## Audit (agent « captures », avant corrections)
0 FAIL, 2 WARN (`robots.txt`, sitemap non détecté alors que `sitemap-index.xml` existe). LCP mobile environ 1 s, CLS 0. La violation de contraste relevée « sur la 404 » vient de la 404 racine `dist/404.html` servie par `serve.mjs`, pas de ce site. L'audit n'a pas été relancé après les corrections.

## Corrections de phase 3
Titre d'accueil recadré hors de la photo ; ponctuation de la citation ; flèche du plan ; équilibrage des titres ; losange de la maison à 390 ; photo sur la 404 ; `sizes` de deux images ; un fond de section en trop sur infos.

## Placeholders et éléments absents (à valider avec le restaurant)
- Lundi : le site dit « appelez-nous ».
- Heures de fin de service non affichées ; seules les dernières commandes (13 h, 20 h) le sont.
- Menu 4 services à 65 € (un guide indique 62 €).
- Menu 2 services non affiché.
- Note Gault&Millau non chiffrée.
- Maquette KYW : mention en bas de chaque page.
