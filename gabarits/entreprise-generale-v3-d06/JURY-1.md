# Jury 1 · entreprise-generale-v3-d06 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.35 < 7.2","10 F0/F1 (dont 3 des règles v3)","5 F2 design/usabilité > 2"],"note_stricte":6.35,"notes":{"design":6.5,"usabilite":6,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements, du gros œuvre aux finitions.","services":"Lus en grand : « Rénovation et transformations » et « Toiture, isolation et façade ». Les quatre autres (construction neuve, extensions, aménagements intérieurs et extérieurs) demandent de défiler ou d'ouvrir « Services ».","contact":"0479 25 26 16 et « Demander un devis » en tête de page.","effort":["services"]},"grille":{"services_visibles":"defaut","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** ; note stricte 6,35 (seuil 7,2).
- Motifs : note stricte 6.35 < 7.2 ; 10 F0/F1 (dont 3 des règles v3) ; 5 F2 design/usabilité > 2.
- Notes : design 6,5 · usabilité 6 · créativité 6,5 · contenu 6,5. Étalon : en dessous (gabarit 6,5/6 contre 8/7).

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | usabilite | /contact/ : après envoi, le bouton « Ouvrir l'e-mail » est en texte #1e1c18 sur fond #1f4a3a (≈ 1,7:1), illisible à 1440 et 390. Le même bouton est en crème sur l'accueil : la couleur est écrasée sur la feuille crème de la page contact. |
| 2 | F2 | design | /realisations/ : un registre en tableau (vignettes ~60 px, colonne « Au programme ») remplace RangeeRealisations en grille régulière avec titre et service. |
| 3 | F2 | contenu | Fiches réalisation : légendes descriptives de l'image ou techniques (R11). |
| 4 | F2 | contenu | Pages service : « Capacités enregistrées à la Banque-Carrefour des Entreprises depuis 2010 : … », formule administrative qui expose la source. |
| 5 | F3 | contenu | 404 : « rangés en trois intercalaires » (jargon du concept). |
| 6 | F3 | design | Fiches réalisation : bloc « Le métier « … » couvre : … » en très petit gris, redit la page service. |
| 7 | F3 | technique | WARN controle : /services/toiture-facade/ à 243 mots ; 4 phrases de /contact/ identiques à l'accueil. |
| 8 | F0 | usabilite | contact-envoi : « Ouvrir l'e-mail » texte sombre sur vert foncé ; texte crème, vérifier aussi depuis l'accueil. |
| 9 | F1 | usabilite | Premier écran : 2 services sur 6 ; nommer les six services ou les trois familles cliquables dès le premier écran. |
| 10 | F1 | usabilite | Titres de service sans signe de lien ; « Rénover » souligné d'or ressemble à un onglet actif : en faire un vrai intertitre de famille. |
| 11 | F1 | design | Photos faibles (façade délavée, douche inachevée, chantiers boueux) : travaux finis pour les héros, recadrer, harmoniser ; chantier réservé à « Pendant les travaux ». |
| 12 | F1 | design | /realisations/ : grille de grandes photos avec titre et métier ; supprimer « Au programme ». |
| 13 | F1 | usabilite | La demande ne part que via la messagerie : envoyer directement ou proposer « Copier ma demande ». |
| 14 | F2 | design | 768 : photo du héros poussée à droite sous le texte (pages service, réalisation, accueil). |
| 15 | F2 | contenu | Salle de bain sous toiture : « Pour un projet comparable » hors sujet ; redite « Le métier … couvre ». |
| 16 | F2 | contenu | Pages service : « Comment se passe le chantier » / « Qui suit le chantier ? » identiques ; Banque-Carrefour ; toiture-facade à 243 mots. |
| 17 | F2 | contenu | Accueil : « Ce que vous pouvez attendre de nous » générique ; Eric Depasse et son équipe absents (avec photo). |
| 18 | F2 | design | Service rénovation : « Demander un devis » dans la colonne « Échange » casse la séquence ; le mettre sous la séquence. |
| 19 | F2 | design | Recouvrement des aplats : titres coupés, bande bleue vide ; réduire la marge haute de l'aplat entrant. |
| 20 | F3 | contenu | 404 : « trois intercalaires » → « trois familles ». |
| 21 | F3 | design | Boutons Précédent/Suivant grisés sans rien à faire défiler ; rangées de deux photos laissant un tiers vide. |
| 22 | F1 | usabilite | R12 : les services ne se lisent pas sans effort au premier écran. |
| 23 | F1 | usabilite | R1 : les services ne ressortent pas dans les deux premiers écrans. |
| 24 | F1 | design | R8 : finition amateur (un seul fond, pas de relief, sections indistinctes). |
| 25 | F2 | design | R2 : hiérarchie, trop de texte, de titres ou d'images par écran. |
