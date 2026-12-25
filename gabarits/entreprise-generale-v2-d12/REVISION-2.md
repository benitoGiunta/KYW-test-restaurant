# Révision 2 · entreprise-generale-v2-d12 (24/12/2026)

Entrée : `JURY-2.md` (verdict calculé, 27 corrections). Preuves dans `<scratchpad>/entreprise-generale-v2-d12r2/` (captures
1440/1280/768/390, normal et réduit, mesures `.logs/entreprise-generale-v2-d12r2-cap.log`). Contrôle final :
`qa/controle-revision.json` : **0 FAIL**, 27 WARN (page-pauvre 17, cliche-metier 9, phrases-copiees-accueil 1).

## Signature de l'accueil (corrections 3, 4, 5, 10, 13, 14, 23) : fait
Recomposée dans le système (outremer, titre aux deux bords, verbe « agrandir ») : « Construction neuve » en haut à gauche,
« à Malonne » en bas à droite, la façade entre les deux. En mouvement (scène épinglée ≥ 768 × 560), l'arche coffrée
(neuf-04) occupe une fenêtre posée exactement à l'endroit de l'arche finie de neuf-01 (inset 5,3 / 14,1 / 48,7 / 39,9 %,
arches superposées à l'échelle 0,46) ; elle s'efface (o 0,12 → 0,42) et laisse l'arche finie au même cadrage, puis la fenêtre
s'agrandit jusqu'à la façade entière (o 0,3 → 1), cadre 4/3 jamais recadré (toit, sommet de l'arche, pied de façade visibles).
- Mesures 1440 × 900 : image 787 × 590 ; clip `inset(5.3% 14.1% 48.7% 39.9%)` à 0, `inset(3.8% 10.1% 34.8% 28.5%)` à 0,5
  (coffrage effacé), `inset(0%)` à 1 : trois images fixes différentes. Bouton « Voir les 9 réalisations » à y 735–784.
- 1280 × 800 : image 684 × 513, « à Malonne » bas à 783 < 800.
- 768 × 1024 : légende 566 px de large sur une ligne pleine (47 px de haut, contre 69 × 419 avant), accroche dessous.
- 390 : image pleine largeur dès le départ (0 → 390 px), coffrage plein cadre qui s'efface au défilement ; réduit : façade seule.
- Marge : titre, image et logo à x = 144 à 1440 (logo et titre alignés, contre 100 px d'écart).
- Section suivante : neuf-05 (pignons, façade montée) remplace neuf-04, reprise par l'ouverture ; texte complété depuis les sujets.

## Contenu
1. F0 statut « terminé » des fiches (1, 11) : fait. Statut retiré de l'en-tête (`seuil__type` = type seul) et des étapes ;
   plus aucun « Terminé / Pendant le chantier ». Les étapes portent le nom tiré du sujet de la photo (19 : fait,
   « Terrassement et fouilles », « Deux ouvriers sur les fondations », « Dalle de béton fraîchement coulée », « Mur en blocs
   en élévation » ; maison : « Maison en construction », « Coffrage et armature d'une grande arche », « Façade en brique »…),
   dans l'ordre du dossier. `decouper()` dans `data/metier.ts`.
2. F0/F1 méta-discours BCE (2, 17) : fait. Phrase retirée de /entreprise/ ; « Entreprise enregistrée pour ce métier » retiré
   des services, remplacé par le déroulé réel (méthode : Échange, Devis, Chantier). Délais et « ce qui est compris » : donnée
   `null`, non écrits, ajoutés à `client/a-demander-au-client.md`.
3. F1 photo de l'équipe (16) : fait. /entreprise/ montre garage-piscine-04 (fondations, deux ouvriers) sous « Sur le chantier »,
   légende sans la mention de dossier « visages non reconnaissables ». Portrait d'Eric : absent du dossier, demandé.
4. F2 légendes en texte alternatif (18) : fait en partie. Légendes = détail du sujet sans les mentions d'image (pelouse,
   étiquettes, outils, faible lumière, film) ; cartes et rangées : type + texte du chantier. Demande / solution / résultat :
   absents du dossier, non inventés, demandés au client (règle 2).
5. F3 couverture salle de bain (27) : fait. `vignette()` prend une vue nettement plus large (≥ 1,5 × `largeur_max`) :
   sanitaire-06 (vue sous la pente) ; la douche passe dans les étapes. Même règle : bâtiment en pierre → transformation-02.
6. F3 note du schéma de zone (9) et F2 schéma « Venn » (20) : fait, schéma retiré (une carte des provinces serait dessinée de
   mémoire, sans source) ; l'adresse, le téléphone et les horaires restent.

## Design et usabilité
7. F0 timbres-poste des combles (12) : fait. Photos < 400 px (renovation-02 et -05, 309 px de source) retirées des fiches.
8. F1/F2 têtes des fiches et services (7, 15) : fait dans la limite des données. La photo prend sa largeur réelle jusqu'à
   780 px / 60 vw / deux tiers, le texte se loge contre elle en haut et en grand (`--t-l`) : salle de bain photo 640 + texte à
   x 848 ; annexe 760 + texte à 969. Les photos à `largeur_max` 500–640 (grange, intérieurs) restent plus étroites : agrandir
   au-delà enfreindrait la consigne 8 ; fenêtre de départ réduite (12 % au lieu de 30 %).
9. F2 index en grille de cartes (6) et F3 carte seule (8, 26) : fait. /realisations/ reprend la rangée à ouverture du cahier :
   nom coupé aux deux bords, photo entre les deux moitiés (16/9 en bureau, bornée à `largeur_max`), fenêtre qui s'ouvre au
   passage (`animation-timeline: view()`, alternée gauche/droite ; réduit : ouverte). Plus de rangée orpheline. Accueil
   (8 cartes, 2 rangées pleines) et services gardent les cartes.
10. F2 devis (21) et F3 retrait « Après votre demande » (8) : fait. Bandeau adresse/horaires retiré (déjà au pied) ; sous
    1100 px le téléphone passe avant le formulaire (mesuré à 390 : bloc à y 215) ; la méthode passe en bande pleine largeur.
11. F2 bloc marine (22) : fait. Liens « Nos autres travaux » en blanc, soulignés, avec flèche ; travaux compris en `--t-m` 600.
12. F2 titre décalé sur deux mots (24) : fait. Sous 19 signes, la seconde moitié n'est plus rejetée à droite (`titreCourt`,
    classe `bords--court` dans Seuil et DeuxBords) : « Votre projet », « Garage et piscine », « Nos réalisations ».
13. F3 rubrique parente active (25) : non fait. Il faudrait modifier `EnTete.astro` (composant du socle, garanties) ; reporté.

## Contrôle
- Premier passage : 4 FAIL (page-pauvre abords 99 et bâtiment 98 mots après le nettoyage des légendes : services liés
  complétés par leur résumé, donnée réelle ; contraste sur 3 noms d'étape à 1440 : mesuré, ils tombaient à moitié sous
  l'en-tête collant au pas de défilement 1800 du contrôle ; respiration de 6 rem sous la tête des fiches dès 1100 px,
  simulée à 0 cas sur les 9 fiches avant de relancer). Final : 0 FAIL.
- `apercu.png` recopié (1440 × 900, départ de l'ouverture : fenêtre de l'arche coffrée).
