# Jury final 3 · consultants-gestion-d02 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.65 < 7.2", "4 F0/F1", "8 F2 design/usabilité > 2"], "note_stricte": 6.65, "notes": {"design": 6.5, "usabilite": 6.5, "creativite": 7, "contenu": 7}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 6.5, "creativite": 7}, "etalon": {"design": 9, "creativite": 8.5}}, "signature_image_fixe": "tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.65 < 7.2 ; 4 F0/F1 ; 8 F2 design/usabilité > 2
- Notes : design 6.5 · usabilité 6.5 · créativité 7 · contenu 7 (note stricte 6.65)
- Étalon : en dessous (gabarit 6,5/7 contre 9/8,5) ; signature en image fixe : tenue

## Corrections (verdict calculé, recopié)

1. F1 design · /proposition, « La suite du dossier » : la frise en cinq colonnes, posée dans la colonne latérale, coupe les mots au milieu (« Préparatio/n », « conversati/on », « document/s ») à 1440, 1366, 1280 et 1024. L'empiler comme à 768 (preuve jury/final2/preuve-proposition-1440.png).
2. F2 design · /cabinet à 390 et 360 : adresses e-mail coupées au milieu (« cl/osing.be ») et noms coupés (« Os-/car », « Frédé-/ric ») dans les chemises en deux colonnes.
3. F2 contenu · Questions « Avant d'en parler » des fiches (src/data/voix.ts) absentes d'exemples.json, avec des généralités prêtées au cabinet (« rassure souvent l'acquéreur », « dans un rôle défini à l'avance »).
4. F3 design · À mi-bascule, l'onglet « Yvelec » est rogné à gauche (« velec ») à 1440 et 390.
5. F3 design · Secteurs des onglets de l'accueil à 12 px à 390 (WARN texte-petit-13).
6. F3 design · Bandeaux des pages intérieures : étiquette « Dossiers de transmission » flottante à droite du titre.
7. F3 contenu · Titres de dossiers et lignes du registre recopiés de l'accueil sur cession, acquisition et /etudes-de-cas ; fiches reporting (285 mots) et transmission familiale (215 mots) courtes.
8. F3 creativite · Tiroir presque plat ; /expertises, /cabinet et /proposition ont un bandeau de titre sans onglet de chemise.
9. F3 technique · Portraits de /cabinet servis à 2,5 fois la taille affichée à 390 (WARN image-surdimensionnee).
10. F0 design · planche-proposition-normal(.webp et -pleine), 1440 et 1024 : « La suite du dossier » tasse cinq colonnes dans la colonne latérale et les mots cassent (« Préparatio/n », « conversati/on », « closi/ng »). Reprendre la liste verticale du 768 et du 390.
11. F1 usabilite · planche-cabinet-normal-pleine, 390 et 360 : adresses e-mail cassées en plein domaine (« closi/ng.be ») et noms coupés (« Os-car », « Frédé-ric »). Une carte par ligne sous 480 px, ou remplacer l'adresse affichée par un lien « Écrire ».
12. F1 creativite · planche-etudes-de-cas-normal-pleine et planche-expertises-*-normal-pleine : l'idée s'arrête à l'accueil (neuf blocs ocre identiques, huit pages d'expertise au même gabarit). Faire du tiroir la navigation de « Les dossiers » (filtrer = tirer les chemises) et donner à chaque page un moment propre, avec le dossier concerné sorti du tiroir.
13. F2 design · planche-expertises-normal-pleine : deux grandes boîtes de texte serré sans point d'entrée, très longues à 390. Ne garder par expertise que la question posée au client et le compte d'opérations ; le détail va sur la page dédiée.
14. F2 design · Toutes les planches à 1440 : échelle typographique timide, titres de section petits et de même poids, rythme uniforme. Creuser l'écart entre titre de page, titre de section et texte, et agrandir le titre de l'accueil.
15. F2 design · planche-expertises-normal-pleine et planche-proposition-normal-pleine (étapes) : les chiffres Didone perdent leurs déliés, 3 et 5 se confondent, 4 ressemble à un 1. Composer les chiffres en mono ou en grotesque, ou les grossir nettement.
16. F2 usabilite · planche-etudes-de-cas-normal-pleine, 768 : rangée de filtres rognée (« Acquisition » coupé, « Rapprochement » hors écran). Laisser les filtres passer à la ligne.
17. F2 usabilite · planche-etudes-de-cas-normal-pleine, 390 et 360 : résumés tronqués en pleine phrase (« la directio… »). Écrire des chapeaux courts et entiers, sans troncature.
18. F2 contenu · planche-expertises-cession-normal-pleine : le tiroir « Cession » contient un rapprochement et un rachat par la direction et annonce 15 opérations, alors que le filtre des dossiers dit « Cession (4) » ; Yvelec, présenté comme une transmission, n'apparaît pas sous Transmission familiale. Dire la règle de classement ou reclasser.
19. F2 contenu · planche-expertises-transmission-familiale-normal-pleine et planche-expertises-reporting-normal-pleine : 215 et 285 mots, aucun dossier ni preuve. Ajouter un cas ou un exemple concret.
20. F2 contenu · planche-accueil-normal-pleine, planche-etudes-de-cas-normal-pleine, planche-expertises-cession-normal-pleine : phrases reprises à l'identique de l'accueil (9 et 26 selon controle.json). Résumer sur l'accueil et réserver le texte complet à la page de destination.
21. F2 design · planche-expertises-cession-normal-pleine, 390 et 360 : les onglets deviennent une grille de boutons 2 + 1 au-dessus de l'onglet actif et la chemise ne se lit plus. Passer à une rangée défilante avec amorce visible, ou à des onglets empilés en chemises.
22. F2 usabilite · planche-accueil-normal, 390 et 360 : libellés du tiroir en 12 à 13 px sur kraft (19 textes selon controle.json). Monter à 14 px au moins et donner plus de hauteur aux chemises.
23. F3 design · En-têtes des pages intérieures (planche-expertises-cession-normal, planche-contact-normal) : les onglets vides ressemblent à des blocs non chargés et la mention mono « Dossiers de transmission » est à peine lisible. Les nommer et les rendre cliquables, ou les retirer.
24. F3 design · planche-proposition-normal et planche-contact-normal, 1440 : longue colonne droite vide à côté du formulaire. Garder l'aide et le téléphone en position collante.
25. F3 usabilite · planche-expertises-reporting-normal-pleine, « Les autres chemises de la famille » : grandes cartes sans flèche ni soulignement, alors que les cartes de dossiers ont une flèche. Uniformiser le signe de lien.
26. F3 contenu · planche-expertises-acquisition-normal-pleine : titres de communiqué bruts avec « ! » dans le registre. Les réécrire au ton du reste du site.
27. F3 technique · controle.json, /cabinet/ à 390 : portraits servis en 320 px pour 128 px affichés. Ajouter une taille intermédiaire au srcset.
