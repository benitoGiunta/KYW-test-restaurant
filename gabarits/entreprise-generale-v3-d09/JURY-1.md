# Jury p1 · verdict calculé par le workflow (recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.45 < 7.2","14 F0/F1 (dont 2 des règles v3)","6 F2 design/usabilité > 2"],"note_stricte":6.45,"notes":{"design":6.5,"usabilite":6.5,"creativite":6.5,"contenu":6},"lecture_5s":{"que_fait":"Entreprise générale à Malonne et dans le Brabant wallon, du gros œuvre aux abords.","services":"Aménagements intérieurs, aménagements extérieurs, construction neuve et gros œuvre, extensions et annexes, rénovation et transformations, toiture, isolation et façade.","contact":"0479 25 26 16 et bouton « Demander un devis » (en-tête et héros).","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"defaut","pages_structurees":"defaut","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"proche","gabarit":{"design":7,"creativite":6},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** · note stricte 6,45 (seuil 7,2).

Motifs : note stricte 6,45 < 7,2 ; 14 F0/F1 (dont 2 des règles v3) ; 6 F2 design/usabilité > 2.

Notes : design 6,5 · usabilité 6,5 · créativité 6,5 · contenu 6. Étalon : « proche » (gabarit 7 / 6, étalon 7,5 / 6,5).
Signature image fixe : tenue.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Méta-discours « Vérifiable sur KBO Public Search. » sur les six pages service (bloc BCE). Retirer la mention de source. |
| 2 | F1 | design | À 1024, débordement horizontal, h1 et résumé rognés : /services/renovation/ (1043), /services/exterieur/ et /services/interieur/ (1026), /realisations/batiment-en-pierre/ (1031). La colonne de texte du diptyque doit pouvoir rétrécir. |
| 3 | F1 | contenu | « Les travaux, dans l'ordre » sur des vues qui ne sont pas des phases (salle de bain sous toiture, combles) : grille régulière sans 3 photos de phases. |
| 4 | F1 | contenu | Fiche salle de bain, étape 1 : « Baignoire » légende le meuble vasque. |
| 5 | F1 | design | Photos floues affichées en grand (~690 px) : neuf-05, sanitaire-06, renovation-01, 02, 03, 05. |
| 6 | F2 | contenu | Légendes qui décrivent l'image (« Bétonnière et tas de sable », « Jardin en friche », « Receveur blanc », « Pièce aux murs enduits ») : R11. |
| 7 | F3 | design | Premier volet (terrasse-02) voilé et pâle. |
| 8 | F3 | design | 404 : aplats aubergine vides, titre « Aucun volet ici » (R3). |
| 9 | F3 | contenu | Accueil, dernière étape : « les abords se traitent ensuite » annonce une suite absente. |
| 10 | F3 | design | « Des travaux proches » réduit à une carte. |
| 11 | F3 | contenu | 15 WARN page-pauvre (données limitées) ; 8 WARN « devis gratuit » fondés. |
| 12 | F0 | contenu | Fiche salle de bain : « Baignoire » sur le meuble vasque, « Les travaux, dans l'ordre » sur quatre vues finies, « sol en panneaux bruts » ×3. Renommer « La pièce sous plusieurs angles ». |
| 13 | F1 | technique | À 1024, « Aménagements » bute contre le bord droit (services intérieur / extérieur). |
| 14 | F1 | design | 404 : trois panneaux vides, titre incompréhensible, liste répétée. Trois photos avec liens, « Page introuvable ». |
| 15 | F1 | contenu | H1 « à Malonne et dans le Brabant wallon » oublie Namur et le Hainaut : « à Malonne, Namur et environs ». |
| 16 | F1 | design | À 1440, liste à gauche, une ou deux vignettes puis du vide (extensions, salle de bain sous toiture). |
| 17 | F1 | usabilite | Réalisations : filtres sur tout le premier écran, photos coupées après un choix. Filtre en une rangée. |
| 18 | F1 | contenu | Garage et piscine : « Le projet » en une ligne, légendes descriptives. Besoin, contrainte, solution, résultat. |
| 19 | F2 | contenu | Séquence d'accueil finie sans menuiseries. |
| 20 | F2 | design | Séquence d'accueil : étapes trop hautes à 1440 (~60 % d'écran). |
| 21 | F2 | usabilite | Contact : bande Aménager / Construire / Rénover morte. Préremplir ou retirer. |
| 22 | F2 | design | Contact : formulaire sans relief, envoi sous le pli. |
| 23 | F2 | usabilite | Envoi dépendant d'une messagerie : « Copier ma demande ». |
| 24 | F2 | design | Volet « Aménager » : cour voilée, intérieur absent ; héros de /services/interieur/ mal cadré. |
| 25 | F2 | contenu | « Déjà réalisé dans ce domaine » montre des extensions sans lien. |
| 26 | F2 | contenu | Même déroulé sur les six pages service ; mention BCE administrative. |
| 27 | F2 | creativite | Pages service : le triptyque disparaît. |
| 28 | F2 | usabilite | À 390, « Rénover » après le deuxième écran. |
| 29 | F3 | design | Survol : noms voisins sur deux lignes. |
| 30 | F3 | design | Nom de l'entreprise et numéro trop petits dans l'en-tête. |
| 31 | F3 | contenu | Coordonnées répétées sur contact ; « Trois domaines, deux métiers dans chacun » mécanique. |
| 32 | F1 | design | R6 pages intérieures sans structure (CRITIQUE.md). |
| 33 | F1 | design | R8 finition amateur : site cru (CRITIQUE.md). |
| 34 | F2 | creativite | R4 interaction sans bénéfice ou mal placée (CRITIQUE.md). |

Preuves : `jury/p1/PREUVES.md`, carte : `jury/p1/CRITIQUE.md`.
