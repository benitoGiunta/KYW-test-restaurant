# REVISION final 3 · consultants-gestion-d07 (25/12/2026)

Verdict calculé : A_REVISER, note stricte 6,95 (JURY-final3.md). 22 corrections : 19 faites, 1 en partie, 2 non faites.
Build OK ; `controle-gabarit` toutes pages : **0 FAIL, 12 WARN** (phrases-copiees-accueil, voulues) →
`qa/controle-revision.json`. Mesures Playwright (port 5492) : script et captures dans le scratchpad
`consultants-gestion-d07f3/` (`mesure.mjs`, `cab.mjs`). scrollWidth = largeur d'écran sur /, /etudes-de-cas, fiche évaluation (1440 et 390).

## F1
1. **Portraits /cabinet à 289 px** : fait. Cause : `.membre > :first-child { max-width: 100% !important }` écrasait le
   plafond en ligne de `Portrait.astro`. `!important` retiré. Mesure à 1440 : Bethume, Pirotte, Peters 200 px (avant 289) ;
   les portraits à largeur_max ≥ 300 restent à la largeur de colonne (289).
7. **Notes de rédaction du bloc « 23 »** : fait. Source réduite à « Classement FUSACQ 2025, top 20. » (`chiffresSources`) ;
   « non précisé pour les autres » retiré du chapeau du registre ; « Registre 2026 » remplacé par « 15 opérations au registre
   du cabinet » et « Au registre du cabinet » (l'année est la date de collecte, leçon d12).
8. **Fidusud déplié** : fait en partie, sans rien inventer. « L'opération » recomposée à partir des faits publiés (deux
   générations de la famille Legrain, repreneur extérieur, son parcours, rôle d'accompagnement de Closing) ; « La suite »
   garde l'objectif publié sans la biographie (`RECITS`, `situations.ts`). L'obstacle du dossier et le geste précis du
   cabinet ne sont pas publiés : demandés au client (`a-demander-au-client.md`).
9. **Fiches sans idée passé le héros** : fait. Le déroulé (« Ce qui se passe, dans l'ordre ») et « Le dossier en trois
   temps » deviennent une section `temps-forts` dans l'aplat de la situation (filet blanc de 8 px sous le héros, comme les
   filets de la signature) : numéros 01/02/03 en Clash Display jusqu'à 8 rem, titres des temps jusqu'à 3 rem, filets de 8 px.
   Mesure : transmission familiale fond vert familiale, évaluation fond encre (famille du conseil financier) ; capture 1440.

## F2
2. **Cliché « valeur ajoutée » (Solidfog)** : fait. `sansCliche` retire du récit la phrase d'auto-évaluation ; grep du texte
   de /etudes-de-cas après dépliage : 0 « valeur ajoutée ».
10. **Neuf rangées identiques** : fait. Grille 3/6/3 à ≥ 900 px : nom en `--t-l`, phrase d'opération 1,375 rem, et sur le
    tiers droit le secteur en grand dans l'aplat de la situation (repère propre à chaque cas). Capture 1440 : repère de 1060 à 1344 px.
11. **Bouton du dossier mal aligné** (et F3 n° 5) : fait. Le dossier est placé dans la colonne du texte : summary, résumé
    et premières rubriques dépliées à x = 440 px (1440).
12. **Pile de liens sur /proposition** : fait (FiletsSituations retiré ; grep « Lire d'abord la fiche » : 0).
13. **Questions trop longues au téléphone** : fait. `.bande__question` 1,3125 rem sous 480 px : 2,2,3,3 lignes à 390 et 360
    (« transmettre » 5 → 3) ; h1 des fiches réduit sous 480 px (acquisition : 2 lignes ; `text-wrap: balance` ne joue plus
    au-delà de 6 lignes).
14. **Deux grammaires d'accordéon** : fait. /expertises : plus de Cession ouverte au chargement (0 ouverte) ; le contenu
    déplié reste dans la couleur de la bande, comme à l'accueil (acquisition dépliée : fond bleu acquisition).
15. **« 23 » petit** : fait. 272 px à 1440 (clamp jusqu'à 17 rem), libellé à droite en 2,5 rem, source courte dessous.
16. **Aucune histoire de transmission familiale** : fait, en le disant. Fiche : « Le cas le plus proche » (aucune
    transmission au sein d'une famille publiée ; Fidusud, détenue deux générations par la famille Legrain, cédée à un
    repreneur extérieur) ; /etudes-de-cas : « Transmission familiale (0) — Pas encore d'histoire publiée. La plus proche : Fidusud ».
17. **Long formulaire à 390** : fait. Sous 900 px, les champs facultatifs (sauf le message) sont repliés derrière
    « Préciser votre projet (n champs facultatifs) » (aria-expanded ; sans script tout reste visible ; socle intact).
    Au-dessus de 900 px le formulaire reste entier (sinon 3 WARN page-pauvre : 286 à 294 mots).

## F3
3. Phrase de promesse de la transmission familiale : fait (retirée).
4. Bande ouverte à 768 et 1280×720 : non fait (coût hors F3 bon marché ; le repli des facultatifs ne joue que sous 900 px).
5. Alignement de la ligne du dossier : fait (voir 11).
6. 12 WARN phrases-copiees-accueil : non fait, voulu par le cahier.
18. « Par téléphone » seul à 1024 : fait (4 repères en 2 × 2 : tops 619,619,701,701).
19. Point médian en tête de ligne : fait (le secteur passe dans le repère, la méta n'a plus qu'une valeur, plus de séparateur).
20. Colonne des bureaux fixée sur /contact : fait (`position: static` mesuré).
21. Noms de situation minuscules : fait (1,5 rem à ≥ 900 px, 24 px mesurés).
22. Atout générique « Nos valeurs humaines, qui font la différence » : fait (filtré sur /cabinet) ; les phrases reprises
    restent celles voulues par le cahier (voir 6).
