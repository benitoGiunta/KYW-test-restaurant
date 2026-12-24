# DESIGN.md : Yvon Brion, variante awwwards

## Brief
- Sujet : Yvon Brion, avocat indépendant au barreau de Namur depuis 1971.
- Publics : particuliers (famille, divorce), personne citée devant un tribunal (pénal, roulage), créanciers ou assurés, confrère ou notaire qui oriente. Public souvent âgé ou stressé.
- Métier du site : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site actuel (dont 2 textes de matière), 1 photo de Namur. Aucun portrait exploitable.
- Contraintes : statique, `base`, déontologie avocats, aucun contenu inventé. Sections absentes faute de faits : honoraires, horaires, aide juridique, équipe, déroulé du premier rendez-vous.

## Concepts (originalité / adéquation / faisabilité / portabilité)
1. **Bon pour accord** (métaphore du travail). Phrase : rien ne s'engage avant que vous ayez coché. Mise en page : un fil vertical de cases. Verbe : valider. Typo : grotesque vivante et lisible. Palette : encre de signature. Signature : paraphe SVG qui se trace dans la case. Ancre : « les actions procédurales se feront après validation de celles-ci par le client ». Échange : la phrase vient du texte propre du cabinet. Notes 4/5/5/2. **Retenu** : seul concept ancré dans un engagement écrit par le cabinet.
2. **Les arches** (lieu : pont de Jambes). Verbe : traverser. Ancre : photo du site. Échange raté (tout cabinet de Namur). 3/3/4/4. Écarté ; détail gardé : la photo en bandeau plein cadre.
3. **Le registre de 1971** (système formel). Verbe : inscrire. Ancre : inscription au barreau. Risque : la durée érigée en argument chiffré (déontologie § 2). 3/2/5/3. Écarté ; détail gardé : le parcours en registre.

## Concept Card
- Idée : les décisions se prennent avec le client.
- Métaphore : le bon pour accord, la case que l'on paraphe.
- Signature (et recette) : le paraphe tracé à l'encre bleue dans chaque case, fil du dossier qui descend d'une case à l'autre (motion.md, tracé SVG `pathLength` + ScrollTrigger). Accroches : `[data-accord]`, `[data-fil]`.
- Émotion (3 premières secondes) : on garde la main.
- Verbe : valider.
- Capture : le titre « Les décisions se prennent avec vous. » face aux trois cases cochées.
- Ancre : « les actions procédurales se feront après validation de celles-ci par le client » (page Votre avocat).
- Théâtre : loader non (site d'urgence, le téléphone doit être là tout de suite) ; GL non (rien à déformer, lisibilité d'abord).

## Système
- Palette : `ground` #e8ebe9 (pierre de taille du quai), `ink` #0e2422 (Meuse à l'ombre), `muted` #445854, `line` #a9b6b1, `accent` #1d37c4 (stylo à bille), `curtain` #0e2422. Ni crème et terracotta, ni marine et or.
- Typo : Bricolage Grotesque (display) et Atkinson Hyperlegible Next (texte, choisie pour la lisibilité), 2 fichiers préchargés. Échelle `--t-mega` à `--t-xs`, corps 17 à 19 px.
- Grille 12 colonnes (4 au téléphone), lignes fortes aux colonnes 5 et 9. Trois espacements (`serre`, `ample`, `large`). Rayon 0.
- Mouvement (phase 2, fait) : easing de l'engine (`ease.soft` pour les tracés, `ease.inOut` pour le fil et le rideau) ; tracé de case 0,5 s, décalage 60 ms, descente du fil 0,35 s. Trois traitements de survol : boutons (un trait d'encre remplit le bouton de gauche à droite), index des matières (flèche et nom qui avancent ; plus de case, revue 1), liens (soulignement qui s'écarte et s'épaissit ; nav : trait d'encre qui se tire sous le mot). Repos : tout ce qui est validé reste immobile (un accord donné ne bouge plus ; public en stress) ; aucune boucle au repos (plume retirée, revue 1 : lue comme un champ de saisie) ; la case du pied se paraphe une fois à son entrée. `idleMotion` attendu à false en haut de l'accueil : immobilité décidée.
- Signature (phase 2, fait) : module pilote `src/motion/accord.ts` ; dans le hero, les trois cases se paraphent l'une après l'autre avec l'intro et le fil descend de case en case ; ailleurs (cabinet, fiches) à l'entrée dans l'écran ; survoler une étape la re-paraphe ; la case du pied se paraphe une fois (revue 1 : pas de case vide ni de cases pré-cochées sur les situations du visiteur). Transition de page : un trait d'encre barre l'écran de gauche à droite, la case se paraphe au centre, la page suivante se découvre vers la droite (0,85 s aller, 0,6 s retour).
- Compositions : hero asymétrique (titre et fil), bandeau plein cadre, index et registre, déclaration (devise), paire asymétrique, pied final avec case. Mobile : titre, appel, puis fil.

```
[ Les décisions se ........ ][ . ][ [x] Décider  ]
[ prennent avec vous.       ]     [  |           ]
[ [Rendez-vous] [Appeler]   ]     [ [x] Valider  ]
[========== Meuse, pont, citadelle ==============]
[ Trois domaines ][ Famille ..................[ ] ]
```

## Généricité
Un modèle générique mettrait une balance, du marine et trois cartes : remplacés par le fil de validation, l'encre bleue et un index avec registre.

## Sur-utilisation de la skill (phase 1)
- [x] 1. Trois concepts, territoires, notes, ancre, échange : § Concepts.
- [x] 2. Aucun exemple travaillé : § Concepts.
- [x] 3. Concept Card avec verbe : § Concept Card.
- [x] 4. Concept au pied (`Footer.astro`), matières (`matieres.astro`), rendez-vous (lien depuis les fiches ; la page elle-même reste sobre), 404 « Page introuvable » (`404.astro`, sans case).
- [x] 5. Moment signature : `src/motion/accord.ts` (fil paraphé dans l'intro, l. 46 à 64 ; rideau l. 94 à 107).
- [x] 6. Palette 6 rôles et références : `tokens.css`.
- [x] 7. Aucun des défauts à éviter : § Système.
- [x] 8. Test de généricité : § Généricité.
- [x] 9. Détails : favicon (`public/favicon.svg`), OG (`public/og.png`), pied, 404 ; sélection dans l'accent (`site.css:137`), focus accent (`engine.css:33`).

## Sur-utilisation de la skill (phase 2)
- [x] 19. Menu mobile : `Header.astro:15` (`aria-expanded`, `aria-controls`), overlay plein écran `.menu`, focus piégé et Échap (`motion/menu.ts:34-41`), focus rendu au bouton (`menu.ts:30`) ; contrôle Playwright 390 : ouvert, focus sur « Fermer », 7 Tab restent dans le menu, Échap ferme et rend le focus.
- [x] 20. Engine verbatim, `engine/astro.ts`, `start(setup)` (`Base.astro:63`), `transition:persist` sur `#curtain` (`Base.astro:55`) ; ni `#gl` ni `#cursor` (pas de GL ni de follower, décision), `transition:animate="none"` sur `<html>` (`Base.astro:26`).
- [x] 21. Une horloge : grep `addEventListener('scroll'` et `requestAnimationFrame` dans `src/motion`, `src/pages`, `src/components` : 0 ; repos par `gsap.ticker` (`accord.ts:23`).
- [x] 22. Code de page dans `onPage()` avec nettoyage (`accord.ts:40`, retour l. 89 ; `menu.ts:5`, retour l. 48).
- [x] 23. Aucune CSS `transform` sur élément GSAP : grep `transform:` dans `site.css` : 0 ; le fil passe par `scale: 1 var(--fil)` sur un pseudo-élément.
- [x] 24. Module pilote `accord.ts` : variable unique (avancement du paraphe), pointeur (l. 62 et 83), `startIdle()` (l. 23).
- [x] 25. Loader : aucun, décidé (Concept Card : le téléphone doit être là tout de suite).
- [x] 26. Transition du concept ≤ 1 s par sens : 0,55 + 0,3 s aller, 0,6 s retour (`accord.ts:101-105`).
- [x] 27. Intro `data-intro` sur h1, chapeau, actions et fil de chaque page ; contrôle 1440 : h1 visible, trois cases paraphées (`strokeDashoffset` 0) à 3 s.
- [x] 28. Épinglages : aucun (pas de pin ni de scrub ; fil joué une fois).
- [x] 29. Repli statique : `html:not(.motion)` laisse cases paraphées et fil tracé (CSS sous `.motion` seulement, `site.css:140-141`), rideau en fondu ; contrôle réduit : `hidden` 0, cases à 0.
- [x] 30. Copies décoratives : aucune ; initiales `aria-hidden` (`cabinet.astro`).
- [x] 31. Une famille d'easing (`ease.*`), tracé 0,5 s, stagger 60 ms.
- [x] 32. Trois traitements dans le verbe (remplir, parapher, souligner) : `site.css:32`, `:82`, `:26`.
- [x] 33. Survols sous `(hover: hover)` et doublés sur `:focus-visible` (`site.css:26-33`, `:50-51`, `:82-85`, `:90-91`, `:118-119`, `:157-158`) ; le trait des boutons reste visible en réduit (transition de fond, pas de mouvement).
- [x] 34. Liens texte soulignés au repos (`.lien`, `.registre a`).
- [ ] 35. `hover.noHoverChange` : à prouver par `report.json` (phase 3).
- [x] 36. Immobilité écrite (§ Système, Mouvement) ; plume de la case vide hors du premier écran.
- [x] 37. Curseur natif conservé (pas de follower) ; rien ne dépend du hover au toucher (re-paraphe et case du pied sont des bonus ; le focus fait la même chose).
- [x] 38. Pas de blur, pas de `box-shadow`, pas de `will-change`.
- [x] 39. Réduit : contrôle Playwright `reducedMotion: reduce` : `motion` false, `lenis` false, h1 visible, 0 élément caché.
- [x] 40. GL : sans objet, décision écrite (Concept Card).
- [x] 41. Sans objet (pas de GL).
- [x] 44. Skip link « Aller au contenu » en premier (`Base.astro`), focus accent (`engine.css:33`), clair sur fonds sombres (`.devise`, `.menu`).
- [ ] 45. Contraste AA : à mesurer en phase 3 (`report.json`).
- [x] 46. Texte réel partout, rien dans un canvas.
- [x] 47. Cibles : boutons 52 px (`.btn` min-height 3.25rem), « Menu » 44 px, « Appeler » pleine largeur à 390.
