# ETAT, La Chine awwwards, fin de phase 3 (QA)
## Fait
Corrections QA (contraste du pied cinabre, nom accessible du logo, description sous 160, doublons de réservation, cibles tactiles), build passe, audit 0 FAIL, captures ciblées accueil et réservation propres. RAPPORT.md à jour.
## Reste
Passe jury indépendante (critique neuf) non faite faute d'outil Agent ; contraste de `.kyw-footer__note` sur la 404 à revoir dans le paquet partagé si confirmé ; OG.png non régénéré.
## Pièges
`shoot.mjs` d'une page dure environ 2 min (lancer en fond) ; `rm -rf $VAR` refusé par la garde : chemin littéral.
