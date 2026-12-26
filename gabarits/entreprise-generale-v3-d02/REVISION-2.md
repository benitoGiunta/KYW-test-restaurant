# Révision 2 — entreprise-generale-v3-d02 (jury p2, A_REVISER 6,65)

## Arbitrages
- **Fond canard de l'ouverture gardé** (correction de diversité, matrice `fond_percu: sature`) : le critique proposait de changer le fond ou la marie-louise ; c'est la marie-louise du tirage « Aménager » qui passe au blanc chaud (#FAF8F3), les carrés de légende sont supprimés.
- **Photo de la séquence plafonnée à 600 px** (#13) : le cahier borne les sources (garage-piscine-03 à 07 : `largeur_max` 600) ; « 60 % de la largeur et 65vh » agrandirait les fichiers au-delà de la consigne. Le cadre reste 16/9 à 37,5rem mais est centré verticalement dans la fenêtre (le vide ne reste plus d'un seul côté).
- **« La sous-pente » en petit** (#14) : renovation-05 a `largeur_max` 200 (et floue) ; l'agrandir violerait la consigne « photos floues jamais en grand ». Non appliqué.
- **Formulaire « envoi réel »** (#21) : le Formulaire est un composant du socle (préparation d'e-mail, maquette statique sans serveur) ; pas de version maison. Non appliqué ; la donnée (adresse de traitement des demandes) relève du client.
- **Héros sans légende d'état** : neuf-08 et transformation-03 sont `en_cours` au dossier mais se lisent finis (menuiseries posées, parement posé) ; aucun texte ne les dit finis (charte de véracité tenue). terrasse-01 est `fini`.

## Corrections
| # | Niv. | Fait | Détail et preuve |
|---|---|---|---|
| 1 | F0 | fait | « En fin de chantier, on fait le tour… » retiré des conseils annexe-bois-terrasse et combles-amenages (chantiers.ts) ; étapes chantier intérieur (« des cloisons aux finitions ») et extérieur (« les évacuations posées, puis viennent les pavages et les murets ») réécrites sans engagement. `grep -c "fait le tour\|vérifié avec vous\|tour complet" src/data/*.ts` = 0. |
| 2 | F0 | fait | Réponse mur porteur : « L’ouverture de baies fait partie des transformations que nous réalisons. » (plus de visite avant devis). |
| 3 | F3 | non fait | `sizes` des galeries de fiches : hors budget (F3). |
| 4, 9 | F3, F1 | fait | Filtres en rangée souple (`flex: 1 1 10rem`) : une rangée à 1440, deux rangées pleines à 1024 (aucune puce orpheline), hauteur auto (min 49 px), 12 px de marge, texte centré ; plus de barre basse inset (état actif = aplat + filet d'encre). Sonde : 1440 → 1 rang ; 1024 → 2 rangs ; scrollWidth = largeur d'écran. |
| 16 | F2 | fait | 390 : rangée de puces défilante (`nowrap`, `overflow-x: auto`, `position: relative` sur la puce) : 1 rang, scrollWidth du document 390, de la rangée 1334. |
| 7 | F3 | fait | Grille filtrée encadrée de l'aplat de la catégorie du filtre actif (`outline` 8 px, décalé de 1rem). |
| 8 | F1 | fait | Héros : neuf-08 (maison en brique, baies cintrées), transformation-03 (grange rénovée, parement en pierre), terrasse-01 (terrasse composite). Le chantier brut reste dans la séquence ; la carte « bâtiment en pierre » de la rangée passe à transformation-02 (aucune photo du héros répétée). Capture 1366×768. |
| 10, 25 | F1 | fait | 1366×768 : tirages `clamp(120px, 20svh, 250px)` (154 px), h1 3vw (bas à 195 px), noms de service un cran plus petits, ligne secondaire masquée sous 860 px de haut. Sonde : bas des six noms à 567-657 px < 768 (avant : trois coupés). 1440×900 : 602-753 px. |
| 11 | F2 | fait | Carrés de légende supprimés ; tirage canard en marie-louise blanc chaud. |
| 12 | F2 | fait | Sequence.astro en flux (mouvement réduit ou < 900 px) : photo et texte côte à côte par étape dès 700 px. |
| 13, 5 | F2, F3 | en partie | Cadre collant centré verticalement (`top: max(entête + 1,5rem, 50svh + entête/2 − 11rem)`) ; taille plafonnée (voir Arbitrages). |
| 14 | F2 | non fait | Voir Arbitrages (largeur_max 200, floue). |
| 15 | F2 | fait | < 900 px : plus d'éventail ; chaque tirage (16/7, 357×156 à 390) au-dessus du groupe de sa famille (`display: contents` + `order`). 390 : h1 en 7,4cqi (bas à 257 px), premier nom de service à 787 px < 844. |
| 6 | F3 | fait | h1 390 plus petit (voir 15) ; premier service dans le premier écran. |
| 17 | F2 | fait | « Demander un devis » sorti de l'étape Échange : bouton sous les trois étapes (accueil et pages service) ; Deroule du socle inchangé (`appel` non passé). |
| 18 | F2 | fait | Appel d'en-tête en contour (fond transparent, filet d'encre) tant que le bouton du héros est visible (IntersectionObserver, classe `appel-heros-visible`) ; noms de service un cran plus bas. Sonde : fond de `.entete__action` transparent au chargement. |
| 19 | F2 | fait | /services/ : la liste à points médians est remplacée par la phrase d'accroche du service (`TEXTES[id].pour`). |
| 20 | F2 | non fait | « Ce chantier relève du service… » et « Il appartient à la famille… » : les fiches sont à 254-290 mots pour un seuil de 250 ; retirer la liste des postes les ferait tomber en page-pauvre sans texte propre à écrire à partir de données réelles. Reste pour la passe suivante (texte propre par chantier à rédiger depuis le dossier). |
| 21 | F2 | non fait | Voir Arbitrages. |
| 22 | F3 | fait | Photo du service toiture-façade : annexe-05 (annexe bardée de bois et de panneaux, `fini`) au lieu du gros plan de sous-face. |
| 23, 24 | F3 | non fait | Hors budget (F3). |
| 26 | F1 | en partie | R8 : le relief vient des corrections ci-dessus (marie-louise distincte, filtres finis, cadre de grille, séquence en deux colonnes) ; pas de nouvel effet. |
| 27 | F2 | fait | R2 : ligne secondaire des services retirée du premier écran aux hauteurs ≤ 860 px, carrés supprimés, un seul bouton plein visible. |

## Contrôle
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit` (20 pages) : **0 FAIL**, 2 WARN → `qa/controle-revision.json`.
  - WARN `cliche-metier` : déjà justifié (`methode[1]`, donnée du client).
  - WARN `page-pauvre` : /realisations/annexe-bois-terrasse/ à 241 mots (seuil 250) après le retrait F0 du tour de fin de chantier ; à compenser par une donnée réelle du dossier (pas en remettant la phrase).
- Premier passage : 1 FAIL `h1-accueil` @390 (h1 à 26,4 px < 28) causé par la réduction du h1 mobile ; corrigé (plancher 1,75rem).
- `apercu.png` recopié (haut de l'accueil changé). Serveur 6362 arrêté.

## Reste pour la passe suivante
- #20 (texte propre aux fiches et aux pages service à la place des blocs recopiés) avec compensation de mots ; #3 `sizes` des galeries de fiches ; #23 alignement et voisins uniques ; #24 départ de la signature.
