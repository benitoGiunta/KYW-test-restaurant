# Révision final 2 · entreprise-generale-v2-d02

Verdict calculé : `JURY-final2.md` (A_REVISER, note stricte 6,65). Mesures : script Playwright
`<scratchpad>/entreprise-generale-v2-d02/mesure.mjs` (journal `.logs/entreprise-generale-v2-d02-mesure.log`).

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Horaires inventés (week-end « fermé », statut « Fermé, ouvre lundi ») | **fait** | `Horaires.astro` : lignes de `grouper()` sans les jours « fermé », plus de statut calculé. Mesure sur 6 pages × 3 largeurs : seul texte affiché « du lundi au vendredi 8 h – 19 h » ; aucun `.horaires__statut`. |
| 2 | F1 | /realisations/ : aplats sans lien avec la phase | **fait** | Fonds neutres (`data-aplat="blanc"`, filet béton entre chantiers) ; la phase de la photo montrée est dite par la pastille de l'accueil devant sa légende (`codePhase` + `libellePhase`). |
| 3 | F2 | Signature partielle : aucun emboîtement au repos | non fait | La révision 1 a retiré toute vignette posée sur une photo au repos à la demande du jury 1 ; la réintroduire contredirait ce verdict. La signature est portée hors de l'accueil par `SuitePhases` (C11). |
| 4 | F2 | Liseré d'une photo voisine au repos 2/4 et 3/4 | non fait | Non reproduit dans le temps imparti (plafond de réponses) ; à reprendre en finition (mesure du clip-path de la précédente aux repos 50/75 %). |
| 5 | F2 | Couverture de l'annexe bois = photo en construction | **fait** | `couverture()` exclut aussi « en construction », « sans menuiserie », « terre nue » : annexe-05 (finie, terrasse) en couverture. |
| 6 | F2 | « Avant travaux » codé « Terrain et fondations » | **fait** | `libellePhase()` : légende du code de la fiche « Avant travaux | Ouvrage fini » (mesure). |
| 7 | F2 | transformation-02 « même type » contre « la grange » | **fait (retirée)** | Filtrée dans `site.ts` tant que le client n'a pas répondu (question déjà dans `a-demander-au-client.md`, l. 91) ; fiche : 2 photos, 2 vignettes. |
| 8 | F3 | Fiches 1440×900 : légende et boutons sous la flottaison | **fait** | Voir C10. |
| 9 | F3 | Vide sous la photo d'ouverture (390/768) ; /zone/ « province » | en partie | Zone : capitale en tête de tuile (`cap()`). Le vide 390 est réduit par la photo carrée pleine largeur (C21). |
| 10 | F1 | Fiche garage-piscine : photo coupée, commandes sous l'écran | **fait** | Photo bornée à `--h-photo` = min(50svh, 100svh − en-tête − 15rem) (48svh sous 800 px de haut), bloc titre resserré (padding 2,5u), vignettes et commandes sur une même barre. Bas de la barre : 1440×900 → 835 / 755 / 888 px (garage, combles, pierre) ; 1024×768 → 728 / 723 / 771 px (avant : 1056 et 930). |
| 11 | F1 | Phases absentes hors accueil | **fait** | Nouveau `components/SuitePhases.astro` : rangée de photos réelles, une par phase (sable, béton, eau), sur l'aplat de sa phase avec pastille numérotée ; en ouverture de chaque service, sur /entreprise/ et /zone/. |
| 12 | F1 | Combles : phrase écrite deux fois ; redite salle de bain | **fait** | `RECITS` : « Les travaux » réécrits à partir des sujets d'actifs.json (palier, poutre ancienne, parquet stratifié ; tablier noir, receveur blanc, chêne suspendu). |
| 13 | F2 | /realisations/ : fonds sans rapport avec la phase | **fait** | Voir C2 (neutre + pastille). |
| 14 | F2 | Services, zone : hiérarchie faible, pas de carte ni d'image | en partie | Grande rangée de photos par phase sur chaque service et sur /zone/, chapô des services en `--t-l`. Pas de carte : le dossier ne donne ni rayon ni coordonnées (`rayon_km: null`, `siege: null`), rien n'est tracé (règle : pas de donnée inventée). |
| 15 | F2 | Entreprise : registre recopié, engagements en formules | **fait** | Identité réduite à forme, numéro, début et « Métiers enregistrés » ; engagements remplacés par « Sur nos chantiers » (résultat de 5 réalisations, lien vers chaque fiche) et une rangée `SuitePhases`. |
| 16 | F2 | Fiches portrait : photo petite, vide, combles sombre | en partie | Commandes collées à la légende (C10). Ni deux colonnes (la case unique de l'emboîtement porte toute la fiche) ni éclaircissement (DESIGN : aucun filtre ; demander une meilleure photo au client). |
| 17 | F2 | Légende en pastille ; « 1/4 » avec trois vignettes | **fait** | Légende en texte simple « n/N + légende courte » ; une vignette par photo (duo = deux vignettes vers la même étape, script lu par `data-aller`) : combles 4 photos / 4 vignettes, garage 5/5. |
| 18 | F2 | /realisations/ : légendes de type alt | **fait** | `legende()` (premier membre du sujet) ; la description entière reste en alt. |
| 19 | F2 | /realisations/ : rien ne signale l'ouverture | **fait** | « Voir le chantier, N photos » souligné sous chaque texte. |
| 20 | F2 | Accueil : textes générés | **fait** | « Ce que nous faisons en construction neuve : » et « Les huit autres chantiers ». |
| 21 | F2 | Accueil : chapô plus haut que le titre ; photo 390 trop petite | **fait** | Bas du h1 = bas du bouton (1440 : 280/280 ; 1024 : 268/268) ; à 390 photo pleine largeur 390×390 calée sur le bas (bassin). |
| 22 | F2 | Carte « Annexe en brique foncée » sans brique | **fait** | Cartes des services : la couverture toujours en tête (annexe-04, brique foncée vue du jardin). |
| 23 | F3 | « 1/4 » accueil contre « 1/5 » fiche | non fait | La scène garde 4 étapes pleines (révision collection) ; libellé à revoir en finition. |
| 24 | F3 | Nom sur deux lignes à 390/360 | non fait | Plafond de réponses. |
| 25 | F3 | 404 : cadre vide | **fait** | Photo des fouilles (première phase sable) dans le cadre, texte « Ici, on en est encore aux fouilles ». |

Contrôle final : voir `qa/controle-revision.json` (valeur rendue au workflow). Un premier passage a donné 1 FAIL
page-pauvre (abords-pierre-bleue, 97 mots après les légendes courtes) : résultat complété depuis les sujets des
photos (« muret, pavage, perron et marches assortis »).
