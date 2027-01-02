# Rapport · li-micougni · raw-skills

Site de 4 pages et une 404, direction « l'ardoise gravée ». Sortie : `dist/li-micougni/raw-skills/`.

## QA
- Build OK, `verifier-livraison.mjs` OK. Audit de l'agent captures : 0 FAIL, 4 WARN (horaires répétés, corrigé ; robots.txt et sitemap : faux positifs sous sous-chemin).
- 0 erreur console et aucun débordement à 390, 768, 1280 et 1440. Contrôle R1 à R22 et corrections : `CONTROLE.md`.
- Limite : sur la 404, axe mesure la mention du pied KYW à 4,36:1 (seuil 4,5). Le composant `@kyw/footer` ne se surcharge pas dans un site ; à vérifier côté paquet.
- LCP mesuré sous 1 s en mobile (captures avant corrections, non remesuré).

## Éléments manquants, en formule client
- Menu de la semaine : « Prix sur place ».
- Horaires : « Du mardi 17 h au dimanche 17 h, fermé le lundi ». Les créneaux du midi et du soir sont à obtenir du restaurant.
- Privatisation, noms de l'équipe, avis : non présentés.
- Photos de plats sans nom confirmé : décrites, non nommées.
- Mention « Maquette KYW, certaines données sont illustratives » en bas de chaque page.

## Non fait
- Socle D (Refero, design.md lint et export, web-typography, Modern Web Guidance, skills Emil Kowalski) non téléchargé.
