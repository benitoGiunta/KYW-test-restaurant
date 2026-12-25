# Révision 2 · consultants-gestion-d12 « Roadshow » (jury p2, A_REVISER 6,4)

Verdict recopié dans JURY-2.md. Build OK ; `controle-gabarit` (qa/controle-revision.json) : **0 FAIL**, 1 WARN
(contraste /expertises/acquisition/ @1440, fond non uni : titre au pas de défilement sous l'en-tête collant, même artefact
que ci-dessous). apercu.png recopié (le haut de l'accueil a changé). Serveur 5502 arrêté. Rien de commité.
Preuves : scripts Playwright `<scratchpad>/consultants-gestion-d12/` (mesure.mjs, captures.mjs, dbg.mjs).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1, 10 | F2/F1 | « Organisation/coordina-tion » coupé | Fait : coupure permise après « / » (`/\u200b`) dans les titres de planche (accueil, fiches) et le déroulé de /expertises | capture /expertises/cession/ à 1280 : « Organisation/ » puis « coordination de tout le processus de cession » |
| 8, 5 | F1/F3 | Carte de tête réduite à un chiffre au téléphone | Fait : planche index retirée sous 768 (TeteCollection) ; le titre de page reste en tête | `display: none` mesuré à 390 sur /expertises/cession/, scrollWidth 390 |
| 9 | F1 | Vocabulaire « planche » visible | Fait : « Expertise 3 sur 8, déroulé en 9 étapes », « Parties à remplir », « chaque partie tient en quelques champs », 404 « Page absente », « aucune page », « Le reste du site est rangé par sujet » ; libellés ARIA (« Étape 05 : … ») et phases « Expertises » | grep du texte visible de dist/ : 0 « planche » hors script |
| 11 | F1 | Notes de vérification exposées | Fait : /etudes-de-cas et /cabinet : « 23 transactions M&A réalisées, classement FUSACQ 2025 (…) » assumé, source en petite note (« Source : closing.be, classement publié par FUSACQ ») ; phrase « ne se confond pas… deux sources distinctes » supprimée ; registre « que nous publions » ; accueil : « dans ses propres mots » supprimé | grep dist/ : 0 occurrence |
| 12 | F1 | Rangée arrêtée au milieu d'une carte | Fait : ≥ 1024, fenêtre de la rangée bornée aux marges de page et trois planches exactement (`(100% − 2 gouttières) / 3`) : centrée sur une planche, la rangée s'arrête sur le bord des voisines ; la signature (05 au centre) est gardée | mesure aux positions 01, 05, 08, 12 à 1440 et 1024 : 0 planche partielle, planche active = visée ; 390 inchangé (paquet tactile voulu) |
| 13 | F2 | H1 en 5 lignes, colonne étroite | Fait : ≥ 1024, titre en haut sur toute la largeur, chapeau et bouton dessous en rangée, rangée des planches en dessous | h1 2 lignes à 1440 (118 px) et 1024 (83 px), 3 à 390 ; capture a-1440-top |
| 14 | F2 | Même ardoise partout, corps petit | Fait : fonds alternés (/expertises : 2e famille en foncé ; fiche : « Au premier échange » foncé, registre clair ; /etudes-de-cas : dossiers foncé, registre clair ; /cabinet : équipe foncé, bureaux clair) ; corps 17 → 20 px à 1440 ; temps fort de /etudes-de-cas = le chiffre 23 en grand (sous le h1) | captures cas-1440, controle 0 FAIL contraste |
| 15, 4 | F2/F3 | Cartes de levées : communiqué tronqué, cartes vides | Fait : une phrase entière par levée tirée du contexte, de l'intervention et du résultat (R-Medic, Houppe) ; Carrières et Thelis : secteur + phrase limitée à ce que dit le dossier (titre, secteur) ; plus aucun « … » ni « ravi d'avoir » | grep dist/index.html « Monsieur Stéphane » / « ravi d » : 0 |
| 16 | F2 | « Contexte, intervention et suite » sans signe | Fait : chevron qui pivote à l'ouverture, libellé souligné « Lire le dossier : intervention et suite », état ouvert visible (le résumé n'est plus masqué) | capture cas-1440 |
| 17, 2 | F2/F3 | Dossiers en colonnes de texte | Fait : résumé = première phrase du contexte, détail replié à toutes les largeurs ; une ancre (#r-medic depuis l'accueil) ouvre son dossier | 9 cartes de 577 px à 1440 (au lieu de colonnes pleines) |
| 18, 7 | F2/F3 | Registre : intertitre collé, lignes identiques | Fait : 2,5 u avant le premier groupe ; secteur en petites capitales au-dessus, titre de l'opération en gras au corps moyen | capture du registre (section claire) |
| 19, 3 | F2/F3 | Cabinet : bios coupées, fiches inégales, publications | Fait : plus de line-clamp ; résumé = proposition principale de la première phrase (« David a plus de 20 ans… »), phrase complète dans « Parcours de… » ; fiches à hauteur égale par rangée, détail au bas ; publications en fiche « Article, novembre 2025 » + phrase d'introduction. **Pas de lien** : `ressources` n'a aucune URL (ajouté à client/a-demander-au-client.md) | hauteurs mesurées 646×4, 677×4, 739×3 à 1440 |
| 20 | F2 | Atouts en fragments minuscules | Fait : trois atouts titrés (« Le monde des PME », « Une équipe spécialisée », « Un carnet d'adresses étendu »), textes = les cinq atouts du cabinet en phrases capitalisées, sans mot ajouté | build, dist/index.html |
| 21 | F2 | 404 « 08, 09, 11 » | Fait : « 8 expertises », « 9 dossiers racontés », « 11 consultants » calculés depuis les données | dist/404.html |
| 22 | F3 | Carte 12 orpheline (mouvement réduit) | Fait : « Votre levée » ne prend plus deux colonnes (12 planches = 3 rangées de 4). Temps 05 orphelin du cabinet à 768 : non fait (F3, plus d'une ligne) | — |
| 23 | F3 | Contraste « Votre besoin » /contact | Confirmé artefact : 2,18:1 = encre de planche sur l'ardoise de l'en-tête collant au pas de défilement du contrôle ; WARN disparu. Même cause pour le FAIL apparu à cette passe sur /expertises/montage-financier/ (corps agrandi) : sujets décalés de 2,5 u (padding, la marge fusionnait) ; entrée des planches sans fondu | controle 0 FAIL |
| 24 | F3 | « linkedin » | Fait : nom du réseau en capitale propre (LinkedIn) dans le pied | dist/contact |
| 6 | F3 | Blocs « Au premier échange » / « Le fil de la mission » identiques | Non fait (F3, réécriture de huit textes) | — |

Étalon « en dessous » : la signature est recomposée (titre pleine largeur, rangée de trois planches calée sur ses bords,
roadshow au centre) plutôt qu'augmentée d'effets.
