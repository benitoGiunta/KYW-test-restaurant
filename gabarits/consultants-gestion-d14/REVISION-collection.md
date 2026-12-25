# Révision finale (revue de collection) · consultants-gestion-d14

Source : section « d14 » de `data/portfolio-consultants-gestion/REVUE-COLLECTION.md` et défauts communs 1, 2 et 6.
Port 5506 (arrêté en fin). Mesures : script Playwright `launch` (browser.mjs), captures 1440×900, 1280×720, 1024×768
et 390×844, en mouvement normal et réduit.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | Supprimer « Chiffre déclaré par le cabinet. » (accueil) et la note du registre (/etudes-de-cas/) | fait | grep dans `dist/gabarits/consultants-gestion-d14/` : 0 « déclaré par le cabinet », 0 « publie sur son site ». Le registre s'intitule « Opérations 2026 : 28 », la plaque dit « Opérations 2026 : 28 » et « 9 cas suivis » (ni « publiés », ni la source). Fiches : « N opérations en 2026 », « N cas suivis », h2 « Cas accompagnés ». |
| 2 | F0 design | Épinglage : le H1 passait sous l'en-tête. Épingler sous l'en-tête, seulement choix + panneau + ligne | fait | `motion/ligne.ts` : `trigger` et `pin` = `[data-reseau]`, `start: top <en-tête + 12>px`. 1440, défilement 270 et 540 : h1 à −174/−43 puis −444/−313 (sorti), bloc choix à 89 (en-tête 77 + 12). 1024 : choix à 89 à 461 et 768. 1280×720 : idem. Le titre n'est jamais figé sous l'en-tête. |
| 3 | F1 design | Ligne des cinq stations sous le pli à 1440 | fait | h1 resserré (≥ 900 px : `min(--t-xxl, 4rem, 7,4vh)`, 24em, deux lignes à 1440), panneau sans hauteur minimale, rang et temps empilés dans la colonne gauche, titre du temps à `clamp(2,25rem, …, 3,5rem)`. Stations avant/après à 1440×900 : 947-993 → 718-764 ; 1280×720 : 793-838 → 680-725. À 1024×768 : 871-915 → 784-827 (encore 16 px sous le pli, la revue ne visait que 1440). |
| 4 | F1 créativité | « Cas suivi : Yvelec » montrait une liste générique aux temps 3 et 4 | fait | `data/parcours.ts` : plus de `deroule` d'expertise. Temps 3 = « Rôle du cabinet », tiré de `transactions[].role` du même titre (seul SI-HBEL l'a : « Conseil de l'acquéreur ») ; temps 4 = « Intervention » = `references[].intervention` réduite à son fait (`fait()` de `metier.ts` : « a eu le plaisir / est ravi / est fier d'avoir accompagné » → « a accompagné », sans « avec succès » ni « ! ») ; temps 5 = issue. Yvelec au temps 3 : rien du cas (donnée absente), seul le texte du temps (capture `a1440-t3`). |
| 5 | F1 design | Pavé vert des fiches = H1 répété ; y mettre la place de la mission sur les cinq temps | fait (4 fiches) / adapté (4) | `Plaque.astro` : prop `etendue` (plusieurs stations actives, flèche au milieu). Cession, acquisition, transmission familiale, levée de fonds (déroulé « Préparation / Action » au dossier) : « Place de la mission dans les cinq temps », « Temps 3 et 4 sur 5 », ligne des cinq temps, Préparation et Mise en œuvre actives. Les 4 fiches de conseil financier ont `deroule` vide : les situer sur les cinq temps serait inventé ; leur plaque dit « Expertise k sur 4 » avec la ligne de leur famille (liens), plus le H1. Donnée ajoutée à `client/a-demander-au-client.md`. |
| 6 | F1 contenu | /etudes-de-cas/ : neuf blocs identiques sans année | fait | Chaque carte : « 2026 · expertise · secteur », client, une ligne d'issue (première phrase de `resultat`, trois lignes au plus, dépliée à l'ouverture du cas ; R-Medic, sans `resultat` : son intervention réduite, pas de bloc « Issue »), puis « Le cas en entier » replié (situation, intervention, suite). Captures `etudes1440`, `etudes390`. |
| 7 | F1 usabilité | Mouvement réduit 1440/1024 : seul le temps 1 visible | fait | Le panneau n'existe qu'avec `html.motion` ; en mouvement réduit et sans JS, les cinq fiches restent sous leurs stations (texte du temps + ligne du cas). Fiches visibles : 1 → 5 à 1440, 1280 et 1024 ; 390 inchangé (5). Mouvement normal inchangé (panneau, 1 vue). |

Contrôle final : `qa/controle-revision.json` : **0 FAIL**, 6 WARN (5 `page-pauvre` des fiches de conseil et de
transmission familiale, matière du dossier épuisée ; 1 `phrases-copiees-accueil` sur /contact, libellés « Demander un
entretien à <commune> » du composant bureaux), identiques à la révision 2. scrollWidth = largeur à 1440, 1280, 1024, 390.
`apercu.png` recopié (haut de l'accueil changé).

Fichiers : `src/pages/index.astro`, `src/components/LigneParcours.astro`, `src/motion/ligne.ts`, `src/data/parcours.ts`,
`src/data/metier.ts` (`fait`), `src/components/Plaque.astro` (`etendue`), `src/pages/expertises/[id].astro`,
`src/pages/etudes-de-cas/index.astro`, `apercu.png`.
