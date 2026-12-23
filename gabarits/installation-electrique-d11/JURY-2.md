# Jury 2 — installation-electrique-d11 (« Caché, montré »), passe 2

Estimation, sans lien avec Awwwards. **Auto-notation du jury** (aucun outil de sous-agent disponible dans cette
session : le critique n'a pas pu être un agent neuf). Le jury n'a pas construit le site, n'a lu ni son code, ni
`DESIGN.md`, ni JURY-1 / REVISION-1 avant de noter : notation sur preuves seules, échelle stricte de la skill.
Preuves : `.shots-installation-electrique-d11-jury2/` (home, domotique, 404 : bureau 1440, mobile 390 bridé, mouvement
réduit, clavier, survol, transitions), audit `QA-jury2.md`, et captures complémentaires pleine page (après défilement)
dans `.shots-installation-electrique-d11-jury2/jury2-complements/` (services, réalisations, fiche Annevoie, devis,
zone, conformité). 23/12/2026, serveur `dist` sur 4521 (arrêté).

**L'idée, telle que lue :** un électricien qui montre côte à côte ce qu'il cache (tableaux, gaines, baies) et ce que
le client voit (luminaires, rubans, appliques), une frontière glissante entre les deux sur chaque page.

**Note stricte du critique : 7,1** (0,4 × 7,0 + 0,3 × 7,3 + 0,2 × 7,0 + 0,1 × 7,0 = 7,09)
**Estimation jury : environ 8,2** (stricte + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero.png` : paire Caché/Montré nette, poignée bronze, titre serif posé sous le cadre, palette crème/encre/vert bouteille tenue partout (`d-05` formulaire vert, `d-07` pied). Retenue : le même cadre partagé ouvre chaque section de l'accueil (`d-01`, `d-02`, `d-03`) et chaque page (`gabarits-item/d-01`, `conf2`, `services2`) : monotonie ; colonnes gauches vides sur ~3 500 px (`services2.png`) et sous « Du contrôle aux travaux » (`conf2.png`) ; fiche Annevoie avec une seule vignette perdue (`real-item2.png`). |
| Usabilité (30 %) | 7,3 | Nav 5 entrées + « Parler de mon projet » fixe (`d-01`), mobile Appeler / Devis / Menu persistants (`m-01`…`m-06`), lien d'évitement « Aller au contenu » en 1er arrêt (`keyboard.stops[0]`), 0 focus invisible, axe 0 sur les pages du site, filtres sur les réalisations (`realisations2.png`), formulaire de devis qualifiant avec PV et photos du tableau (`devis.png`). Retenue : pas de téléphone dans l'en-tête bureau ; Services, Zone, FAQ, Certifications seulement au pied. |
| Créativité (20 %) | 7,0 | Le curseur caché/montré est propre au métier et prolongé jusqu'à la transition de page (volet sombre portant la poignée, `d-90-transition-a/b/c`). Mais c'est un comparateur avant/après connu, répété à l'identique ; aucune autre idée ne relaie la signature (fiches projet, services, conformité restent des listes). |
| Contenu (10 %) | 7,0 | Photos de vrais chantiers, tarifs « à partir de », marques, testimonial attribué, mentions « exemple » sur ce qui n'est pas prouvé (`real-item2.png`, `devis.png`, `d-04`). Retenue : services en mur de texte copié et répété (bandeau vert redondant des 4 tarifs, liste de marques en paragraphe, `services2.png`) ; parcours RGIE réduit à 3 lignes identiques à l'accueil ; photos « Montré » parfois pauvres (mur gris et plaque de chasse, `conf2.png`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | audit 0 FAIL ; WARN pas de robots.txt / sitemap à la racine ; noindex voulu |
| Animations/Transitions | 7 | `d-90` volet à la poignée ; survol CTA en aplat bronze (`h-01`) ; cartes « Éclairage » sans changement visible (`home/h-04`), nav active sans changement (`gabarits-item/h-05`) |
| Accessibilité | 8 | axe 0 (home, domotique), lien d'évitement, focus visibles ; seule la 404 du serveur échoue (contraste 4,36:1) |
| WPO | 7 | LCP mobile 2 028 ms (home), 1 560 ms (domotique), CLS 0 ; `/realisations/` 1,87 Mo dont 1,8 Mo d'images |
| Responsive | 8 | empilement vertical des paires avec poignée centrée (`m-01`, `m-02`), 0 débordement à 360 sur `main` (mesure élément par élément : home, réalisations, services) |
| Balisage/Métadonnées | 7 | robots noindex, titres de page, tél. cliquable sur chaque page |

## Lecture étalon (fontini.com) — `proche`

Planche : `gabarits/installation-electrique-d11/etalon-jury2.png` (hero du gabarit / `captures/fontini/desktop-haut.png`).
- Composition : deux moitiés de matières opposées, nettes, frontière franche ; le titre est posé en bas, sous le
  cadre, jamais à cheval sur la frontière : la consigne `a_egaler` est respectée.
- Typographie : serif calme romain + italique gras, bien interlignée ; tient la comparaison en finesse, mais reste
  deux fois plus petite que le titre de fontini et n'a pas son autorité de page.
- Soin du détail : étiquettes Caché/Montré, poignée bronze, légende « Deux chantiers différents » honnête. L'écart
  tient aux images : photos de chantier au téléphone (perspective penchée, gris plats) contre natures mortes de studio.
  D'où `proche`, pas `egal`.

## Lecture métier

- **Parcours principal (devis, V2)** : trouvable en moins de 3 s, à 1 clic de chaque page (bouton d'en-tête bureau,
  « Devis » mobile). Formulaire qualifiant : type de travaux, bâtiment, année, commune, PV, photos du tableau,
  échéance ; délai et visite gratuite marqués `exemple` (`devis.png`). Conforme.
- **Dépannage (V3)** : « Appeler » visible sans défiler sur mobile ; horaires réels au pied ; tarif « à partir de 55 €
  HTVA ». Manquent : consignes d'attente (couper, ne pas réarmer), frais de déplacement, page ou bloc urgence.
- **Contenus obligatoires** : réalisations (fiches commune, année, ampleur, contrainte, matériel, marquées) présentes ;
  zone (13 communes) présente sans rayon ni carte ; conformité RGIE présente mais sans les étapes de la fiche (lecture
  du PV, devis, travaux, schémas, visite de l'organisme) ; services présents mais rangés par prestation, pas par
  besoin ; certifications au pied.
- **Données d'exemple** : marquées là où elles s'affichent (`exemple` sur 5 champs de la fiche Annevoie, 2 au devis,
  1 à l'accueil). Données vérifiées dans `client/donnees.json` et `site-actuel` (tarifs, garanties, communes,
  TEKNA, Annevoie, témoignage). Aucune donnée inventée non marquée vue.

## Corrections, les plus rentables d'abord

1. **F2 · design** — `services2.png`, `conf2.png` : la colonne gauche reste vide sur toute la hauteur (≈3 500 px aux
   services). Y poser un intertitre collant par groupe (Dépannage / Rénovation / Énergie / Réseaux), ou passer la
   liste en 2 colonnes pleine largeur ; supprimer le bandeau vert qui répète les 4 tarifs déjà listés.
2. **F2 · creativite** — `home/d-01`, `d-02`, `d-03` : trois cadres caché/montré identiques d'affilée. Garder le
   grand cadre au hero, puis varier l'échelle (une paire étroite en vignette, une paire verticale) pour que la
   signature rythme la page au lieu de la répéter.
3. **F2 · contenu** — `services2.png` : ranger les services par situation du client (« Mon PV est négatif », « Je veux
   une borne », « Plus de courant ») avec inclus et fourchette ; passer la liste de marques en grille de logos ou en
   colonnes par famille.
4. **F2 · contenu** — `conf2.png` : remplacer les 3 lignes reprises de l'accueil par le parcours RGIE en étapes (lecture
   du PV, devis, travaux, schémas, visite de l'organisme agréé, délai de 18 mois), ce que fait l'électricien et ce que
   fait l'organisme.
5. **F2 · contenu** — dépannage : ajouter un bloc urgence (consignes en attendant : couper, ne pas réarmer ;
   frais de déplacement ; zone de dépannage) sur la page services et le lier depuis le bouton « Appeler ».
6. **F3 · usabilite** — en-tête bureau : ajouter le numéro cliquable à gauche du bouton « Parler de mon projet ».
7. **F3 · design** — `real-item2.png` : « Sur le même chantier » montre une vignette de 180 px perdue dans un bloc
   de 1 440 ; l'agrandir à la demi-largeur ou l'aligner sous le tableau de faits.
8. **F3 · design** — `conf2.png` : la photo « Montré » (mur gris, plaque de chasse) ne montre rien ; choisir une photo
   où l'appareillage fini se lit (interrupteur, ligne de lumière).
9. **F3 · creativite** — `home/h-04` : la carte « Éclairage » ne réagit pas au survol ; un léger zoom de l'image ou un
   glissement de la légende suffit. Même point pour l'entrée de nav active (`gabarits-item/h-05`).
10. **F3 · technique** — `/realisations/` 1,87 Mo : servir les vignettes de la grille en 600 px (AVIF/WebP) ;
    ajouter robots.txt et sitemap à la racine du site publié si le gabarit est livré seul.
11. **F3 · technique** (hors gabarit) — la 404 sondée est celle du serveur racine (texte « restaurants namurois »,
    contraste `.kyw-footer__note` 4,36:1) : à traiter dans `packages/kyw-footer` / la 404 racine, pas ici.

## Mesuré
LCP mobile 2 028 ms (home), 1 560 ms (domotique) ; CLS 0 ; hero posé à 3,35 s ; FPS mobile 54–55 (bureau
headless, plancher) ; axe sérieux 0 sur les pages du site (2 sur la 404 serveur) ; débordement 0 (360 et 390,
éléments de `main`) ; `noHoverChange` 0 (home) / 1 (domotique), `colorOnly` 1 / 2 ; mouvement au repos non ;
audit 0 FAIL, 3 WARN. Non noté : le ressenti du glissement du curseur.

## Verdict : **ACCEPTE**

Estimation jury ≈ 8,2 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1 (5 F2, 6 F3). Réserve : auto-notation (pas de
sous-agent neuf disponible), à recontrôler si la session mère dispose d'un critique indépendant.
