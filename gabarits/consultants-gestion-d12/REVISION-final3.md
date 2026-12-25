# Révision finale 3 — consultants-gestion-d12 « Roadshow » (jury final 3, A_REVISER 6,7)

Mesures : `<scratchpad>/consultants-gestion-rf3/shot.mjs` (Playwright, port 5502), journaux `.logs/consultants-gestion-rf3-*.log`.
Contrôle final : `qa/controle-revision.json` → **0 FAIL, 5 WARN** (page-pauvre des cinq fiches courtes, données absentes du dossier).

| # | Niveau | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | Route « Mené jusqu'au bout : n étapes sur n » sur les 9 dossiers | **fait** | Route et légende retirées de /etudes-de-cas (`planche__route--cas`, `Mené jusqu` absents de la page) ; `routeDe`, `etapesDe`, `expertise` retirés. |
| 2 / 9 | F1 / F0 | « 01 » / « 09 » cassés en deux lignes dans `nav.index-cas` | **fait** | Numéro dans `span.index-cas__num` (`flex: 0 0 auto`, `white-space: nowrap`, `min-width: 2.2ch`), nom dans son propre span ; hauteur des 9 numéros = 26 px (une ligne) à 390 et 360. |
| 10 | F1 | Cession reléguée, levée non justifiée | **fait** | Premier écran de l'accueil : « Ici, la levée en entier. Notre mission la plus fréquente : la cession (15 des 28 opérations du registre), voir son déroulé » (lien vers /expertises/cession/), chiffres calculés depuis le registre ; visible à 1440×900, 1280×720, 1024×768. |
| 11 | F1 | Route invisible sur la rangée de l'accueil | **fait** | Nouveau slot `route` de `Rangee.astro` : quatre tronçons nommés en grand (Préparation 01–03, Action 04–07, Levées faites 08–11, Votre levée 12) sur un trait continu de 8 px avec jalons, tronçon courant en aplat d'accent, tronçons passés pleins, carré d'arrivée au bout ; chaque nom mène à la première planche de son tronçon (`data-troncon`). Remplace l'index 01-12. |
| 12 | F1 | Même composition sur expertises, cabinet, études de cas | **fait, en partie** | Un moment d'échelle par type de page (`section__titre--echelle`, 74 px à 1440, sous le h1 de 88 px) : titres de famille de /expertises, titre de l'équipe sur /cabinet, « 28 opérations accompagnées » du registre (chiffre à 1,25 em) ; /expertises repasse en rangées (densité différente des grilles). Pas de refonte des têtes. |
| 13 | F1 | Paragraphe qui vante le client | **fait** | Le résumé (1re phrase du contexte) quitte la face ; la fiche dit « Au départ » (situation tirée du contexte : propriétaire, âge de l'entreprise), « Rôle du cabinet », « Résultat ». La difficulté propre à chaque dossier n'est pas au dossier client : rien inventé, demandé au client (`a-demander-au-client.md`). Contexte entier dans le détail replié. |
| 3 | F2 | /expertises sans la variante « rangée » | **fait** | Chaque famille en `Rangee` large (planches de 30 rem, la quatrième déborde, Précédent / Suivant) ; titres de famille à l'échelle. |
| 14 | F2 | 1024×768 : cartes coupées au milieu de « Pour vous » | **fait** | Fenêtres ≤ 820 px de haut : tête resserrée (chapeau + bouton sur une ligne, preuves sur deux), planches sans réserve ; bas des planches 714 px à 1024×768 (lien « Le dossier R-Medic » à 699), 683 px à 1280×720, 852 px à 1440×900. |
| 15 | F2 | Tête de l'accueil sans respiration | **fait** | Chapeau et bouton groupés à gauche, preuves à droite avec « 23 » à 3,75 rem (2,5 rem en fenêtre basse) et textes à 16 px ; rangée détachée (marge + rangée de tronçons). |
| 16 | F2 | Petits textes illisibles sur ardoise | **fait** | `.note-actions`, `.note-source` (« Classement FUSACQ 2025 ») à 16 px en encre pleine ; panneau d'index des têtes à 16 px, numéros 18 px, cibles de 44 px ; numéros 01-12 de l'accueil remplacés par les tronçons (noms 18 à 34 px, numéros 16 px). |
| 17 | F2 | Vide au-dessus du fil d'Ariane, panneau plus haut que le titre | **fait** | `.tete-coll { align-items: start }` ≥ 768 : haut du titre = haut du panneau (128,5 px / 128,5 px sur /etudes-de-cas à 1440), même composant sur /proposition. |
| 18 | F2 | Carte 05 cyan prise pour un état actif | **fait** | Légende de la planche : « Action, étape 2 sur 4 · temps fort : le dossier devant les investisseurs » (en gras). Le cyan reste (signature du cahier), maintenant expliqué. |
| 19 | F2 | Défilement interminable à 390 (cas, équipe) | **fait, en partie** | Cas : route, légende et paragraphe retirés de la face (détail déjà replié). Équipe : deux colonnes sous 600 px (une avant), portrait au-dessus du nom, parcours replié, onzième carte pleine largeur ; entrée glissée retirée des cartes (FAIL texte-hors-ecran sinon). |
| 20 | F2 | Cartes d'équipe inégales, dernière rangée orpheline | **fait** | Grille de 12 colonnes (≥ 768), cartes étirées par rangée ; 11 = 4 + 4 + 3 à ≥ 1280 (dernières à 429 px), 3 + 3 + 3 + 2 à 768-1279, 2 × 5 + 1 sous 768 ; hauteurs mesurées égales par rangée (671 / 833 / 402 px à 1440). |
| 21 | F2 | Registre sans période | **non appliqué (donnée absente)** | `annee` = date de collecte (piège connu) : aucune période n'est inventée. Sous le titre du registre : « Opérations publiées par le cabinet sur son site, sans date d'opération : le chiffre FUSACQ (23 en 2025) compte une seule année. » |
| 22 / 8 | F2 / F3 | Cinq fiches sous 300 mots | **non fait** | Aucun cas, livrable ni durée au dossier pour ces cinq missions : rien inventé ; demandé au client. Restent en WARN page-pauvre. |
| 23 / 4 | F2 / F3 | « Sa place sur la route » : une carte étirée | **fait** | Intertitre « Missions liées » ; `.trio.places` en `auto-fill` : la carte garde la largeur d'une colonne. |
| 5 | F3 | Dossier ouvert qui étire la rangée | **fait** | `.rangee--large .rangee__piste { align-items: flex-start }`. |
| 6 | F3 | Accueil 768 / 1024×768 | **fait en partie** | 1024×768 : voir 14. Orpheline à 768 non traitée. |
| 7 | F3 | /proposition en un seul bloc | non fait | F3 hors budget ; formulaire du socle non découpé. |
| 24 | F3 | Deux systèmes de pagination | **fait** | Sous 768, toutes les rangées affichent « 01 / n » (index à carrés masqué). |
| 25 | F3 | Bande ardoise sous le pied en réduit | non fait | Non reproduite (artefact de capture probable). |

Fichiers : `src/components/Rangee.astro` (slot `route`, tronçons), `src/pages/index.astro`, `src/pages/etudes-de-cas/index.astro`,
`src/pages/expertises/index.astro`, `src/pages/expertises/[id].astro`, `src/pages/cabinet.astro`, `src/styles/base.css`
(bloc « Révision finale 3 »), `apercu.png`.
