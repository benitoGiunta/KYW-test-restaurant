# Révision finale d05 « Trois associés » (revue de collection, 25/12/2026)

Entrée : section « d05 » de `data/portfolio-consultants-gestion/REVUE-COLLECTION.md`, plus les défauts communs 3.1
(méta-discours) et 3.2 (garde-fou des études de cas). Build OK (23 pages). `controle-gabarit` complet : **0 FAIL**
(`qa/controle-revision.json`, voir la fin). Port 5488. Captures et scripts : scratchpad `consultants-gestion-d05/`.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | Méta-discours sur l'origine des chiffres (accueil, /etudes-de-cas/) | fait | grep dist |
| 2 | F1 design | /cabinet/ : aucun visage au premier écran à 1440 et 1024 | fait | mesure + capture |
| 3 | F1 contenu | « Le rôle du cabinet » répète le titre (garde-fou 3.2) | fait | grep + capture |
| 4 | F1 usabilité | /expertises/cession/ à 390 : six cas en entier | fait | mesure + capture |
| 5 | F2 créativité | La transition vers la fiche d'associé doit porter le portrait | fait | captures en vol |

## 1. F0 : méta-discours (fait)
- Accueil (`src/pages/index.astro`) : la note « Source : …, chiffre déclaré par le cabinet. Le registre des opérations,
  lui, en compte 28 annoncées en 2026. » devient la seule citation du classement tiers : « Classement FUSACQ 2025 :
  top 20 des banques d'affaires en volume de transactions. » (`noteClassement`, tirée du libellé du chiffre).
- /etudes-de-cas/ : retrait du second chiffre « 28 opérations annoncées par le cabinet en 2026 » (un seul chiffre par
  écran) et de la note « Sources : … annonces publiées par le cabinet » ; même citation FUSACQ que l'accueil.
- /expertises/[id] : « Au registre du cabinet, N opérations de ce type annoncées en 2026 » devient « Au registre,
  N opérations de ce type » (l'année est la date de collecte, leçon d12).
- Preuve : grep sur tout `dist/gabarits/consultants-gestion-d05/**/*.html` de « déclaré par le cabinet », « sur son
  site », « annoncées par le cabinet », « publiées par le cabinet », « comptées une à une », « autre décompte », « ne pas
  confondre », « registre public », « annonces publiques », « annonces publiées », « annoncées en », « Sources : » :
  0 page pour chacun.

## 2. F1 design : /cabinet/ sans visage (fait)
- `src/pages/cabinet.astro` : section de tête `cabinet-tete` resserrée (marges 2,5u/1,5u, fil d'Ariane 1,5u, chapeau
  en taille de texte), section équipe sans filet ni marge haute, titre « Trois associés, une équipe de onze, 7 bureaux »
  en `--t-l` sur une ligne.
- Mesure (haut des trois portraits) : 1440×900 **812 → 437 px** (portrait de 599 px, visages entiers dans l'écran) ;
  1024×768 **742 → 415 px** (portrait de 426 px) ; 390 : 326 px. Capture avant (ciel et haut des crânes) et après
  (trois visages et épaules) à 1440 et 1024. Pas de débordement (scrollWidth = largeur).

## 3. F1 contenu : rôle du cabinet (fait, garde-fou 3.2)
- `src/data/voix.ts` : `operationDuCas` (le titre du cas dit l'opération : qui cède à qui, type), tirée des seuls faits
  du dossier (intervention, contexte, résultat) ; `roleCourt` = `transactions[].role` quand il existe (« Conseil du
  cédant », « Conseil de l'acquéreur », appariement par égalité de titre) complété du seul fait de l'annonce qui n'est
  pas dans le titre (« aux côtés de la famille Legrain ») ; null pour Yvelec (l'annonce ne dit rien de plus que le
  titre : pas de bloc rôle). R-Medic garde son absence d'issue (`resultat` null).
- /etudes-de-cas/ : le h2 du cas (titre de presse « Closing accompagne la cession de Fidusud ») devient l'opération
  (« Cession de Fidusud, de la famille Legrain à Thomas Decamps ») ; le bloc « Le rôle du cabinet » devient « Rôle ».
- /expertises/[id] : même composition (client, opération, secteur, situation, rôle, issue).
- Preuve : « Le rôle du cabinet », « a eu le plaisir », « est ravi », « est fier » : 0 page dans dist.

## 4. F1 usabilité : six cas à 390 sur /expertises/cession/ (fait)
- `src/pages/expertises/[id].astro` : deux cas en entier (`CAS_OUVERTS = 2`), les suivants en `<details>` repliés
  (client + opération dans le résumé, signe +, cible ≥ 44 px, lien « Le cas … en entier ») ; un script de page les
  ouvre à partir de 900 px (sans script : repliés partout). Le secteur reste préfixé « Secteur : » (sinon 3 phrases
  identiques à l'accueil, WARN phrases-copiees-accueil vu à la première passe et corrigé).
- Mesure à 390 : section des cas **1875 px** (2 cas + 4 lignes repliées), repliés `false×4` ; à 1440 : `true×4`,
  grille de 6 cas inchangée. 608 mots visibles à 390, 914 à 1440 (pas de page-pauvre nouvelle).

## 5. F2 créativité : la transition porte le portrait (fait)
- Elle existait depuis les colonnes des trois associés. Le geste est étendu et appuyé :
  - `TroisAssocies.astro` (pageswap) : tout `a[data-associe]` porte le portrait, y compris les vignettes de l'équipe
    sur /cabinet/ (`data-associe` sur le lien, `data-vt-cadre` sur la photo) ; le nom de la vignette devient le h1.
  - `/cabinet/[id]` + `gabarit.css` : le texte de la fiche (`profil-texte`) n'arrive qu'une fois le portrait posé
    (monte de 3 rem, 0,5 s après 0,35 s) ; le portrait traverse seul. Mouvement réduit : aucun nom, fondu de 0,2 s.
- Preuve par le geste (clic, animations ralenties ×10 par CDP), captures en vol puis à l'arrivée : accueil → Rémy
  Templier (portrait en vol entre la colonne et l'en-tête de fiche, texte absent puis montant) ; /cabinet/ vignette
  → Olivier Mont (idem). Arrivée : portrait, nom et texte nommés (`portrait-…`, `nom-…`, `profil-texte`), 0 erreur
  console.
- Limite : la critique aveugle ne voit pas les transitions (les frames `signature/` sont hors de son dossier) ; la note
  de créativité peut ne pas en tenir compte.

## Contrôle final
`scripts/controle-gabarit.mjs consultants-gestion-d05 --port 5488` (23 pages) : **0 FAIL**, 13 WARN `page-pauvre`
(fiches d'expertise et de personne déjà signalées par la revue, défaut commun 3 : cause au socle du métier, rien
inventé pour remplir). `qa/controle-revision.json`. apercu.png inchangé (le haut de l'accueil n'a pas bougé).
