# Révision 1 · avocats-d12 « Table du premier rendez-vous »

Corrections de `JURY-1.md` (0 F0, 0 F1 ; F2 1 à 7 traitées dans l'ordre, F3 à une ligne). Le 23/12/2026.
Preuves : captures ciblées Playwright (serveur `serve.mjs dist --port 4531`, arrêté), dans
`/tmp/claude-0/s/467410499116/scratchpad/d12r/` : `d-home.png`, `d-farde3.png` (3 pièces cochées),
`d-situation.png` (construction), `m-home.png`, `m360-home.png`, `d-|m-{honoraires,matieres,contact,rendez-vous,equipe,mentions}.png`,
`sticky-{390,1440}.png`. Mesures : journaux `.logs/d12r-cap3.log`, `.logs/d12r-cap2.log`, `.logs/d12r-hh.log`. Build : `.logs/d12r-build.log` (14 pages, OK).

| # | Correction | Statut | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F2 design · farde vide muette, grappe éclatée | fait | La farde porte au repos une place en pointillés par pièce utile (`Table.astro`, `[data-emplacement]`), compteur « 0 pièce sur 6 utiles » ; une place se remplit (vert, coche) quand la pièce est cochée (`farde.ts`). Grappe resserrée autour de la farde (pièces au bord de la farde, 8,5 % à 79 % de la table au lieu de 2 % à 82 %), slots alternés gauche / droite pour que la grappe tienne après 3 pièces rangées. | `d-home.png` (6 places dessinées), `d-farde3.png` (3 places pleines, 3 en attente ; reste 1 pièce à gauche, 2 à droite, pile de 3 feuilles dans la farde) |
| 2 | F2 design · pictogrammes génériques, glyphe image cassée | fait | En-têtes imprimés lisibles sur chaque pièce (CONSTAT EUROPÉEN, MÉDICAL / CERTIFICAT, PRO JUSTITIA + tampon « REÇU », POLICE N°, BAIL, DEVIS, FACTURE + TOTAL, ÉTAT DES LIEUX, MISE EN DEMEURE + cadre recommandé…) ; « Photos datées » devient un tirage : route vue d'en haut, deux voitures, date incrustée « 12 03 26 ». Montagne + soleil supprimés. Case déplacée en haut à droite pour ne pas couvrir les en-têtes. | `d-home.png`, `sticky-1440.png` ; `grep -c "M10 98l30-30" src/components/Doc.astro` = 0 |
| 3 | F2 creativite · signature limitée au hero | fait | Pages situations : composition propre (`.table-zone--situation`) : dossier ouvert à gauche avec onglet « Dossier · Construction », pièces triées en 2 rangées à droite, l'avocat référent de la matière à la place de l'assistante. Bande « pile » retirée de contact et mentions ; compacte (sans pied répété) sur matières. | `d-situation.png` ; `grep -c Bande src/pages/contact.astro src/pages/mentions.astro` = 0 |
| 4 | F2 design/usabilite · mobile : farde sous le pli | fait | < 1024 px : pièces en rangée glissable (scroll-snap, inclinaisons alternées) au-dessus, farde juste dessous avec places en 2 colonnes. Haut de farde à 575 px (390 × 844) et 593 px (360 × 740) au lieu de ≈ 1 150 px : compteur dans le premier écran. Hauteur de page 390 : 6 698 → 6 834 px (+2 %, champ de formulaire ajouté). | `m-home.png`, `.logs/d12r-cap3.log` |
| 5 | F2 design · honoraires : une carte, 60 % vide | fait | Page composée : barème en « note d'honoraires » posée (légère inclinaison, trombone) en 7/12, colonne « Comment se lit la note » + exemple de calcul chiffré en 5/12, puis rangée de 4 cartes. | `d-honoraires.png` |
| 6 | F2 contenu · honoraires incomplets | fait | Provision, indemnité de procédure, aide juridique (bureau d'aide juridique du barreau de Namur), contestation (bâtonnier, médiation) ; absents des sources donc marqués « à confirmer » / « à préciser ». Exemple de calcul marqué « Exemple, à confirmer par le cabinet (calcul par tranches supposé) ». | `d-honoraires.png` |
| 7 | F2 usabilite · matières 8 630 px de blocs identiques | fait | Sommaire des matières collant sous l'en-tête (rail défilant ; collé à 69 px bureau, 88 px mobile, hauteur d'en-tête mesurée 69 / 89), questions repliées dans un seul « N questions fréquentes » par matière, pile de pièces compacte sans « Dans votre farde : 0 pièce » répété. Hauteur bureau 8 630 → 6 882 px (−20 %). | `sticky-1440.png`, `sticky-390.png`, `.logs/d12r-cap2.log` |
| 8 | F3 · formulaire visio / secret professionnel | fait | Champ « Rendez-vous : au cabinet / en visioconférence / sans préférence » ; phrase sur le secret professionnel sous le formulaire. | `src/components/Demande.astro` |
| 9 | F3 · contact (accès, heures coupées) | fait | Carte « Accès » (parking, PMR, distance au Palais, carte : à préciser) ; `.horaires dd { white-space: nowrap }`. | `d-contact.png` |
| 10 | F3 · mentions médiation / texte équipe générique | moitié | Mentions : ligne « Litiges d'honoraires » (bâtonnier, médiation, à confirmer). Texte « Excellence, Exigence… » de l'équipe non touché (texte du client, réécriture > 1 ligne). | `src/pages/mentions.astro` |
| 11 | F3 · après bascule d'onglet, pièces d'une autre situation | fait | Les places suivent la situation ; les pièces cochées ailleurs sont listées sous « Gardées d'une autre situation ». La pile au-dessus de la farde n'a pas été recomptée (table.ts). | code `farde.ts` (non capturé en bascule) |
| 12 | F3 technique · robots.txt, contraste 404, survols | non fait | Gabarit servi sous un sous-chemin (robots.txt sans effet à la racine servie) ; contraste du pied KYW = paquet commun ; survols : hors budget. | — |

Contrôles : `scrollWidth - innerWidth` = 0 sur toutes les pages capturées à 1440, 390 et 360 ; 0 erreur console sur les
captures ; noindex et mention de maquette présents (6/6 pages vérifiées par grep dans `dist/`).

Non vérifié : vol des pièces vers la farde après le nouveau placement des slots (même code table.ts, positions lues dans
le DOM) ; reduced motion de la rangée mobile (règle CSS ajoutée, non capturée).
