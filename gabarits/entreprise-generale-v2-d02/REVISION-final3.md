# Révision final 3 · entreprise-generale-v2-d02

Verdict calculé : `JURY-final3.md` (A_REVISER, note stricte 6,6). Mesures : `<scratchpad>/entreprise-generale-v2-d02/mesure3.mjs`
(journal `.logs/entreprise-generale-v2-mesure3.log`). Contrôle final : `qa/controle-revision.json` : **0 FAIL**, 28 WARN
(page-pauvre 17, cliche-metier 8, phrases-copiees-accueil 2, image-surdimensionnee 1). Un passage intermédiaire a donné
46 FAIL (nom de l'en-tête en `flex: none` à 360/390, 42 débordements ; noms d'étape hors `fr()`, 4 typo) : corrigés.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 9 / 1 | F0 / F1 | SuitePhases : trois chantiers numérotés comme un seul | **fait** | `SuitePhases` ne reçoit plus qu'UNE réalisation (`suiteDe()` dans chantier.ts : ≥ 2 photos ≥ 500 px dans deux états), titrée « Un même chantier : <titre> », lien vers la fiche, photos dans l'ordre du dossier. Mesure : construction neuve → Annexe en brique foncée (annexe-07, -06, -03) ; /entreprise/ → Annexe bardée de bois (annexe-01, -05, -08) ; /zone/ → Annexe en brique foncée (différente de /entreprise/) ; intérieur → Salle de bain sous toiture. |
| 2 | F1 | « Ouvrage fini » sur des photos `en_cours` | **fait** | `libellePhase()` / `codePhase()` lisent la `phase` d'actifs.json (consigne 14) : « Ouvrage fini » seulement si `fini`. Registre : neuf-01 et transformation-03 → « Chantier en cours » ; ouverture de l'accueil : « (chantier en cours) ». |
| 10 / 3 | F0 / F2 | Pièces peintes et équipées en « Gros œuvre, chantier en cours » | **fait (autre libellé)** | Intérieurs `en_cours` → « Finitions en cours » sur l'aplat eau (plus de gris béton) ; `fini` (sanitaire-04, renovation-03) → « Ouvrage fini ». Pas « Ouvrage fini » partout : actifs.json dit `en_cours` (sols en panneaux bruts, plaques non jointoyées), la consigne 14 l'emporte. |
| 11 | F1 | Photo de la visionneuse : moitié de la largeur | **fait** | `--h-photo` = min(75svh, 100svh − en-tête − 10rem). Garage : 1056×660 à 1440×900 (73 % de la hauteur), 860×538 à 1024×768 (70 %) ; légende → barre : 11 px. Bornée par `largeur_max`, rien n'est agrandi. |
| 12 | F1 | Étapes de l'accueil absentes des fiches ; grange en avant/après | **fait** | Chaque vignette porte le nom de l'étape (« Terrassement et fouilles contre », « Dalle de béton coulée »…, l'active en encre) ; la légende porte l'état coloré (pastille de l'aplat) ; l'aplat de la section change toujours. Grange : avant/après superposé à curseur (`SERIES` vérifiée à l'œil : même pignon, même point de vue) ; clic à 20 % → `--pos` 19 %. |
| 13 | F1 | Fiches courtes ; grange répète sa phrase | **en partie** | Récit de la grange réécrit depuis les sujets d'actifs.json (départ, travaux, résultat distincts du chapeau) ; colonne de texte de l'avant/après (« À gauche / À droite »). Commune, année, durée, contrainte, solution : `null` au dossier, rien d'inventé, demandés au client (`a-demander-au-client.md`). |
| 4 | F2 | Nom coupé au milieu d'un mot à 360 (menu ouvert) | **fait** | `.entete__nom` et le logo en `min-width: min-content`, sans coupure de mot : 360 → 2 lignes « Entreprise / Depasse », 121-132 px, scrollWidth 360, menu ouvert ou fermé. |
| 5 | F2 | Signature partielle : aucune phase ouverte au repos | non fait | La révision 1 a retiré toute photo suivante visible au repos à la demande du jury 1 ; l'emboîtement se lit en mouvement (C15) et, au repos, dans l'avant/après de la grange. |
| 15 | F2 | Diaporama encadré, glissement latéral | **fait** | Case 2/1 en pleine largeur (1328 px à 1440, contre ~870) ; volet vertical : l'étape suivante monte du bas (`inset(100% 0 0 0)` → `inset(0)`), mesuré à mi-course. |
| 16 | F2 | Titre posé sur la piscine | **fait** | Ouverture sur neuf-01 (maison en brique à grande baie cintrée) ; la maison prend une autre couverture plus bas (aucune photo répétée). « Garage et piscine » : titre du dossier non renommé, garage seulement en élévation (photo demandée). |
| 17 | F2 | Six boîtes de services vides | **fait** | Une photo de chantier par service (photo du service ou actif du service, jamais déjà montrée sur l'accueil). |
| 18 | F2 | Pas de filtre « Extérieur » | non fait | Le filtre lit le `type` du dossier (neuf, rénovation, extension, intérieur) ; plafond de réponses atteint. À faire en finition : catégorie dérivée des services des photos. |
| 19 | F2 | Zone sans carte ; « Sur nos chantiers » sans image | **fait** | Schéma SVG sans échelle (Hainaut, Brabant wallon, province de Namur, point Malonne, placés selon la géographie réelle ; aucun rayon inventé) : 4 étiquettes, 0 chevauchement, 0 hors cadre. Entreprise : vignette de chaque chantier à la place des numéros. |
| 20 | F2 | « Les services de ce chantier » collé | **fait** | `.fiche__services { margin-top: 4u }`. |
| 14 | F2 | Grange plus petite que ses voisines | non fait | `largeur_max` 500 : l'agrandir trahirait la consigne ; photo plus grande demandée au client. |
| 6 | F3 | Vignettes > 320 px hors 1440 | **fait** | `.cadres--4 figure { max-width: 20rem }` : 291 / 320 / 320 px (1440 / 768 / 390). |
| 7 | F3 | Petites photos sur un large aplat | **en partie** | Grange en deux colonnes (photo 482×728 à 1440, texte à droite) ; autres fiches : photo agrandie (C11). |
| 8 | F3 | « en cours de chantier » redouble la légende | **fait** | `statut()` se tait si le sujet dit déjà « en cours », « élévation », « fraîchement », « en construction ». |
| 21 | F3 | Étapes mobiles en chiffres seuls | **fait** | L'étape active garde son nom (« 1 Fouilles ») à 390/360. |
| 22 | F3 | Nom sur deux lignes à 390/360 | non fait | Une ligne demanderait ~12 px ou le retrait d'« Appeler » (socle) ; deux lignes sans coupure (C4). |
| 23 | F3 | « Services » non marqué | **fait** | `courant()` : l'ancre `/#services` porte `aria-current="page"` sur les pages de service (mesure : « Services » courant). |
| 24 | F3 | 1-5 contre 01-05 | **fait** (numérotation) | Devis en `counter(champ)` comme l'accueil ; largeur du formulaire non traitée. |
| 25 | F3 | 25 ans / 2010 | **fait** (liaison) | « … compte 25 ans d'expérience du métier ; il a lancé l'entreprise en 2010. » ; métiers non regroupés. |
| 26 | F3 | Étapes 2 et 3 vides à 768 (réduit) | vérifié | En direct, réduit 768 : les 4 photos visibles chargées (451 px de haut) ; seules les `gigogne__suivante` masquées ne chargent pas. Artefact de capture. |
