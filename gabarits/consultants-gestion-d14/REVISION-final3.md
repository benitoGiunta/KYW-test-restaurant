# REVISION final3 · consultants-gestion-d14

Verdict calculé : A_REVISER (note stricte 6,7). Corrections traitées dans l'ordre F0, F1, puis F2, F3 bon marché.
Preuves : `.logs/consultants-gestion-f3-{mesure,pin,pin2,controle}.log`, captures dans le scratchpad (`consultants-gestion-f3/`).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 7 | F0 | 1024 réduit : « Premier contact » flotte au milieu | **fait** | Cause : `.est-active .station__bouton` (≥ 900, centré) l'emportait par spécificité sur la frise verticale 900-1279. Sélecteurs `.stations .station …` : boutons 1 et 2 à x = 68 px tous deux (mesure), même forme que les autres stations. |
| 8, 2 | F1/F2 | Panneau plus haut que l'écran, milieu vide | **fait** | Vue en `align-content: start` (titre puis texte), texte à `--t-m`, panneau sans `flex: 1` ; fenêtres ≤ 800 px de haut resserrées. Panneau à 0 % : 468-806 à 1440×900 (entier), 427-707 à 1280×720, 521-788 à 1024×768 (texte visible dès 652). Épinglé : bas max 653 (1440), 698 (1024), 619 (1280). Le bloc épinglé garde sa hauteur d'écran et prend le fond crème (sinon la section suivante passait sous le panneau). |
| 1 | F1 | Textes de cession sous « Je reprends » / « Je lève des fonds » | **fait** | `parcours.ts` `TEXTES` : Réflexion, Préparation, Mise en œuvre, Bouclage réécrits pour l'acquéreur et pour la levée de fonds (matière de la méthode, ni délai ni livrable) ; panneau et fiches de station en `data-pour`. Capture au bouclage « Je reprends » : « …vous prenez la tête de l'entreprise reprise ». |
| 9 | F1 | Dossier : rien à la Préparation, acquis réduits aux intitulés | **fait** | `PIECES` : une pièce par temps pour chacun des trois cas (Yvelec, SI-HBEL/Stassart, Houppe), toutes tirées de `donnees.json` ; les pièces acquises restent lisibles (petit corps). Mesure : 5 lignes au bouclage, dossier entier dans le panneau. |
| 4 | F3 | Historique rangé sous « Réflexion » | **fait** | Intitulés = nature de la pièce (« Le projet », « L'entreprise présentée », « Les repreneurs », « L'issue »), plus « Situation ». |
| 10 | F1 | Fiches Transactions : « Temps 3 et 4 sur 5 » + déroulé à 2 stations | **fait** | Une seule ligne « Les cinq temps d'un projet : <situation> » : Préparation et Mise en œuvre = déroulé propre (données), les trois autres = première phrase du temps pour ce projet (transmission familiale : textes de cession). Plaque = place dans la famille, pour toutes les fiches. |
| 11 | F2 | Fiche cession : six textes entiers | **fait** | Carte = nom (lien vers le cas), métier, une phrase d'issue. |
| 12 | F2 | Études de cas : mur de texte | **fait** | Carte = type, nom, issue en `--t-m` ; « Situation et intervention » replié. |
| 13 | F2 | Interventions génériques | **non fait** | Le dossier ne dit que « Closing a accompagné… » et `duree` est vide : rien n'est inventé. Le rôle (conseil du cédant / de l'acquéreur) s'ajoute quand le registre le donne. Demande ajoutée à `client/a-demander-au-client.md`. |
| 14 | F2 | Bande « 23 » petite | **fait (dans la contrainte du h1)** | Bande plus haute, ligne de 4 px, 23 stations de 22 px (une sur cinq pleine) ; le chiffre reste sous le h1. |
| 15 | F2 | Totaux sans cadre | **fait** | « Transactions M&A réalisées au classement FUSACQ 2025 » ; ligne « Sur ce site : 28 opérations publiées par le cabinet en 2026, dont 9 racontées en études de cas » ; fiches : « N des 28 opérations publiées en 2026 », « N cas racontés ». |
| 16 | F2 | Fiches finance sans exemple | **non fait** | Livrables, cas et exemples sont `null` au dossier pour ces quatre expertises ; une fourchette illustrée serait une donnée inventée. Déjà demandé au client. |
| 17 | F2 | /cabinet : fiches inégales | **fait** | Portrait + nom + rôle seulement ; biographie, certifications et coordonnées dans « Parcours et coordonnées ». |
| 18 | F2 | Libellés de ligne sur deux rangs (1440) | **non fait** | Plafond de réponses ; la fiche cession porte désormais la ligne des 4 expertises de la famille (plus courte), /cabinet inchangé. |
| 19 | F3 | Téléphone coupé (/proposition) | **fait** | Espaces insécables dans le numéro. |
| 20 | F3 | Vide sous « La suite » (390) | **non fait** | Plafond de réponses. |
| 21 | F3 | 404 : boutons inégaux | **fait** | Sous 600 px, actions en grille pleine largeur. |
| 6, 22 | F3 | Portraits surdimensionnés | **fait** | `Portrait.astro` : `sizes` 88px sous 600 px, variantes 176/320/480 (`Personne.astro` transmet `largeurs`). WARN image-surdimensionnee disparu. |
| 3 | F3 | Filet à stations sur /etudes-de-cas | **non fait** | Écart volontaire maintenu (trait réservé aux séquences). |
| 5 | F3 | Blocs sans source | **reporté au client** | Déjà dans `a-demander-au-client.md`. |

## Contrôle final
Rebuild puis `controle-gabarit` (port 5506) : **0 FAIL**, 5 WARN (page-pauvre 4, phrases-copiees-accueil 1) → `qa/controle-revision.json`.
Bilan : 16 corrections faites, 6 non faites ou reportées (3, 5, 13, 16, 18, 20).
- `apercu.png` recopié (capture 1440×900 du haut de l'accueil après révision).
