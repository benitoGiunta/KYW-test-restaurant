# REVISION-2 · consultants-gestion-d14 (jury p2, A_REVISER, note stricte 6.54)

Build : OK (`pnpm build:site gabarits/consultants-gestion-d14`). `controle-gabarit` : **0 FAIL**, 6 WARN
(`qa/controle-revision.json` : page-pauvre ×5, phrases-copiees-accueil ×1 sur /contact). Mesures : script Playwright
(port 5506) à 1440, 1024 et 390, mouvement normal et réduit, 0 erreur console, scrollWidth = largeur partout.

## F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | « 23 » plus grand que le h1 | Fait | `.bande__valeur` = 0,8 × h1 : 69 px contre h1 86 à 1440, 49/61 à 1024, 26/32 à 390. Plus grand texte hors h1 de l'accueil : « Premier contact » du panneau (74 px à 1440, 0,86 × h1). |
| 7 | Moment fort = sept adresses | Fait | Nouveau `components/LigneParcours.astro` (+ `data/parcours.ts`) : la ligne épinglée porte les cinq temps de la méthode (Premier contact → Bouclage) ; boutons « Je cède / Je reprends / Je lève des fonds » ; à chaque arrêt, le texte du temps (exemples.json) et ce qu'il devient sur un cas réel : cas suivi, situation (contexte), préparation et action (déroulé de l'expertise), issue (résultat) + lien vers le cas (Yvelec, SI-HBEL, Brasserie Houppe). `motion/ligne.ts` inchangé (5 stations). Bureaux : liste compacte sous la signature (`Panneaux.astro`, variante `compacte`). **Durée et livrable par temps : null au dossier**, non affichés, ajoutés à `client/a-demander-au-client.md`. |
| 8 | /cabinet désordonné | Fait | Grille de portraits égaux (4 col. ≥ 1200, 3 ≥ 900, 2 ≥ 600) : portrait, nom, rôle, une ligne (première phrase, coupée à une virgule si > 200 car.), contacts, « Parcours complet » dépliable. Portraits gardés à 200 px (plus petite `largeur_max`, aucun agrandissement). |
| 9 | Panneau vert vide, textes minuscules | Fait | `Plaque.astro` : plus de hauteur minimale (fin du rectangle vide), surtitre en `--t-m`, infos et stations en `--t-texte`, haut empilé au lieu des coins, grand nom à 1,35 × `--t-xl` borné à 0,9 × h1. Plaque retirée de /proposition (remplacée par une phrase sur le siège et son téléphone). Accueil : panneau composé (texte du temps à gauche, cas à droite, « Temps n sur 5 » puis grand nom). |
| 10 | Fiches pauvres, texte commun répété | Fait en partie | « Nous nous positionnons… » retiré des 8 fiches (reste 1× sur /expertises) ; bloc « Cinq temps » identique retiré ; section « Concrètement » propre à chaque fiche de conseil et à la transmission familiale (`voix.ts` `concret` : à réunir, ce que produit la mission tiré du résumé ou du déroulé, points d'attention, renvoi). Durée, livrable nommé, exemple de mission : null, demandés au client. Les fiches restent sous 300 mots (WARN : conseil 229, évaluation 240, montage 222, reporting 231, transmission 268) : rien n'est ajouté sans source. |
| 11 | Cas = communiqués, R-Medic vide | Fait en partie | Chaque cas : expertise · secteur, client, puis « Situation » (1re phrase du contexte), « Intervention de Closing », « Issue » (1re phrase du résultat), le reste dépliable. R-Medic montre situation et intervention (issue absente du dossier). **Associé référent : aucune donnée** (demandé au client). |

## F2
| # | Correction | État | Preuve |
|---|---|---|---|
| 12 | Même trame partout | Fait en partie | Nouvelles compositions : parcours au choix (accueil), grille de portraits (cabinet), grille filtrable (cas), bande teintée « Concrètement » en trois colonnes (fiches). Pas de visuel nouveau au premier écran des pages intérieures (aucune image au dossier hors portraits). |
| 13 | Stations ordonnant des choix | Fait | Fiche : plaque « Famille <titre> » sans ligne ni « station k sur 4 » ; pied « Autres situations, famille … » (liste, une ligne chacune) ; points au-dessus des cartes (`.coiffe::before`) supprimés partout. La ligne ne reste que sur des séquences : déroulé Préparation → Action, méthode, parcours de l'accueil. |
| 14 | Note défensive du « 23 » | Fait | Bande : « 23 · transactions M&A réalisées, classement FUSACQ 2025 (…). Chiffre déclaré par le cabinet. » ; registre expliqué sur /etudes-de-cas (`.registre__note`). |
| 15 | Sept colonnes d'adresses en réduit | Fait | Plus d'adresses sous les stations à ≥ 900 px dès que le script tourne (`[data-js]`, normal et réduit) ; bureaux en liste à quatre colonnes à 1440, deux à 900-1199, empilée dessous. |
| 16 | « finan-cier » à 1024 | Fait | `Ligne.astro` : `hyphens: manual`, `overflow-wrap: normal`, deux colonnes de 900 à 1199 px. |
| 17 | « Acquisition 1 cas » à moitié vide | Fait | Une seule grille de 9 cas (3/2/1 col.), filtres (Tous, Cession 6, Acquisition 1, Levée de fonds 2, ancres `#type-<id>` depuis la plaque) ; avec 1 ou 2 cas filtrés, mise en page large (trois blocs côte à côte). Sans script, tous visibles, filtres masqués. |
| 18 | « La suite » recopie la description | Fait | Une ligne par expertise = `problemes[0]` (« Vous souhaitez … ? ») ; chapeau du conseil stratégique : même ligne (résumé > 140 car. déplacé dans « Ce que produit la mission »). |

## F3
- Gosselies et Kain sans téléphone : la liste de l'accueil donne le numéro du siège avec « (siège) », comme /contact. Fait.
- Texte alternatif : « Portrait en noir et blanc de X, associé » (rôle ajouté dans `Personne.astro`). « Cinq temps » répété : retiré. Fait.
- Libellés trop petits : `Ligne--petit` passe à `--t-m` / `--t-texte`, stations de plaque à `--t-texte`. Fait.
- Adresses repliées à 390/768 : toutes visibles dans la liste des bureaux. Fait. Colonnes de biographies inégales : grille (ci-dessus). Fait.
- Accueil réduit 1024, sept colonnes étroites : supprimées (ci-dessus). Fait.
- /contact et /proposition, longue colonne de champs : non fait (Formulaire du socle ; coût hors F3 bon marché).

## Contrôle
- 0 FAIL. WARN restants : page-pauvre (5 fiches ci-dessus, admis par le cahier), phrases-copiees-accueil sur /contact
  (liste complète des bureaux et adresses : l'accueil en garde une version compacte, rue seule).
- `apercu.png` recopié (haut de l'accueil changé). Serveur 5506 arrêté.
