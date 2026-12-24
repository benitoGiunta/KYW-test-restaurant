**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · 20 pages, routes d'origine conservées
- **Before** · 52 FAIL, 14 REFLEX · carrousel de citations et tuiles de banque ; les listes par matière et les portraits sont bons et restent
- **Keeps** · tel, mailto, champs du formulaire (nom, e-mail, objet, message, consentement), LinkedIn, liens d'articles, logo, bleu et gris
- **Files** · paquet neuf `sites/goisse-lamal-legacy/` ; rien de supprimé ailleurs
- **Shape** · multi-pages, ouverture en Index (draw aaf49a) · genre editorial · job : book (appeler ou écrire)
- **Theme** · marque du cabinet (`scaffold --brand`). Deal `law-firm-namur-rural-dbd0·8427b6db·2026-12-24·r0` : Furrow (carte topographique et mandarine concurrencent le bleu du logo), Vellum (blackletter, cliché notarial), Grid (le plus proche, sa face Radio Canada et ses aplats sont repris ; son rouge ne l'est pas)
- **Chrome** · nav : bord à bord, menu Popover sous 72rem (la pilule du tirage ne tient pas six liens et le téléphone) · footer : colonnes d'index (draw)
- **Hero** · Index : les sept matières sont le visuel, titre petit à côté
- **Signature** · le plan parcellaire : sept parcelles cernées à l'encre, en carrés bleu et gris du logo, le bail à ferme occupant la plus grande (bornage, terres : le métier du cabinet)
- **Sections** · Hero (plan) · Bande (une phrase) · Split (bail à ferme) · Grid (portraits) · Rows (depuis 1980) · Lieux · pied
- **Material** · réel : 4 portraits, logo, adresses, dates 1980/1991/2005 · absent : photos des bureaux, horaires, montants
- **Comp** · c1 (voir comp.md)
- **Sweep** · phase 3
- Écartés du tirage : Switcher midi/soir, salle plein cadre, horaires, barre collante de réservation (formes de restaurant ou données absentes)
- Test miroir : un autre cabinet rural n'aurait ni les carrés du logo ni cette hiérarchie de parcelles.

## Approche
Macrostructure : multi-pages conservée. Empreinte : titre roman gras | texte en colonnes | filets et cernes | boutons carrés | portraits | une seule entrée (plan de l’accueil), aucun reveal au scroll.
Dérogations : carrousel retiré (18, 83) ; tuiles remplacées par le plan et des rangées ; faux envoi remplacé par un mailto composé en script ; « Spécialités » devient « Matières » (déontologie § 3).

## Thème et jetons (écrit depuis tokens.css)
- Axes : light/grotesk-sans/cool · posture : committed (aplats d’accent dans le plan)
- paper oklch(97.6% .005 250) · paper-2 94% · paper-3 80.5% (gris du logo) · ink 23% .035 255 · ink-2 35% · muted 45% · rule 79%
- accent et focus oklch(48.5% .138 251) (bleu #0062ab)
- Radio Canada Big 700 (titres), Radio Canada 400 et 600 (texte), woff2 auto-hébergés ; corps et petits textes 17 px
- Rayons 0 · filet 1 px · aucune ombre

## Contrôles
Primaire : aplat bleu, carré, 48 px. Secondaire : contour encre, même hauteur.

## Composants
- Matières : plan à l'accueil, Rows sur /nos-specialites/ (layout.md § 5.5), liste en filets par matière.
- Avocats : grille de 4 portraits 4:5 (5.3), fiche en Split.
- Contact : deux bureaux en colonnes ; formulaire (`patterns.md` § A form that posts nowhere yet, `interaction-and-states.md` § The eight states) : `method=post action=mailto`, `novalidate`, bouton désactivé sans script, erreurs au départ du champ puis à la saisie, `aria-invalid` + `aria-describedby`, « Matière » facultative préremplie depuis la page matière (`?matiere=`), mailto composé par `encodeURIComponent`.
- Boutons : repos, survol (`hover: hover`), `:focus-visible`, `:active`, `:disabled` (fond, bord pointillé, encre atténuée, curseur). Chargement et succès sans objet (aucun envoi).
- Nav : barre collante, menu Popover sous 72rem (liens de 52 px), Échap et clic dehors natifs.
- Signature en mouvement : le plan se lève parcelle après parcelle (CSS seul, 780 ms, accueil), coupé en mouvement réduit ; survol ou clavier : bornage en pointillés dans la parcelle. Plan repère (parcelle courante marquée) au bas de chaque matière.
- Pages du cabinet, mentions et vie privée : rangées filetées pleine largeur.
- Pied : colonnes d'index en `<section aria-label>`, puis KywFooter.

## Sur-utilisation de Hallmark
- [x] 1. Audit `--before` · preuve : .hallmark/before.txt
- [x] 2. Deal et draw contre le journal partagé · preuve : .logs/goisse-lamal-legacy-{theme,draw}.log
- [x] 3. Scaffold `--brand --redesign full` · preuve : src/styles/tokens.css, base.css
- [x] 4. Stamp en tête · preuve : src/styles/page.css:1
- [x] 5. Deux comps avant choix · preuve : comp.md (rendus après le build statique, écart noté)
- [x] 6. Revue du héros (auto-notation, pas d’outil Agent) et sloplint `--render` sur 11 routes : 0 FAIL, 0 REFLEX, 3 waivers (23, 44c, 78 : page.css) · preuve : .logs/goisse-lamal-legacy-{sloplint,hero}.log
- [x] 2 (10a). Transitions listées (fond, transform, opacité) ; entrée en `clip-path` · preuve : src/styles/page.css
- [x] 6 (26a, 15). `:focus-visible` 2 px partout, inversé sur aplats · preuve : base.css:6, page.css
- [x] 7 (27, 62). Entrée sous `prefers-reduced-motion: no-preference`, contenu visible sans script · preuve : contrôle navigateur (animation « none » en réduit ; accueil sans JS)
- [x] 17 (6a). Hauteur des parcelles en `svh` · preuve : page.css ; boutons du héros au premier écran à 320, 390, 1024x700, 1280x720
- [x] 19 (56). Une seule barre collante, `scroll-padding-top` 96 px · preuve : page.css
- [x] 20, 21, 24. Sans objet : ni radios-onglets, ni vidéo, ni tooltip, ni boucle
- [x] 22 (62). Aucun reveal au scroll
- [x] 23 (39a). États d’input : survol, focus inset, erreur (couleur, carré, texte), bordure constante
- [x] 29 (70). Aucun faux envoi ni message « envoyé »
- [x] 30 (33). Aucun SVG ni canvas
- [x] 48, 49. Un signal de survol par élément ; `:active`, `:disabled`, contrôles 48 à 52 px
- [x] 56, 58, 63. Un seul primaire rempli par page ; rayons 0 ; `::selection`, `caret-color`, `scrollbar-color` (base.css)
- [x] 72. Breakpoints en rem, `hover: hover`, safe-area dans `--gutter`, aucun débordement de 320 à 1440 (12 routes, 9 largeurs)
- [x] Phase 3, contrôles mécaniques (sloplint `--render` sur 11 routes : 0 FAIL, 0 REFLEX, 4 waivers 23, 44c, 49b, 78 ; `.logs/goisse-lamal-legacy-sloplint.log`) : 1 (0 hex/rgb dans page.css), 4 (`overflow-x: clip`), 5, 16, 18, 25-28, 31-43, 50, 51, 54, 57, 62, 66, 69, 70
- [x] Phase 3, relecture des captures 390 et 1440 des 21 pages (auto-notation) : 3, 8-15, 44-47, 52, 53, 55, 59-61, 64, 65, 67, 68, 71
- finish-review : self (pas d’outil Agent) · 3 findings (og:image et canonical absents, titre trop long, section à un seul avocat mince) · 3 resolved 0 unresolved

## Comp : questions de reproduction (1280x800)
- Masse : titre et actions à gauche (5 colonnes), plan à droite (7) : tenu.
- Intervalle : filets d’encre de 4 px entre parcelles, grande marge entre les deux colonnes : tenu.
- Entrée : l’œil va à la parcelle bleue « Bail à ferme », puis au titre : tenu.
- Plus grand écart : la comp montrait un bouton « Menu » sur bureau (artefact) ; il n’apparaît que sous 72rem.
- Revue du héros : fix · 1 finding (intervalle trop large entre boutons et plan au téléphone, réduit à `--space-xl`) · 1 resolved.

- 2026-12-24 (révision 1 legacy) : sous 40 rem, le nom du cabinet reste en texte dans l’en-tête à côté du téléphone et de « Menu » ; logo retiré sous 30 rem, forme courte sous 22,4 rem.
