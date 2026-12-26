# DESIGN d11 « Panneau de chantier » (entreprise générale v3)

## Concept Card
- Idée : l'accueil est le panneau d'entreprise posé devant un chantier : qui, quoi, où, les six travaux, le téléphone, chaque information une fois.
- Métaphore : le panneau de chantier. Émotion : assurance. Verbe : ranger. Parti : franc, lisible, solide (ton C1).
- Signature majeure : le panneau du premier écran (critique tour 3, qui remplace « la grille » du cahier) ; la grille 3 × 2 en est l'écho, sans titre ni effet qui la présente.
- Étalon : `captures/palaraiffeisen/desktop-frame-6.png` (netteté des cases, typo mono).

## Système
- Palette : sable #C9BE94 (plan), crème #F1E9C6 (cases), crème clair #F9F5E3 (plan), encre #1F2633, violet #5A3E9E (liens, boutons), discret #504B3C (#5D5847 assombri).
- Typo : Martian Mono 500-600 (titres, services ; chiffres exclus par unicode-range), Public Sans 400-600 (texte, chiffres). Un fichier variable par famille (`public/fonts`, Google Fonts).
- Grille : 75rem ; panneau 8/4 (Travaux / photo) ; réalisations 3 × 2, 1080 px au plus. Rayon 0. Double filet 3 + 1 px, ombre portée du panneau.
- Mouvement : M1 (motion de la fiche), aucune apparition, aucun `data-motion` ; survol et focus des liens seulement. Décision phase 2 : pas de mouvement au repos ni d'entrée (le panneau est posé, « rien n'apparaît case par case »).
- États (phase 2) : une seule grammaire, « la case s'allume à l'encre » : lien de service (fond nuit, nom crème), case du nom d'un panneau de réalisation (au survol de la photo ou du nom, au focus du nom), bouton secondaire de la case nuit (fond crème). Bouton principal : violet assombri #4a3285. Transitions de 0,14 s sous `prefers-reduced-motion: no-preference` seulement ; focus 3 px violet (crème sur nuit).
- Libellés de case (`.libelle`, catégories Construire / Rénover / Aménager) en Martian Mono 500 14 px, sans capitales : l'aplomb mono de l'étalon.

## Wireframes
```
Accueil            [logo ........................ Services Réalisations Contact]
  sable   ╔ h1 Entreprise générale à Malonne / sous-titre ═══════╗
          ║ Travaux : Construire | 2 services      | photo      ║
          ║           Rénover    | 2 services      | annexe-07  ║
          ║           Aménager   | 2 services      |            ║
          ╚ nuit : tél · e-mail · BCE     [Devis] [Réalisations] ╝
  crème   Réalisations : 3 × 2 panneaux (photo / nom / service)
  nuit    Inscrite et déclarée (7) | Qui vient travailler (5)
  sable   panneau devis : intro / formulaire
/services/            panneau : h1 / liste par catégories / plusieurs travaux / appel
/services/[id]/       panneau (nom, résumé, appel | Comprend) ; repères + photo ; déroulé (nuit) ; chantiers ; appel
/realisations/        panneau : titre / filtre en cases / registre Réalisation · Service · Type / appel
/realisations/[slug]/ panneau (titre / service, type / photo) ; projet | travaux ; images (nuit) ; déroulé ; liées
/contact/             panneau : titre / formulaire | coordonnées, horaires, zone (nuit)
/404                  panneau vide « Aucun chantier à cette adresse »
```

## Test de généricité
Sans les six services, le BCE, le numéro et les chantiers, le panneau est vide : il ne se transpose pas à un autre métier.

## Consignes de construction
| Consigne | Comment |
| --- | --- |
| h1 exact, plus grand texte | 46 px à 1440, noms de service 24 px |
| Une information une fois au 1er écran | en-tête de l'accueil sans action ni téléphone (`action={null} appeler={false}`, prop ajoutée à `Base`) |
| Ni tampon ni papier, aucune apparition | filets et cases seuls, aucun `data-motion` |
| Six h2 entiers à 1366×768 | panneau entier : bas à 733 px (747 à 1440×900) |
| annexe-07 en cours | aucune légende |
| Grille 3 × 2, 1200 px au plus | `GrillePanneaux.astro`, 1200 px alignés sur l'enveloppe (phase 2), deux rangs = 792 px, titre + grille = 874 px à 1440×900 |
| Registre à colonnes, tri et filtre (registre seul) | table + radios CSS (`:has`) |
| Photos floues jamais en grand | `data/photos.ts` (liste, le chargeur ne passe pas `nettete`) |

## Règles v3
| Règle | Tenue |
| --- | --- |
| R1 | `Services.astro` dans la case Travaux, écran 1 ; « Services » dans la nav ; `/services/` même liste |
| R2 | 1 image, h1 + h2, devis + réalisations, aucun numéro |
| R3 | signature = panneau ; échos : panneaux d'en-tête, grille, case nuit |
| R4 | aucune interaction |
| R5 | `Deroule.astro`, appel sur Échange (pas de progression photo : Sequence à évaluer en 2b) |
| R6 | sections du socle sur fiches service et réalisation |
| R7 | grille de 6, nom + service ; variante `GrillePanneaux` (case service liée) au lieu de `RangeeRealisations` |
| R8 | plans sable / crème / nuit, ombres |
| R9 | `.tel` insécable, e-mail `overflow-wrap` |
| R10 | neuf, extension, rénovation, aménagements montrés |
| R11 | aucune légende descriptive |

## Arbitrages
- Photo du premier écran sur 4 colonnes et d'un gros œuvre : le cahier l'emporte sur la règle générale « ouvrage terminé sur la moitié de la largeur ».
- Grille d'accueil hors `RangeeRealisations` : le composant n'a ni case service liée ni mode grille.
- « Comprend » est dans l'en-tête de la fiche service (cahier, variante) et non répété en « Pour quels projets ».

## Phase 2 (26/12/2026)
- Grille des réalisations à la largeur de l'enveloppe (75rem) : titre, panneau d'accueil, grille et section nuit sur le même bord (120 px à 1440) ; elle était centrée sur 1080 px, décalée de 60 px du titre.
- Section nuit en panneau négatif (double filet crème, deux cases égales séparées d'un filet) : écho du panneau, aussi fini que le héros.
- Devis en panneau à deux cases (5/7) : intro en haut, « Plutôt de vive voix » + téléphone au pied de la case ; « devis gratuit » reformulé (« sans frais »).
- 390 : ordre des cases h1 → pied nuit (téléphone, e-mail, BCE, deux boutons pleine largeur) → Travaux → photo 4:3 ; le téléphone et le devis passent dans le premier écran (pied 303-539). Noms de service alignés au libellé de catégorie.
- 1280×720 : bas du panneau 704 (interlignes des services resserrés sous 760 px de haut) ; 1366×768 : 733 ; 1440×900 : 747.
- Mouvement réduit : mesures et rendu identiques (aucune transition, rien de masqué).
