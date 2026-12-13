# DESIGN.md : Bos Taurus (variante awwwards)

## Brief
- **Sujet** : Bos Taurus, restaurant de bœuf (maturé, Wagyu), Rue du Lombard 50, 5000 Namur. Tél. 081 23 13 15, bostaurus.namur@gmail.com, réservation Zenchef. Mardi à samedi 18 h à 22 h. Source : `data/restaurants/bos-taurus/`.
- **Publics** : le soir uniquement (pas de midi) ; couples et tables de groupe qui partagent ; amateurs de viande qui cherchent l'origine des pièces ; touristes de la ville.
- **Métier du site** : réserver (Zenchef, tél.), consulter la carte (prix, origines), venir (adresse, horaires).
- **Ressources** : 28 photos client (salle orange, plats, viande crue) ; pas de logo (mot en serif sur le site actuel) ; pas d'histoire, de chef, d'année d'ouverture.
- **Contraintes** : statique Astro sous `base`, pas de backend (formulaire `mailto:`), noindex.
- **Hypothèses** : adresse réelle = Namur (le siège BCE d'Yvoir est écarté) ; prix de la carte non datés ; note Google 4,7 non affichée (à confirmer) ; équipe visible sur deux photos non nommée, donc non utilisée comme « équipe » ; aucun contenu fictif (`placeholder` : aucun).

## Trois concepts
| | A. Le herd-book (nom) | B. Le cours du Lombard (lieu) | C. La chambre de maturation (matière) |
|---|---|---|---|
| Territoire | nom / identité | place et culture | matière du métier |
| Phrase | Bos taurus est un nom de registre : la carte est tenue comme un livre généalogique de bétail, chaque pièce avec sa boucle d'oreille (code pays), sa race, son poids | La rue du Lombard (les Lombards prêtaient et cotaient) : la carte est une cote, la côte de bœuf est cotée au kilo | Le site vieillit comme une pièce : la couleur de la page mûrit de 0 à 6 semaines au défilement |
| Règle de mise en page | lignes de registre ruled, boucles, fiches papier | colonnes de cotation, cours à droite | une frise de semaines |
| Verbe | poinçonner (impact net, une fois) | coter (un chiffre qui s'ajuste) | mûrir (lent) |
| Typo | display condensé industriel (marquage), grotesque de registre | chiffres boursiers tabulaires | serif lent |
| Palette | salle, tablier noir, orange des boiseries | papier journal rose et noir | rouge sang vers brun |
| Signature | à l'entrée de chaque ligne, la boucle se poinçonne (scale + trou) | les prix tickent | la couleur du fond dérive |
| Ancre | la carte nomme des races et pays réels (Himmerland, Rubia Gallega, Salers, Black Angus, Kagoshima…) ; Bos taurus Linné 1758 | l'adresse rue du Lombard | « maturé 4 à 6 semaines » |
| Originalité / adéquation / faisabilité / portabilité | 5 / 5 / 4 / 1 | 4 / 3 / 4 / 2 | 3 / 4 / 4 / 3 (proche de l'exemple « ça refroidit ») |
Test de l'échange : A mis chez un autre restaurant de viande ne tient pas sans ses races et pays ; B ne tient que pour cette rue ; C tient partout (style).
**Choix : A**, le seul qui produit la carte, le pied, la 404 et le hero. De B on garde le pied (adresse en « fiche »), de C le chiffre « 4 à 6 semaines » en énoncé.

## Concept Card
- **Idée** : le restaurant tient sa carte comme le registre d'un troupeau : chaque pièce a sa boucle d'oreille (code du pays), sa race, son origine et son prix.
- **Métaphore** : le herd-book et la boucle d'identification des bovins ; le nom scientifique Bos taurus.
- **Signature (et recette)** : la boucle se poinçonne au bord de chaque ligne du registre quand elle entre à l'écran (motion.md « Reveal par lignes » + scale/rotation courte, phase 2) ; transition de page : le rideau sang de bœuf comme un coup de poinçon.
- **Émotion (3 premières secondes)** : affiche sombre et chaude, le nom en lettres de marquage géantes, la viande crue juste dessous : on sait qu'on est chez un boucher qui cuisine.
- **Verbe** : poinçonner.
- **Capture** : une ligne du registre : boucle orange « JP », « WAGYU » en grandes capitales, « Kagoshima, Japon », 90 €.
- **Ancre** : les races et pays cités par la carte réelle ; Bos taurus, Linné, 1758.
- **Théâtre** : loader non (restaurant, le premier cadre est le mot) ; GL non (les photos de viande portent l'image, pas besoin de shader).

## Système
- **Palette** : ground `#16100d` (anthracite brun des murs et du tablier), ink `#f0e4d2` (os, 14,6:1), muted `#b7a690` (cuir, 7,6:1), line `rgb(240 228 210 / .2)`, accent `#ee7326` (boiseries orange de la salle), curtain `#5a1a12` (sang de bœuf), fiche `#f0e4d2` / `#1c120d`. Références : photos 11, 13, 22 (boiseries, cuivre), 03 (tablier noir). Défaut crème+serif+terracotta évité : le fond est sombre, l'os n'est qu'une encre.
- **Typo** : Big Shoulders Display 900 (marquage industriel, `big-shoulders-900`) pour l'affichage, Schibsted Grotesk variable 400 à 700 (`schibsted-grotesk-400`) pour le corps, l'UI et les prix (`tabular-nums`). Deux fichiers, deux préchargés. Échelle : `--t-mega` 26rem max, `--t-xl` 8,5rem, `--t-l` 4,2rem, `--t-m` 1,75rem, corps 16 à 18 px, UI 13 à 14 px. Display en capitales, interligne 0,82 à 0,95, `text-wrap: balance`. Prix « 28 € » en insécable, « 18 h » insécable, apostrophes courbes.
- **Grille** : 12 colonnes (4 au téléphone), gouttière fluide 16 à 40 px, lignes fortes : trait de registre 1,5 px plein ink et filets 1 px. Espacements : serré / normal / aéré (`--serre`, `--normal`, `--aere`). Rayon : 4 px, boucles en pilule asymétrique.
- **Mouvement (à faire en phase 2)** : easing `ease.out` pour les entrées, durées 0,25 s (hover), 0,6 à 0,9 s (reveals) ; verbe poinçonner = scale 1,15 vers 1 en 0,3 s, sans rebond. Hovers : CTA fond orange vers os ; nav soulignement qui se dessine ; lignes du registre/plats aperçu photo suivant le curseur (index list), vignettes au toucher ; liens texte soulignement orange. Repos : la boucle du hero pend à son trou et oscille de quelques degrés (deux sinus déphasés, poussée du pointeur ou de la vitesse de défilement au toucher) ; immobilité décidée ailleurs. Menu du téléphone ajouté en phase 2 (le prompt l'exige ; la phase 1 l'avait jugé inutile). Pas de curseur suiveur (curseur natif seul), pas d'aperçu au curseur sur la carte : les vignettes en ligne restent sur tous les écrans (décision de phase 2, rien ne dépend du survol).
- **Plan de composition (accueil)** :
```
[hero affiche]  meta | BOS TAURUS géant (1 ligne) | texte+CTA (col 1-5) · photo planche (col 7-12)
[registre]      titre (1-7) + chapeau (9-12) / 7 lignes : boucle | RACE pays | pièce | prix
[paire]         grande salle (1-8) + petite vache (9-12, décalée) / texte (2-7)
[énoncé]        plein cadre côte crue + « 4 à 6 » géant (1-8) + texte (9-12)
[mur]           4 photos de plats en mosaïque asymétrique
[appel+pied]    « Une table ce soir ? » / pied : BOS TAURUS orange + fiche adresse
```
Carte : rubriques à titre collant (1-4) + liste (5-12), vignette sur 6 plats. Mobile 390 : une colonne, mot en deux lignes à 33 vw, photo avant le texte, registre à 3 colonnes, strips non nécessaires.
- **Test de généricité** : un modèle générique donnerait « fond noir, serif doré, hero photo plein écran, menu en deux colonnes ». Changé : display condensé de marquage, registre de provenances avec boucles, fond orange/os de la salle, carte à titres collants.

## Sur-utilisation de la skill (phase 1, preuves)
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus. [x]
2. Aucun exemple travaillé (ni braise qui refroidit, ni pavage, ni cadre, ni solde, ni phrase unique, ni mise en place) : C a été noté « proche » et écarté. [x]
3. Concept Card au format exact, verbe « poinçonner ». [x]
4. Concept au pied (mot orange + fiche adresse : `Footer.astro`), à la carte (`carte.astro`, titres de rubrique et plats par origine), à la réservation (cartes d'action en fiches) et à la 404 (`404.astro` : boucle « 404 », « Aucune bête sous ce numéro »). [x]
5. Moment signature : poinçon de la boucle sur le registre (scale 1,15 vers 1 en 0,3 s, trou percé par `--trou`, trait de ligne tiré), fait en phase 2 (`src/motion/registre.ts`). [x]
6. Palette 6 rôles, références nommées (photos 03, 11, 13, 22). [x] `tokens.css:23-31`
7. Défauts évités : pas de crème+serif+terracotta, pas d'acide sur noir (orange chaud d'une salle réelle), pas de dégradé violet, pas de verre dépoli, pas d'eyebrow systématique (labels seulement sur 4 pages), numéros décoratifs absents (codes pays fonctionnels), polices hors liste réflexe. [x]
8. Test de généricité noté ci-dessus. [x]
9. Détails 7 vers 8 : sélection (`engine.css` ::selection fg/bg), focus orange (`engine.css :focus-visible`), favicon propre (`public/favicon.svg`), OG simple (photo + trait, composition typo à refaire en phase 3), pied en composition finale, 404 dans le concept. [x] sauf OG typographique.
10. Polices : `public/fonts/` 2 fichiers, `@font-face` `tokens.css:5-18`, préchargées `Base.astro`. [x]
11. Échelle fluide unique `tokens.css` `--t-*`, grands sauts (26rem vs 1rem). [x]
12. Display réglé : capitales, interligne 0,82 à 0,95, `padding-top` pour descendantes (`site.css .display`). [x]
13. Corps 16 à 18 px, UI 13 à 14 px, mesure `.prose` 62ch. [x]
14. Typographie française : insécables (« 18&nbsp;h », prix via `eur()`), « » et apostrophes courbes. [x]
15. Grille 12 col, lignes fortes (trait 1,5 px des rubriques), cadre quatre coins non retenu : justification, le registre ruled remplace le cadre. [x]
16. Chaque famille de section une seule fois par page (accueil : affiche, index, paire, énoncé, mur, appel). [x]
17. Hero en 3 s : nom, « restaurant de bœuf à Namur », CTA Réserver et Appeler ; mesures 1440×900, 1280×720, 1024×768, 390×844 : CTA dans le premier écran (bas à 815, 642, 698 et 836 px), pas de débordement horizontal d'élément. [x]
18. Mobile 390 recomposé : mot sur deux lignes à 33 vw, photo avant le texte, registre en 3 colonnes. [x]

## Sur-utilisation de la skill (phase 2, preuves)
19. Menu mobile : `Header.astro` (bouton « Menu » `aria-expanded`, `aria-controls`, panneau `role=dialog` plein écran), `src/motion/menu.ts` (piège Tab, Échap, focus rendu). Test Playwright 390 px : `aria-expanded` true, focus sur « Fermer », 8 Tab restent dans le menu, Échap : caché, focus sur « Menu », `aria-expanded` false. [x]
20. Engine verbatim (`src/engine/`), adaptateur `astro.ts`, `transition:persist` sur `#curtain` (`Base.astro`), `transition:animate="none"` sur `<html>`. `#gl` et `#cursor` sans objet (ni GL ni suiveur). [x]
21. Une horloge : `grep -rn "addEventListener('scroll'\|requestAnimationFrame" src/motion` vide ; repos par `gsap.ticker` (`registre.ts`, `idle.ts`). [x]
22. Code de page dans `onPage()` avec nettoyage (`registre.ts` rend `kills`, `menu.ts` retire ses écouteurs). [x]
23. Aucune CSS `transform` sur élément GSAP : `.pendant`, `.boucle`, `.reg__trait`, `.curtain__panel` n'ont que `transform-origin` ; `.head` n'a plus de `transform`. [x]
24. Module pilote `src/motion/registre.ts` (boucle : poinçon, pendant), `startIdle()` (`idle.ts`), pointeur et vitesse au toucher. Mesure : rotation `1,77°` puis `-0,98°` à 0,7 s d'écart. [x]
25. Loader : non (décision de la Concept Card), aucun composant ni `role="status"`. [x]
26. Transition : départ en disque sang de bœuf depuis le point de clic 0,8 s, arrivée par un trou percé au centre 0,85 s (`setup.ts`, masque `--trou` dans `site.css`) ; mesuré : rideau caché à l'arrivée sur /carte/. [x] (`d-90..92` en phase 3)
27. Intro : `data-intro` sur les métadonnées du hero et la boucle pendante (poinçon à 0,35 s) ; h1, accroche et photo peints au premier rendu (LCP). [x]
28. Épinglages : aucun (rien d'épinglé ni scrubbé). [x]
29. Repli statique : sans `.motion` rien n'est caché ; test réduit : `hidden` 0 sur / et /carte/, pendant sans rotation. [x] (`r-*` en phase 3)
30. Copies décoratives : aucune copie de titre ; boucles et mot du pied `aria-hidden`. [x]
31. Easing : `ease.out`/`ease.inOut`/`ease.soft` de l'engine seulement ; poinçon 0,3 s, reveals 1,2 à 1,3 s, stagger 60 ms (registre) et 80 ms (lignes). [x]
32. Traitements par rôle (3) : CTA, fond orange vers os + trou qui se poinçonne à gauche du libellé ; nav, soulignement qui se tire (4 px sur la page courante) ; liens texte, soulignés au repos, épaississement orange. [x]
33. Survols sous `@media (hover: hover)`, mêmes états sur `:focus-visible`, `:active` (écrasement 0,97) ; bloc « Phase 2 » de `site.css`. [x]
34. Liens texte `.lien` soulignés au repos. [x]
37. Curseur natif, aucun suiveur ; menu au toucher par clic. [x]
38. Pas de blur animé, pas de `box-shadow` au scroll ; `will-change` absent. [x]
39. Réduit : pas de Lenis (engine), pas de poinçon ni de repos (`registre.ts` sort en réduit), rideau en fondu court (engine). [x] (`report.json` en phase 3)
40. GL : sans objet, décision écrite (Concept Card). [x]
44. Lien d'évitement en premier (`Base.astro`), anneau orange, sombre sur les fiches claires (`.fiche :focus-visible`). [x]
47. Cibles : test 390 px, aucun lien ou bouton sous 24 px ; « Réserver » et « Menu » 44 px, CTA du hero 48 px. [x]
Mesures (Playwright, 1440 et 390) : 0 erreur console, `scrollWidth` = largeur à 320, 360, 390 et 1440 sur les 5 pages.
