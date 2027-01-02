# Contrôle D5 · brasserie-126-raw-skills (phase 3)

Mesures : scripts Playwright hors dépôt (1440, 1280, 768, 390, 320 × 5 pages), axe 4.14, `verifier-livraison.mjs`.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Plaque, Imposte, Enfilade, Corniche sur les pages (captures 1440/390). |
| R2 | tenu | Une forme propre par page : coupe (accueil), trois fenêtres (maison), ardoise sous imposte (carte), tableau et plan (infos). |
| R3 | tenu, réserve | Accueil : h1 bas 341, adresse et actions centrées, porte jusqu'au pied d'écran. Carte : en-tête descendu et plaque ajoutée ; la colonne gauche garde environ 200 px sous la plaque. |
| R4 | tenu | h1 accueil environ 245 px à 1440. |
| R5 | tenu | Photo 851 px affichée à 560 px au plus (rapport 1,52). |
| R6 | tenu | Plat et verre dans l'imposte du premier écran. |
| R7 | sans objet | Une photo exploitable. |
| R8 | tenu | Bodoni Moda (opsz 18) et Poppins ; aucun texte sous 15 px à 320-1440 ; axe sans violation de contraste dans le site. Le pied KYW (#6b787d, 4,36:1 sur la 404) vient du paquet, non modifiable. |
| R9 | tenu | Pierre, nuit, sable, accent rouge vin, grain, corniche. |
| R10 | tenu | Entrée, tracé des rayons, enfilade allumée, view-transition (planche captures). 93 liens survolés ; les 3 liens de page courante, à 1 propriété, ont reçu une seconde (filet 4 px, mesuré sur « La carte »). |
| R11 | tenu | Moins de 15 lignes, une composition ; hauteur mobile 2929 px. |
| R12 | sans objet | Aucun prix dans donnees.json ; « Les prix sont affichés sur place ». |
| R13 | tenu, sans prix | Viandes grillées, poisson, suggestions, tapas, cocktails sur l'accueil. |
| R14 | tenu | Ni statut ouvert/fermé ni champ contradictoire. |
| R15 | tenu | Horaires retirés de l'appel de l'accueil (répétés au pied) et du pied sur infos (tableau). |
| R16 | tenu | Un bouton plein par écran ; numéro en grand sur infos seulement. |
| R17 | tenu | 390×844 : h1 bas 217, CTA bas 570, image visible. |
| R18 | tenu | h1 bas à 1440 : carte 469, maison 484, infos 443, 404 467. |
| R19 | tenu | `verifier-livraison.mjs` vert, polices 30 Ko, og.png recomposé. |
| R20 | tenu | Relecture ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans dist. |
| R22 | tenu | scrollWidth = largeur à 320, 390, 768, 1280, 1440 et 390 → 800 → 390. |

## Relecture R20 (défauts trouvés, corrigés et recapturés)
- Chiffre 4 illisible (« 0478 » lu « 0178 », « 404 ») : police reprise à une taille optique basse.
- Titre de la coupe masqué par le toit à 1440.
- Rayons sur les titres (maison, infos, ardoise).
- « Suggestions » collé à sa note.
- og.png : titre recouvert par la porte, police de repli.
- Vides du premier écran (accueil, carte).
- Surtitre mobile et légende du plan à 13 px.
- axe : nom du lien de marque, en-têtes de ligne vides du tableau en mobile.

## Sections et photos
Les formes rendues suivent PLAN-SECTIONS.md. Photo unique : point focal 60 % 55 % visible à 390 et 1440, aucun agrandissement, aucun texte posé sur la photo hors bas du h1.
