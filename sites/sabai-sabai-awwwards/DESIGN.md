# DESIGN.md : Thaï Café Forest, variante awwwards « Sabai sabai »

## Brief
- **Sujet** : Thaï Café Forest (Thai Café Forest SRL), rue Marguerite Bervoets 59, 1190 Forest, groupe Sabai Sabai SA. Cuisine thaïlandaise, ouvert 12 h à 22 h 30 tous les jours, sur place, à emporter, en livraison, FR/NL/EN. Carte de 100 plats (15 rubriques), lunch 20 € jusqu'à 15 h 30, dim sum du chef Wong, trois plats signés Yves Mattagne.
- **Publics** : midi (lunch à 20 €), soir (tablées, currys à partager), habitués de la chaîne, voisins de Forest et de Bruxelles qui commandent à emporter.
- **Métier du site** : réserver (en ligne chez l'enseigne, téléphone, e-mail), lire la carte, venir.
- **Ressources** : 18 photos de studio de l'enseigne sur fond ardoise noire (plats et deux cocktails), aucune photo de salle ni de façade, aucun avis, pas de GPS. Site statique, `base` injectée.
- **Hypothèses** : voir `src/data/site.ts` (tête) et RAPPORT.md.

## Trois concepts (territoires différents)
| | A. Sabai sabai : deux temps | B. Le comptoir de la rue | C. Le coup de wok |
|---|---|---|---|
| Territoire | langue et nom | culture de la rue (soupes de la rue, Street Box) | métier (feu, minute) et rythme horaire |
| Phrase | Le nom se dit deux fois : un temps plein, un temps doux. | La carte est une enseigne de marché de nuit. | Une cuisine qui ne s'arrête pas de 12 h à 22 h 30. |
| Règle de mise en page | tout titre se pose en paire : poids 800 puis 200, le second décalé | rubriques en panneaux lumineux | sections cadencées par l'heure |
| Verbe | poser | afficher | sauter |
| Palette | ardoise, riz, curry | néon, tôle | braise, acier |
| Ancre | le nom « sabai sabai » du groupe | « Soupes de la Rue », « Box Bangkok Street Food » | 12:00 à 22:30, tous les jours |
| Signature | la paire de mots (loud puis soft) qui se pose | enseigne qui s'allume | wok qui tourne |
| Originalité / adéquation / faisabilité / portabilité (bas = mieux) | 4 / 5 / 5 / 1 | 3 / 3 / 4 / 4 | 3 / 3 / 3 / 3 |
- **Test de l'échange** : A ne tient avec aucun autre restaurant (c'est le nom). B tient avec n'importe quelle enseigne asiatique de marché ; C avec tout restaurant ouvert en continu (et chez-guillaume porte déjà le time-code). **Choix : A.** B fournit un détail : la rubrique « Soupes de la Rue » garde son titre tel quel. C fournit la mention d'ouverture continue au pied.
- Interdits de concepts.md : aucun exemple travaillé repris.

## Concept Card
- **Idée** : « sabai sabai » se dit de ce qui est tranquille, à l'aise ; la répétition est le geste du nom. Tout le site se pose en deux temps : un temps plein, un temps doux.
- **Métaphore** : on pose l'assiette, puis on laisse la table respirer.
- **Signature (et recette)** : la paire de mots. Premier mot en 800 encre, second en 200 vapeur, décalé de 0,85 em. Phase 2 : le second mot arrive après le premier (`motion.md` « split reveal », `ease.out`, 0,9 s, décalage 0,25 s) ; au repos le second mot dérive de 0,5 em à 0,6 em, très lentement (une seule horloge GSAP).
- **Émotion (3 premières secondes)** : calme, appétit : ardoise noire, un nom énorme, une assiette de Pad Thai, deux actions.
- **Verbe** : poser (déposer sans bruit, sans rebond).
- **Capture** : le hero « sabai / sabai » avec le Pad Thai, ou le pied qui reprend la paire.
- **Ancre** : le nom du groupe, Sabai Sabai SA (sabaisabai.be), et la signature de la carte, « le Pad Thai préféré des Belges ».
- **Théâtre** : loader non (un restaurant qu'on consulte au téléphone, LCP texte) ; GL non (photos de studio sur ardoise, le noir de la page et des photos suffit ; le concept est typographique).

## Système
- **Palette** (rôles, contrastes mesurés par calcul WCAG) : `ground #0d0e10` (ardoise noire du fond des photos de l'enseigne), `ink #efeae0` (riz jasmin, 15,9:1), `muted #a9a69d` (vapeur, 7,9:1), `line #2b2d31` (joint d'ardoise), `accent #f0762a` (curry Panang, 7,0:1 sur ground, texte noir dessus 7,0:1), `curtain #f0762a`. Pas de crème #F4F1EA, pas d'acide sur noir (l'orange vient du curry photographié), pas de dégradé.
- **Typo** : une famille variable, Bricolage Grotesque (Google Fonts, `bricolage-200_800-normal.woff2`, un fichier, un préchargement). Rôles par graisse : 800 display tassé (`letter-spacing` -0,045em, interligne 0,92), 200 pour le temps doux, 400 corps, 600 à 700 UI. Échelle fluide `--t-mega` (4 à 15 rem) `--t-xl` `--t-l` `--t-m` `--t-body` `--t-s` `--t-xs` ; corps 16 à 18 px, interligne 1,55 ; prix en `tabular-nums` avec insécable « 19,80 € » ; « 12 h 30 », guillemets français, vraies apostrophes.
- **Grille** : 12 colonnes (4 au téléphone), gouttière fluide, lignes fortes à la colonne 1 (gouttière) et à la frontière 7/8 (hero, paire, mur). Rayon : 0 partout, une règle (l'ardoise est coupée net). Espacements : `--serre`, `--normal`, `--aere`, `--entracte`, quatre humeurs.
- **Mouvement (réalisé, phase 2)** : easing `ease.out` (expo.out) pour « poser », `ease.inOut` pour le rideau, `ease.soft` pour l'aperçu ; CSS des survols en `cubic-bezier(0.16, 1, 0.3, 1)` (même courbe expo). Durées : pose de la paire 1,1 s (décalage 0,25 s), rideau 0,6 s par bande (deux bandes à 0,14 s d'écart), hovers 0,35 à 0,45 s, reveals de l'engine. Hovers, trois traitements : (1) CTA, le fond se pose depuis le bas (`scale` d'un `::before`) ; (2) le filet orange qui se trace (nav, numéros de téléphone ; liens de texte soulignés au repos dont le soulignement descend et passe à l'orange) ; (3) la marque, le temps doux qui s'écarte de 0,35 em ; carte : aperçu agrandi de l'assiette au pointeur (pointeur fin). Utilitaires : couleur et soulignement. **Repos** : le temps doux de chaque paire visible respire (écart de 0 à -0,14 em, horloge lente + pointeur, vitesse de défilement au toucher), en pause hors écran ; mesuré 6,8 px puis 17,6 px de translation à 1,5 s d'écart sur le hero 1440.
- **Signature** : à l'arrivée de chaque page, le temps doux sort de derrière le temps plein et se pose à 0,85 em (hero, en-têtes, 404) ; le pied refait le geste au défilement (scrub) ; la transition de page pose le rideau orange en deux bandes portant « sabai » en 800 puis « sabai » en 200.
- **Plan de composition** (accueil) : poster (paire de mots + Pad Thai) / statement (aplat orange « Lunch à 20 € ») / paire asymétrique (dim sum 7 colonnes + texte 4) / index (quatre currys, vignette, nom, prix) / mur (six assiettes, tailles inégales) / pied (paire finale + coordonnées). Carte : sommaire collant (colonnes 1 à 3) + rubriques en listes, vignettes à gauche des plats illustrés (patron « index »). Histoire : paire texte/photos puis valeurs. Réservation : numéro géant + infos. 404 : la paire « sabai, / sabai. ».
- **Mobile 390** : titre `--t-mega` re-réglé (4 rem mini), lignes en 4 colonnes, sommaire de la carte en bande `overflow-x` + `scroll-snap`, vignettes d'index masquées, menu `<dialog>`.
- **Test de généricité** : un modèle générique atterrirait avec un hero centré sur photo : remplacé par la paire décalée. Un trio de cartes : remplacé par l'index de quatre lignes. Un carrousel d'avis : aucun (aucun avis prouvé).

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts de trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (braise, pavage, glisse sur le gril, cadre, solde, phrase unique) : relu, aucun repris.
3. [x] Concept Card au format exact, verbe « poser » : § Concept Card.
4. [x] Concept au pied, carte, réservation, 404 : `Footer.astro:11` (paire), `carte.astro:14` (« La carte doucement »), `reservation.astro:14`, `404.astro:9`.
5. [x] Moment signature et recette : § Concept Card (réalisé en phase 2).
6. [x] Palette 4 à 6 rôles avec références réelles (ardoise des photos, riz jasmin, curry Panang) : `tokens.css:8-14`.
7. [x] Aucun des 8 « defaults to avoid » : pas de hero centré, pas de trois cartes égales, pas de crème, pas de Inter/Fraunces/Playfair, pas d'eyebrow sur chaque titre, pas de 01/02/03 décoratifs, pas de verre dépoli, pas de dégradé violet.
8. [x] Test de généricité : § Système.
9. [~] « Details that separate 7 from 8 » : sélection (`engine.css:30`), focus orange (`engine.css:33`), favicon de l'identité (deux barres, `public/favicon.svg`), OG composée (`public/og.png`), pied en composition finale (`Footer.astro`), 404 dans le concept (`404.astro`). Preuve visuelle en phase 3.
10. [x] Polices : un fichier, Bricolage, `public/fonts/`, préchargé `Base.astro:50`.
11. [x] Échelle fluide unique, grands sauts : `tokens.css:21-27`.
12. [x] Display réglé : `.display` (`site.css:9`), `.hero__titre` plafonné en `svh`.
13. [x] Corps 16 à 18 px, UI 13 à 15 px, mesure bornée en `em` : `site.css`.
14. [x] Typographie française : insécables dans `prix()` (`site.ts:42`), « » et apostrophes courbes.
15. [x] Grille 12 colonnes, lignes fortes, cadre : `.g`, `.cadre` (filet 1 px autour de chaque photo, cadre quatre coins non retenu : les photos de studio portent déjà un cadre noir).
16. [x] Une famille de section au plus une fois par page : accueil, six familles distinctes.
17. [x] Hero en 3 s : nom, cuisine, deux actions visibles à 1440x900 (CTA bas à 741 px), 1280x720 (655), 1024x768 (605), 390x844 (491).
18. [x] Mobile 390 recomposé : mesuré, `scrollWidth` = fenêtre à 320, 360, 390 sur les cinq pages.

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile accessible : `<dialog>` plein écran, `aria-expanded` (`menu.ts:13,19`), Tab bouclé (`menu.ts:21`), Échap natif, focus rendu au bouton (`menu.ts:19`). Mesure Playwright 390 : ouvert `true`, 0 sortie sur 12 Tab, après Échap `false` et focus sur « Menu ».
20. [x] Engine inchangé depuis la phase 1, `astro.ts` ; `transition:persist` sur `#curtain` (`Base.astro:71`), `transition:animate="none"` sur `<html>` (`Base.astro:35`) ; ni `#gl` ni `#cursor` (sans objet, aucun GL ni suiveur).
21. [x] Une horloge : `gsap.ticker` seul (`deuxtemps.ts:22,47`) ; grep `addEventListener('scroll'` et `requestAnimationFrame` dans `src/motion`, `src/pages`, `src/components` : aucun.
22. [x] Code de page dans `onPage()` avec nettoyage : `deuxtemps.ts` (triggers tués), `apercu.ts` (écouteurs retirés, aperçu supprimé), `menu.ts`.
23. [x] Aucune CSS `transform` sur élément GSAP : la paire passe par `translate` + `--ecart` enregistré (`site.css:232`), le rideau par `yPercent` seul, `.cta:active` en `translate`.
24. [x] Module pilote `src/motion/deuxtemps.ts` : variable `--ecart`, `startIdle()` (`deuxtemps.ts:15`), pointeur (et vitesse au toucher), pause hors écran (`onToggle`, `deuxtemps.ts:64`).
25. [x] Loader décidé : aucun (Concept Card, LCP texte) ; pas de composant ni de `role="status"`.
26. [x] Transition du concept : `motion/transition.ts`, 0,74 s à l'aller, 0,72 s au retour.
27. [x] Intro `data-paire="intro"` + `data-intro` sur le corps et la photo du hero ; le temps plein est là dès le premier frame (meilleur frame : le nom sur l'ardoise).
28. [x] Épinglages : aucun (le scrub du pied n'épingle pas) ; `invalidateOnRefresh` posé.
29. [x] Repli statique : sans `.motion`, `--ecart` vaut 0 et tout est visible (mesure réduit : 0 élément caché, temps doux `1/0px`).
30. [x] Copies décoratives `aria-hidden` : pied (`Footer.astro`), rideau ; titres non dupliqués.
31. [x] Une famille d'easing (expo), durées du tableau Timing, stagger 60 ms sur l'index des currys.
32. [x] Trois traitements dans le verbe (§ Système, Mouvement).
33. [x] Hovers sous `@media (hover: hover)`, mêmes états sur `:focus-visible`, états visibles en réduit (`site.css:255`).
34. [x] Liens de texte soulignés au repos (`.lien`).
35. [ ] À prouver en phase 3 (`report.hover`).
36. [~] `idleMotion` attendu `true` : translation mesurée en phase 2 ; preuve `report.json` en phase 3.
37. [x] Curseur natif visible (aucun suiveur) ; l'aperçu de carte n'existe qu'au pointeur fin, rien ne dépend du survol au toucher.
38. [x] Pas de blur animé, pas de `box-shadow`, pas de `will-change`.
39. [x] Réduit : ni Lenis (`lenis=false`), ni scrub, ni pose (`startDeuxTemps` sort), transitions en fondu court de l'engine.
40. [x] GL sans objet (décision écrite, Concept Card).
41. Sans objet.
44. [x] Skip link en premier (`Base.astro`), anneau orange (`engine.css:33`).
45. [ ] Phase 3 (fin de page, chaque état).
46. [x] Texte réel partout, aucun canvas.
47. [x] « Réserver » d'en-tête porté à 44 px (`.cta--petit`, 2,75 rem), CTA 48 px ; preuve `report.json` en phase 3.
