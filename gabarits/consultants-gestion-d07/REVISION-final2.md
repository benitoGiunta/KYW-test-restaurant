# REVISION final 2 · consultants-gestion-d07 (25/12/2026)

Verdict calculé : A_REVISER, note stricte 6,95 (JURY-final2.md). 21 corrections : 19 faites, 1 en partie, 1 non faite.
Preuves : captures ciblées Playwright (1440×900, 1280×720, 1024×768, 390×844) dans le sous-dossier du scratchpad
`consultants-gestion-d07f2/` ; build OK ; `controle-gabarit` : **0 FAIL, 12 WARN** (phrases-copiees-accueil, voulues)
→ `qa/controle-revision.json`. Aucune erreur console. scrollWidth = largeur d'écran sur les 7 pages mesurées (1440 et 390).

## F1
1. **Contenu des cas (rubriques)** : fait, par la seconde option demandée. Le dossier ne publie ni la difficulté ni le
   geste précis du cabinet (communiqués d'une phrase) : rien n'est inventé, les rubriques sont renommées « L'entreprise »
   (contexte), « L'opération » (intervention, formule de communiqué réduite) et « La suite » (résultat) ; repli
   « L'entreprise, l'opération et la suite ». Données demandées au client (`a-demander-au-client.md`). Sur les fiches,
   « Des cas à lire » (Houppe « a accompagné… ») remplacé par un résumé autonome par cas (`RESUMES`, `situations.ts`).
2. **23 contre 24** : fait. Libellé « 23 transactions M&A réalisées (classement FUSACQ 2025) » ; légende : « Le
   classement FUSACQ 2025 range les banques d'affaires par nombre de transactions conclues ; le cabinet y figure dans le
   top 20. Chiffre déclaré par le cabinet, distinct des registres d'opérations 2026 des fiches. » Registres datés :
   « Registre 2026 : 15 opérations », « Au registre du cabinet, 2026 ». (L'année 2026 vient du dossier ; à confirmer,
   noté chez le client.) Grep dist : légende présente sur / et /etudes-de-cas.
3. **Formulaire de la bande sans mentions** : fait. `.bande__entretien .formulaire__note` n'est plus masqué (0,875 rem) :
   « Tous les champs sont obligatoires, sauf mention « facultatif » » et la notice données personnelles. Mesure à
   1440×900 : 2 notes visibles, bas des notes 800 px, bas de la bande 862 px (tient dans l'écran).
4. **Transition superposée** : fait. `::view-transition-old(root)` sort en 180 ms, le nouveau contenu entre à 360 ms ;
   l'ancienne bande sort en 150 ms, la nouvelle tête entre à 400 ms ; le fond du groupe `situation` prend l'aplat de la
   fiche d'arrivée (`html:has(.ouverte[data-couleur])`), le titre bascule en 60 ms (240-300 ms) ; l'en-tête est nommé
   (`entete`, sans animation) : plus de liseré. Captures en vol à 120 / 230 / 380 ms (1440) et 230 ms (390) : un seul
   titre, aucun texte doublé.

## F2
5. **Équipe /cabinet** : fait. Biographie entière repliée derrière « Le parcours de … » (plus de première phrase
   visible), nom + rôle + contacts au repos ; grille 4 colonnes ≥ 1200 px (au lieu de 6), portraits jusqu'à leur
   largeur_max ; 2 colonnes au téléphone (bios repliées, colonnes régulières).
6. **L'idée disparaît / corail** : fait. /cabinet, /contact, /proposition ouvrent sur une tête d'encre (le héros de
   l'accueil) ; /cabinet, /proposition, la 404 et le menu mobile portent les quatre filets nommés des situations
   (`FiletsSituations.astro`, état replié de la signature, survol = le filet s'épaissit). La 404 et l'appel final du
   cabinet passent à l'encre : les quatre couleurs ne servent plus qu'aux situations.
7. **Six cartes corail identiques** : fait. Une ligne compacte par cas : nom, résumé autonome (qui, quoi, suite),
   secteur · rôle ; couleur en filet de 8 px à gauche, l'aplat reste à la tête du groupe. Hauteur /etudes-de-cas à 390 :
   4150 px (5278 px à la passe précédente).
8. **Registre de 15 lignes** : fait. Liste de 5 lignes puis `details` « Voir les 10 autres opérations » ; rôle constant
   sorti en chapeau (« Rôle du cabinet : conseil du cédant pour 12 des 15 opérations ; non précisé pour les autres ») ;
   plus aucune cellule vide (`LigneRegistre.astro`).
9. **« Histoires à lire »** : fait. « 6 histoires à lire » ancré sur `#cas`, section qui liste désormais tous les cas.
10. **Affordance des bandes du conseil (accueil)** : fait. Flèche à droite de chaque bande (glisse de 0,4 rem au survol),
    soulignement du nom retiré ; la bande entière reste le lien ; le « + » reste aux bandes qui se déplient.
11. **Extraits coupés et aveu de vide** : fait. Trois résumés autonomes (`RESUMES`) ; la ligne « pas encore d'histoire à
    lire » remplacée par le seul lien « Comment se mène une transmission familiale ».
12. **Moitié gauche vide / formulaire étroit** : fait. Colonne de gauche des blocs d'entretien collante ≥ 900 px (elle
    suit le formulaire, capture bas d'accueil 1440) ; /contact et /proposition : colonnes 7/5, formulaire sur toute sa
    colonne, colonne d'à-côté collante.
13. **F2 contenu (« Transmission familiale : pas encore… »)** : fait (voir 11).

## F3
14. Titre « L'équipe de Closing » : fait.
15. « Acquiert : Le Groupe SI-HBEL » : fait (les parties ne sont plus affichées ; le résumé dit la phrase une fois).
16. 12 WARN phrases-copiees-accueil : non fait, voulu par le cahier (questions mot pour mot, mentions du socle).
17. Liseré blanc de la transition : fait (voir 4).
18. Associés cassés à 1024 : fait (titre au-dessus des portraits entre 900 et 1279 px ; capture 1024).
19. Titres orphelins : fait (`text-wrap: balance` sur h1/h2/questions ; « de ce type » insécable).
20. Ordre des champs : fait (`champsBandes` : situation, nom, e-mail, téléphone, fonction, société, taille, échéance,
    aide, message en dernier ; capture /proposition).
21. Bande ouverte à 768/390 (aplat vide sous le dernier lien) : en partie, non retouchée (composition de la signature,
    risque sur la mesure FLIP) ; /contact et /proposition 1440 et portraits /cabinet : faits (voir 5 et 12). Menu mobile
    neutre : fait (filets en couleur).

## Points ouverts
- À 1280×720, la bande ouverte avec ses deux notes dépasse l'écran de ~70 px (le formulaire reste atteignable au
  défilement).
