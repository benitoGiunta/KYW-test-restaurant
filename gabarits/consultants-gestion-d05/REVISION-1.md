# Révision 1 · consultants-gestion-d05 (jury p1, A_REVISER, note stricte 6,3)

Build OK (23 pages). `controle-gabarit` : **0 FAIL**, 11 WARN (page-pauvre seulement), `qa/controle-revision.json`
(avant : 0 FAIL, 0 WARN). Mesures : script Playwright maison sur le port 5488 (mots de `main`, scrollWidth, captures
pleines à 1440 et 390, /cabinet à 1024/1280/1440/768/390, sticky à 0/600/1200 px). Les captures sont dans le scratchpad, pas commitées.

| # | Niv. | Correction | Statut | Preuve |
|---|---|---|---|---|
| 6 | F0 | /proposition : texte de Thierry sous le portrait de Rémy | **fait** : le portrait en marge est celui de la personne visée par `labellisation_cheques.porte_sur` (Thierry Dehout), avec la phrase sous la légende ; un associé seulement si ce champ est vide | capture 1440 : « Thierry Dehout, fondateur, expert externe » puis « Thierry est expert labellisé… » |
| 7 | F0 | /cabinet 1024 : « Préparatio/n », colonnes trop étroites | **fait** : méthode en liste (titre / texte en deux colonnes) sous 1280 px (`.colonnes.methode`, gabarit.css), cinq colonnes au-delà | h3 sur 1 ligne à 1024 (310 px), 768, 390 ; à 1280 et 1440 aucun mot coupé (retours aux espaces seulement) |
| 9, 1 | F1, F2 | « Premier contact » et « Bouclage » sans texte | **fait** : `texteDesTemps[0]` écrit (reprend « sans engagement », seule mention autorisée) ; /cabinet utilise `texteDesTemps` (le bouclage manquait : `parEtape[4]` valait null) | /cabinet : 5 temps avec texte à 1024/1280/1440/768/390 (aucun SANS-TEXTE) |
| 8 | F1 | Études de cas sans récit | **fait, sur place** (consigne 16 : pas de route par cas) : le premier cas est ouvert au chargement, chaque récit en trois temps titrés (La situation, Le rôle du cabinet, L'issue ; R-Medic sans issue, consigne 7) ; accueil : la colonne année devient « Lire le cas » (lien vers le cas ouvert sur place) | /etudes-de-cas : 1 cas ouvert, 3 étapes visibles à 1440, 1024 et 390 |
| 10 | F1 | Bande des associés coupée au menton | **fait** : cadres en ratio (bande 5:4, vignettes 3:2, bande à deux 16:10), `object-position: 50% 30%` (tête entre 23 et 58 % de la photo) | /cabinet/david-franeau 1440 : têtes entières avec épaules ; vignettes /contact 479×320 (1440), 129×86 (390) |
| 11 | F1 | Toutes les dates en 2026 | **vérifié, l'année est vraie** : les 37 annonces (28 opérations, 9 cas) sont datées de 2026 dans `client/dossier.md` (publications de juin à décembre 2026) ; le FUSACQ porte sur 2025. L'année est retirée de chaque ligne et dite une fois : « …ont tous été annoncés par le cabinet en 2026 » (/etudes-de-cas), « …annoncées en 2026 » (titre du registre des fiches) ; mois demandé au client | script de recoupement titres/dates du dossier : 37/37 en 2026 |
| 12 | F1 | Relier expertises et cas à l'associé qui les porte | **non fait tel quel** : consigne 17 (aucune spécialité ni transaction attribuée), consigne 20 et cahier de la fiche (« aucun portrait ni vos interlocuteurs ») ; le dossier n'attribue aucun dossier à une personne. Intention gardée sans rien inventer : bande des trois associés sur /etudes-de-cas (« Les associés du cabinet »), sans attribution ; donnée ajoutée à `client/a-demander-au-client.md` | capture /etudes-de-cas 1440 et 390 |
| 2, 13 | F2 | Blocs communs recopiés (approche, cinq temps détaillés, atouts, métiers) | **fait** : `LeCabinet` devient un rappel d'une ou deux lignes (cinq titres + « La méthode en détail » ; « Le cabinet en détail » en liens sur les fiches, « Ce que fait le cabinet » en liens sur les parcours) ; le détail ne vit plus que sur /cabinet (`#methode`, `#atouts`) ; consigne 8 tenue (aucun atout sans son intro) | cession 801 → 599 mots ; reporting 357 → 173 ; voir WARN plus bas |
| 14 | F2 | Fiche : trois colonnes inégales, vide sous le bouton | **fait** : première colonne collante au-dessus de 900 px (`.fiche__tete`, top = en-tête + 2u) | top de la colonne à 0/600/1200 px de défilement : 245/102/102 (1440), 224/98/98 (1024) ; non collante à 390 |
| 15, 3 | F2, F3 | Titre au bas d'un vide face aux bureaux | **fait** : `.tete--haut` (alignement en haut) sur premier échange, « Le cabinet a écrit sur le sujet » et l'invitation ; bureaux en deux colonnes dès 640 px | capture David Franeau 1440 |
| 16, 5 | F2, F3 | Registre de 28 lignes en liste continue, petit gris | **fait** : groupé par type d'opération (5 groupes, le plus fréquent d'abord), au-delà de dix la suite se replie (« Les 5 autres » sous les cessions) ; deux colonnes au-dessus de 900 px ; texte à l'encre | capture 390 et 1440 |
| 17 | F2 | Biographie en petit gris, portrait épinglé inutile | **fait** : premier paragraphe en chapô (`--t-l`, encre), suite à l'encre, repères détachés en liste (certifications, secteurs, langues quand le dossier les donne) ; épinglage du portrait retiré | capture David Franeau 1440 (« Secteurs ») |
| 4 | F3 | Seghers : portrait de 300 px dans une demi-largeur | **fait** : `profil--etroit` (photo < 480 px) : colonne à la largeur de la photo, image à son ratio | capture 1440 |
| 18 | F3 | Équipe : noms soulignés ou non, portraits identiques | **fait** : carte entière cliquable quand la personne a une page (lien étiré), filet vert de 4 px sous sa photo ; sans page : ni filet ni soulignement | gabarit.css |
| 19 | F3 | Filets doubles en fin de liste | **fait** : dernier filet d'une liste en fin de colonne retiré | gabarit.css |
| 20 | F3 | « Parlons de votre situation » mal aligné | **fait** (`.tete--haut` dans Invitation) | capture cession 1440 |

## WARN restants (page-pauvre, 11)
Retirer les blocs recopiés (demande du jury) fait passer les fiches maigres du dossier sous leur minimum, sans FAIL :
conseil stratégique 175, reporting 173, transmission familiale 168, montage 202, évaluation 255 (seuil 300) ; pages de
personne 237 à 335 (seuil 350). Le dossier n'a ni déroulé, ni cas, ni FAQ pour ces expertises, et des parcours de 52 à
80 mots pour certaines personnes : rien de réel à ajouter (demandes déjà au point 7 de `a-demander-au-client.md`,
complétées d'une section d05). Choix assumé : moins de mots plutôt que des blocs identiques.

`apercu.png` non recopié : le haut de l'accueil n'a pas changé.
