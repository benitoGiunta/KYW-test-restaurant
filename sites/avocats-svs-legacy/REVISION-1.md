# Révision 1 · SVS Avocats · legacy

| id | décision | changement | preuve |
|---|---|---|---|
| R1 (F0) | corrigé | `mentions.astro` : lien vers `https://avocats.be/deontologie` | grep dans `dist/`, curl 200 |
| R2 (F2) | corrigé | `index.astro` : lien vers `https://avocats.be/aide-juridique` | grep dans `dist/`, curl 200 |
| R3 (F2) | corrigé | `index.astro` : phrase de deuxième ligne coupée en deux | grep dans `dist/` |
| R4 (F2) | corrigé | `index.astro` : chapeau des matières reformulé | grep dans `dist/` |
| R5 (F2) | corrigé | `page.css` : logo 110 / 96 / 80 px ; barre mesurée 94 / 84 / 73 px, menu mobile et hauteur du héros ajustés ; `base.css` : `scroll-padding-top` 6.5rem | mesure Playwright, capture 1440 et 375 |
| R6 (F2) | corrigé | `page.css` : sous 60rem, trait après l'adresse, 40 px ; au bureau 55 % (250 × 156 à 1440) ; sous 22.5rem, espacements du héros resserrés | bas de l'adresse : 530 (320×568), 504 (360×640), 592 (375×667 et 390×844) ; aucun débordement de 320 à 1440 |

F3 (R7 à R9) : hors périmètre de cette passe, non traités.

sloplint (`src` + URL d'accueil) : 0 FAIL, 0 WARN, 13 REFLEX. Build : OK.
