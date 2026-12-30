# Rapport · La Chine (Namur) · variante raw-skills

Site de 4 pages et une 404 de marque : `dist/la-chine-namur/raw-skills/`. Direction : le plateau tournant de la salle.

## QA (phase 3)
Corrigé et vérifié par capture :
- carte au téléphone : haut des assiettes du carrousel rogné ;
- carte au téléphone : bouton d'ouverture des familles renvoyé à la ligne de façon irrégulière ;
- accueil au téléphone : cartes des signatures trop étroites (noms sur trois lignes) ;
- accueil au bureau : jeton 86 collé à l'en-tête ;
- maison au bureau : titre sur trois lignes.

Contrôles : build OK, `verifier-livraison.mjs` OK (111/111 prix, polices 57 Ko), R1 à R22 dans `CONTROLE.md`.

Restes connus :
- axe (QA-build) signale un contraste de 4,36:1 dans le pied KYW sur la page d'erreur brute du serveur de test ; le paquet commun n'est pas surchargé.
- L'audit signale des tirets dans le texte visible et des lignes de plats répétées ; non traités (plages horaires, rappel voulu des plats). Robots et sitemap : voir la racine du portfolio.
- Refero et web-typography, prévus par le harnais, n'ont pas été utilisés.
- LCP, CLS et survols : valeurs des phases précédentes, antérieures aux dernières retouches de style.

## Placeholders et éléments omis (formules client)
- Aucun contenu inventé ni bloc « à compléter » visible.
- Jours fériés : « fermé, sauf jour férié », sans statut ouvert ou fermé.
- Pas de photo nommée pour les plats non identifiables ; pas de frise (deux dates connues).
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page, `noindex`.
