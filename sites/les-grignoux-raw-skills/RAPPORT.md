# RAPPORT · les-grignoux · raw-skills (02/01/2027)

## QA
Build : exit 0, 5 pages. Détail R1 à R22 dans CONTROLE.md.

Corrigé en phase 3 :
- contraste du surtitre du billet et des détails de la carte sur ardoise ;
- logo d'en-tête posé sur un fond clair ;
- panoramas mobiles recadrés en 2 / 1 (73 px de haut avant) ;
- label allaitement plus agrandi en mobile ;
- cartons des valeurs sans orphelin ;
- heures « 12 h à 14 h » ;
- téléphone de la page Infos à 96 px ;
- transition de page sans superposition du titre et du chapeau ;
- index de carte remis au début en haut de page.

## À faire avant publication
`bash scripts/elaguer-dist.sh dist/les-grignoux/raw-skills`, puis `node sites/les-grignoux-raw-skills/verifier-livraison.mjs dist/les-grignoux/raw-skills`.
Le dernier build n'a pas été élagué : un contrôle de sécurité a refusé une commande groupée qui contenait l'élagage (il supprime des fichiers), et il n'a pas été relancé. En attendant, dist contient 6 jpg non référencés (3,7 Mo au total) et R19 échoue.

## Limites
- axe et audit.mjs n'ont pas été relancés après corrections.
- WARN restants de l'audit initial : tirets des plages horaires (voulus), robots.txt.

## Éléments manquants (formules client)
- Horaires de janvier à mars : « appelez-nous avant de venir ».
- Réservation : on vient sans réserver.

Placeholders : aucun.
