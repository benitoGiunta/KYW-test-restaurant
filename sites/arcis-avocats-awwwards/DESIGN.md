# ARCIS, variante awwwards : les assises

## Brief
- Sujet : ARCIS, cabinet de Me Hélène Preumont et Me Coralie Devies, Rue du Lombard 21, Namur.
- Publics : particuliers et entreprises ; personne pressée ; confrère qui oriente.
- Métier du site : appeler la bonne avocate, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : biographies, 12 matières sans texte, 30 publications, portraits et photos en robe (Photographe : SophieLex).
- Contraintes : statique, base /arcis-avocats/awwwards/, déontologie avocats v2, aucun fait inventé.

## Trois concepts
| Concept | Territoire | Phrase | Verbe / signature | Orig. / Adéq. / Faisab. / Portab. | Ancre |
|---|---|---|---|---|---|
| A. Les assises | étymologie et lieu | Arcis veut dire citadelle : le site se monte pierre sur pierre, comme au pied d'un rempart. | poser / mur des matières | 4 / 5 / 5 / 1 | « Arx », locaux au pied de la citadelle |
| B. Le rabat | matière du métier | Deux robes, deux plis blancs : chaque page se plie en deux pans. | plier / volets | 3 / 3 / 4 / 4 | photo du duo en robe |
| C. Les deux mains | système formel | Chaque matière porte la marque de celle qui la pratique. | marquer / matrice | 2 / 5 / 5 / 3 | deux associées |

Test de l'échange : A ne tient que pour un cabinet nommé d'après la citadelle et installé à son pied ; B et C iraient à tout duo.
Choix : A (l'ancre est le nom même) ; de C on garde seulement le filtre « éclairer les matières de ».
Écarté : créneaux, tours, blasons (décor médiéval).

## Concept Card
Idée : Arcis veut dire citadelle ; le site se construit en assises de pierre bleue, et la porte est au pied.
Métaphore : la maçonnerie : assises, joints de chaux, pierres taillées.
Signature (et recette) : le mur des matières, 12 pierres en trois assises, qui s'éclairent selon l'avocate (CSS `:has` sur radios, sans script) ; phase 2 : pose des pierres par le bas (motion.md, reveal échelonné, y + clip).
Émotion (3 premières secondes) : solide, proche, deux personnes à qui parler.
Verbe : poser.
Capture : le mur éclairé sur Me Preumont.
Ancre : « Arcis » vient du latin « Arx » ; le cabinet est au pied de la citadelle de Namur.
Théâtre : loader non (le public veut un numéro) ; GL non (la pierre est un aplat et un joint, aucun effet n'ajoute d'information).

Tenue du concept : hero (socle de pierre sous la photo), mur, registre des matières, fiches et valeurs en moellons, lignes directes en deux blocs, pied « Au pied de la citadelle. », 404 avec une pierre manquante, favicon en trois assises.

## Système
- Palette (6) : chaux #e9ece9 (joint), pierre claire #d5dbda (moellons), pierre bleue mouillée #1e262a (encre), pierre sèche #47545a (texte second), pierre sciée #2a353a (rideau, bloc Arx), bleu-vert du logo ARCIS assombri #1a6580 (accent ; le logo garde #2e8fae). Références : pierre bleue de Namur, mortier de chaux, logo du cabinet.
- Typo : Bricolage Grotesque (display, 650, interlettrage -0,025 à -0,035 em) ; Atkinson Hyperlegible Next (texte et interface, lisibilité pour un public stressé). Tous les textes à 17 px ou plus.
- Échelle : --t-mega, --t-xl, --t-l, --t-m, --t-body (tokens.css).
- Grille : 12 colonnes ; lignes fortes à 2/12 (noms d'assises), 7/12 (hero, têtes), gouttière. Joint constant de 6 px entre pierres. Rayon unique 2 px.
- Mouvement (phase 2) : ease de l'engine ; poser = montée courte puis arrêt net, 450 à 650 ms, décalage 40 ms. Rideau : une assise monte puis s'en va (motion/setup.ts).
- Survols : boutons (fond pierre ou accent) ; pierres et étiquettes (passage en pierre sciée, levée de 4 px) ; liens texte (soulignement épaissi).
- Repos : immobile par décision : un mur ne bouge pas ; la vie vient du filtre et des survols.

## Plan de composition
```
ACCUEIL   [h1 + chapo + CTA    |  photo   ]   paire asymétrique
          [téléphones, adresse |  socle   ]
          [titre 7/12 | mode d'emploi]        mur (index maçonné)
          [assise | pierre pierre pierre]
          [portrait      ]   [portrait décalé]  paire décalée
          [ bloc sombre Arx, texte à droite ]  statement
          [ pied : mega titre + 4 colonnes ]
MATIERES  [titre] [groupe | registre lignes + tél]   données
CABINET   [texte | duo en pied] [fiche photo|texte] [fiche texte|photo] [publications repliées] [valeurs en moellons]
RDV       [2 blocs lignes directes] [adresse] [honoraires, aide] [formulaire mailto]
```
Mobile 390 : une colonne, téléphones avant la photo, pierres pleine largeur, nav sur sa propre ligne.

## Test de généricité
Un modèle générique mettrait une grille d'icônes et un bandeau marine : remplacés par le mur à pierres de largeurs proportionnées au nom de la matière, et la pierre bleue.

## Sur-utilisation de la skill (phase 1)
- [x] 1. Trois concepts, ancre, test de l'échange : § Trois concepts.
- [x] 2. Aucun exemple travaillé repris : § Trois concepts.
- [x] 3. Concept Card au format : § Concept Card.
- [x] 4. Concept au pied, matières, rendez-vous, 404 : layouts/Base.astro (.pied), pages/matieres.astro, rendez-vous.astro, 404.astro (.trou).
- [x] 5. Signature et recette : components/Mur.astro (animation en phase 2).
- [x] 6. Palette 6 rôles : styles/tokens.css.
- [x] 7. Aucun des défauts à éviter : pas de crème ni terracotta, ni marine et or, ni eyebrow, ni 01/02/03.
- [x] 8. Test de généricité : ci-dessus.
- [x] 9. (partiel) sélection, focus accent, favicon trois assises, og.jpg composée, pied final, 404 : engine.css, public/. Capture de contrôle en phase 3.
- [x] 10. Polices auto-hébergées, 2 fichiers, préchargées : public/fonts/, Base.astro.
- [x] 11. Échelle fluide unique : tokens.css.
- [x] 12. Display réglé : site.css (h1.display, h2.display, text-wrap balance).
- [x] 13. Corps 17 px et plus : mesure aux 5 largeurs, aucun texte sous 17 px.
- [x] 14. Typographie française : insécables des numéros et « Me », apostrophes courbes.
- [x] 15. Grille et lignes fortes : site.css.
- [x] 16. Une famille de section par page : § Plan de composition.
- [x] 17. Hero en 3 s : CTA à y=581 (1440x900), 418 (1280x720), 579 (1024x768), 496 (390x844).
- [x] 18. (partiel) Mobile recomposé, scrollWidth sans débordement à 390 et 320 ; signature au téléphone à vérifier en QA.

## Phase 2 : mouvement et interactions
- Pilote : `src/motion/assises.ts`, appelé une fois par `setup.ts`. Variable distribuée : la pose de chaque assise (défilement, ScrollTrigger `once`) et la lumière rasante du pointeur (`--lx`, `--ly` écrites par `gsap.ticker` seulement pendant que le pointeur est sur le mur). Le filtre repose les pierres éclairées (montée de 8 px, arrêt net).
- Poser : `y` 28 px + `clip-path` qui s'ouvre vers le haut, 0,55 s, `ease.out` (expo), décalage 40 ms. Intro du hero : titre `data-split` + lignes directes posées à 0,35 s ; chapo, boutons et photo peints au premier rendu (LCP).
- Transition : l'assise de pierre sciée monte (0,5 s) avec un joint de chaux qui court, puis se lève (0,65 s). Moins de 1 s par sens.
- Repos : immobile, décision maintenue (un mur ne bouge pas ; la vie vient du filtre, du pointeur et des survols). `startIdle` n'arme rien.
- Menu au téléphone (36 rem et moins, avec JS) : bouton « Menu » `aria-expanded`, `<dialog>` modal plein écran en pierre sciée, liens en display, lignes directes et adresse ; Échap ferme, Tab bouclé, focus rendu au bouton, fermeture au clic d'un lien. Sans JS, la nav reste sur sa ligne.
- Ancres : `anchors` de Lenis retiré ; liens `#…` de la page courante interceptés en capture, défilés par Lenis, `pushState`, focus sur la cible ; arrivée inter-pages par l'engine (`enter()`).

## Sur-utilisation de la skill (phase 2)
- [x] 19. Menu mobile accessible : Base.astro (`#menu`, `[data-menu-ouvrir]`), assises.ts `menu()` ; mesure 390 : ouvert, 10 Tab sur 10 dans le menu, Échap ferme et rend le focus, `aria-expanded` false.
- [x] 20. Engine copié, `astro.ts`, `transition:persist` sur `#curtain` (pas de `#gl` ni `#cursor` : sans objet), `transition:animate="none"` sur `<html>` : Base.astro. Seul écart : `anchors` retiré de scroll.ts (règle v2).
- [x] 21. Une horloge : aucun `addEventListener('scroll')` ni `requestAnimationFrame` dans `src/motion/` (ceux de l'engine : repli natif en mouvement réduit et `ScrollTrigger.refresh`).
- [x] 22. Code de page dans `onPage()` avec nettoyage : assises.ts `assises()`.
- [x] 23. Aucune CSS `transform` sur élément GSAP : GSAP anime `.pierre` (li) et `.hero__tels li`, la CSS `translate` est sur `.pierre a` ; `.curtain__joint` en `scale`.
- [x] 24. Module pilote avec pointeur ; `startIdle` sans objet (immobilité écrite ci-dessus).
- [x] 25. Loader : aucun, décidé (Concept Card).
- [x] 26. Transition du concept : 0,55 s puis 0,65 s (setup.ts) ; mesure clic → rideau caché 1 243 ms, fetch compris.
- [x] 27. Intro `data-intro` sur chaque h1 sauf la 404 ; capture 400 ms : titre qui monte, lignes directes qui se posent.
- [x] 28. Épinglages : aucun.
- [x] 29. Repli statique : sans `.motion`, rien n'est caché (mesure réduit : 0 élément texte caché sur 6 pages).
- [x] 30. Copies décoratives : aucune.
- [x] 31. Une famille d'easing (`ease.*`, CSS `cubic-bezier(0.16, 1, 0.3, 1)` = expo.out), 0,45 à 0,65 s, décalage 40 ms.
- [x] 32. Trois traitements : lever (boutons, pierres, étiquettes, sommaire, filtre), joint (nav tracée, liens texte épaissis), éclairer (lumière rasante) : site.css § Phase 2.
- [x] 33. Survols sous `(hover: hover)`, mêmes états sur `:focus-visible`, couleur et joint gardés en réduit (seul le `translate` est retiré).
- [x] 34. Liens texte soulignés au repos (`.lien`, `.texte a`, `.pied a`, `.tel`).
- [ ] 35. `hover.noHoverChange` : phase 3 (report.json). Pied KYW : soulignement au survol et au focus ajouté.
- [x] 36. Immobilité écrite (§ Repos).
- [x] 37. Curseur natif, pas de suiveur ; rien ne dépend du survol au toucher (lumière seulement en pointeur fin).
- [x] 38. Pas de blur animé ; `box-shadow` seulement au survol, jamais au scroll ; pas de `will-change`.
- [x] 39. Réduit : `lenis` absent, pas de GL ni scrub ni loader, 0 texte caché (mesure) ; `reduced.moving` en phase 3.
- [x] 40. GL : sans objet, décision écrite (Concept Card).
- [x] 41. Sans objet.
- [x] 44. Lien d'évitement premier arrêt, Entrée → focus sur `#main` ; anneau accent, bleu clair sur fond sombre (`.arx`, menu).
- [ ] 45. Contraste : lumière rasante limitée à 13 % de blanc (blanc sur accent éclairé ≈ 5:1, calcul) ; mesure axe en phase 3.
- [x] 46. Texte réel partout, aucun canvas.
- [x] 47. Cibles : boutons 48 px, liens isolés 44 px, « Appeler » 48 px ; en-tête sur une ligne de 320 à 1440 (86 px).

## Phase 3 : QA

- [x] 42, 43. `lang="fr"`, un h1 et un titre propre par page, JSON-LD LegalService, og : grep sur dist.
- [x] 48 à 52. LCP mobile 1132 ms, CLS 0,005, JS 61 Ko gz, 328 Ko par page au plus, settledMs 2267, 60 FPS (report.json, audit).
- [x] 53, 54, 56. Aucun tiret long (grep), audit sans filler ni cliché, aucun placeholder.
- [x] 55, 57, 58. Appel et rendez-vous sur chaque page, crédit photo, contrôle métier sans ALERTE, meta robots partout.
- [x] 59, 60. Pied KYW sur les 6 pages (build), 0 requête échouée (script de QA phase 3).
- [ ] 61 à 63. Skill jury non lancée : scores non établis, aucun accessoire retiré.
