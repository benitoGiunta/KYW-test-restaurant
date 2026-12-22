# Règles de chantier (d14) · Entreprise Depasse

## Concept Card
- Idée : une petite entreprise se choisit sur ses engagements ; on les affiche comme un panneau de règles, sans effet.
- Métaphore : le panneau de règles cloué à l'entrée du chantier.
- Signature : cinq blocs de règle, numéro rouge géant en colonne 1, engagement en League Gothic sur plusieurs corps
  (colonnes 2 à 4), filet rouge de 8 px, preuve et photo de 240 px seulement si le client la publie.
- Émotion : savoir à quoi s'en tenir. Verbe : poser. Motion : M0 (immobile), ni sticky sur les règles, ni pin, ni trait animé.
- Étalon : elicyon (le manifeste tient la page seul ; mots à des corps très différents).
- Retenu des références : derckx (une règle numérotée par bloc), unionconstruction (numéro de téléphone géant en fin de
  page), elicyon (composition sur plusieurs corps), icandtprojects et sommarnojen (engagements et garanties en bandeaux).

## Système
- Palette : #FFFFFF fond, #0B0B0B encre, #6E6E6E texte doux (cahier : #767676, foncé pour la marge de contraste),
  #E6E6E6 filets, #C8261C rouge (numéros, filet, focus, survol). Rien d'autre.
- Typo : League Gothic 400 (Google Fonts, OFL) en capitales pour règles, numéros et titres ; Atkinson Hyperlegible
  400/700 (Google Fonts, OFL) pour texte et preuves. Auto-hébergées dans `public/fonts/`.
- Corps des règles : `--xl = min(100cqi / (signes du plus long mot × 0,37), 22rem)` ; mots de liaison à 0,44 × xl.
  Chasse mesurée de League Gothic en capitales : 0,32 à 0,36 em par signe.
- Grille : 4 colonnes visibles par filets gris (`.grille::before`), bords seuls en mobile. Radius 0. Cibles 48 px.
- Rythme : règles d'au moins 78svh en bureau, hauteurs inégales selon le libellé ; filets noirs de 2 px entre blocs.

## Mouvement (phase 2, décision)
- M0 tenu : ni loader, ni révélation, ni mouvement au repos (décision écrite : la page est un panneau posé ; la vie vient
  des états). Rideau masqué (`#curtain { display: none }`) et transition du routeur instantanée, y compris en mouvement
  réduit (`setTransition(t, true)`, ajout local au moteur). Le mouvement réduit n'a donc rien à retirer.
- Remplissage exact : `motion/ajuste.ts` mesure après chargement des polices la ligne la plus longue de chaque
  `[data-ajuste]` (règles : `--xl`, plafond 60 % de la hauteur ; numéro géant : `--corps`) et la cale sur la colonne.
  Le CSS garde l'estimation (chasse 0,37) comme repli ; éléments sous la ligne de flottaison, donc sans CLS.
- États : survol rouge (boutons pleins, numéros, téléphone d'en-tête), inversion noire des rangs, soulignement rouge
  3 px (liens, sommaire, nav) ; actif : enfoncement de 2 px (boutons, numéros, barre), rang rouge, lien rouge ;
  focus : contour rouge 3 px (4 px sur le numéro géant).

## Wireframes (bureau ; mobile = empilé, barre basse Appeler / Devis)
```
Accueil
| en-tête : nom        Règles Chantiers Services Devis        0479 25 26 16 |
| C I N Q   R È G L E S                                                     |
| 01 Qualité ... 05 Passion (ancres) | nom, commune, métier, tél, [Devis]   |
| 01 | QUALITÉ / du travail  ▬▬▬▬ / preuve ..................... [photo 240] |
| 02 | ÉCOUTE ▬▬▬▬                                                          |
| 03 | PRÉSENCE / sur le / TERRAIN ▬▬▬▬ / preuve ............... [photo 240] |
| 04 | TRANSPARENCE / du devis / à la fin de / CHANTIER ▬▬▬▬                 |
| 05 | PASSION / du métier ▬▬▬▬                                              |
|    | DEVIS GRATUIT, CLAIR ET DÉTAILLÉ  [Demander un devis]                |
| CE QU'ON FAIT : 6 rangs (nom | résumé)                                    |
| GARANTIES : bandeau BCE / bandeau accès à la profession                   |
| APPELER / 0479 25 26 16 (pleine largeur, tel:)  · coordonnées · KYW       |

Chantiers : titre + note · tableau Type | Chantier (exemple, autres photos repliées) | Photo 240
Services  : titre + [Devis] · 6 lignes (nom 1-2 | résumé + inclus 3-4) · Aides (exemple)
Devis     : titre + Appeler / e-mail · formulaire mailto (2-4) · coordonnées | questions
404       : 00 · « Règle 0 : cette page n'existe pas. » · retour
```

## Écarts au cahier
- Règle 4 (Transparence) sans preuve ni photo : « Devis gratuit » ne la prouve pas (réserve de la critique des
  directions). Deux règles prouvées (1 et 3) ; « Devis gratuit, clair et détaillé » reste le bloc qui suit la règle 5.
- Tableau des chantiers sans colonne commune (inconnue au dossier).
- En-tête collant en bureau (numéro toujours à un clic) ; statique en mobile, où la barre basse le remplace.
- Numéro géant mobile à 40cqi (cahier : 22vw) : la police est assez étroite pour remplir la largeur.

## Test de généricité
Les cinq engagements (libellés exacts), leurs deux preuves, les photos et le numéro viennent du dossier ; une règle sans
preuve reste nue. Un modèle générique afficherait « qualité, écoute, passion » avec des icônes.
