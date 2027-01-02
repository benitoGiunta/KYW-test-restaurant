# Contrôle D5 · casa-mia-vedrin raw-skills (phase 3, 01/01/2027)

Mesures : scripts Playwright hors dépôt à 1440, 1280, 768, 390 ; captures dans `.shots-casa-mia-vedrin-raw-skills-qa/`.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | coupole et carreaux : héros, têtes de page, pied, plan |
| R2 | tenu | motifs conformes à PLAN-SECTIONS.md (relu sur captures) |
| R3 | tenu | 1440 : titre, voûte concentrique et deux coupoles remplissent le pli (la voûte ne traverse plus le titre) |
| R4 | tenu | h1 seul très grand élément du pli, à 1440 |
| R5 | tenu | agrandissement réel (recadrage compris) ≤ 1,14 à toutes les largeurs ; écart : plateaux 02 à 768 px (940 px source pour 674 affichés, ratio 1,39) |
| R6 | tenu | salle et pizza au four dans le pli |
| R7 | sans objet | photos du dossier disponibles |
| R8 | tenu | deux familles (2 fichiers, 53,6 Ko) ; aucun texte < 14 px |
| R9 | tenu | 3 aplats : anthracite, crème, brique |
| R10 | tenu | 83 liens survolés, 0 sans changement (pied KYW exclu) ; transition vue en 4 images (fondu puis page carte) |
| R11 | tenu | carte à 390 : 4 818 px (< 6 000) |
| R12 | tenu | prix lus depuis les données ; 62 montants affichés à 1440 hors familles repliées |
| R13 | tenu | 4 plats avec prix sur l'accueil |
| R14 | tenu | notes d'avis, citation et e-mail non affichés |
| R15 | tenu | tableau d'heures sur Venir seulement ; résumé au pied |
| R16 | tenu | une seule action (appeler) par écran, répétée par l'en-tête ; numéro géant une fois (Venir) |
| R17 | tenu | 390×844 : bas du bouton d'appel à 754 px |
| R18 | tenu | h1 intérieurs sous 500 px à 1440 |
| R19 | tenu | `verifier-livraison.mjs` : liste complète ; `twitter:card` ajouté |
| R20 | tenu | voir ci-dessous |
| R21 | tenu | 0 glyphe d'icône dans le texte rendu |
| R22 | tenu | aucun débordement à 390, 768, 1280, 1440 ni après 390 → 800 → 390 |

## R20, composant par composant (1440 et 390)
- En-tête, boutons, liens : lisibles. Héros : corrigé (voûte, pizza mobile). Liste des plats, colonnes, familles de carte, index : alignés.
- Tableau d'heures : lisible, pastille « aujourd'hui » lisible. Plan : libellé de rue corrigé. Pied KYW : non modifié.
- 404 du site : conforme. L'alerte de contraste du rapport « captures » sur `404/` vient de la page par défaut du serveur de test (lien « la page d'accueil » absent de notre 404.astro).
