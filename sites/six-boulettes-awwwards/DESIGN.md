# DESIGN : 6Boulettes, variante awwwards

## Brief
Sujet : comptoir à emporter de mini-boulettes, Avenue Albert 1er 71, Namur (fast-food artisanal, plat complet de plus de 600 g dès 12,60 €). Publics : employés et étudiants du midi (11 h 45 à 14 h), soir (17 h 45 à 20 h), groupes dès 5 personnes, habitués. Métier du site : composer, commander (tel, SMS, WhatsApp), venir. Ressources : 40 photos du site client (rendu lisse, probablement retouché ou généré), portrait des frères Marteleur, carte complète, horaires. Contraintes : statique, `base` `/six-boulettes/awwwards/`, pas de réservation en ligne (commande par téléphone). Hypothèses : voir `src/data/site.ts` ; aucun placeholder fictif dans cette phase.

## Trois concepts
| | Idée | Verbe | Palette | Ancre | Orig. | Adéq. | Faisab. | Portab. |
|---|---|---|---|---|---|---|---|---|
| A. Le ticket | Le site est un bon de composition : quatre lignes (boulette, légume, féculent, sauce) puis un total | composer | fonte noire, papier de ticket, tomate | 4 étapes, plus de 600 g, dès 12,60 € | 4 | 5 | 5 | 2 |
| B. Midi 11 h 45 | Page rythmée par les deux services du comptoir, état ouvert ou fermé en vedette | servir | acier, néon vert de pharmacie | horaires 11 h 45 à 14 h / 17 h 45 à 20 h | 3 | 3 | 4 | 3 |
| C. Six faces | Un dé : six recettes de boulettes comme six faces | lancer | os, laque rouge | 6 recettes, nom « 6 » | 4 | 3 | 2 (GL) | 2 |

Test de l'échange : « on compose son plat en quatre étapes, une boulette, un légume, un féculent, une sauce » ne tient avec aucun autre restaurant. Choix : A (adéquation et faisabilité maximales, la séquence est réelle donc les numéros d'étape ne sont pas décoratifs). B fournit le détail des horaires en bande de hero et de pied ; C fournit l'humour de la 404 (le bol vide).

## Concept Card
- Idée : le site se lit comme le bon de commande du comptoir, quatre lignes à remplir puis un total.
- Métaphore : le comptoir qui compose un bol sous vos yeux.
- Signature (et recette) : le bol qui se remplit, étape par étape, prix cumulé en chiffres tabulaires (phase 2 : section épinglée `pin: true` + scrub, recette motion.md « pinned sequence » ; statique en phase 1 : quatre colonnes d'étapes).
- Émotion (3 premières secondes) : faim et clarté, « 6Boulettes » en grand, le bol, deux boutons.
- Verbe : composer.
- Capture : « 1 boulette, 1 légume, 1 féculent, 1 sauce = 12,60 € et plus » (pied de page et hero).
- Ancre : plat complet de plus de 600 g, quatre choix, six recettes, dès 12,60 € (dossier.md, site client).
- Théâtre : loader non (le service est rapide et le site doit l'être, LCP = texte du h1 et photo) ; GL non (photos lisses sans profondeur à déformer, budget perf, la signature tient en DOM).

## Système
- Palette (rôles) : ground `#1a1714` (fonte noire de poêle), ink `#f3ecdf` (papier de ticket thermique), muted `#b3a898`, line `rgb(243 236 223 / .2)`, accent/curtain `#f0522f` (tomate, 4,9:1 sur ground), paper `#e7dac1` + encre ground (sac kraft, sections inversées). Références : ticket de caisse, fonte, sac kraft ; le site actuel (#1b1b1d + or) est gardé en fond sombre, l'or est remplacé par la tomate des photos. Défaut n°1 (crème + serif + terracotta) évité : fond sombre, grotesque, tomate vive.
- Typo : Cabinet Grotesk 500/800 (Fontshare) en display et corps, DM Mono 400 pour étiquettes, horaires et prix (`tabular-nums`). Échelle `--t-mega` (16,4 vw, 3,5 à 17 rem) à `--t-xs` ; display interlettrage -0,05 em (mega), -0,04 (xl), -0,025 (l), interligne 0,82 à 1. Corps 17 à 19 px, interligne 1,5. Insécables « 12,60 € », « 11 h 45 ».
- Grille : 12 colonnes (4 au téléphone), lignes fortes à la colonne 1, 6 et 9 ; humeurs d'espace : serré (index), large (statement), énorme (hero). Rayon 0.
- Mouvement (planifié, phase 2) : easing `ease.out`, hover CTA = remplissage qui monte (fait en CSS), nav = soulignement qui s'étire, plats et images = zoom 1,04, liens texte = couleur. Repos : le total du pied « compte » lentement un prix d'exemple n'est pas retenu ; décision à confirmer phase 2 : le bol de la signature tourne de 4° en boucle lente.
- Plan : accueil = poster (h1 pleine largeur + bol) ; filmstrip des quatre étapes ; index des sept bols ; statement kraft ; appel final ; pied ticket. Carte = ticket (colonne étape sticky + lignes à points de conduite), mur décalé des bols. Histoire = paire asymétrique, faits kraft, médias. Commander = données + aside. 404 = ticket à zéro.
- Test de généricité : « un modèle générique atterrirait-il ici ? » Oui sur un hero centré : remplacé par un h1 pleine largeur et une image décalée. Oui sur trois cartes égales : remplacé par quatre étapes de natures différentes (photo + liste). Corrigé.

## Sur-utilisation de la skill
1. [x] Trois concepts notés, ancre, test de l'échange (tableau ci-dessus).
2. [x] Aucun exemple travaillé de concepts.md (pas de braise, pavage, gril, cadre, solde, phrase unique).
3. [x] Concept Card au format, verbe « composer ».
4. [x] Concept au pied (`SiteFooter.astro`, ticket), carte (`carte.astro`, étapes 1 à 4), réservation (`reservation.astro`, titre « Commander »), 404 (`404.astro`, ticket à 0,00 €).
5. [x] Moment signature : le bol qui se remplit (recette ci-dessus) ; statique en phase 1.
6. [x] Palette de 6 rôles, références nommées (`src/styles/tokens.css:5-14`).
7. [x] Aucun des défauts : pas de hero centré, pas de crème terracotta, pas d'acide sur noir, pas de dégradé violet ni de verre, pas d'eyebrow systématique (labels informatifs seulement), numéros d'étape = vraie séquence, pas d'Inter/Fraunces.
8. [x] Test de généricité noté.
9. [x] Détails 7 vers 8 : sélection tomate (`site.css:2`), focus tomate (`site.css:3`), favicon « 6 » (`public/favicon.svg`), pied en composition finale ; OG composée `public/og.png` (phase 2), 404 dans le concept.
10. [x] Polices : 3 fichiers woff2 dans `public/fonts`, 2 préchargées (Base.astro).
11. [x] Échelle fluide unique `--t-*`, grands sauts (mega 16,4 vw contre body 17 px).
12. [x] Display réglé : interlettrage par taille, interligne 0,82 à 1, `text-wrap: balance`, `padding-bottom` anti-coupe des descendantes.
13. [x] Corps 17 à 19 px, UI 12 à 14 px en `--c-muted` 7,6:1.
14. [x] Typographie française : insécables via `fmt()` et `hh()`, apostrophes courbes, guillemets « ».
15. [x] Grille 12 colonnes, lignes fortes ; cadre quatre coins non utilisé (justifié : le ticket et ses filets horizontaux tiennent lieu de cadre).
16. [x] Chaque famille de section au plus une fois par page.
17. [x] Hero en 3 s : nom, cuisine (« mini-boulettes artisanales »), action (Appeler) visibles à 1440×900 ; mesure : h1 33,119 1375×208, CTA 33,716 (sous 900 : bas 791), média 971,355 437×437.
18. [x] Mobile 390 : h1 16,130 358×56, CTA 16,268 358×64, média 16,424 358×358 ; `scrollWidth` des pages = 390 sauf accueil (le défilement horizontal du filmstrip est interne au conteneur `scroll-snap`) ; étapes en `overflow-x` + `scroll-snap`.

### Phase 2 (construction-2) : mouvement et interactions
Décisions : verbe « composer » porté par une seule variable `ticket.fill` (0 à 1). Perforation du ticket sous le hero avancée par le défilement, immobile au repos (imprimante ; boucle retirée le 23/12), pas de rotation du bol (une rotation de photo dépasse le seuil `settled`). Pas de loader, pas de GL, pas de curseur suiveur (décisions de phase 1 maintenues). Le total roule seulement pendant la dernière étape et s'arrête sur le vrai prix plancher (12,60 €) : aucun prix intermédiaire par ingrédient n'est affiché comme vrai.
Mesures (Playwright, build du 01/12) : 1440×900 section épinglée 900 px (barre du ticket à 852), 1280×720 720 px (barre à 649), `scrollWidth` = largeur sur les 5 pages aux 3 tailles, 0 erreur console, repos détecté (captures différentes à 1,5 s) aux 3 tailles, réduit : 0 élément caché.
19. [x] Menu mobile ≤ 40 rem : `SiteHeader.astro` (bouton `aria-expanded`, `role="dialog"` plein écran), `src/motion/menu.ts` (Tab bouclé, Échap, focus rendu) ; mesure : ouvert `aria-expanded=true`, focus sur « Fermer », 9 Tab restent dedans, Échap ferme et rend le focus au bouton.
20. [x] Engine verbatim + `engine/astro.ts` ; `transition:animate="none"` (`Base.astro:38`), `transition:persist` sur `#curtain` (`Base.astro:70`) ; `#gl` et `#cursor` sans objet (ni GL ni suiveur).
21. [x] Une horloge : grep `addEventListener('scroll'|requestAnimationFrame` dans `src/motion`, `src/pages`, `src/components` = 0 ; tout par `gsap.ticker` (`ticket.ts`).
22. [x] Code de page dans `onPage()` avec nettoyage (`ticket.ts:40`, `menu.ts:5`, retours de cleanup, `mm.revert()`).
23. [x] Aucune CSS `transform` sur élément GSAP (`.hero__bowl`, image du hero, `.step`, `.step__pic`, `.volet`, `.curtain__panel`, `.hero__six`, `.hero__tag` : clip-path, opacité, ou transform posé par GSAP seul ; barre du ticket par `scale: var(--fill) 1`).
24. [x] Module pilote `src/motion/ticket.ts` : `ticket.fill` distribué (photos, lignes, barre, total), `startIdle()` (pointeur au bureau, vitesse de défilement au toucher), pointeur qui oriente le bol du hero.
25. [x] Loader décidé : aucun (Concept Card), pas de `#loader` dans le HTML.
26. [x] Transition du concept : un ticket tomate à bord dentelé monte (0,7 s) en imprimant ses quatre lignes, puis se détache vers le haut (0,8 s) (`setup.ts`, `site.css` § Transition).
27. [x] Intro de hero (timeline `intro`) : le cadre du bol se remplit depuis le bas, le bol tourne et se pose, le « 6 » tombe ; h1, accroche et CTA peints dès le premier rendu (LCP intact).
28. [x] Épinglage conforme : `start: 'top top'`, `pin: true`, `invalidateOnRefresh: true`, scrub 0,6, seulement ≥ 60 rem (`ticket.ts:86-100`).
29. [x] Repli statique dessiné : sans `.motion`, bol visible, quatre lignes du ticket cochées, total 12,60 € (`site.css` fin de fichier) ; au téléphone, bande `scroll-snap` et photos qui se remplissent une fois.
30. [x] Copies décoratives : seul le ticket du rideau (dans `#curtain` `aria-hidden`) ; aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.out/inOut/soft/spring` de l'engine, CSS en `cubic-bezier(.22,1,.36,1)`), stagger 50 à 80 ms.
32. [x] Trois traitements dans le verbe : CTA = fond qui se remplit ; nav et liens texte = trait qui s'étire ou s'épaissit ; plats et images = photo qui se rapproche + ligne qui glisse (`site.css` § Rôle 1 à 3).
33. [x] Tous les `:hover` sous `@media (hover: hover)` (grep `:hover` hors bloc = 0), même état sur `:focus-visible`, `:active` sur `.btn`.
34. [x] Liens texte `.tl` soulignés au repos.
35. [ ] À prouver en phase 3 (`hover.noHoverChange`).
36. [~] Repos codé (perforation à 28 px/s, `--perf`) ; `idleMotion`/`idleAt` à lire en phase 3.
37. [x] Curseur natif, rien ne dépend du hover au toucher (menu au clic, aperçus absents).
38. [x] Pas de blur animé, pas de `box-shadow` au scroll, pas de `will-change` permanent.
39. [~] Réduit : pas de `.motion`, Lenis et scrub non montés, transition en fondu court ; mesure maison 0 élément caché ; `reduced.*` à lire en phase 3.
40. [x] GL sans objet (décision écrite dans la Concept Card).
41. [x] Sans objet (pas de GL).
44. [~] Skip link « Aller au contenu » en premier ; anneau tomate partout, ink sur le kraft et dans le menu ; à mesurer en phase 3.
45. [ ] Contraste à mesurer en phase 3 (lignes non atteintes du ticket à 0,45 d'opacité pendant le scrub seulement).
46. [x] Texte réel partout (SplitText sur de vrais h2).
47. [x] Cibles : `.btn` et `.menu-btn` 44 px, liens du menu 44 px.
Finitions : `public/og.png` composé (1200×630, nom, accroche, photo du client, quatre étapes), `favicon-32.png` et `apple-touch-icon.png` (issus du favicon « 6 »), sélection et focus tomate.
