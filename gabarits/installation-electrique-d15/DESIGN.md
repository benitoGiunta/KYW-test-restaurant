# DESIGN · d15 « Vantaux ouverts »

## Concept Card
- **Idée** : pour les architectes et ceux qui construisent, l'électricien ouvre un chantier aussi proprement qu'un menuisier pose une porte. Le site s'ouvre comme une double porte sur une pièce déjà éclairée par Dyvelec.
- **Métaphore** : deux vantaux d'atelier qu'on écarte.
- **Signature** : deux vantaux pleine hauteur (vert profond à gauche, blanc cassé à droite) s'écartent une fois (1,2 s) sur un fond encre où la photo du client tient dans un cadre à son ratio d'origine. Le titre est sur le vert, l'identité et les liens sur le clair.
- **Verbe de mouvement** : écarter.
- **Étalon** : havenconstructions (une seule photo, cadrée juste, et rien d'autre). Repris : la retenue. Non repris : mot-symbole plein cadre, image entre deux mots, aplat de pied.
- **Références** : fontini (constellation de vignettes, une ronde, légende sous l'image), webbyates (type en surtitre, quinconce).
- **Émotion** : la solidité d'une entreprise qui signe son travail.

## Système
- **Palette** : blanc cassé `#F6F5F1` (fond), vert profond `#1D3B2F` (réservé au vantail gauche, aux liens d'action et au focus), encre `#121212` (texte et pièce derrière les vantaux), gris `#5F625D` (texte second, 5,6:1 sur blanc cassé), vert clair `#CFDCD3` (survol de ligne).
- **Typo** (Fontshare, auto-hébergée) : Panchang 700 et 800 (titres, intertitres, tracking -0,02em) ; Supreme 400 et 500 (texte, interface). Corps des titres borné par la colonne (`cqi` / longueur du plus long mot).
- **Grille** : hero 30 % / 40 % / 30 % (22/56/22 quand la photo est en paysage) ; contenu sur 12 colonnes ; constellation libre sur 12 colonnes.
- **Rythme** : un geste d'ouverture, puis très aéré (un bloc par écran), puis constellation dense.
- **Radius** : 0 ; une vignette ronde par constellation.
- **Images** : photos du client à leur ratio d'origine, jamais recadrées dans les cadres et la constellation (sauf la ronde, carré centré).
- **Textures** : aucune.

## Motion language (phase 2)
- Écarter : translateX (desktop), translateY (mobile), 1,2 s, `expo.out`, une seule fois, sans rebond ni rejeu au retour.
- Reste : révélations douces (opacity + 24 px), lignes filetées qui se tracent ; aucun mouvement au repos (décision : la porte est ouverte, la pièce est calme).
- Reduced motion / sans JS : vantaux déjà ouverts (état par défaut du CSS).
- Phase 2 (fait) : ouverture en keyframes CSS et non GSAP, pour qu'elle soit peinte dès le premier rendu sans attendre le JS : chaque vantail porte un battant `::after` de sa couleur qui le prolonge jusqu'à la jonction et se replie (`scale`, 1,2 s, `--ease-porte` = expo out, 0,15 s de retenue). Titre, identité et photo ne bougent jamais. Une fois par session (`sessionStorage` `d15-porte`, posé dans le `<head>`), jamais au rechargement ni au retour. Navigation : rideau à deux battants (vert à gauche, clair à droite ; haut / bas sous 900 px) qui se ferme en 0,6 s puis s'écarte en 1 s sur la page suivante.
- Survols, un traitement par rôle, tous dans le verbe : actions = aplat qui s'écarte depuis le centre (`:active` 0,97) ; navigation = filet qui s'écarte depuis le milieu du mot ; vignettes = zoom 1,03 dans le cadre + soulignement de la légende ; lignes = fond vert clair, dépliage doux (`::details-content`). Défilement (navigateurs à `animation-timeline`) : intertitres qui montent de 24 px, filets de tête des listes tracés depuis le centre.
- Titre des vantaux : corps exact par la chasse mesurée de Panchang (`src/lib/chasse.ts`), plafond 5,5 rem et 10svh.

## Routes et photo de vantaux
| Route | Titre (vantail vert) | Photo du cadre |
|---|---|---|
| `/` | Câbler, puis éclairer. | led-chapelle |
| `/neuf-extension/` | Neuf et extension | eclairage-cuisine |
| `/eclairage-domotique/` | Lumière et domotique | applique-tekna |
| `/realisations/` | Réalisations | cour-chateau-annevoie |
| `/realisations/<fiche>/` | titre de la fiche | photo de la fiche |
| `/autoconstruction/` | Construire soi-même | tableau-domotique |
| `/projet/` | Votre projet | spots-bureau |
| `/contact/` | Contact et zone | borne-easee-poteau |
| `/faq/` | Vos questions | borne-easee-poteau |
| `/certifications/` | Les garanties | rack-informatique |
| `/conformite/` | Mise en conformité | tableau-electrique |
| `/404.html` | Derrière cette porte, il n'y a rien. | strip-led-wc |

## Wireframes

```
ACCUEIL 1440
[Dyvelec      Neuf  Éclairage  Réalisations  Autoconstr.  +32 468…  Projet]
[VERT 30%        |      ENCRE 40%       |        CLAIR 30%     ]
[                |     ┌──────────┐     |  Électricité générale]
[ Câbler,        |     │ chapelle │     |  Boninne, depuis 2018]
[ puis           |     │  80vh    │     |  Projet              ]
[ éclairer.      |     └──────────┘     |  Appeler             ]

LA CHAPELLE (2 colonnes filetées)
| Éclairage strip LED, chapelle | Ce que Dyvelec a posé ... Voir la fiche ->

RÉALISATIONS (constellation)
  [▢ petit]        [▢▢ grand]
        (○ ronde)          [▢ moyen]
  [▢]        légende : type · lieu

AVEC LES ARCHITECTES (liste filetée dépliable)
 ── Maison neuve ──────────────── +
 ── Extension ─────────────────── +
 ── Appartement ───────────────── +

GARANTIES ET CONFORMITÉ (2 colonnes filetées)
 | Certifications à confirmer   | RGIE : 1 Contrôles  2 Diagnostic  3 Travaux |
 | Câblage : 5 ans / 2 ans      | Vente, rapport négatif : 18 mois            |

PROJET (formulaire court, suite sur /projet/)
PIED : coordonnées · liens · KYW clair

390
[en-tête : Dyvelec | Menu | Projet]
[VERT : Câbler, / puis / éclairer.]
[ENCRE : chapelle 70vh]
[CLAIR : identité, Projet, Appeler]
constellation : 2 colonnes décalées
```

Pages intérieures : mêmes vantaux à 78 % de hauteur, puis leurs sections en lignes filetées.

## Données
- Réelles : `data/portfolio-installation-electrique/client/donnees.json` (services, forfaits « à partir de » HTVA, méthode bornes, FAQ, conformité, garantie câblage, zone).
- Marquées « illustratif » : certifications (« à confirmer »), textes KYW des listes architectes.
- Non affichés : années, communes hors Annevoie, témoignages, noms d'architectes.

## Test de généricité
Sans le nom, il reste la chapelle et la cour d'Annevoie éclairées par le client, son offre d'autoconstruction à 99 € la visite, et la porte à deux vantaux qui ouvre chaque page sur une de ses pièces. Une agence d'architecture ne pourrait pas reprendre ces textes, un autre électricien pas ces photos.
