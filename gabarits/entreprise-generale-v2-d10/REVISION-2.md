# Révision 2 — entreprise-generale-v2-d10 (jury p2, A_REVISER, note stricte 6,45)

Build OK (22 pages). `controle-gabarit` → `qa/controle-revision.json` : voir la fin. Preuves (hors dépôt) :
`<scratchpad>/entreprise-generale-v2-d10r2/` (`acc-1440-0/50/100.png`, `acc-1440-grange.png`, `devis-1024.png`,
`devis-390.png`, `toiture-1440.png`, `acc-390.png`, `acc-1440-reduit.png`, `overlay.png`, `planche1.png`), mesures du
script `preuves.mjs` : 0 erreur console.

## F0
| Correction | État | Preuve |
|---|---|---|
| Devis 1024 : « Isolati/on », « Bardag/e » | Fait : plus de `overflow-wrap: anywhere` ; colonnes `auto-fill, minmax(min(100%, 14rem), 1fr)` (2 colonnes à 1024 dans la moitié de page, 1 à 2 au téléphone), un libellé ne se coupe qu'entre deux mots. | 1024 et 390 : 7 options, 0 libellé coupé dans un mot (lignes ≤ mots, scrollWidth ≤ clientWidth), scrollWidth = largeur d'écran |
| Grange : « 3, dont 3 en cours » | Fait : le relevé compte à part les sujets « Avant travaux » : « 3 : 1 avant travaux, 2 en cours » ; idem pour toutes les fiches (finies / en cours / avant). | relevé mesuré sur `/realisations/batiment-en-pierre/` |

## F1
| Correction | État | Preuve |
|---|---|---|
| Relevé non superposé, départ « chargement interrompu », pignon rogné | Fait. Superposition : le relevé de `outils/trace.py` colle à la photo source (`overlay.png`) ; à l'écran, fantôme, SVG et photo ont la même boîte (638, 256, 754 × 401 à 1440). Départ : la photo est posée en fantôme (20 %, gris) sous le relevé, le dessin se lit comme un relevé sur la photo et non plus comme une image tronquée. Faîtage : il n'est pas dans la photo (l'original 1696 × 1200 a une bande blanche au-dessus du toit, recadrage décalé de 120 px) ; le relevé prolonge les deux pentes extérieures jusqu'à leur rencontre, au-dessus du cadre (`trait__faite`), visible à 0, 50 et 100 %. | `acc-1440-0/50/100.png` |
| Toiture promise non prouvée | Fait en partie : l'onglet « Toiture plate EPDM » n'est plus illustré par annexe-05 (une façade bardée, aucune membrane : texte seul) ; la longère garde « Le toit d'abord » (toiture neuve en tuiles noires visible), légendée sur la toiture, avec un lien vers la page toiture tant qu'aucune fiche ne la contient. Non fait : ajouter la longère comme chantier ou des photos de couverture (aucune réalisation ni photo de toiture en travaux au dossier : `client/a-demander-au-client.md`). | grep `annexe-05` absente de l'accueil |
| Intertitres faux, blocs répétés | Fait : la note de métier a son intertitre propre (`titresNotes`, « Dans l'ancien, d'abord ce qui porte », « Un gros œuvre se lit du sol vers le haut »…), le conseil garde le sien en h3 (TVA, habiter pendant les travaux, fin de chantier) ; nouveau bloc « Ce qui a été fait » (les sujets des photos du chantier, hors « avant travaux »), propre à chaque fiche. La demande et la commune ne sont pas au dossier : demandées au client, non inventées. | h2 de la grange : « Ce qui a été fait / Dans l'ancien, d'abord ce qui porte / La TVA d'une rénovation » |
| Devis : 4 choix pour 6 métiers | Fait : les 6 métiers du dossier + « Autre » ; présélection par `?travaux=<id>` (script dans la page, Formulaire du socle intact) ; les appels de fin des services et des fiches passent le métier. Écart au cahier (4 boutons) voulu par le jury. | `/devis/?travaux=interieur` → « Aménagements intérieurs » coché à 1024 et 390 |

## F2
| Correction | État |
|---|---|
| Vignette « Aménagements intérieurs » = sol nu | Fait : la salle de bain (direct-2592) sur `/services/`. |
| Avant / après de la grange | Fait : même gabarit 4/3 (`object-fit: cover`), éclaircis (`brightness 1,22`), rapprochés, étiquetés en grand en serif « Avant » / « En cours » (pas « Après » : le chantier n'est pas fini ; aucun récit ni flèche, consigne du cahier). `acc-1440-grange.png`. |
| Signature absente des pages métiers et de la zone | Fait en partie : `/services/toiture-facade/` ouvre sur le trait-photo (relevé, étiquettes « Pignon bâché », « Isolation de façade », révélation au passage), la photo n'est plus doublée dans l'onglet. Non fait : zone et autres métiers (aucun autre relevé tracé ; à faire en finition si la note le demande). |
| Légendes en texte alternatif | Fait : `remarquer` (d10.ts) pour les photos de l'accueil et de l'entreprise : ce qu'il faut voir, tiré du sujet (« la toiture neuve en tuiles noires, percée de fenêtres de toit », « volume neuf en brique claire monté autour d'une cour pavée »). |
| « Grange rénovée (chantier en cours) » | Fait : « Grange en rénovation » (accueil et fiches : `legendeCourte` remplace « rénovée » par « en rénovation » quand la phase est en cours). |
| Entreprise | Fait en partie : 25 ans expliqués (« commencée avant la création de l'entreprise en 2010 ») ; capacités triées (celles qu'une page de travaux reprend d'abord). Non fait : portrait (absent du dossier, demandé) ; engagements laissés (texte du client). |
| Colonnes selon le nombre de cartes | Fait : `Vignettes` porte `data-n` ; 1 carte = une colonne de 36 rem, 2 et 4 cartes = 2 colonnes. |
| Zone sans carte | Non fait : aucune commune ni périmètre au dossier pour dessiner une zone sans l'inventer ; demandé au client. |
| Fiches : note sous un intertitre faux | Fait (= F1 intertitres). |
| Réalisations et fiches sans la variante du cahier | Non fait : la grille et les légendes courtes sont la réponse aux F1 1 et 7 du jury p1 ; revenir aux onglets annulerait cette correction. Le trait gagne une page (toiture). |
| Libellés coupés à 1024 | Fait (= F0). |

## F3
- Légendes plus grandes et plus claires (corps de base, #C4C8CA) : fait (une ligne).
- Course épinglée 140 → 80 vh (CSS `::after` et `end` de trait.ts) : fait ; course mesurée 644 px à 1440 × 900.
- 404 : relevé centré (`margin-inline: auto`) : fait.
- Fiche salle de bain : sanitaire-06 (photographe dans le miroir) passe en dernière photo : fait.
- Photos sombres de la grange : éclaircies en CSS (= F2).
- Pages sous 250 mots : rien ajouté pour gonfler ; « Ce qui a été fait » ajoute des données réelles du dossier.

## Contrôle
`controle-gabarit` (22 pages, port 6338) → `qa/controle-revision.json` : **0 FAIL**, 13 WARN (page-pauvre 10, contre 15
avant : « Ce qui a été fait » ; cliche-metier 3, faits du dossier). `apercu.png` recopié (fantôme et faîtage au trait
dans le haut de l'accueil).
