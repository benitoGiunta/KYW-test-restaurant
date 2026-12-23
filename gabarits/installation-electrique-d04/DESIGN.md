# d04 « Schéma unifilaire » (Dyvelec, Boninne)

## Concept Card

- **Idée** : le schéma unifilaire est le document que le RGIE exige et que le client ne lit jamais. Le site en fait son plan de navigation : on lit enfin son installation, et on comprend ce que fait l'électricien.
- **Métaphore** : le dossier d'installation plié dans la porte du tableau, déplié sur la table.
- **Signature** : un schéma de maison type, tableau général à gauche, sept départs avec leurs protections dessinées. Survol ou focus d'un départ : son fil se trace en brun (stroke-dashoffset), sa fiche s'ouvre à droite. Chaque départ est un vrai lien.
- **Verbe** : tracer. **Ambiance** : précise, claire, technique.
- **Références** : heimdallpower (dessin au trait, liste à puces carrées, avis sur portées), acron (repères numérotés dans un cercle pointillé), elephantenergy (légende qui explique ce qui est posé où).
- **Étalon à égaler** : le dessin technique fin de heimdallpower, sans décor, lisible à 1440 et 390 px, une seule couleur d'accent.

## Système

| Rôle | Hex | Usage |
|---|---|---|
| calque | #EFEBDD | fond |
| calque clair | #F7F4EA | fiche, panneaux |
| encre | #1F2A30 | texte et trait (12,6:1 sur calque) |
| encre atténuée | #4D585D | mentions (6,2:1) |
| phase brun | #7A4A2A | accent unique d'interaction : fil tracé, repère actif, boutons (6,2:1) |
| neutre bleu | #2C5AA0 | légende des conducteurs seulement |
| terre vert / jaune | #276B31 / #E2C13A | légende des conducteurs seulement (jaune jamais en texte) |

- **Typo** (Google, auto-hébergée) : IBM Plex Mono 400/600 (titres, repères, cartouche), IBM Plex Sans 400/500 (texte). Interlettrage 0.
- **Grille** : cartouche de plan, marge 3vw cadrée d'un filet ; schéma sur 8 colonnes, fiche sur 4.
- **Radius** : 0 partout. **Filets** : 1 px. **Texture** : quadrillage de calque 8 px à 5 %.
- **Motion language** : un seul verbe, tracer. Tracé initial des départs 1,2 s (phase 2) ; un seul fil actif à la fois ; fiche en ouverture latérale 250 ms ; aucun mouvement au repos (décision : un plan ne bouge pas). Reduced motion : tout tracé, seul le fil actif change d'épaisseur et de couleur.

## Wireframes

Accueil, bureau (planche 1, Plan) :

```
+--------------------------------------------------------------------+
| DYVELEC        Plan Conformité Bornes Réalisations Contact  [Devis] |
| Lisez votre installation.  (h1) + chapô + appeler                   |
|  +----------+                                   | C4 Borne          |
|  | TABLEAU  |---[disj]----------------(C1) Éclairage  | situation   |
|  | GÉNÉRAL  |---[disj]----------------(C2) Prises     | compris     |
|  | différ.  |---[disj]----------------(C3) Cuisine    | photo       |
|  |          |===[disj]================(C4) Borne      | forfait     |
|  +----------+ ...                                     | [chiffrer]  |
|  légende phase / neutre / terre        autres départs C8..C14       |
+--------------------------------------------------------------------+
```

Accueil, mobile 390 : tableau en haut, départs empilés sur une colonne (bus vertical à gauche), la fiche est la page du circuit ; cartouche en barre basse (téléphone, devis).

Planche 2 Conformité : 3 étapes sur une ligne de fil horizontale, à droite « après la vente : 18 mois », liste des documents à fournir.
Planche 3 Bornes : méthode 3 étapes numérotées dans un cercle pointillé, délestage, badge RFID.
Avis sur portée : une phrase posée sur des filets horizontaux (portées), points de jonction bruns.
Réalisations : planches de même format, filtre par type.
Page circuit : repère géant (C4), situation, compris (puces carrées), forfait, photo vignette, devis prérempli.
Devis : formulaire avec le circuit prérempli (?circuit=), coordonnées.
FAQ, Certifications et garanties (certifications « à confirmer »), Zone (13 communes en bornier), 404 « Circuit ouvert : ce départ n'alimente rien. »

## Test de généricité

Sans le nom, il reste un schéma unifilaire lisible dont chaque départ est un service, les trois étapes de conformité et le délai de 18 mois : cela ne se transpose pas à un autre métier.

## Données d'exemple

Schéma de maison type et protections : illustratifs, sans calibre chiffré (mention dans le cartouche et sous le schéma). Certifications : aucune au dossier, marquées « à confirmer ».
