# Révision finale 2 · d13 « Une question à la fois » (jury final, 24/12/2026)

Source : verdict calculé (`JURY-final2.md`), `jury/final/CRITIQUE.md`, `jury/final/PREUVES.md`. Mesures : scripts Playwright
`m.mjs` et `a.mjs` (scratchpad `entreprise-generale-v2-revision-d13/`), port 6344, build `scripts/build-site.mjs`.
Les numéros renvoient au tableau de `JURY-final2.md`.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1, 9 | F1 contenu | Accueil sans ouvrage fini ; vitrine ouverte sur l'arche sous échafaudage | fait | « Quatre sortes de chantiers » remplacé par « Des ouvrages terminés » (`VITRINE`, demande.ts) : annexe-05 en grand (632×474 à 1440, 357×238 à 390), puis garage-piscine-08, terrasse-01, exterieur-04, neuf-01 plafonnée à 320 px (316×211 ; consigne du cahier). neuf-04 ne reste que sur la tuile « Construction neuve » (imposée par le cahier pour l'encart). Capture `acc-red-1440.png`. |
| 10, 5 | F1 design | Vignettes de la question 1 en bandes écrasées ; « Aménagements intérieurs » illisible | fait | Cadre en 3:2 exact (image absolue en cover : avant, le ratio intrinsèque l'emportait). Mesuré : 314×209 à 1440, 357×238 à 768, 174×98 (16:9) à 390 où la place manque (voir n° 22). Intérieur : sanitaire-08 (miroir recadré) remplacée par sanitaire-06, vue d'ensemble de la même salle de bain. |
| 11 | F1 design | Images à largeur native qui flottent, tailles différentes | fait | Les cadres plafonnés (`data-lmax`) sont calés au bord gauche de leur colonne (plus de `margin-inline: auto`). Fiches : les photos ≤ 300 px utiles (renovation-02, -05…) quittent la grande galerie pour une rangée « Détails, en petit format » de vignettes 200 px en 3:2 alignées. Captures `_services_renovation_.png`, `_realisations_combles-amenages_.png`. |
| 12 | F1 contenu | « Votre projet à Malonne » | fait | h1 : « Votre projet, une question à la fois » ; Malonne passe dans l'accroche (« Entreprise Depasse, entreprise générale à Malonne »). `grep 'Votre projet à'` sur dist : 0. |
| 13, 4 | F1 contenu | Détails de réalisation sans histoire | non fait | Commune, année, durée, demande de départ : `null` au dossier. Rien n'est inventé ; demande ajoutée à `client/a-demander-au-client.md` (ligne d13). |
| 2 | F2 contenu | « Grange rénovée, en cours » (36), « menuiseries posées, en cours » (34) | fait | `legende()` (metier.ts) : le suffixe n'est ajouté que si la légende courte ne dit aucun état (fini ou chantier). Après : 0 et 0 occurrence ; « Grange rénovée » seule (35). La phase `en_cours` reste lue (ex. « Perron et marches…, en cours »). |
| 3, 15 | F2 contenu | Légendes écrites comme des alt, qui exposent l'inachevé | fait | Légende courte distincte de l'alt : l'ouvrage + au plus une précision, sans les segments de scène (non posé, terre nue, outils, gaine en attente, bâché, ouvriers…). `grep` des légendes visibles contenant « non posé / terre nue / outils / gaine en attente » : 0. L'alt garde le sujet complet. |
| 14 | F2 créativité | Avant travaux de la grange en regard de l'après, en grand | fait | Accueil : section « Avant, après : transformation d'un bâtiment en pierre » (deux vues du même pignon, vérifiées à l'œil, 500×750 chacune à 1440). Fiche `batiment-en-pierre` : la tête devient la paire Avant / Après ; « Pendant les travaux » suit. |
| 16 | F2 contenu | « Compris » sec : déroulé, délais, permis, primes | non fait | Aucun de ces faits au dossier ; ajouté à `a-demander-au-client.md`. |
| 17 | F2 design | Textes trop petits à 1440 | fait | Corps 17-18 px (`--t-texte`), légendes ≥ 14,4 px (inchangé), gris discret éclairci #a9adb6 → #c3c7cf. |
| 18 | F2 design | Entreprise sans photo, équipe perdue, alignements mêlés | fait (sans portrait) | Deux colonnes alignées à gauche : titre, fondateur et équipe | photo de l'équipe au travail (garage-piscine-04, visages non reconnaissables). Portrait : `null`, déjà demandé au client. |
| 19 | F2 design | « Ce que nous bâtissons » répète les six choix | fait | Remplacé par une grande photo de fin (terrasse-02, 702×468 à 1440) et le téléphone (« Plutôt en parler de vive voix ? »). |
| 20 | F2 usabilité | Zone : quatre boîtes qui ressemblent à des réponses | fait | Liste à tirets (filets fins, pas de fond), puis un lien « Votre commune se donne à la deuxième question de la demande ». Pas de carte : communes absentes du dossier. |
| 21 | F2 design | Récapitulatif étroit + contacts pleine largeur | fait | Une seule colonne de 36rem pour le récapitulatif, les trois champs de contact et le bouton (capture `recap-1440.png`, étape 6 atteinte). |
| 22 | F2 usabilité | 390, écran 1 : « Autre » hors écran | fait en partie | Phrase du h1 à 28 px (minimum du contrôle), chapô en petit, légende de question 1,3rem, vignettes 16:9 et libellés resserrés au téléphone : bas de « Autre » 959 → 857 px à 390×844 (le bloc est visible sur 37 de ses 50 px). |
| 6 | F3 créativité | Même photo aux questions 2 et 3 | non fait | Coût supérieur à une ligne (logique d'encart de `Demande.astro`). |
| 7, 27 | F3 technique | 720 px servis pour 200 px (combles) | fait | Petites photos servies en `sizes="200px"`. Contrôle : la règle image-surdimensionnee n'apparaît plus (19 WARN au lieu de 20). |
| 8 | F3 technique | Envoi simulé | non fait | Pas de point de réception dans une maquette ; succès du socle conservé. |
| 23 | F3 design | « Entreprise Depasse » sur deux lignes à 390/360 | non fait | Nom + trois boutons ne tiennent pas sur 328 px utiles sans ellipse (que le contrôle compte comme débordement). |
| 24 | F3 usabilité | Ordre des boutons, « Recommencer » trop tôt | non fait | Plus d'une ligne (navigation de `Demande.astro`). |
| 25 | F3 design | Flèches natives du champ surface | fait (sans « m² ») | `appearance: textfield` et pseudo-éléments spin masqués ; « m² » non ajouté dans le champ (composant du socle intact), le libellé dit « en mètres carrés ». |
| 26 | F3 contenu | Délai de réponse | non fait | Non confirmé ; demandé au client. |

## Contrôle
`controle-gabarit` (port 6344, `qa/controle-revision.json`) : 21 pages, **0 FAIL**, 19 WARN (page-pauvre 16, cliche-metier 3).
Passe intermédiaire : 1 FAIL h1-accueil à 390 (24,96 px), corrigé par la phrase à 28 px.
Débordement : scrollWidth = largeur à 1440, 768 et 390 sur accueil, fiches, services, entreprise, zone.
`apercu.png` recopié (haut de l'accueil changé).
