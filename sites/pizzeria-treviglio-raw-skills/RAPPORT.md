# RAPPORT — pizzeria-treviglio, variante raw-skills (01/01/2027)

## Livré
Accueil, carte, four, infos et 404 de marque. Build, élagage et `verifier-livraison.mjs` passent.

## QA
- Contrôle R1 à R22 : `CONTROLE.md`.
- QA-build (avant corrections) : 0 erreur console, CLS 0, axe 0 sur accueil et carte ; audit 0 FAIL, 7 WARN.
- WARN restants : tirets des plages horaires (voulus) ; robots.txt et sitemap à vérifier au déploiement (maquette noindex).
- La violation axe de la « 404 sonde » porte sur la page d'erreur du serveur de test, pas sur la 404 du site.
- Survol non refait sur tous les liens après les corrections (seul l'affichage `inline-block` a changé).
- Mesures LCP et FPS non refaites après les corrections (CSS et texte seulement).

## Placeholders et éléments manquants (formules client)
- Boissons et desserts : « Prix affichés sur place ».
- Avis : « Avis d'un client », plateforme non indiquée.
- Aucun statut ouvert/fermé ni fermeture annuelle affichés (non connus).
- Aucune histoire datée de la maison : la page « Le four » la remplace.
- Plan d'accès stylisé, avec lien d'itinéraire réel.
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.
