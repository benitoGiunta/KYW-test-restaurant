# DESIGN · Avocats Evrard · legacy

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : AUDIT.md. Keeps : faits, liens tel et mailto, les deux portes, bleu du logo, PT Sans. Files : src/.
- Shape : accueil à deux portes puis pages par parcours (kept). Empreinte : Overpass | PT Sans | filets | bouton plein bleu | photo en bandeau | un reveal (le trait de la route).
- Posture couleur : committed (bleu du logo en aplats : panneaux, appel) ; motion : calm.
- Theme : brand (bleu du logo #0d539b). Deal road-traffic-law-firm-0ee8 r0 écarté : Coral (matière papeterie), Console (fond sombre, public en stress), Dose (vert pharmacie) ; le logo impose la marque.
- Chrome : barre à logo à gauche et bouton téléphone ; pied en colophon puis pied KYW.
- Hero : Index, titre à gauche, deux panneaux à droite.
- Signature : les portes d'origine deviennent des panneaux de direction sur un poteau.
- Sections (accueil) : cabinet, tribunal de police (rangées), cinq étapes (route numérotée), autres matières, lieux et horaires, appel.
- Material : photos du site du cabinet (route, casque et vélo, Namur de nuit) ; véhicule accidenté et portrait de banque écartés. Correction 1 (24/12) : photos de banque route et casque/vélo retirées ; seule Namur de nuit reste.
- Comp : 2, c2 (comp.md). Draw fe156c, refusés : Conversational FAQ, search-led bar, mast, sticky booking bar, Switcher de menu (shape et nav conservées, pas de réservation en ligne).

## Approche
Macrostructure conservée (hub à deux parcours), posture calme. Trois domaines fusionnés en un : /, infractions/, victimes/, autres-matieres/, contact/, mentions/ (avec vie privée).
Test miroir : les panneaux et les étapes en route ne conviennent qu'à un cabinet de roulage.
Dérogations : cookies supprimés ; formulaire data-endpoint="" sans envoi.

## Tokens (depuis src/styles/tokens.css)
```css
--color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);
--color-paper: oklch(98.6% 0.004 250); --color-paper-2: oklch(95.6% 0.012 250); --color-paper-3: oklch(92% 0.02 250);
--color-ink: oklch(23% 0.035 255); --color-ink-2: oklch(34% 0.035 255); --color-muted: oklch(46% 0.03 255);
--color-rule: oklch(86% 0.018 250);
--color-accent: oklch(44% 0.135 254); --color-accent-ink: oklch(99% 0.004 250); --color-focus: oklch(56% 0.17 254);
--font-display: "Overpass", ui-sans-serif, sans-serif; --font-body: "PT Sans", ui-sans-serif, system-ui, sans-serif; --font-outlier: var(--font-body);
```
Corps 18 px (texte secondaire 17 px), conteneur 1280 px, rayon 10 px.

## Composants
Matières en rangées (nom, phrase) ; parcours en liste numérotée reliée ; horaires en dl, jour fermé atténué ; lieux en trois colonnes ; photos en bandeau ; cibles 44 px.

## Sur-utilisation
- [x] 1. Audit avant refonte · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. Deal et draw journalisés · preuve : .hallmark/log.json, draw fe156c
- [x] 3. Deux comps · preuve : comp.md, .hallmark/comps/planche.png
- [x] 4. Stamp en première ligne · preuve : src/styles/page.css:1
- [x] 5. sloplint sur src sans FAIL ni REFLEX (3 WARN) · preuve : .logs/evrard-sloplint-src.log ; rendu à confirmer en phase 2

## Phase 2 : motion, états, mobile
- Signature : poteau planté jusqu'au bas du premier écran (bureau) ; les panneaux avancent de 10 px dans leur direction au survol et au focus.
- Reveal unique : le trait entre les cinq étapes se trace (verticale, puis horizontale dès 75rem) ; textes et numéros toujours visibles.
- Nav edge-aligned ; sous 60rem, menu popover (Échap, sans script) ; téléphone toujours dans la barre.
- Formulaire : data-endpoint="", novalidate, erreurs au blur puis à l'input, bouton désactivé sans script.
- Comp c2 (1280x800) : Masse, titre à gauche et deux panneaux à droite, reproduite ; Intervalle, colonnes 7/5, reproduit ; Entrée, aucune (hero peint d'emblée). Plus grand écart : le poteau va désormais du bandeau au bas de l'écran (voulu : vide sous le hero, gate 79).
- hero-review (self, pas d'outil Agent) : ship · 0 finding bloquant (captures .hallmark/shots/*-hero-*.png).
- Waiver : gate 3 (le filet épais est le poteau). WARN laissés : 23 (pastilles numérotées), F4 (.btn--inverse = le même primaire inversé sur fond bleu).

## Sur-utilisation, phase 2
- [x] 2. Pas de transition all ni de géométrie (10a) · preuve : src/styles/page.css (translate, transform seuls)
- [x] 6. :focus-visible partout (26a, 15) · preuve : src/styles/base.css, contrôle Tab (8 arrêts, outline solid)
- [x] 7. Reduced motion et sans script (27, 62) · preuve : contrôle Playwright, trait à transform none
- [x] 17. Hero en svh (6a) · preuve : src/styles/page.css, min-height du .hero bureau
- [x] 19. Aucun sticky (56) · preuve : src/styles/page.css
- [x] 22. Reveal sous .js seulement · preuve : src/styles/page.css, .js .etapes[data-reveal]
- [x] 23. États d'input (39a) · preuve : src/styles/page.css, .form
- [x] 29. Aucun faux envoi (70) · preuve : src/pages/contact.astro
- [x] 30. Aucun SVG décoratif dans les pages (33) · preuve : src/
- [x] 48. Un signal de survol par élément (11, 12, 16) · preuve : src/styles/page.css, @media (hover: hover)
- [x] 49. :active, :disabled, contrôles 44 px et plus (26b, 39b) · preuve : contrôle 320 à 1280, aucune cible sous 43 px hors liens en ligne
- [x] 56. Un primaire rempli (F4) · preuve : WARN F4 expliqué ci-dessus
- [x] 58. Une recette de conteneur, un pattern de scroll (F7, F8) · preuve : rayon 10 px, un seul reveal
- [x] 63. ::selection, caret, scrollbar (F16) · preuve : src/styles/base.css
- [x] 72. Responsive : 60rem et 40rem (plus 75rem route, 23rem barre), safe-area · preuve : scrollWidth sans débordement à 320, 375, 961, 1024, 1280

## Sur-utilisation, phase 3
- [x] 1. Tokens seuls · preuve : grep couleurs hors tokens dans page.css = 0
- [x] 3. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 4. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 5. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 9. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 10. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 11. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 14. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 18. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 25. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 27. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX
- [x] 8. conforme · preuve : grep § 9 et RAPPORT.md § 5
- [x] 28. conforme · preuve : grep § 9 et RAPPORT.md § 5
- [x] 12. conforme · preuve : captures 1440x900 et 375 ; 58 en NOTE (mots du cabinet)
- [x] 13. conforme · preuve : captures 1440x900 et 375 ; 58 en NOTE (mots du cabinet)
- [x] 26. conforme · preuve : captures 1440x900 et 375 ; 58 en NOTE (mots du cabinet)
- [x] 15. conforme · preuve : src/styles/page.css en tête ; sloplint --render, 0 FAIL / 0 REFLEX
- [x] 16. conforme · preuve : src/styles/page.css en tête ; sloplint --render, 0 FAIL / 0 REFLEX
- [x] 31. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 32. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 33. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 34. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 36. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 37. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 38. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 39. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 40. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 41. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 42. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 43. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 44. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 45. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 46. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 47. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 50. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 51. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 52. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 53. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [x] 54. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; waivers 3, 44c, 77
- [ ] 35. Forme comparée aux trois derniers logs : non vérifiée ligne à ligne ; forme du site d'origine conservée (kept)
- [x] 55. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 57. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 59. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 60. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 61. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 62. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 64. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 65. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 66. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 67. conforme · preuve : sloplint --render, 0 FAIL / 0 REFLEX ; WARN expliqués au rapport
- [x] 68. conforme · preuve : tokens.css, § Tokens, captures
- [x] 69. conforme · preuve : tokens.css, § Tokens, captures
- [x] 70. conforme · preuve : tokens.css, § Tokens, captures
- [x] 71. conforme · preuve : tokens.css, § Tokens, captures

- Révision 1 : polices auto-hébergées (public/fonts/) à la place de Google Fonts (vie privée) ; image Open Graph typographique (public/og.jpg).
