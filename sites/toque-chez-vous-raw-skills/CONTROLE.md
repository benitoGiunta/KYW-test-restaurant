# Contrôle D5 : toque-chez-vous / raw-skills (phase 3, 30/12/2026)

Mesures : scripts Playwright hors dépôt, 6 pages à 390, 768, 1280 et 1440 ; captures pleine page à 1440 et 390 (reduced motion).

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Liseré, col, pression présents sur chaque page (captures). |
| R2 | tenu | Motifs distincts : scène, liste cousue, photo large ; familles en grilles ; portant ; frise et citation ; plan d'accès (PLAN-SECTIONS.md). |
| R3 | tenu | Premier écran 1440 composé sur les 6 pages (captures). |
| R4 | tenu | h1 accueil 124 px à 1440. |
| R5 | tenu, sauf logo | Scène tartare plafonnée à 1066 px (source 1600) ; autres photos sous largeur source / 1,5. Logo en-tête 72 px pour 96 px de fichier généré (source 900 px). |
| R6 | tenu | Héros : sauce versée par le chef. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Aucun texte sous 15 px hors pied KYW ; contrastes calculés sans écart (hors texte sur photo, vérifié à l'oeil). |
| R9 | tenu | Trois fonds (encre, nappe, bois), accent rose, matière sergé. |
| R10 | tenu | 121 liens survolés, 0 sous 2 propriétés ; transition sans superposition illisible (captures d-90) ; coupé en reduced motion. |
| R11 | tenu après correction | Familles et index collant ; fiches repliables, fermées en mobile (ouvertes sans JS) : 5 594 px à 390. Pas de filtre (écart). |
| R12 | tenu | 25, 58, 72, 75, 82 € tous présents. |
| R13 | tenu | Trois formules et un plat chacune sur l'accueil, prix des fêtes. |
| R14 | tenu | Pas d'horaires inventés ; offre des fêtes conditionnée à la date de build. |
| R15 | tenu | Menu des fêtes complet seulement sur Cadeaux (prix rappelés sur l'accueil). |
| R16 | tenu | Numéro en grand une seule fois (devis, 128 px) ; 17 px ailleurs. |
| R17 | tenu | 390×844 : marque, image, h1 et CTA à l'écran (capture). |
| R18 | tenu | h1 intérieurs à 199-495 px à 1440. |
| R19 | tenu | verifier-livraison.mjs OK (polices 49,2 Ko). |
| R20 | tenu après correction | Voir RAPPORT.md. |
| R21 | tenu | 0 glyphe dans dist/. |
| R22 | tenu | 0 débordement à 390, 768, 1280, 1440 et après 390 → 800 → 390. |
