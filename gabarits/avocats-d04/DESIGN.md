# DESIGN · avocats d04 « Prenons le temps »

Cahier : `data/portfolio-avocats/directions.json` (d04). Client : HEGER Association d'avocats, Namur.

## Concept Card

- **Idée** : « Un conseil ? Prenons le temps d'en parler… » est la vraie accroche du cabinet. Le site la joue au pied de
  la lettre : il prend le temps, physiquement, et ce temps devient une invitation à exposer son dossier par écrit.
- **Métaphore** : les blancs d'une épreuve d'imprimerie qu'on ouvre entre les lignes pour y glisser les corrections.
- **Moment mémorable** : PRENONS / LE / TEMPS empilés ; au défilement l'interligne s'ouvre, les phrases du cabinet
  prennent place dans les vides ; « d'en parler… » clôt en italique sous TEMPS.
- **Verbe de mouvement** : espacer. Seul l'interligne bouge ; l'interlettrage est fixe.
- **Émotion** : enfin le temps d'expliquer.
- **Étalon** : harbottle frame-1, une phrase seule en serif capitales qui commande un aplat franc. Ni lettres écartées,
  ni formules tournantes, ni barre basse.

## Système

| Rôle | Valeur | Usage |
|---|---|---|
| garance | #B02E27 | aplat de l'ouverture et des têtes de page ; texte sur fond clair |
| garance clair | #D9786F | section « questions d'entreprise », cases sans portrait (texte encre seulement) |
| rose pâle | #F4D9D3 | fond des sections denses ; texte sur garance (4,9:1) |
| encre | #3B0E0B | texte courant sur rose, blanc et garance clair |
| blanc | #FFF9F7 | registre, formulaire, texte sur garance pleine au survol |

- **Typo** (Google, auto-hébergée) : Instrument Serif 400 et italique (titres, phrase empilée, capitales, tracking 0) ;
  Public Sans 400 et 600 (texte, interface, 0,02em). Jamais de petites capitales espacées, jamais d'or.
- **Échelle** : phrase `min(17vw, 22svh)` plafonnée par la longueur du mot le plus long ; h2 2,25 à 5rem ; corps 1,0625 à
  1,25rem, 62ch au plus.
- **Grille** : 12 colonnes, marges 5vw ; mots en colonnes 1 à 9, phrases en colonnes 6 à 11 ; double colonne 6/6 ;
  questions 7/5. Mobile : une colonne, marges 5vw.
- **Révision de collection (23/12)** : accueil, phrases et aparté en colonnes 8 à 12 (TEMPS en 1 à 7) ; l'aparté
  (présentation 18 à 22 px) est posé sur la ligne de base de TEMPS, « Un conseil ? » en italique devant le bouton
  « Exposer votre dossier ». Aplats d'ouverture variés par la prop `fond` d'`Empile` : garance (accueil, avocats,
  contact, exposer, mémos), garance clair à texte encre (Entreprises, matières « entreprises » et « les deux »), blanc à
  mots garance (Particuliers, matières « particuliers »), rose à mots garance et filet (Honoraires). Sous 900 px : les
  mots restent groupés (vides repliés, `order`), phrases de marge sous le bloc titre.
- **Rayon** : 0 ; 2 px pour les boutons de l'en-tête. Filets 1 px.
- **Imagerie** : photos du cabinet cuites en trois tons (encre, garance, rose) par `scripts/prep-photos.mjs`, trame de
  points à 8 %. Jamais de couleurs naturelles, jamais de plein écran.
- **Motion language** (phase 2, fait) : `espacer`. Seuls l'interligne et la position de la pile bougent.
  - Entrée (toutes les pages) : les mots montent de 24 px en décalé (0,8 s, 0,08 s) par la variable `--monte`, sans
    opacité : le titre est peint au premier rendu.
  - Signature (accueil, ≥ 1024 x 600, `html.motion`) : `src/motion/empile.ts`. État fermé peint par le CSS (même
    requête `ECRAN_SCRUB`) : corps `min(17vw, (100svh - en-tête - 13rem) / 2,8)`, vides nuls sauf le premier, dernière
    phrase repliée. Pin 160 %, scrub 0,6 : vides ouverts à 27svh, phrases qui glissent de 24 px dans leur vide, puis la
    convention. La pile reste centrée tant qu'elle tient, puis son pied suit le bas de l'écran, jamais au-delà de LE.
  - Transition : rideau en trois bandes garance (filets roses) qui montent en décalé, puis s'écartent depuis la bande
    du milieu (l'interligne s'ouvre). Réduit : fondu 0,2 s.
  - États : nav soulignement qui se trace ; lignes de matières et de registre qui s'espacent (retrait 1,25 à 1,5 rem)
    sur aplat garance ; boutons inversés, `:active` 0,97 ; liens soulignés qui s'épaississent. Tout en
    `@media (hover: hover)` et doublé en `:focus-visible`.
  - Repos : rien (décision : le temps se prend au défilement). Mobile, sans JS, mouvement réduit : interligne ouvert
    (HTML statique), aucune animation hormis le changement de couleur des états.

## Wireframes

```
En-tête fixe   [Heger Association]      Entreprises Particuliers Avocats Honoraires   [Exposer votre dossier] [Appeler]
               390 : [Heger]                                             [Exposer] [tél] [Menu]

1-2 Ouverture (garance)          3 Questions (garance clair)        4 Publics (rose)
  PRENONS                          h2                                 Pour les       | Pour les
        . . . . « Un conseil ? »   [Q + réponse      ] [photo 5/12]   entreprises    | particuliers
  LE                               [Q + réponse  7/12]                matière →      | matière →
        . . . . « 90 années… »     [Q + réponse      ]                matière →      | matière →
  TEMPS
  d'en parler…  « convention »

5 Registre (blanc)               6 Honoraires (rose)                7 Équipe (blanc)         8 Pied (rose) + KYW
  [matière] titre ........ +       texte 5/12 | tableau 7/12          [p][p][p][p][p]
  [matière] titre ........ ↗       taux, barème, abonnement           [a][a]
```

Pages intérieures : la même phrase empilée (composant `Empile`, mots de la page, phrases réelles dans les vides) puis le
contenu : Entreprises, Particuliers, 9 matières, Mémos, Avocats, Honoraires, Exposer votre dossier, Contact, Mentions,
404 (« PAGE / INTROUVABLE », « Revenons à l'accueil »).

## Conversion

« Exposer votre dossier » (V2) et « Appeler » dans l'en-tête de toutes les pages ; chaque réponse et chaque matière mène
au formulaire prérempli (`?profil=&matiere=&question=`) ; rendez-vous (V1) dans le formulaire ; urgence (V3) : téléphone.

## Test de généricité

Sans le nom, il reste l'accroche exacte du cabinet, son nombre d'années cumulées, sa convention d'honoraires et les
questions de ses mémos entreprise. La phrase desserrée n'a de sens qu'avec cette accroche : un autre cabinet devrait
changer les trois mots, donc la mise en page entière.
