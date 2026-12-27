# CONTROLE — panorama-citadelle · raw-skills (27/12/2026, phase 3)

Mesures : script Playwright hors dépôt (1440×900 et 390×844, DPR 2, 5 pages), captures pleine page, `verifier-livraison.mjs`, audit et captures de `QA-build.md`.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Treille, cime, guirlande, gravier visibles sur les 5 pages (captures). |
| R2 | tenu | Formes du plan rendues (liste des fonds par page) ; forme exclusive par page ; 2 photo/texte au plus, jamais consécutifs. |
| R3 | tenu après correction | Lieu : photo du héros portée à 620 px sous la carte de titre ; plan d'accès en 2 colonnes. 404 : treille vide voulue. |
| R4 | tenu | h1 à 1440 : 118 px (accueil), 92 px (intérieures). |
| R5 | tenu après correction | Rapport source / affiché ≥ 1,5 partout (salle du Lieu : 1,42 → 1,5). |
| R6 | tenu | Accueil : terrasse sous les platanes en couleur. |
| R7 | sans objet | Photos du lieu disponibles. |
| R8 | tenu | Bricolage 800 / Newsreader ; contenu ≥ 15 px (seules les flèches décoratives « ↗ » à 13,6–14,5 px) ; axe : 0 violation sur les pages du site (accueil, carte). |
| R9 | tenu | Gravier, marbre, sauge ; fonds alternés sur l'accueil ; matière treille / gravier. |
| R10 | tenu | Phase 2 : entrée, révélation, interaction, transition partagée, survols ≥ 2 propriétés (105 liens) ; 0 animation en mouvement réduit (revérifié). |
| R11 | tenu | 48 plats, navigation collante, rubriques insécables ; 7 844 px à 390 (seuil 6 000 réservé aux cartes > 60 lignes). |
| R12 | tenu | 53 valeurs de prix de donnees.json, 0 manquante sur la carte. |
| R13 | tenu | 3 plats avec prix sur l'accueil. |
| R14 | tenu | Aucune grille ni statut horaire ; phrase client. |
| R15 | tenu après correction | Phrase d'horaires doublée retirée (accueil : appel de fin ; infos : pied). |
| R16 | tenu | Numéro en grand une seule fois (infos, 144 px ; ailleurs 17 px). |
| R17 | tenu | 390×844 : marque, image, CTA (745–793 px) visibles ; aucun débordement sur 5 pages. |
| R18 | tenu après correction | Bas du h1 : carte 391, lieu 475 (était 560 pendant la correction, 553 avant), infos 307, 404 358. |
| R19 | tenu | `verifier-livraison.mjs` complet ; polices 57,1 Ko. |
| R20 | tenu après correction | Voir ci-dessous. |

## Relecture R20 (pleine page 1440 et 390)
- [x] Plan d'accès : « n° 82 » coupé au bord et « Route Merveilleuse » barré par le tracé — corrigés.
- [x] Guirlandes du 404 et de l'appel d'accueil repliées en une ampoule coupée au bord gauche — corrigées.
- [x] Bandes noires autour de la scène d'accueil à 1440 — passées en gravier, voile et treille alignés sur la photo.
- [x] Carte : case vide en fin de grille (Boissons sur 2 colonnes) ; prix du menu des fêtes sur une ligne à 1440.
- [x] Colonnes, tableaux de rubriques, boutons, pied du restaurant et pied KYW : rien d'autre relevé.
