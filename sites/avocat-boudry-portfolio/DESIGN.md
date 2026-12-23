# Jean BOUDRY Avocats · variante portfolio (avocats d06, « Le dossier annoté »)

## Choix du gabarit
Critères : taille (un avocat), matières (généraliste, particuliers d'abord), matière disponible (honoraires détaillés,
situations nombreuses ; ni portrait, ni photo, ni FAQ, ni publications), parcours (appel, rendez-vous), signature.

| Gabarit | Note /5 | Raison |
|---|---|---|
| d01 tiroir de questions | 1 | exige un corpus de questions |
| d02 phrase en « je » | 1 | exige des portraits |
| d03 barème en disques | 2 | mettrait l'honoraire complémentaire au succès en vedette |
| d04 accroche | 1 | ni accroche ni questions |
| d05 carte des juridictions | 3 | juridictions publiées, mais matière secondaire |
| **d06 dossier annoté** | **5** | honoraires et frais publiés en détail, situations ; portraits non nécessaires |
| d07 roue | 2 | FAQ, avocat seul déconseillé |
| d08 encre lente | 1 | réponses rédigées exigées |
| d09 deux portes | 1 | deux publics, équipe |
| d10 pile | 2 | 5 à 10 matières, dessins propres à chacune |
| d11 panneau | 2 | ton frontal, situations de 36 signes |
| d12 table du premier rendez-vous | 2 | pièces par situation et personne d'accueil exigées |
| d13 affiches | 2 | 6 à 10 matières |
| d14 fourche | 1 | réponses écrites exigées |
| d15 nom en pavés | 1 | centaine de titres, nom court |

## Adaptation
- Conservé : grille à folio et marge, sommaire §1 à §7, annotations au stylo, fiche d'ouverture, transition
  « feuille tournée », Boska / Switzer, papier réglé.
- Retiré : mémos, index d'équipe, assistantes, abonnement, photos du gabarit, toutes les pastilles « exemple » et
  contenus d'exemple, pièces à apporter, champs « partie adverse » et « échéance ».
- Ajouté : page `/avocat/` (fiche unique et juridictions), `Tarifs.astro`, barème complémentaire repris tel quel,
  mise en garde de confidentialité, monogramme JB agrafé à la place des photos.
- Ouverture : première consultation (150 € TVAC) avec taux horaire, frais et convention (jamais un tarif isolé).
- Accent : stylo vert `#1E6049`, tiré du noir verdâtre du site du cabinet (le logo est blanc) ; fond du monogramme
  `#1E2721`. Favicon et OG à partir du logo.
- Volontairement absent : aide juridique (le cabinet ne la pratique pas), « expertise », « sans déléguer ».

## Adéquation
Environ 80 % : honoraires détaillés (signature justifiée), situations riches, ton sobre. Limites : aucune photo ni
portrait, pas de FAQ, densité de texte élevée.

## Révision 1 après revue (23/12/2026)

- Marque de l'en-tête, rideau et fil d'Ariane : « Jean BOUDRY Avocats » (dénomination du cabinet) ; sous 640 px le nom occupe sa propre ligne.
- Le premier écran n'a plus de numéro : les § suivent l'ordre de lecture (§ 3 « Honoraires » est la section qui suit les matières).
- Annotations : tracé révélé par découpe (`clip-path`), sans `stroke-dasharray` (traits coupés sur les grands titres).
- Corps de texte à 17 px minimum, repères à 14 px ; onglets § en cibles de 44 px ; transition ramenée à environ 1 s ; notes de marge redondantes retirées.
