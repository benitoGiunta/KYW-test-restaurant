# ANTISLOP : Pizzeria Doria, awwwards « Casiers » (copie `pizzeria-doria-as-awwwards`)

antislop actif : after (session override, consigne de la session mère : appliquer toutes les corrections sans liste à approuver).
Skills : antislop 4.1.4 (@39f240b9) + antislop-ui, -copywriting, -human, -layoutmobile ; frontend-design (@c82f95bc) ; avoid-ai-writing-fr 1.0.0 (@1dac06d6).
Direction : `DESIGN.md`. Design Read : site vitrine d'une pizzeria installée dans une ancienne banque, pour les habitués de Malonne et les visiteurs de Namur, langage « acier et plaques gravées », dial ENERGY 3 / RHYTHM 3 / MOTION 2.

Point de départ : Impeccable ne signalait rien (0). Le site évitait déjà crème, serif et terre cuite. Les constats viennent de frontend-design et des skills de copie.

## Constats et corrections
| # | Règle | Constat | Correction |
|---|---|---|---|
| 1 | frontend-design (mot accentué) | « DORIA » seul en rouge dans le H1 | H1 tout en encre ; le rouge reste aux poignées, à la rubrique courante et au filet du pied |
| 2 | frontend-design (capitales pour les libellés), R-06 | capitales espacées sur boutons, nav, menu mobile, jours des horaires, intitulés pratiques, titres du pied | casse de phrase ; capitales réservées aux titres-plaques (raison écrite : plaques gravées des casiers) |
| 3 | frontend-design (méta « A · B · C ») | ingrédients joints par « · », horaires « 12 h 00 à 13 h 30 · 18 h 00 … », méta des tiroirs « 45 lignes · 4 € à 18 € », 6 vins « rouge · Vénétie » | virgules (ingrédients, vins, méta) et « et » (horaires) |
| 4 | antislop-copywriting « Title case » | ingrédients en casse de titre | `lib/casse.ts`, noms propres gardés |
| 5 | R-38, copywriting « Fabricated specifics » + « False ranges » | « Douze casiers, du plus demandé au dernier verre » : « plus demandé » n'a pas de source | « Douze casiers, un par rubrique de la carte. Ouvrez chaque casier ou parcourez la liste. » |
| 6 | copywriting « Signposting announcements » | « Les heures d'ouverture et l'adresse se trouvent juste en dessous. » | « Les réservations se prennent par téléphone. Pour une question, écrivez par e-mail. » |
| 7 | copywriting « Mic-drop closers » | 404 : « … n'est rangée nulle part. La carte, elle, est pleine. » | « Ce lien ne mène à aucune page du site. La carte et l'accueil sont toujours à leur place. » |
| 8 | R-03 | liens utilitaires du pied à 38 px en mobile | 44 px minimum |

Gardé (raisons écrites) : numéros 01 à 12 = numéros de casier liés aux ancres (séquence réelle, pas décor) ; filet rouge à gauche de la ligne « aujourd'hui » des horaires = état réel (jour courant), pas décoration ; la phrase « Ici, la pizza se sert là où l'on gardait l'argent des autres. » = concept du site, fait réel (ancienne banque), gardée comme voix.

## Delivery Gate (rapport complet)
### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret long dans `src/` et les 5 pages.
- R-03 PASS : `scrollWidth` 390/390 ; aucune cible sous 44 px en mobile (mesure Playwright) ; capture `aw-apres-m`.
- R-17 PASS : chiffres = prix, horaires, nombre de lignes comptées sur la carte, dates du dossier.
- R-18 PASS : aucun témoignage.
- R-23 PASS : aucun nouvel asset ; photos libres créditées « Unsplash » sous la photo.
- R-24 PASS : nav (La carte, Histoire, Réserver) vers des pages existantes ; 94 liens internes, 17 ancres, 0 cassé.
- R-25 PASS : encre/acier 13:1, muted/acier 6,0:1, rouge/acier 4,55:1, texte coffre/noir 14,7:1 (contrast-check.py) ; Impeccable low-contrast 0.
- R-26 PASS : tiroirs `<details>` natifs, menu mobile, tel:, mailto:, Pizzy ; 0 `href="#"`.
- R-27 PASS : pas de vue de données distante ; l'état ouvert/fermé a un texte sans JS.
- R-28 PASS : pas de FAQ.
- R-32 PASS : Tab ×6 : lien d'évitement, logo (aria-label « Pizzeria Doria, accueil »), La carte, Histoire, Réserver, Réserver une table, contour visible ; menu mobile fermé par Échap (testé).
- R-33 PASS : retouches dans les sources.
- R-34 PASS : un seul thème.
- R-35 PASS : build OK, 0 erreur console ; click-through : menu mobile ouvert puis fermé par Échap, tiroir 02 ouvert au clic, nav → pages existantes, CTA → /reservation/ et tel:.
- R-36 PASS. R-37 PASS (`DESIGN.md`). R-38 PASS (« plus demandé » retiré).
- R-39 PASS : boutons et liens natifs, `cursor: pointer`, `alt` partout, `prefers-reduced-motion` géré par le moteur, aucune boucle, `lang`, titres uniques, landmarks, un h1.
- R-40 PASS : photo du hero `eager` + `fetchpriority="high"`, images dimensionnées, pas de script tiers en tête ; rien de mesuré annoncé.

### Bloc 2 : Purpose-Gate
- R-01 PASS (pas de dégradé), R-04 PASS (pas d'icônes génériques), R-06 PASS (capitales = plaques gravées, raison écrite ; Barlow Condensed = lettrage de plaque), R-07 PASS, R-08 PASS (pas de flèches), R-09 PASS (aucune pastille), R-10 PASS (pas de flou), R-12 PASS (pas d'ombre portée), R-13 PASS, R-14 PASS (tiroirs en rangées, pas de cartes), R-19 PASS (tiroir qui coulisse + volets, MOTION 2), R-22 PASS.

### Bloc 3 : Liveliness
Dials déclarés OUI ; cohérence OUI (poster, mur de tiroirs, phrase, paire sombre, heures, vins : compositions toutes différentes) ; point focal OUI ; blanc structurel OUI ; un accent OUI (rouge du filet) ; motif d'identité OUI (plaques numérotées et poignées) ; Design Read OUI.

### Bloc 4 : Craftsmanship & Quality Locks
C-1 à C-5 PASS ; R-05 PASS, R-11 PASS (rayon unique 2 px, voulu « acier »), R-15 PASS, R-16 PASS, R-20 PASS, R-21 PASS (thème fixe tiré du lieu), R-29 PASS, R-30 PASS, R-31 PASS.

**Gate : PASS**

## Impeccable 4.13.20 (5 pages)
Avant 0 → après 0.
