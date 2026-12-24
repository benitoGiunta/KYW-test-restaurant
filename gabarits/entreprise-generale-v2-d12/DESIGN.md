# d12 « La façade s’ouvre » : DESIGN

## Concept Card
- Idée : une seule réalisation forte (la maison en brique à baie cintrée) ouvre le site en plein écran.
- Métaphore : la porte de grange qu’on ouvre en grand sur la façade.
- Signature : le h1 en deux moitiés (haut gauche, bas droite) ; une petite fenêtre de brique, décalée à gauche et ancrée en bas, grandit jusqu’à la façade entière, titre posé dessus.
- Verbe de mouvement : agrandir (M2). Émotion : voir sa propre maison à cette échelle.
- Références : Haven (image entre deux mots), Elicyon (titre qui reste sur la photo), Bauwerk (dire l’état du chantier).

## Système
- Palette : outremer #1F3FBF (fond), nuit #13256E, blanc #F6F5F0, ciel #9FB3F0 (texte secondaire sur nuit seulement ; sur outremer, #D3DCF8 pour tenir 4,5:1).
- Typo : Albert Sans (Google Fonts, un fichier variable local), titres 800 à -0,02em à -0,03em, texte 400/500.
- Grille : titre aux deux bords ; sections en 7/5, nuit, blanc et outremer alternés. Rayon 0, aucune ombre, aucune texture.
- Imagerie : extérieurs neuf-01, -03, -04, -07 en grand, légendés par sujet et état ; intérieurs sous 640 px ; jamais au-delà de `largeur_max` (neuf-01 : cadre ≤ 1440 px, soit 1,2 fois).
- Mouvement (M2) : épinglage 150 vh de l’ouverture (bureau), ouverture par `--o` (0 à 1) ; mobile : image 4/5 qui grandit au passage, sans épinglage ; rangées de l’index au survol ; même ouverture jouée une fois sur les pages intérieures. Reduced motion : image en plein cadre sous le titre.

## Mouvement tenu en phase 2 (24/12/2026)
- Ouverture (`data-motion="ouverture"`, `motion/gsap.ts` → `ouvrir()`) : bureau ≥ 768 × 560, scène épinglée par ScrollTrigger, course 100 vh (mesurée), `--o` de 0 à 1 en scrub 0,6 ; l'accroche fond à o = 1/3 puis passe en `visibility: hidden` (hors focus). Mobile : pas d'épinglage, fenêtre de 60 à 100 % pendant que le tiers haut de l'image passe sous l'en-tête ; l'image glisse de -20 % pour garder la baie au centre de la fenêtre.
- À 100 % : double dégradé outremer (haut 0,82 sur 30 %, bas sur 40 %) sous les deux moitiés du titre.
- Entrées : `porte` sur les trois photos de la maison à l'accueil (fenêtre inset 16 %/24 % qui s'agrandit, image de 1,18 à 1, 1,1 s), `monte` du socle sur les h2. Jamais sur l'image LCP (prop `porte` de `Figure` ignorée si `prioritaire`) : pas d'ouverture rejouée sur les fiches et services, la règle LCP l'emporte.
- Rangées : image de 13 à 22 rem et de 1,14 à 1 au survol et au focus (0,6 s), titre à la couleur d'accent ; mobile : image ouverte.
- Boutons : inversion franche au survol, enfoncement de 1 px à l'appui ; le focus du socle n'est pas touché.
- Mouvement au repos : aucun, par décision (la façade est une preuve, elle ne bouge pas une fois ouverte).
- Reduced motion : `html.motion` absent, `--o: 1`, rien de masqué.

## Pages intérieures tenues en phase 2b (24/12/2026)
- `Seuil.astro` (prop `variante`) : le h1 coupé en deux moitiés en diagonale occupe trois rangées en sous-grille, le centre se loge dans celle du milieu. Le héros de l'accueil n'est repris nulle part.
  - `photo` (fiches, services) : la première photo part en fenêtre décalée à gauche et ancrée en bas (`clip-path` inset 10 % haut, 30 % droite, image glissée de -12 % et 1,12), puis s'ouvre au cadre au défilement (genre `seuil` de `gsap.ts`, `--o` 0 → 1 pendant que le haut de la photo monte vers l'en-tête) ; une fois ouverte, elle le reste (le déclencheur se détruit). Ce n'est pas une intro : l'image LCP est peinte dès le chargement, à 70 % de largeur. Remplace la décision « pas d'ouverture rejouée » de la phase 2.
  - `feuille` (devis) : le formulaire du socle sur une feuille blanche à la place de l'image ; dès 1100 px, « projet » se pose en colonne droite à hauteur du haut de la feuille.
  - `texte` (entreprise) et `liste` (zone) : le centre en colonne décalée de 28 % (la place de la fenêtre de l'accueil).
  - `vide` (404) : la fenêtre fermée, un cadre de 2 px ciel, sans image.
- Index des réalisations : inchangé (rangées à ouverture au survol, variante à l'échelle d'une rangée).
- `couper()` n'achève jamais une moitié sur un mot-outil (« Maison en brique » / « à grande baie cintrée »).
- Entreprise : engagements en titres seuls (les phrases sont déjà sur l'accueil) ; zone : la liste des entrées monte dans le seuil, le blanc garde le point de départ et les horaires.

## Wireframes

Accueil, bureau, départ (`html.motion`, `--o:0`)
```
[Entreprise Depasse      Réalisations Services Entreprise Zone  [Décrire mon projet]]
| CONSTRUCTION NEUVE                                                    |
|                                          sous-titre                   |
|                    +--------+            [Voir les 9 réalisations]    |
|                    | brique |                                         |
|                    |  arche |                                         |
|                    +--------+                             À MALONNE   |
|                    légende                                            |
```
Fin (`--o:1`) : façade plein cadre, dégradé outremer haut et bas, deux moitiés du titre dessus, légende en bas à gauche.

Accueil, 390 : « Construction neuve » / image 4/5 (60 % puis 100 %) / « à Malonne » / bouton, sous-titre, légende. Puis :
```
2 blanc   : La maison à la baie cintrée : [arche 7] [texte 5] / [arrière 5] [porte 7]
3 nuit    : Construction neuve et gros œuvre : inclus en très grand ; autres services en liens (#services)
4 blanc   : Autres réalisations : 8 titres en rangées
5 outremer: Engagements en cinq lignes
6 nuit    : Contact : téléphone, e-mail, adresse, horaires
pied entreprise, pied KYW
```

Index des réalisations : h1 « Nos | réalisations » ; puis 9 rangées `titre gauche | petite image | titre droite`, type et état dessous.
Fiche : h1 titre coupé aux deux bords / première photo qui s’ouvre / texte 5 + photos légendées / services / « Décrire mon projet », suivante.
Service : h1 nom coupé / photo du service / inclus en grand corps + capacité enregistrée / réalisations liées (rangées) / méthode.
Devis : « Votre | projet » / formulaire sur blanc au centre / téléphone, horaires / méthode.
Entreprise : « Eric | Depasse » / présentation, expérience du fondateur / faits / équipe en lignes / engagements / capacités.
Zone : « Malonne | et environs » / 4 entrées de zone, adresse, horaires.
404 : « Page | introuvable » / liens.

## Test de généricité
Sans la maison à baie cintrée (façade, arche coffrée, porte en pierre bleue), il n’y a pas d’ouverture : la page ne se transpose pas telle quelle à une autre entreprise.

## Consignes de construction : comment elles sont tenues
1. 25 ans : phrase unique sur /entreprise/, sujet « Eric Depasse ».
2. Gratuité : seulement dans la méthode (service, devis), jamais sur un bouton.
3. Aucun délai, déplacement, garantie légale ni aide fiscale écrit.
4. Ni commune, ni année, ni surface, ni budget par réalisation ; « à Malonne » reste le siège.
5-6. Légende = sujet d’actifs.json + état calculé par `etat()` (phase) : « gros œuvre » (photo de chantier), « clos et couvert » (maison cintrée), « en cours » sinon ; chaque photo voisine porte son sujet et sa réalisation.
7. Pages non gonflées.
8. Intérieurs plafonnés à 640 px (`largeurMax()`).
9. Équipe en lignes de texte (`Personne.astro`).
10. Aucun compteur, avis, icône.
11. Maison cintrée : « clos et couvert » ou « gros œuvre ».
12. Cadre d’ouverture ≤ 1440 × 1080, centré sur outremer au-delà.
13. annexe-05 absent de l’accueil.
14-15. Moitiés en diagonale ; fenêtre initiale à 28 % du bord gauche, ancrée en bas.
16. Bouton visible à 1440×900 et 390×844.
