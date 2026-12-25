# Derenne & Associés, variante awwwards

## Brief
- Sujet : cabinet d'avocats à Namur (rue Galliot 15/5), accidents, responsabilité, assurances, circulation routière, contrats.
- Publics : victime ou personne mise en cause après un accident, assuré en désaccord, entreprise, confrère qui oriente.
- Métier : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site du cabinet, 7 portraits d'avocats et 2 du secrétariat (sans auteur nommé, donc sans crédit), honoraires publiés, publications. Photo de groupe et dossiers écartés.
- Contraintes : statique, base `/derenne-associes/awwwards/`, déontologie v3 (aucun contenu inventé).

## Trois concepts (originalité, adéquation, faisabilité, portabilité ; portabilité : bas = mieux)
1. **Le lien causal** (métier). Un fil relie des noeuds : trois mots du cabinet au hero, les matières, le pied. Verbe : relier. Ancre : « Le lien causal, aujourd'hui et demain » (A. Cataldo et A. Putz, 2019, publications du cabinet). 4, 5, 5, 2. **Retenu** : la responsabilité est le coeur du cabinet et le fil structure toutes les pages.
2. **La Meuse** (lieu). Les portraits au bord de l'eau, une ligne d'horizon. Verbe : couler. Ancre : portraits pris au bord de l'eau. 2, 2, 5, 5. Écarté (vaut pour tout cabinet namurois).
3. **La priorité** (système de la route). Pictogrammes et marquage au sol pour orienter. Verbe : orienter. Ancre : matière « Circulation routière ». 3, 2, 4, 3. Écarté (réduit le cabinet à une matière). Détail gardé : le vermillon de signalisation.

Test de l'échange : avec un cabinet de droit de la famille ou fiscal, « faute, lien, dommage » ne tient pas.

## Concept Card
- Idée : le site est un lien, tracé d'un fait à sa réponse.
- Métaphore : le lien de causalité.
- Signature (et recette) : fil vermillon à noeuds qui se trace au défilement (phase 2 : `scaleY`/`scaleX` des segments, ScrollTrigger scrub ; statique en mouvement réduit).
- Émotion (3 premières secondes) : quelqu'un suit mon affaire de bout en bout.
- Verbe : relier.
- Capture : les trois mots en escalier reliés par le coude vermillon.
- Ancre : publication du cabinet sur le lien causal.
- Théâtre : loader non (personne pressée) ; GL non (aucune image à déformer, le trait suffit).

## Système
- Palette (tokens.css) : `ground` #eef0eb (pierre pâle), `ink` et `curtain` #10261f (vert très foncé du site actuel), `muted` #45584f, `line` #bcc5be, `accent` #b23509 (vermillon de signalisation routière), `accent-clair` #ff8a5c (le même sur encre). Pas d'or (réflexe du métier).
- Typo : Bricolage Grotesque variable 200-800, auto-hébergée (1 woff2, 40 Ko, préchargé). Display 800, interlettrage -0,045em ; corps 17 px, interligne 1,55, mesure 58 car.
- Grille : gouttière fluide, deux lignes fortes (la ligne du fil, la colonne 6/6 ou 5/7). Rayon 0, les noeuds seuls sont ronds.
- Espaces : `--s-1` à `--s-4`.
- Mouvement (phase 2, fait) : easing de l'engine ; fil au scrub ; rideau encre avec nom de page ; hovers en 3 traitements (boutons : remplissage vermillon qui file de gauche à droite ; liens : soulignement qui s'épaissit ; lignes de matières et visages : avance, noeud ou visage qui grossit). Repos : une seule impulsion le long des trois noeuds du héros 3 s après la dernière interaction (1,3 s), puis immobile jusqu'à l'interaction suivante (public en situation de stress : pas de mouvement continu).

## Plan de composition
```
Accueil   [hero : 3 mots en escalier + coude] [texte | 2 CTA]
          [7 visages, bande ; strip au téléphone]
          [index des matières sur le fil]
          [statement encre : faute - lien - dommage]
          [paire : méthode]  [appel : téléphone géant]  [pied : extrémité du fil]
Matières  [titre + sommaire] [1 noeud par matière : texte, avocats | situations]
Cabinet   [histoire] [registre des fiches] [secrétariat] [mission sur encre] [publications]
Honoraires [titre] [table des montants HTVA et conditions] [provisions] [couverture]
Rendez-vous [téléphone géant] [premier rdv] [accès] [formulaire mailto]
404       « Lien rompu » : le fil coupé en deux
```
Test de généricité : un modèle générique poserait une photo plein cadre et des cartes de matières ; remplacé par le titre relié et l'index sur fil.

## Sur-utilisation de la skill (phase 1)
- [x] 1. Trois concepts, territoires métier, lieu, système ; notés, ancres, test de l'échange (§ Trois concepts).
- [x] 2. Aucun exemple travaillé de concepts.md (§ Trois concepts).
- [x] 3. Concept Card au format exact, verbe compris (§ Concept Card).
- [x] 4. Concept au pied (`.pied`), aux matières (`.maillon`), au rendez-vous (fil de la mise en garde `.garde` et noeud du pied), 404 (`.rompu`) : site.css, capture 390-404.
- [ ] 5. Moment signature animé : phase 2 (statique posé : `.mot`, site.css).
- [x] 6. Palette 6 rôles, références réelles (tokens.css).
- [x] 7. Aucun des défauts à éviter (ni crème et serif, ni marine et or, ni sur-titres, ni 01/02/03) : tokens.css, captures 1440.
- [x] 8. Test de généricité (§ Plan de composition).
- [ ] 9. Détails : sélection, focus dans l'accent (site.css), favicon (favicon.svg), OG composée (public/og.jpg), pied, 404 faits ; à revérifier en phase 3.
- [x] 10. Polices (public/fonts, 1 fichier).
- [x] 11. Échelle fluide `--t-mega` à `--t-xs` (tokens.css).
- [x] 12. Display réglé (`.hero h1`, site.css).
- [x] 13. Corps 17 px et plus, pied KYW compris (site.css ; controle-metier).
- [x] 14. Typographie française (apostrophes, « », insécables avant € et %).
- [x] 15. Grille à deux lignes fortes ; pas de cadre quatre coins : le fil tient ce rôle.
- [x] 16. Une famille de section au plus une fois par page (§ Plan).
- [x] 17. Hero en 3 s : bas des CTA à 685/670/574/525 px aux vues 1440x900, 1280x720, 1024x768, 390x844.
- [x] 18. Téléphone recomposé (strip des visages, type re-réglé) ; `scrollWidth` = fenêtre à 320, 360, 390.

## Mouvement (phase 2)
- Pilote `src/motion/lien.ts` : une variable, le tracé du fil (0 à 1), écrite en propriétés CSS (`--n`, `--v`, `--h`, `--trace`) ; appelé une fois par `setupLien()` depuis `src/motion/setup.ts`.
- Signature : intro du héros, chaque mot reçoit son noeud puis le coude descend et file vers le mot suivant (2,4 s, `ease.inOut` pour les traits, `ease.spring` pour les noeuds) ; le h1 est peint d'emblée (LCP), seul le fil s'anime. Au défilement : chaîne des matières (accueil), faute-lien-dommage, maillons de la page Matières ; chaque noeud s'allume quand le tracé l'atteint. 404 : les deux bouts avancent l'un vers l'autre sans se toucher.
- Pointeur : le noeud du héros le plus proche grossit (`--proche`, rayon 320 px, pointeur fin seulement).
- Transition : le fil vermillon traverse l'écran (0,4 s), l'encre monte avec le nom de la page d'arrivée (0,6 s, fin à 0,8 s) ; retour : le fil se retire, l'encre se lève (0,8 s).
- Reveals : `data-split="lines"` sur les h2 et les h1 des pages intérieures (`data-intro`), `data-reveal="up"` sur fiches, maillons, duos ; héros : bloc bas en intro (opacité seule, `focusin`) ; visages peints d’emblée (phase 3, LCP mobile).
- Menu mobile : `<dialog>` ouvert par `clipPath` GSAP puis `clearProps`.
- Réduit : aucune variable posée, les fils sont entiers (valeur par défaut 1), pas de Lenis, transition en fondu 0,2 s du moteur.

## Sur-utilisation de la skill (phase 2)
- [x] 19. Menu mobile : `<dialog>` plein écran, `aria-expanded`, Tab bouclé, Échap natif, focus rendu au bouton (setup.ts `menu()` ; mesure 390 : ouvert true, aria true, focus dans le menu après 9 Tab, Échap ferme, focus sur le bouton).
- [x] 20. Engine de la skill, `astro.ts`, `transition:persist="curtain"` (Base.astro:54), `transition:animate="none"` sur `<html>` (Base.astro:26) ; ni `#gl` ni `#cursor` (aucun GL, aucun suiveur : décision).
- [x] 21. Une horloge : grep `requestAnimationFrame|addEventListener('scroll'` hors `src/engine/` : 0 ; ScrollTrigger lit Lenis, délais par `gsap.delayedCall`.
- [x] 22. Code de page dans `onPage()` (lien.ts `setupLien`, setup.ts), nettoyage des écouteurs rendu, ScrollTriggers revertés par le contexte.
- [x] 23. Aucune CSS `transform` sur un élément GSAP (seul `a.skip-link` en a une) ; les fils passent par `scale` CSS + variables, le rideau et `.rompu span` par GSAP seul.
- [x] 24. Pilote avec `startIdle()` (lien.ts) et pointeur (`--proche`) ; mesure : `--proche` 0,44 / 0,98 / 0,46 au survol du 2e noeud.
- [x] 25. Loader : non (personne pressée, décision phase 1) ; aucun `#loader` dans le HTML.
- [x] 26. Transition du concept : 0,8 s par sens (setup.ts) ; nom « Matières » lu sur le rideau pendant la sortie (mesure 1440).
- [x] 27. Intro : fil du héros posé à 0 par `html.motion`, tracé par la timeline d'intro ; mesure 3,5 s : `1/1/1` sur les trois mots ; h1 opaque d'emblée.
- [x] 28. Épinglages : aucun pin ; scrubs `start/end` sur le flux, `invalidateOnRefresh` sur la chaîne.
- [x] 29. Repli statique dessiné : fils entiers par défaut (`var(--trace, 1)`), minuterie de secours CSS 2,5 s (`fil-secours`, `fil-secours-trace`) si le module ne démarre pas.
- [x] 30. Aucune copie décorative de texte ; nom du rideau `aria-hidden` (dans `#curtain`).
- [x] 31. Une famille d'easing (`ease.*`), staggers 60 à 80 ms (split lignes 80 ms, `.rompu` 60 ms), durées 0,3 à 1,3 s.
- [x] 32. Trois traitements dans le verbe relier (site.css § Phase 2) : remplissage qui file, soulignement qui s'épaissit, avance + noeud.
- [x] 33. Survols sous `@media (hover: hover)`, mêmes états sur `:focus-visible`, `:active` présents (site.css § Phase 2).
- [x] 34. Liens de prose soulignés au repos (`.lien`, vermillon 2 px).
- [ ] 35. `hover.noHoverChange` : phase 3 (report.json).
- [x] 36. Repos : impulsion unique, arrêt avant 5 s (mesure : `--pouls` 0,53 / 0,86 / 0,03 puis 0 dès 0,75 s ; 0 à 8 s) ; `idleMotion` à lire en phase 3.
- [x] 37. Curseur natif toujours visible, pas de suiveur ; rien ne dépend du survol (pointeur fin seulement pour `--proche`).
- [x] 38. Ni blur animé ni `box-shadow` au défilement ; aucun `will-change`.
- [x] 39. Réduit : classes `js is-booted` sans `motion` ni `lenis`, fils entiers, 0 texte à opacité 0 (mesure) ; champs report.json en phase 3.
- [x] 40. GL : sans objet, décision écrite (Concept Card) ; lignes `// GL` absentes du moteur.
- [x] 41. Sans objet (pas de GL).
- [x] 44. Lien d'évitement premier élément du `<body>` ; focus 3 px vermillon (site.css:12), clair sur encre (`.enonce`).
- [ ] 45. Contraste AA de chaque état : phase 3 (`on-accent` blanc sur #b23509 = 5,9:1 pour le survol des boutons).
- [x] 46. Texte réel partout, aucun canvas.
- [x] 47. Cibles : liens seuls 44 px (`.seul`), boutons 52 px ; à confirmer en phase 3.
- Favicon : SVG + `favicon-32.png` + `apple-touch-icon.png` 180 px (public/, Base.astro).
