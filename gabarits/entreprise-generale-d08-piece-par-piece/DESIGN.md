# DESIGN · d08-piece-par-piece « Pièces et abords » (Entreprise Depasse)

## Concept Card
- Idée : une entreprise générale coordonne plusieurs métiers, dedans comme dehors ; on le comprend partie par
  partie, en voyant lesquels de ses six services chacune a demandés.
- Métaphore : la visite de chantiers avec l'entrepreneur, quand il dit qui a fait quoi.
- Signature : le travelling (défilement vertical → glissement horizontal de cinq parties, colonne fixe des services
  qui s'allument). Verbe de mouvement : **traverser**. Émotion : un seul interlocuteur couvre toute la maison.
- Références : zzdp (bande d'aplat à colonnes image et titre, étalon), havenconstructions (colonne fixe de noms +
  diaporama numéroté), lpas (piste photo + aplat), icandtprojects (engagements).

## Système
- Palette (P5, bicolore strict) : ground vert `#173B33`, ink lin `#EDE7DA`, muted `#A9BDB6` (texte courant),
  éteint `#6F8B83` (grands caractères gras seulement), line `#2E5A50`, curtain `#0F2822`. Pages intérieures et
  sections courtes inversées (lin / vert, muted `#46635B`, line `#C3BCA9`). Aucune texture, aucun 3e accent.
- Typo : Big Shoulders Display 700-800 capitales (+0.01em) pour titres, parties et services ; Host Grotesk 400-500
  pour le texte. Google Fonts auto-hébergées (variables, un woff2 par famille), `public/fonts/`.
- Grille : colonne 3/12 + piste 9/12, parties de 60vw (bornées par la hauteur), photos 3:2 (4:3 en mobile).
  Gouttière `--gutter`, sections courtes en 4 + 8 colonnes.
- Forme : radius 0 ; 2 px sur les boutons. Pas d'ombre, pas de carte.
- Mouvement (fait en phase 2, verbe « traverser ») :
  - Signature (>= 900 px, mouvement permis) : section épinglée sous l'en-tête, piste déplacée en x (scrub 0.8),
    accroche sur chaque partie à l'arrêt (snap), services allumés par containerAnimation (déclencheurs à 55 %), partie
    courante pleine, les autres en retrait (titre éteint, photo à 1.04). Boutons Précédente / Suivante gardés (flèches
    qui avancent) : ils déplacent le défilement vertical. Focus clavier ou ancre `/#<partie>` : la piste se cale.
  - Seuil : à la sortie, les deux lignes du titre montent à des vitesses différentes et glissent en sens opposés ; le
    titre n'est ni masqué ni décalé au premier rendu (LCP). Chapô et boutons en fondu d'intro.
  - Transition de page : aplat vert profond qui entre par la droite et repart par la gauche (0,75 s + 0,85 s).
  - Survols par rôle : boutons (aplat qui entre par la gauche, ou sort par la droite pour le principal), navigation
    (trait qui traverse), liens de texte (soulignement qui s'épaissit), services (glissent de 0,35 em vers la piste et
    soulignent les parties concernées), registre et vignettes (photo recadrée dans son cadre, titre qui avance).
    Tous joignables au focus, sous `@media (hover: hover)`.
  - Au repos : rien, décision assumée (le cahier : sobriété d'entrepreneur ; la vie passe par le travelling et les
    survols). `idleMotion: false` attendu au shoot.
  - Pages intérieures (révision 1) : la grammaire de l'enfilade sans épinglage. Les réalisations sont des bandes vertes (colonne
    des six services allumés + piste horizontale native à accroche, Précédente / Suivante). Les services alternent
    vert et lin, avec la même piste pour les parties.
  - Mobile 390 : pas de travelling (cahier), parties empilées avec pastilles. Reduced motion et sans JS : liste
    verticale ; en desktop, photo 8/12 et légende + pastilles 4/12.
## Wireframes
```
Accueil desktop
+ ENTREPRISE DEPASSE          Services Réalisations Entreprise 0479…  [Devis] +
| DEDANS, DEHORS :                               | chapô                      |
| UN SEUL ENTREPRENEUR                           | [Devis] [Appeler]          |
+-------------+----------------------------------------------------------------+
| CINQ PARTIES| [====== photo 3:2, salle de bain ======]  [== pièce à grande ba|
| services x6 | LA SALLE DE BAIN SOUS TOITURE             LA PIÈCE À ...       |
| (2 allumés) | Chantier : …   Finitions en cours                              |
| préc 1/5 suiv|  … façade, terrasse, abords, puis panneau « quelles parties ? »|
+-------------+----------------------------------------------------------------+
| (lin) LE PATRON COORDONNE… | texte, équipe de 4          | engagements       |
| (lin) registre des 5 chantiers d'origine, lignes à filets                    |
| (vert) DEMANDER UN DEVIS   | formulaire court : type, parties, commune, msg  |
| pied entreprise + KywFooter                                                  |

Mobile 390 : nom · Menu · Devis / titre / chapô / boutons / partie (photo 4:3, titre, chantier, pastilles) x5 /
panneau des cases / sections empilées.

Services : titre + ancres / par service : texte, inclus, CTA | vignettes des parties (ou chantiers d'annexes) / aides
Réalisations : titre + ancres / par chantier : titre, texte, marque d'exemple, photos légendées, lien devis
Entreprise : titre / équipe + photo de chantier / méthode (étapes d'exemple marquées) / engagements, vérifiable, zone
Devis : titre / formulaire complet | coordonnées, horaires / FAQ
404 : quatre cadres vides qui rapetissent / « Cette pièce n'existe pas » / trois sorties
```

## Test de généricité
Chaque partie porte son chantier d'origine et allume les services réels de l'entreprise (nom, liste, téléphone,
photos du client). Un modèle générique ferait un carrousel de photos d'intérieur : ici la colonne donne le sens du
glissement. Retirer la colonne ou les chantiers d'origine casse le concept.
