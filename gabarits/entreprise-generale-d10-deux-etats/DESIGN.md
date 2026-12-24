# Deux états (d10) · Concept Card et système

## Concept Card
- Idée : le passage d'un état du chantier au suivant est la preuve d'une entreprise générale. Deux photos réelles du même album, chacune nommée par ce qu'on voit ; ni ligne de partage, ni repère, ni curseur.
- Métaphore : les deux tirages posés côte à côte sur la table du bureau ; on pousse l'un pour regarder l'autre.
- Signature : la bascule. Diptyque épinglé sous un titre fixe ; au défilement, 9/12 + 3/12 devient 3/12 + 9/12 (scrub). La colonne étroite garde sa légende-état en capitales. Sens alterné d'un diptyque à l'autre.
- Verbe : basculer. Émotion : voir un même lieu changer d'état.
- Parcours : V5 (devis avec photos de « votre état actuel »), secondaire V2.
- Test de généricité : sans les paires réelles d'un même album et leurs légendes tirées des sujets, il ne reste rien ; un modèle générique mettrait un curseur avant/après.

## Références et étalon
zzdp (étalon : deux temps d'un lieu mis en relation par la seule taille des cadres, titre fixe), havenconstructions (mots aux bords, image qui s'ouvre), ukhouse (dire ce qui a été transformé), schaus-donati (contre-exemple : curseurs sans légende).

## Système
- Palette : chaux `#F0EEE9` (fond), pierre `#C9C5BC` (fond de bande étroite, formulaire), ardoise `#1A1C1E` (encre), `#5A5E61` (texte doux, 5,6:1), mousse `#56604A` (focus, légende active, 5,7:1). Aucune texture.
- Typo : Albert Sans (Google Fonts, variable, latin + latin-ext). Titres 300 et 600, interlettrage -0.02em ; texte 400, chiffres tabulaires.
- Grille : 12 colonnes, gouttière fluide, radius 0. Diptyque 9/3 vers 3/9 en `flex-grow: var(--a)` / `var(--b)` (une unité `fr` n’entre pas dans `calc()`).
- Paire en portraits (transformation) : conteneur de 8 colonnes centré, `5fr 2fr` vers `2fr 5fr`, grande photo au ratio natif. Les originaux portent des bandes blanches et un filigrane : recadrés (`*-cadre.webp`, ratio 668/1040 au lieu de 849/1200), pignon entier.
- Motion (phase 2, faite) : un seul verbe, basculer/pousser. Scrub ScrollTrigger (0,6) avec repos au début et à la fin de la course (18 %), épinglage desktop sur 110 % de hauteur d’écran ; portraits épinglés en planche (titre et notes 4/12 à gauche, diptyque 8/12 à droite sur toute la hauteur). Loader (révision 1) : accueil seulement, une fois par session, petit diptyque qui bascule en CSS (0,5 s) puis se retire vers la gauche (0,95 s en tout), sans attendre images ni JS. Transition : tirage pierre poussé de droite à gauche. Survols : trait ou aplat qui entre par la gauche (nav, légendes, liens, boutons, lignes de services), zoom 1,04 dans le cadre (albums). Entrées : fondu des titres de section et des bandes. Aucun mouvement au repos (décision : les tirages ne bougent pas tout seuls). Reduced motion : 6/6 fixe, boutons conservés. Mobile (révision 1) : paire côte à côte 8/12 + 4/12, bascule au défilement sans pin et au toucher d'une légende. Services : une paire 9/3 par service, côté large alterné.
- Planche affiche (révision 2) : accueil et fiches paysage, ≥ 900 px, titre d'affiche en bas à gauche (19cqi, 3-4 lignes), diptyque 62 % pleine hauteur, comme la planche portrait. Chaque fiche s'ouvre par un diptyque de son album.
- Rythme : un diptyque par réalisation (trois à l'accueil) ; entre deux, une bande courte de texte pleine largeur.

## Contrat du composant Diptyque (pour la phase 2)
- `[data-diptyque]` avec `data-format="paysage|portrait"`, `data-sens="direct|inverse"`, `data-actif` (`0` au repos, `1` ou `2` après clic).
- Les colonnes sont pilotées par `--a` (fr de l'état 1) et `--b` (état 2) sur `.diptyque__vues` : le scrub n'a qu'à écrire ces deux variables (ne rien écrire tant que `data-actif` vaut 1 ou 2).
- Direct : 9/3 vers 3/9. Inverse : 3/9 vers 9/3. Portrait : 5/2 et 2/5.
- L'état 1 reste toujours à gauche (ordre chronologique) ; le sens alterné porte sur la largeur de départ.
- `.acte` est le bloc à épingler (titre + diptyque + notes, tient dans 100svh).

## Wireframes (desktop)
```
ACCUEIL
| Depasse, Malonne            Réalisations Services Entreprise [Devis] |
| Entreprise générale à Malonne                                        |
| Maison en brique à grande baie cintrée            (h1, titre fixe)   |
| [########## état 1, 9 col ##########][état 2 3c]                     |
| COFFRAGE DE L'ARCHE                  FAÇADE ET MENUISERIES POSÉES    |
| paire à confirmer · La fiche · Voir les réalisations                 |
|---- bande : Deux photos, un même album ----|
| Transformation d'un bâtiment en pierre  (8 col centrées, portraits)  |
|---- bande ----|
| Annexe en brique foncée : [BLOCS][PAREMENT]                          |
| Ce qui se passe entre les deux : 01 ... 05 (filets) + patron présent |
| Services : 2 colonnes, 6 lignes                                      |
| Votre maison : [photos de l'état actuel] type, nom, téléphone        |
| Pied entreprise + pied KYW                                           |

RÉALISATIONS  titre · filtres par type · diptyques (3) · autres albums en lignes
FICHE         titre · diptyque (si paire) · toutes les photos de l'album · « Un état comparable chez vous ? »
SERVICES      titre · 6 services (liste, photo, inclus) · aides
ENTREPRISE    titre · faits · équipe · engagements · garanties · zone
DEVIS         titre · formulaire (photos d'abord) · coordonnées · FAQ
404           diptyque vide : « Premier état : une page. » / « Second état : rien. »

MOBILE 390 : en-tête (nom + Devis), titre, paire 8/4 côte à côte (légendes dessous) qui bascule en 4/8 au défilement ; aucun pin.
```
