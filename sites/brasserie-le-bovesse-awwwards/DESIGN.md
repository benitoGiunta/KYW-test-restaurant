# DESIGN.md : Brasserie Le Bovesse, variante awwwards « La buée »

## Brief
- Sujet : brasserie-restaurant à Namur (Jambes), Avenue Gouverneur Bovesse 4F. Grande terrasse et véranda couverte, 100 couverts, ouvert dès 9 h jusqu'à 23 h (minuit vendredi et samedi), carte de brasserie complète (12 rubriques, prix en HTML). Données : data/restaurants/brasserie-le-bovesse/.
- Publics : midi et soir (carte, réserver), touristes et passants de la place (terrasse, horaires), habitués du quartier administratif (ouvert dès 9 h).
- Métier du site : réserver (Zenchef, téléphone, e-mail), venir (adresse, plan), lire la carte.
- Ressources : 14 photos 1920 px (5 plats nets, 9 ambiances avec clients reconnaissables), logo 379 px (silhouette de garçon de café, fond noir). Aucune photo de façade nette, aucun chef, aucune histoire, aucun avis, aucune presse.
- Contraintes : statique, `base` /brasserie-le-bovesse/awwwards/, noindex, pied KYW, aucune donnée inventée.
- Hypothèses : voir en-tête de `src/data/site.ts`. Aucun contenu fictif publié (pas de `placeholder: true` nécessaire).

## Concepts (trois territoires)
| | A. La buée (lieu) | B. Au choix (système formel) | C. La plaque (nom et adresse) |
|---|---|---|---|
| Phrase | Le site est une vitre de véranda embuée entre dehors et dedans : on l'essuie pour voir. | Accompagnement au choix, normal ou maxi, 2 ou 4 personnes : chaque page se règle sur un choix. | Le restaurant porte le nom de son avenue : chaque section est un numéro de maison. |
| Règle de mise en page | Châssis : grilles de vitres séparées par des profilés de 3 px | Sélecteur de variantes en tête de page | Numéros de rue en marge |
| Verbe | s'éclaircir | choisir | s'aligner |
| Voix typo | Serif de enseigne lourde + grotesque ouverte | grotesque | capitales de plaque émaillée |
| Palette | verre embué, sapin, laiton du bar | vert sapin du site actuel | bleu et blanc de plaque |
| Signature | pointeur et défilement essuient la buée (masque radial, phase 2) | bascule normal/maxi | plaque qui se re-compose |
| Capture | la véranda à moitié essuyée sous le titre mega | liste de choix | plaque 4F |
| Ancre | véranda couverte et grande terrasse, façade vitrée (dossier, photos 04, 05, 09) | « accompagnement au choix compris » | nom = avenue Gouverneur Bovesse, 4F |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 4 / 2 | 3 / 3 / 4 / 3 | 3 / 4 / 5 / 2 |
Test de l'échange : A mis sur un restaurant sans véranda ni terrasse vitrée ne tient plus (la buée n'a pas de sens) ; B tient pour toute brasserie (style) ; C tient pour toute adresse (faible).
**Choix : A** (la plus forte et la plus ancrée ; elle résout aussi le droit à l'image : les clients des photos restent sous verre dépoli). Détails volés : C pour la 404 (plaque de rue « Avenue introuvable ») et le pied (plaque 4F) ; B pour la carte (variantes « normal / maxi » affichées côte à côte).

### Concept Card
- **Idée** : le Bovesse est une brasserie de vitres, dehors sous les parasols, dedans sous la véranda ; le site est la vitre qui les sépare, embuée, qu'on essuie pour voir.
- **Métaphore** : la véranda, ses châssis anthracite, la buée d'une salle chaude contre l'avenue.
- **Signature (et recette)** : essuyer la vitre : un masque radial (`mask-image` d'un voile `backdrop-filter`) suit le pointeur et se dégage au défilement, recette « pointer-follow mask » de motion.md (phase 2). Statique : une plage essuyée placée à la main sur chaque photo.
- **Émotion (3 premières secondes)** : on entre au chaud, la vue se dégage : brasserie vivante, accueillante, ouverte dès 9 h.
- **Verbe** : s'éclaircir (une vitre essuyée : rapide au geste, lente au retour).
- **Capture** : le titre « Le Bovesse » en Gloock mega à côté de la véranda en châssis, sous la buée, une plage claire sur l'arbre en fleurs.
- **Ancre** : véranda couverte, grande terrasse, 100 couverts, façade vitrée (dossier.md « Ambiance », photos 04, 05, 09).
- **Théâtre** : loader non (une brasserie qui ouvre à 9 h : on entre sans cérémonie, la transition de page suffit : un store sapin qui monte) ; GL non (la buée se fait en CSS : masque + `backdrop-filter`, un seul pilote GSAP).

## Système
- **Palette** : ground #e3e9e2 (verre embué), ink #0f241b (vert sapin nuit, profilés), muted #4b5d54, line #b5c2b9, accent #7f5207 (laiton bruni, texte et focus, 5,5:1), curtain #0c2219 (sapin profond), or clair #c9a24d (7,0:1 sur sapin seulement). Références : vert sapin du site actuel, laiton du bar visible photo du comptoir, anthracite des profilés de véranda (photos 05 et 09). Pas de crème, pas de terracotta.
- **Typo** : Gloock 400 (enseigne lourde, display, noms de rubriques, prix des menus) + Host Grotesk 300 à 800 (corps, UI), téléchargées par font.mjs, 2 fichiers, les deux préchargés. Échelle fluide `--t-mega` 3,6 à 10,5 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 17 px, `--t-s` 14 px, `--t-xs` 13 px. Display : -0,03 em (mega), -0,025 (xl), -0,015 (l), interligne 0,95, `text-wrap: balance`. Prix `tabular-nums`, espaces insécables (« 9 h », « 12,50 € »), « » et ’.
- **Grille** : 12 colonnes (une colonne au téléphone), lignes fortes : gouttière gauche et profilés des châssis (3 px). Humeurs d'espacement : serre, normal, aéré, entracte. Rayon : 0 partout (une vitre est un rectangle).
- **Mouvement (planifié, phase 2)** : easing `ease.out` pour les révélations, `ease.inOut` pour le store de transition (0,7 s aller, 0,8 s retour), buée : le rayon essuyé suit le pointeur (`quickTo`, 0,4 s), revient au repos en 1,2 s. Hovers : CTA = remplissage laiton qui monte (déjà en CSS), nav = soulignement qui se trace, photos = la buée se dégage, liens texte = épaisseur du soulignement. Repos : le voile de buée « respire » (rayon de la plage ±3 %, une horloge GSAP, éteint hors écran et en mouvement réduit).
- **Plan de composition** (accueil) :
```
[hero poster]  Le Bovesse (mega) + CTA | véranda en châssis sous buée
[données]      4 vitres : 100 couverts / 9 h / 12 rubriques / 4F
[paire]        Dehors (large) ........ Dedans (étroit, décalé)
[index, nuit]  La carte : lignes rubrique + fourchette de prix
[mur]          À table : 5 assiettes en châssis 2+3 (filmstrip aimanté au téléphone)
[statement]    suggestion du mois en lignes pointillées | Menu de Noël 55 €
[données]      Ouvert dès 9 h : barres horaires 9 h à 24 h
[pied, nuit]   plaque de rue 4F + « la vitre est essuyée » + contacts
```
Carte : index à gauche (sticky, bande défilante au téléphone), rubriques en lignes « nom ...... prix » (liste index à points de conduite). Mobile 390 : une colonne, type re-réglée, en-tête sur une ligne, mur en bande `scroll-snap`, faits en 2 x 2.
- **Test de généricité** : un modèle générique ferait un hero photo plein cadre, trois cartes égales et une palette crème et terracotta. Changé : hero typo + vitre, faits en châssis de 4 vitres inégales par le contenu, index de carte en liste, données horaires en barres, palette sapin et laiton.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires (lieu, système formel, nom et adresse), notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé : ni braise qui refroidit, ni pavage, ni mise en place, ni cadre, ni solde, ni phrase unique ; la buée est propre à la véranda du client.
3. [x] Concept Card au format exact, verbe « s'éclaircir » expliqué.
4. [x] Concept au pied (« la vitre est essuyée », Footer.astro), à la carte (profilés, lignes), à la réservation (formulaire et panneaux en châssis), à la 404 (« restée sous la buée », 404.astro).
5. [x] Moment signature : essuyer la vitre, recette pointer-follow mask ; posé statiquement en phase 1 (`.verre--buee::after`, site.css), animé en phase 2.
6. [x] Palette 6 rôles + or clair, références réelles nommées (site actuel, laiton du bar, profilés).
7. [x] Aucun des 8 defaults : pas de hero centré sur blob, pas de 3 cartes égales (faits 4 vitres, paire asymétrique), pas de violet, pas de crème/terracotta, pas d'acide sur noir, pas de verre dépoli « décoratif » (le dépoli EST le concept, justifié), pas d'eyebrow, pas de 01/02/03.
8. [x] Test de généricité : ci-dessus.
9. [~] Détails 7 vers 8 : sélection en laiton (site.css `::selection`), focus dans l'accent (`:focus-visible`), favicon de l'identité (public/favicon.svg : châssis et plage essuyée), OG composée (public/og.png, Gloock), pied en composition finale (plaque 4F), 404 dans le concept ; reste à prouver en phase 3.
10. [x] Polices : Gloock + Host Grotesk, 2 fichiers (public/fonts), préchargés dans Base.astro.
11. [x] Échelle fluide unique (tokens.css), grands sauts (mega 10,5 rem contre corps 1 rem).
12. [x] Display réglé (interlettrage par taille, interligne 0,95, balance).
13. [x] Corps 16 à 17 px, UI 13 à 14 px, AA calculé (13,2 / 5,7 / 5,5 / 13,5 / 7,0 / 8,1).
14. [x] Typographie française : insécables, œ, ’, « » (data/carte.ts et pages).
15. [x] Grille 12 colonnes, lignes fortes (gouttière, profilés), cadre quatre coins remplacé par châssis à profilés (justifié : concept de vitres).
16. [x] Une famille de section au plus une fois par page (poster, données x2 : faits et horaires sont deux familles de données différentes, paire, index, mur, statement, pied).
17. [x] Hero en 3 s : nom, « brasserie-restaurant à Namur », CTA Réserver et Appeler, vérifié aux 4 tailles (CTA à y 716/768 à 1440 x 900, 631/683 à 1280 x 720, 542/594 à 1024 x 768).
18. [x] Mobile 390 recomposé : hero empilé, faits 2 x 2, mur en bande `scroll-snap`, carte en bande de rubriques, aucun débordement sur 5 pages x 2 largeurs (mesure Playwright).

### Phase 2 (mouvement et interactions, 11/12/2026)
Preuves par fichier:ligne et par la mesure Playwright de l'agent (`.logs/aww2-check.log`, `.logs/aww2-menu.log`). Les champs de `report.json` (35, 36, 39, 41, 44, 45, 47) restent à prouver en phase 3.
19. [x] Menu mobile accessible sous 52 rem : bouton « Menu » `aria-expanded` (Header.astro, motion/menu.ts:17 et 26), `<dialog>` modal plein écran (site.css § Menu plein écran), focus piégé (menu.ts:33, mesuré : 8 tabulations restent dans le dialog à 320 et 390), Échap ferme et le focus revient sur « Menu » (mesuré), lien du menu : dialog fermé avant la transition (menu.ts `surLien`). Il corrige aussi le débordement de l'en-tête à 320 px (droite 359 contre 320 avant, 308 après).
20. [x] Engine verbatim (src/engine/, copié en phase 1), `astro.ts` ; `transition:persist` sur `#curtain` (Base.astro:72), `transition:animate="none"` sur `<html>` (Base.astro:35). Ni `#gl` ni `#cursor` : pas de GL, pas de curseur suiveur (décision : le curseur natif et la plage essuyée suffisent).
21. [x] Une horloge : `gsap.ticker` (buee.ts:58, idle.ts) ; grep `addEventListener('scroll')` et `requestAnimationFrame` dans src/motion, components, pages : aucun résultat.
22. [x] Code de page dans `onPage()` avec nettoyage : buee.ts:67 (IO déconnecté, ScrollTriggers tués, horloge retirée), page.ts (barres horaires, index de carte), menu.ts (écouteurs retirés, dialog fermé).
23. [x] Aucune CSS `transform` sur un élément GSAP : le pilote n'écrit que des variables (`--wx --wy --wr --ouv`) ; barres horaires `scaleX` par GSAP sans transform CSS (site.css `.jour__bar i`) ; panneau du rideau animé par `clipPath` et `--h`.
24. [x] Module pilote `src/motion/buee.ts` : une variable (l'essuyage) distribuée à chaque `[data-verre]` ; pointeur (la plage suit, rapide à l'aller 0,84, lente au retour 0,955 par frame), défilement (la vitre s'éclaircit en montant, plus vite si l'on défile vite), `startIdle()` (idle.ts) ; appelé une fois depuis setup.ts. Mesure : `--wx` 58,50 → 61,78 → 61,77 %, `--wy` 32,01 → 31,69 → 30,57 % sans geste (repos), survol : 20,03 % / 69,98 % (la plage suit le pointeur).
25. [x] Loader décidé : aucun (Concept Card, Théâtre). Pas de composant, pas de `role="status"`.
26. [x] Transition du concept : la buée monte (store sapin, `clipPath`, 0,7 s), puis la page suivante est essuyée depuis le point de clic (masque radial `--h` 0 → 115 %, 0,85 s), clavier : depuis le centre (setup.ts). Capture : `bov-aww2-d-transition.png` (scratchpad), plage ouverte sur « La maison ».
27. [x] Intro : h1 `data-split="lines" data-intro` sur chaque page ; vitre du hero `data-intro-verre` (index.astro:21) : la plage essuyée s'ouvre de 15 % à 100 % avec l'intro (buee.ts, 1,5 s, `ease.out`) ; la photo est peinte dès le premier rendu (plus de `data-reveal` sur le média du hero, leçon LCP).
28. [x] Épinglages : sans objet (aucun pin ni scrub ; la nav de la carte est `position: sticky` CSS).
29. [x] Repli statique dessiné : sans `.motion`, la plage essuyée placée à la main (`--wx --wy --wr` par photo) reste, `--ouv` vaut 1 ; barres horaires pleines ; mesure réduit : 0 élément caché sur 5 pages, `--ouv` jamais écrit.
30. [x] Copies décoratives : aucune ; `plein__marque` du menu en `aria-hidden` (le nom reste dans la page).
31. [x] Une famille d'easing : `ease.out` (révélations, vitre, barres), `ease.inOut` (rideau, menu) ; CSS des survols `cubic-bezier(0.22, 1, 0.36, 1)` (équivalent soft) ; stagger 60 ms (faits, barres), 50 ms (menu).
32. [x] Trois traitements, dans le verbe : (a) « tracé » (nav, marque, téléphone du pied, grand numéro de la réservation, index de la carte, rubriques de la carte : site.css:34), (b) remplissage laiton qui monte (CTA, site.css:44), (c) épaisseur du soulignement (liens texte, `.lien`). Photos de clients : la buée se dégage sous le pointeur (pilote). Les photos de plats ne sont pas des liens : pas de survol.
33. [x] Survols sous `@media (hover: hover)` (site.css:269 et 298), même état sur `:focus-visible` hors media, `:active` présent (CTA, tracé, menu) ; CSS seulement, donc visible en mouvement réduit.
34. [x] Liens texte soulignés au repos (`.lien`, site.css:22) ; pied KYW : soulignement au survol et au focus (site.css:266).
37. [x] Curseur natif jamais masqué ; au toucher, la plage suit la vitesse de défilement (idle.ts), rien ne dépend du survol ; aucune copy « survolez ».
38. [x] Pas de blur animé : `backdrop-filter` fixe, seul le masque bouge ; pas de `box-shadow` ; aucun `will-change`.
40. [x] GL : sans objet, décision écrite (Concept Card) ; aucune ligne `// GL`.
46. [x] Texte réel partout (SplitText sur du vrai texte), rien dans un canvas.
47. [~] Cibles mesurées à 320 et 390 : aucun lien ni bouton sous 24 px ; « Menu », « Fermer », « Réserver » de l'en-tête 44 px ; à confirmer par `report.json` en phase 3.

### Phase 3 (QA, 11/12/2026)
35. [x] `idleMotion` true sur l'accueil (`.shots/home/report.json`, desktop.idleMotion) ; false sur carte, a-propos, reservation : ces pages n'ont pas de photo sous buée, immobilité au repos assumée (le contenu est de la lecture et du texte).
36. [x] `settledMs` 2498 (non null), scrollFps 58 desktop (rendu logiciel) / 60 mobile bridé.
39, 44, 45. [x] 0 erreur console, 0 requête échouée, 0 débordement, reduced.hiddenText 0 et moving false, 0 violation axe sérieuse sur accueil, carte, a-propos, reservation, 404 réelle.
47. [x] smallTargets vide sur les 5 pages après correction (liens du pied et des infos : min-height 24 px).
49. [x] LCP mobile accueil 1304 ms (img), carte 952, a-propos 980, réservation 980 ; CLS ≤ 0,004. 51. [x] JS 61 Ko gz, page 763 Ko, images ≤ 500 Ko, polices woff2.
56. [x] 0 placeholder publié ; 58. [x] `grep -L 'name="robots"'` vide. 59. [x] KywFooter vu en capture mobile. 60. [x] 0 requête échouée sous la base.
61 à 63. [ ] Pas d'outil Agent : pas de critique neuf, aucun score jury produit (voir RAPPORT.md). Accessoire retiré : aucun nommé, aucun effet décoratif ajouté en phase 3.
Audit final : 0 FAIL, 1 WARN (« no sitemap » de la racine de QA, justifié : sitemap-index.xml présent dans dist).
