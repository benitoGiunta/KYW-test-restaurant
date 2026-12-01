# DESIGN : Toque & Chez Vous, variante awwwards

## Brief
- Sujet : Toque & Chez Vous, chef privé à domicile et traiteur premium (Quentin Dupont). Ce n'est pas un restaurant : pas de salle ni d'horaires, tout est sur devis. Le chef a aussi ouvert La Salle sur Demande (Spontin, juillet 2025).
- Publics : particuliers qui reçoivent chez eux (soir), entreprises et organisateurs d'événements, offreurs de cadeau (Toque Box), invités qui découvrent le chef.
- Métier du site : obtenir un devis (formulaire Fillout, téléphone, e-mail), comprendre la formule en 3 secondes, parcourir les menus.
- Ressources : 13 photos professionnelles du client (plats, chef en veste noire à liseré rose, Toque Box), menus rédigés (donnees.json), aucune donnée d'avis, de presse ni de prix pour menus assis, walking et buffet.
- Contraintes : site statique Astro, `base` injecté, pas de backend, `noindex`.
- Hypothèses : adresse affichée = celle du site client (Spontin) ; la BCE (Chaussée de Liège 966, Namur) est à confirmer, non affichée. Tarif « sur devis » partout où le dossier n'a pas de prix. Aucun contenu fictif : rien en `placeholder`.

## Trois concepts
| | A. Les plis (nom) | B. Le trajet (territoire : lieu et culture, comment il travaille) | C. Le liseré (matière du métier) |
|---|---|---|---|
| Phrase | Une toque a des plis : chaque image se déplie en bandes verticales | Le site suit le chemin du chef jusqu'à votre cuisine, étape par étape | Le liseré rose de la veste du chef est une ligne qui court tout le site, du col à l'ourlet |
| Règle de mise en page | colonnes étroites répétées | une seule colonne de chapitres | une ligne forte en gouttière, les sections s'y accrochent |
| Verbe | déplier | cheminer | tendre le fil |
| Voix typo | serif sec, caps | mono d'itinéraire | serif contrasté + grotesque |
| Palette | blanc de toque | cartes routières | noir de veste, rose du liseré, porcelaine |
| Signature | révélation par plis | ligne de carte qui avance | le liseré se dessine au scroll et visite les 5 étapes du devis |
| Capture | hero en bandes | itinéraire | veste noire, trait rose, assiette |
| Ancre | la toque (générique à tout chef) | le service à domicile | veste noire à liseré rose (photos 02, 03, 09 ; site actuel : noir, rose vif) |
| Originalité / adéquation / faisabilité / portabilité | 3 / 3 / 4 / 4 | 3 / 4 / 4 / 3 | 4 / 5 / 5 / 1 |

Test de l'échange : A et B tiennent avec n'importe quel traiteur. C ne tient qu'avec ce chef : sa veste porte un liseré rose, et le rose est aussi la couleur de sa marque.
**Choix : C**, parce que l'ancre est un fait visible dans les photos et dans la marque. De B on garde un détail : les cinq étapes du devis sont posées sur le liseré. De A, la 404 (le fil qui s'interrompt). Concept tenu jusqu'au pied (fil, ourlet du pied), à la carte (lignes et filets roses), à la réservation (étapes sur le fil) et à la 404 (fil coupé). Aucun des exemples interdits de concepts.md.

## Concept Card
- Idée : le liseré rose de la veste du chef devient une seule ligne qui traverse tout le site, du col (en-tête) à l'ourlet (pied).
- Métaphore : la couture d'une veste de cuisinier : un liseré, des pièces assemblées autour de lui.
- Signature (et recette) : au scroll, le liseré se dessine de haut en bas (`scaleY` piloté par la progression de scroll, recette motion.md « scroll-linked line ») et marque les cinq étapes « du devis à la cuisine rendue propre ». Phase 2.
- Émotion (3 premières secondes) : l'élégance sobre d'un chef qui arrive chez soi : noir profond, un trait rose, un visage souriant, une offre claire.
- Verbe : tendre le fil. Les liens se soulignent comme un fil que l'on tend, les boutons se remplissent de gauche à droite.
- Capture : le chef en veste à liseré rose face au titre « Le chef vient chez vous. » et le trait rose en gouttière.
- Ancre : veste noire à liseré rose (photos 02, 03 ; couleurs noir et rose vif du site actuel).
- Théâtre : loader non (le site doit montrer le chef et l'action en 3 s, un compteur serait un réflexe) ; GL non (les photos sont le produit, le fil est un simple trait CSS/GSAP).

## Système
**Palette (rôles)** : `ground` #121013 noir de la veste (réf. veste du chef, photo 03) · `ink` #F4F5F4 porcelaine (assiettes blanches, photos 08 et 10) · `muted` #A59FA4 · `line` ink à 16 % · `accent` #FF5C93 liseré (rose de la marque du chef) · `curtain` #121013. Humeur claire pour 3 à 4 sections : ground #F4F5F4, ink #121013, accent #C2175A (AA sur clair), muted #5E585D. Défauts évités : pas de crème + serif + terracotta ; le rose n'est pas un acide sur noir mais la couleur de la marque du client, utilisée en filet et en CTA seulement. Pas de dégradé violet, de verre dépoli, d'eyebrow systématique ni de 01/02/03 décoratif (les étapes sont numérotées par le fil, pas par des chiffres).
**Typo** : Boska (Fontshare, serif contrasté 400, 500, 400 italique) pour les titres et les prix de carte ; Switzer (Fontshare, 400, 500, 600) pour le corps et l'UI. Ni Inter, ni Fraunces, ni Playfair, ni Instrument Serif. Échelle fluide `--t-mega` à `--t-xs` (tokens.css) plus `--t-hero`. Display : interlettrage -0,04em (hero), -0,025em (titres), interligne 0,88 à 1, `text-wrap: balance`, padding bas pour les descendantes. Corps 16 à 18 px, interligne 1,5 ; UI 14 px. Prix en `tabular-nums`, espaces insécables (« 25 € », « 0471 79 10 14 »), guillemets « » et apostrophes typographiques.
**Grille** : 12 colonnes (4 au téléphone), gouttière fluide. Ligne forte n°1 : le liseré rose en gouttière gauche ; n°2 : les filets `line` des index et le bord droit des colonnes. Rythmes d'espacement : hero serré, déclaration très aérée (jusqu'à 15 rem), index dense, mur moyen, trajet aéré, pied très aéré. Rayon : 0 partout (une règle, cohérente avec le trait du liseré). Pas de cadre quatre coins : la ligne en gouttière tient ce rôle, justifié par le concept (une ligne, pas un cadre).
**Mouvement (planifié, phase 2)** : easing `ease.out` pour les révélations, `ease.inOut` pour le fil ; durées : fil lié au scroll (scrub), reveals 0,8 à 1,1 s, hover 0,45 à 0,5 s. Hover : CTA = remplissage rose de gauche à droite ; liens et nav = soulignement rose qui se déploie ; lignes d'index = décalage à droite de 1 rem ; images = zoom lent 1,04. Repos : le liseré respire (léger glissement de la pointe), à définir en phase 2.
**Plan de composition**
```
ACCUEIL   hero: [ H1 géant 8 col | portrait chef 4 col ]   CTA devis + téléphone
          déclaration: devise centrée 10 col (statement)
          index: 3 prestations en lignes (index)
          mur: 3 formules en strip décalé (filmstrip mobile snap)
          trajet: [ image collante 5 col | 5 étapes sur le fil 6 col ]  humeur claire
          plein cadre: Toque Box (média + texte bas)
          salle: [ titre | faits ] humeur claire
          pied: « Parlons de votre table. » en méga + 3 CTA ; pied porcelaine ; pied KYW
CARTE     titre ; index menus assis (titre collant | lignes) ; paire image/walking ; paire inversée image/buffet ; données (4 cartes à prix) humeur claire ; pied
HISTOIRE  titre ; paire portrait/texte+devise ; index parcours ; liste valeurs (clair) ; duo photos décalé ; pied
RESERV.   titre ; [ CTA + formulaire mailto | coordonnées ] ; étapes (clair)
404       méga « Le fil s'arrête ici. » + fil interrompu + retours
```
Une famille de section au plus une fois par page (la carte utilise la paire deux fois avec images et textes inversés : variante assumée, famille « paire » ; l'index des menus est unique).
Mobile 390 : colonnes à 4, titres re-réglés par les clamp, lignes d'index en pile, strip des formules en `overflow-x` + `scroll-snap`, trajet sans collant, nav masquée (accès par le bouton « Demander un devis » et le pied ; menu mobile à ajouter en phase 2).
**Test de généricité** : « un modèle atterrirait-il ici ? » Oui à (1) hero photo plein cadre sombre : remplacé par hero typographique 8 col + portrait ; (2) cartes à prix en grille de 3 : remplacé par index à lignes ; (3) section « Notre histoire » : remplacée par parcours en index. Le fil rose et le « Le fil s'arrête ici » ne viennent pas d'un modèle.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé (ni cadre, ni solde, ni braise, ni mise en place, ni phrase unique) : concept C = liseré de la veste.
3. [x] Concept Card au format exact, verbe « tendre le fil » compris.
4. [x] Concept au pied (`.foot`, `.final`), carte (`.card`, `.menu-row` filets), réservation (`.steps`), 404 (`.nf .fil`) : `src/styles/base.css`.
5. [x] Moment signature et recette : liseré scrubbé au scroll (phase 2), élément `[data-lisere]` déjà posé dans `Base.astro:72`.
6. [x] Palette 6 rôles, références réelles nommées : § Système.
7. [x] Aucun des 8 défauts (crème/terracotta, acide sur noir, dégradé violet, verre, eyebrow, 01/02/03, polices réflexes) ; le rose sur noir est la marque du client, justifié.
8. [x] Test de généricité : § Système.
9. [ ] Détails 7 vers 8 : sélection en rose (`base.css` ::selection) et focus en accent (`:focus-visible`) faits ; favicon du liseré (`public/favicon.svg`) fait ; OG composée (`public/og.png`, provisoire : reprise en phase 3) ; pied composition finale fait ; 404 dans le concept faite.
10. [x] Polices : Boska (3 fichiers) + Switzer (3 fichiers) = 6 fichiers dont 4 de moins de 20 Ko ; 2 préchargés (Boska 400, Switzer 400). Écart : 6 fichiers au lieu de 4 (italique et graisses), à réduire en phase 3 si le poids pèse.
11. [x] Échelle fluide unique, grands sauts : tokens.css (méga 14,5 rem contre corps 1 rem).
12. [x] Display réglé : `h1.display`, `h2` dans base.css.
13. [x] Corps 16 à 18 px, UI 14 px, mesure `.prose` 62 ch.
14. [x] Typo française : insécables, « », apostrophes dans `site.ts` et pages.
15. [x] Grille 12 colonnes, ligne forte liseré ; cadre quatre coins remplacé par la ligne (justifié).
16. [x] Famille de section : voir note ci-dessus.
17. [x] Hero en 3 s : nom du chef, offre (« Le chef vient chez vous »), CTA devis et téléphone au-dessus de la flottaison à 1440×900 (mesure : h1 y 270 à 577, CTA y 761 à 809).
18. [x] Mobile 390 recomposé : `@media (max-width: 899px)` de base.css ; mesures 390×844 sans débordement horizontal.
