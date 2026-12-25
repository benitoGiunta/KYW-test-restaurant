# JURY-1 · entreprise-generale-v2-d04

Verdict CALCULÉ par le workflow (recopié tel quel, non discuté).

- **Verdict** : A_REVISER
- **Motifs** : note stricte 6 < 7.2 ; 6 F0/F1 ; 5 F2 design/usabilité > 2
- **Note stricte** : 6
- **Notes** : design 6 · usabilité 6 · créativité 6 · contenu 6
- **Étalon** : lecture « en_dessous » (gabarit design 7, créativité 6.5 ; étalon design 8, créativité 7)
- **Signature image fixe** : tenue

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | À 360 px, des h1 sont coupés au milieu d'un mot (« Rénovation et transformation / s », « Aménagement / s intérieurs » et « extérieurs ») sur /services/renovation/, /services/interieur/ et /services/exterieur/. Réduire la taille du titre d'enseigne pour que le mot le plus long tienne sur une ligne. |
| 2 | F2 | design | Fiche /realisations/maison-brique-baie-cintree/ à 1440 : la photo de tête est limitée à 1200 px, avec des marges de part et d'autre, au lieu d'occuper la pleine largeur prévue par le cahier. |
| 3 | F3 | design | Accueil à 1440 : la photo d'ouverture est en retrait de 20 px (le cahier demande la pleine largeur) et l'en-tête posé dessus masque le haut de la toiture de l'annexe. |
| 4 | F3 | creativite | Orbite : à 50 % de la course les vignettes sont déjà presque à leur place finale (le cahier demande une mi-orbite), et la composition au repos se lit comme deux rangées. |
| 5 | F3 | design | /services/extensions/ n'a que deux cartes et un grand vide ; la fiche des combles disperse de petites vignettes verticales sombres avec beaucoup de blanc. |
| 6 | F3 | contenu | Pied et /devis/ affichent « samedi et dimanche fermé », déduit des horaires de bureau « lundi au vendredi » mais absent de donnees.json. |
| 7 | F3 | contenu | Le conseil « TVA réduite en rénovation » (repris d'exemples.json, formulé au conditionnel) est à vérifier au regard de la consigne « aucune aide fiscale ». |
| 8 | F3 | technique | Deux WARN image-surdimensionnee : annexe-07 sur l'accueil et deux vignettes de la fiche des combles (ratio servi/affiché supérieur à 2). |
| 9 | F0 | technique | planche-services-renovation-normal.png (et -pleine), planche-services-exterieur-normal.png, planche-services-interieur-normal.png, rangée 360 : le H1 casse au milieu du mot (« transformation / s », « Aménagement / s »). Réduire le corps du titre sous 390 px (clamp calé sur le mot le plus long) et interdire la coupure dans un mot. |
| 10 | F0 | design | planche-devis-normal.png et -pleine, 1024 : « 0479 25 26 16 » déborde de sa colonne et touche la mention des champs obligatoires et « Type de travaux ». Élargir la colonne de gauche ou réduire le numéro, et passer à une colonne sous 1100 px. |
| 11 | F1 | design | planche-realisations-salle-de-bain-sous-toiture-normal-pleine.png, -combles-amenages-normal-pleine.png, -batiment-en-pierre-normal.png (1440, 1024) : photos petites et dispersées, texte coincé dans une colonne centrale, grands vides. Mettre le texte en colonne latérale et les photos sur une grille à grandes images, sans cellule orpheline. |
| 12 | F1 | usabilite | planche-realisations-annexe-bois-terrasse-normal.png, planche-realisations-terrasses-et-allees-normal.png, planche-realisations-normal.png (1440) : le titre de page est tranché, ou son chapô repoussé sous le bord du premier écran. Limiter la photo de tête à environ 60 svh pour que photo, titre et type de travaux tiennent ensemble. |
| 13 | F1 | contenu | planche-entreprise-normal-pleine.png : la page « qui sommes-nous » n'a aucune image, affiche BCE et TVA en grands chiffres et un bloc administratif. Ajouter une photo de chantier avec l'équipe et reléguer les numéros et les capacités en petites mentions. |
| 14 | F2 | design | planche-accueil-normal-pleine.png : cinq titres de valeurs (« L'écoute », etc.) sous des filets, sans texte, qui lisent comme une section non remplie. Reprendre la phrase de chaque valeur (présente sur /entreprise/) ou supprimer la bande. |
| 15 | F2 | creativite | planche-accueil-normal-epingles.png : au départ, écran presque vide avec une pile de vignettes illisible ; à l'arrivée, six petites images aux légendes minuscules. Agrandir les vignettes d'environ 1,6 fois, rendre la pile de départ lisible, légendes à 14 px minimum. |
| 16 | F2 | creativite | planches services, zone et devis : la signature de l'accueil disparaît, il ne reste qu'un aplat brun avec un titre. Reprendre le geste (titre entouré de vignettes de chantier) au moins en tête des six pages services, avec une image dès le premier écran. |
| 17 | F2 | contenu | planche-realisations-normal-pleine.png : chaque carte empile une légende, une description quasi identique et une ligne « Travaux ». Garder titre, catégorie et une seule phrase. |
| 18 | F2 | contenu | planches services et chantiers (-pleine) : « Qui suit le chantier ? » répète la même phrase dans une bande haute presque vide, et « Enregistré à la BCE » est un titre d'administration. Réduire à une ligne de signature et remplacer le bloc BCE par une information utile au client. |
| 19 | F2 | contenu | planches chantiers -pleine (ex. annexe-bois-terrasse) : ni commune, ni année, ni durée, ni demande du client. Ajouter une fiche de faits et deux phrases demande et solution, signalées illustratives si besoin. |
| 20 | F2 | usabilite | planche-devis-normal-pleine.png (768, 390, 360) : coordonnées, horaires et conseils précèdent le formulaire. Placer le formulaire sous le numéro et passer horaires et conseils après. |
| 21 | F2 | usabilite | planche-accueil-normal-pleine.png : les six cartes métiers n'ont ni flèche ni soulignement, rien ne dit qu'elles sont cliquables ; en mobile, six blocs identiques sur plus d'un écran. Ajouter un signe de lien, resserrer et mettre « Extensions et annexes » en tête. |
| 22 | F2 | design | planche-accueil-normal.png (1440) : l'en-tête flottant couvre le haut de la photo et le toit est rogné ; la promesse « Extensions et annexes à Malonne » est bien plus faible que le nom. Cadrer la photo sous l'en-tête et monter le corps de la promesse. |
| 23 | F2 | contenu | planche-realisations-combles-amenages-normal-pleine.png : photos sombres, verticales et petites. Corriger l'exposition et mettre la plus claire en tête. |
| 24 | F3 | design | planche-zone-normal-pleine.png : « province de Namur » en grand sans majuscule, et aucune carte sur la page Zone. Capitaliser et ajouter une carte dessinée simple. |
| 25 | F3 | technique | controle.json, image-surdimensionnee : / et /realisations/combles-amenages/ servent des images à plus de 2 fois la taille affichée (planche-accueil-normal-epingles.png). Ajuster l'attribut sizes. |

Preuves : `jury/p1/PREUVES.md`, carte : `jury/p1/CRITIQUE.md`. Révision : `REVISION-1.md`.
