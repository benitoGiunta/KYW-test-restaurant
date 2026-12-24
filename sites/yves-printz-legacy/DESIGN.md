**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Marque conservée (bleu nuit, bronze, Lato, serif, logo).
- Before : voir AUDIT.md (15 FAIL, 7 REFLEX).
- Keeps : routes (voir plan), contenu vérifié, liens tel, mailto, LinkedIn, conditions générales PDF, champs du formulaire.
- Files : sites/yves-printz-legacy/src (Base, Nav, Pied, Tete, 9 pages, site.ts, tokens/base/page.css).
- Shape : conservée (multipage, photo puis matières, avocat, honoraires). Split Studio du tirage limité à l'ouverture.
- Theme : brand. Tirage `law-firm-namur-lawyer-cab8·8427b6db·2026-12-24·r0`, écarté en entier : Editorial (encre chromatique verte), Vellum (parchemin et blackletter), Grid (bleu et rouge suisses) remplaceraient la marque du cabinet (redesign.md : la marque reste).
- Chrome : barre de nuit collante, forme edge-aligned (logo à gauche, liens et téléphone à droite), menu Popover sous 60rem ; pied « letter close ».
- Hero : Stage (nom, phrase, deux actions, photo du bureau).
- Signature : le bureau réel (tête sculptée, lampe, plateau de verre) sur fond de nuit ; au chargement, la lampe du bureau s’allume (voile percé sur la lampe, 1,6 s, caractère calm).
- Sections : accueil = ouverture, index des matières, avocat, valeurs, honoraires (sans montant), pied.
- Material : 4 photos du client et son logo ; aucune photo de banque.
- Comp : c1 (texte à gauche, photo à droite), voir comp.md.
- Sweep : 0 FAIL, 2 WARN écartés, 0 REFLEX ouvert (phase 3).

## Approche
Macrostructure : index de matières multipage. Empreinte `Heading serif | Body Lato | Divider filets | Button plein bronze, coins 4 px | Image photo cadrée | Reveal : lampe (accueil), filet de matière (Activités)`.
Test miroir : un voisin n'aurait pas ce bureau ni ce pied en forme de lettre.
Draw 2cf55b, échanges : heures, créneaux et carte à onglets refusés (aucun horaire ni agenda publié, pas de carte) ; nav « banner over retracting bar » écartée (banner over bar déjà dans les 3 derniers logs) au profit d’edge-aligned.

## Tokens (src/styles/tokens.css)
| Rôle | Valeur |
| --- | --- |
| paper / paper-2 | #f7f5f1 / #eeeae3 |
| ink / muted | #0d1e32 / #4d5a6b |
| accent (texte sur clair) | #7d5429 (bronze du client #a0713d assombri pour AA) |
| night / bronze-light | #0d1e32 / #d3a873 |
| display / body | Spectral 600 / Lato 400, 700 ; corps 1.125rem |
| rayon | 4px ; ombres : aucune |

## Composants
Matières : Index sur l'accueil, sections à deux colonnes avec liste de situations (layout.md § 5). Avocat : portrait 640 px au plus, registre daté. Honoraires : tableau des frais, montants avec leurs conditions, jamais sur l'accueil. Contact : formulaire mailto (data-endpoint vide, validation au blur puis à la saisie, champs d’origine plus un select facultatif de matière), mise en garde au-dessus du bouton. Boutons : une recette pleine, une au trait ; pas d’état de chargement ni de succès (rien n’est envoyé par le site).

## Sur-utilisation
- [x] 1. Audit avec sloplint --before · preuve : .hallmark/before.txt
- [x] 2. Deal avec le journal partagé · preuve : AUDIT.md, .logs/yp-deal.log
- [x] 3. Draw job book · preuve : stamp de page.css (2cf55b)
- [x] 4. Scaffold --brand full · preuve : src/styles/tokens.css
- [x] 5. Stamp et critique en tête · preuve : src/styles/page.css:1
- [x] 6. Deux comps capturées · preuve : .hallmark/comps/planche.png
- [ ] 7. Lecture complète des références (genre editorial, craft, imagery) · raison : plafond de réponses, à faire en phase 2 et 3
- [x] 8. theme.mjs log dans le journal partagé · preuve : .hallmark/log.json (phase 3)
- [x] 9. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : src/styles/page.css:143,172 ; sloplint 0 FAIL
- [x] 10. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : base.css:6, page.css:119,183
- [x] 11. Repli mouvement réduit, contenu visible sans script (27, 62) · preuve : page.css:163,172-174 ; base.css:25 ; opacité 0 du voile mesurée en reduce
- [x] 12. Hero en svh (6a), breakpoints en rem, safe-area · preuve : page.css:160, base.css:23
- [x] 13. Sticky non superposés (56) · preuve : .colle sous l'en-tête (page.css), scroll-padding-top
- [x] 14. États d'input (39a) et aucun faux envoi (70) · preuve : page.css:183-185, src/pages/contact.astro (status)
- [x] 15. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : page.css:144-146 ; mesure 320 à 1280 sans cible < 44 px (hors un lien dans une phrase)
- [x] 16. Hover : un signal, sous (hover: hover), pas de toast · preuve : page.css:147
- [x] 17. Un primaire rempli par écran (F4), rayon 4 px, pas de pilule (F7) · preuve : captures du hero
- [x] 18. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:3-5
- [x] 19. Hero review · preuve : comp.md § Reproduction (auto-notation, pas d'outil Agent)
- [x] 20. sloplint --render sur les 8 routes : 0 FAIL, 0 REFLEX ouvert · preuve : .logs/yp-slall.log ; waivers 44c, 77, 78 en tête de page.css
- [ ] 21. Radios-onglets, vidéo de fond, tooltip, auto-rotation (53, 28, 17, 18) · sans objet : aucun de ces composants

## Checklist de phase 3 (numéros de phase-3.md § 4, notés P3-n)
- [x] P3-1, 14, 18, 25, 31, 32 : tokens, conteneur, neutres teintés, contraste AA, Spectral et Lato · preuve : src/styles/tokens.css, sloplint --render 0 FAIL
- [x] P3-3, 4, 5, 26, 27 : pas d'italique, clip, minmax, images chargées, boutons sur une ligne · preuve : captures 390 et 1440 (phase 3), sloplint
- [x] P3-8, 46, 52 : rien d'inventé, clôture coordonnées et rendez-vous, aucun slot vide · preuve : RAPPORT.md § 5 (grep déontologie)
- [x] P3-9, 10, 11, 28, 39, 40, 41 : pas d'eyebrow ni de motif générique ; « Découvrir » remplacé · preuve : src/pages/index.astro, sloplint
- [x] P3-12, 34 : hero entier à 1280x800 · preuve : comp.md § Reproduction
- [x] P3-13 : sweep fait ; 5 NOTE 58 (127 à 153 mots par écran en pages intérieures) écartées : textes du cabinet et listes
- [x] P3-15, 16 : stamp et waivers en tête de CSS ; 0 FAIL, 0 REFLEX, render tourné · preuve : .logs/sloplint.log
- [x] P3-33, 35, 36, 37, 38, 42, 43, 44, 45, 47 : gates jugées sur captures (waivers 77, 78 motivés) · preuve : page.css, .hallmark/shots (auto-jugement)
- [x] P3-50, 51, 53, 54 : pas d'icônes, de texte décoratif, de cadre d'appareil ni de dégradé · preuve : src/
- [x] P3-55, 57, 59, 60, 61, 62, 64, 65, 66, 67 : finitions · preuve : sloplint Finish sans point ouvert, captures
- [x] P3-68, 69, 70, 71 : deux familles, photos du client, aucune ombre, aucun filtre inversé · preuve : tokens.css, page.css
- [ ] P3-finish : revue par sous-agent frais · raison : pas d'outil Agent, auto-revue
