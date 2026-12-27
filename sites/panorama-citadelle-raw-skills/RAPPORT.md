# RAPPORT — Le Panorama · variante raw-skills (27/12/2026)

## QA
- Build : passe. `verifier-livraison.mjs` : R19 complet.
- Audit initial : 0 FAIL, 8 WARN (phrase répétée : corrigée ; images lourdes : qualité passée à 62, la plus lourde reste une variante AVIF 2048 d'environ 670 Ko ou moins ; robots.txt et sitemap : faux positifs sous `base`).
- Contrôle R1 à R20 et relecture visuelle : `CONTROLE.md`.
- Non remesuré après corrections : survols et transition de page (vérifiés en phase 2, règles non modifiées), LCP.
- La violation de contraste « 404 » de l'audit porte sur l'adresse inconnue servie par le serveur local, pas sur une page parcourue du site (à 0 violation sur accueil et carte) ; elle n'a pas été revérifiée.

## Éléments manquants, à dire au client
- Horaires du service : « Horaires du service du jour par téléphone. »
- Logo : à fournir (le nom est composé en texte).
- Desserts : non listés.
- Sole : « Prix du jour ».

## Placeholders
Aucun texte de remplissage. Le plan d'accès est schématique (non géographique).

## Non fait
- Reste du socle D (Refero, DESIGN.md lint/export, web-typography, Modern Web Guidance).
- `pnpm index` et publication : laissés à la session mère.
