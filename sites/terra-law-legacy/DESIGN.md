**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · /, /avocats/, 8 fiches, /matieres/, /actualites/, /contact/, plus /mentions-legales/ et 404 (déontologie § 7)
- **Before** · Floor 13 FAIL · Reflex 7 · douze tuiles à icône et formules vides ; l’identité bleu nuit, les portraits et les articles datés restent
- **Keeps** · routes, ancres, itinéraire, mobiles et e-mails, formulaire (nom, prénom, e-mail, sujet, message), lien NL, liens vers les articles
- **Files** · créés : sites/terra-law-legacy/ ; supprimé : rien
- **Shape** · macrostructure d’origine gardée (accueil à sections, pages de liste, fiches), draw f1d227 (Split Studio pour le premier écran) · job : joindre un avocat
- **Theme** · brand (bleu nuit #172037 et blanc lus sur le site du cabinet). Dealt puis écartés, seed law-firm-namur-lawyers-df43·8427b6db·2026-12-24·r0 : Grid (outremer et rouge étrangers à la marque), Ink (sarcelle, sans serif), Specimen (papier avoine chaud, contredit le bleu froid)
- **Chrome** · nav : nom à gauche, liens et Contact à droite, sous 60rem, liens et NL dans un menu Popover, Contact reste dans la barre · footer : mast (nom, adresse, liens, BCE)
- **Hero** · Stage, comp c2 (voir comp.md)
- **Signature** · le cadre en galet du cabinet (grands angles opposés) : photo d’ouverture, portraits, bandeau de contact
- **Sections** · Hero, Les associés, Matières, Articles récents, Contact, Pied
- **Material** · réel : 8 portraits, réunion, toges, logo, 11 articles, mobiles ; écarté : 05 (livre), vue aérienne en vidéo (non disponible), 02 (rue non attribuable) ; absent : horaires, honoraires, téléphone général
- **Comp** · c2 reproduite (1280x800). Masse : photo en galet à droite, 7/12, pleine hauteur, identique. Intervalle : titre, chapô, actions, adresse aux mêmes écarts. Entrée : photo puis titre, identique. Plus grand écart : Contact de la nav passé en contour (un seul bouton plein par vue, F4), gardé
- **Hero review** · auto-notation `self` (pas d’outil Agent) : ship, 0 finding ; titre de deux mots gardé (redesign, contenu fixe)
- **Mouvement** · caractère calme, un seul geste : l’image se pose dans son galet (échelle 1,08 vers 1), à l’ouverture pour le premier écran, à l’entrée pour portraits et toges ; aucun texte caché, rien en mouvement réduit
- **Sweep** · phase 3 faite : sloplint 9 URL 0 FAIL, 0 REFLEX, 4 WARN (kept), 59 WAIVED, 10 NOTE

## Approche
Conservés : routes, ordre des sections d’accueil, posture calme. Dérogations : hero Poster vers Stage (visages couverts) ; tuiles vers sommaire et rangs (3, 80) ; carrousel retiré (18) ; vidéo absente. Test miroir : un voisin n’aurait ni ce galet ni ce sommaire de douze matières de droit public.

Variantes du draw refusées : créneaux en boutons, horaires en section (aucune donnée), pied « dernière photo à côté de la réservation » gardé sous la forme du bandeau de contact.

## Système (tokens.css)
- Couleurs : paper oklch(97.6% .004 265), paper-2, paper-3, ink/accent #172037, ink-2 #2b3450, muted #4d566e, rule #c5c9d6, accent-ink oklch(99% .003 265), focus #2b5cd6.
- Polices auto-hébergées : Newsreader 500 (titres), IBM Plex Sans 400/600 (texte, 17 px).
- Rayons : contrôles en pilule, galet `space-lg / space-4xl`, portraits un grand angle.

## Composants
Matières : sommaire à filets sur l’accueil, rangs (nom à gauche, situations et avocats à droite) sur la page. Avocats : portrait, nom, titre ; fiche avec coordonnées, bio, matières, formation, langue, publications. Contact : annuaire des 8 avocats, formulaire qui prépare un e-mail vers l’avocat choisi, honoraires (paragraphe général), aide juridique.

## Retraits et reformulations (métier)
« spécialisés » et « domaines d’expertise » retirés ; « régulièrement » retiré de la bio Beaujean ; « Elle collabore avec » retiré de la bio Baudoin ; matières du seul avocat groupé sur sa fiche uniquement ; un des deux billets homonymes non listé ; téléphone de L. Conroux (annuaire) non repris.

## Sur-utilisation
- [x] 1. Audit avant · preuve : AUDIT.md, `.hallmark/before.txt`
- [x] 2. Deal journalisé, draw f1d227 · preuve : stamp de src/styles/page.css
- [x] 3. Scaffold --brand · preuve : src/styles/tokens.css, base.css
- [x] 4. Deux comps · preuve : .hallmark/comps/c1, c2
- [x] 5. Sloplint statique sur src · preuve : .logs/terra-law-legacy-sloplint.log
- [x] 2. Pas de `transition: all` ni d’animation de géométrie (10a) · preuve : src/styles/page.css:42, :155 (transform, background-color seulement)
- [x] 6. `:focus-visible` partout, instantané (26a, 15) · preuve : page.css:35 ; contour clair sur les surfaces bleu nuit
- [x] 7. Mouvement réduit et contenu visible sans script (27, 62) · preuve : page.css:155-162 sous no-preference, base.css:25 ; aucune opacité à 0 au repos
- [x] 17. Hero en `svh` (6a) · preuve : page.css:75
- [x] 19. Aucun sticky (56) · preuve : grep `sticky` dans src, aucun
- [x] 20. Radios-onglets (53) · sans objet, aucun switcher
- [x] 21. Vidéo de fond (28a, 28b) · sans objet, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : page.css `.js [data-galet]` ; la classe d’attente n’est posée que par src/layouts/Base.astro:55
- [x] 23. États d’input (39a) · preuve : page.css:141 ; repos, survol, focus, erreur (bordure, barre, texte)
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet
- [x] 29. Aucun faux envoi (70) · preuve : src/components/RendezVous.astro, `data-endpoint=""`, mailto composé, bouton inactif sans script (mesuré)
- [x] 30. SVG décoratifs (33) · sans objet, aucun svg en ligne
- [x] 48. Hover : un signal, sur le contrôle (11, 12, 16) · preuve : page.css:46 ; soulignement des liens, aucun toast
- [x] 49. `:active`, `:disabled`, contrôles de 44 à 52 px (26b, 39b) · preuve : page.css:49, :52 ; 0 cible sous 44 px à 375 px
- [x] 56. Un primaire rempli (F4) · preuve : page.css:44, le même bouton inversé sur bleu nuit
- [x] 58. Un conteneur (galet), pilule réservée aux boutons (F7) ; aucun pattern de scroll (F8)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : base.css:3-5, page.css:70
- [x] 72. Responsive : 60rem et 40rem, safe-area, `svh`, aucun débordement de 320 à 1920 sur 9 pages · preuve : .logs/terra-law-legacy-mesure.log
- [x] 73. sloplint --render par --url sur 9 routes : 0 FAIL, 0 REFLEX ouvert, 0 WARN, 58 WAIVED (motifs en tête de page.css) · preuve : .logs/terra-law-legacy-slop.log

### Phase 3
- [x] 1. Point 1 de phase-3.md § 4 · preuve : grep sur src/styles (phase 3) : les 2 seuls hex de page.css sont dans le stamp
- [x] 8. Point 8 de phase-3.md § 4 · preuve : data/avocats/terra-law et contrôle métier sans ALERTE
- [x] 9. Point 9 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 10. Point 10 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 11. Point 11 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 12. Point 12 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [ ] 13. Voir phase-3.md § 4 · raison : NOTE 58 sloplint : 129 mots sur un écran de Matières (liste du cabinet, texte non coupé)
- [x] 14. Point 14 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 15. Point 15 de phase-3.md § 4 · preuve : stamp en tête de src/styles/page.css
- [x] 16. Point 16 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 18. Point 18 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 25. Point 25 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 26. Point 26 de phase-3.md § 4 · preuve : captures 1440, 390 et contrôle 320 (phase 3), aucune image cassée
- [x] 27. Point 27 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 28. Point 28 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 31. Point 31 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log), Newsreader + IBM Plex Sans
- [x] 32. Point 32 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 33. Point 33 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 34. Point 34 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 35. Point 35 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 36. Point 36 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 37. Point 37 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 38. Point 38 de phase-3.md § 4 · preuve : waive 23 (tête de page.css) : bleu nuit du cabinet, posture committed
- [x] 39. Point 39 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 40. Point 40 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 41. Point 41 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 42. Point 42 de phase-3.md § 4 · preuve : waive 77, 78, 79 (tête de page.css)
- [x] 43. Point 43 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 44. Point 44 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 45. Point 45 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 46. Point 46 de phase-3.md § 4 · preuve : captures 1440, 390 et contrôle 320 (phase 3) : pied avec adresse et contact
- [x] 47. Point 47 de phase-3.md § 4 · preuve : DESIGN.md § Chrome
- [x] 50. Point 50 de phase-3.md § 4 · preuve : aucune icône dans le site, captures 1440, 390 et contrôle 320 (phase 3)
- [x] 51. Point 51 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 52. Point 52 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 53. Point 53 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 54. Point 54 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 55. Point 55 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 57. Point 57 de phase-3.md § 4 · preuve : sans objet : ni prix ni horaires
- [x] 59. Point 59 de phase-3.md § 4 · preuve : sans objet : ni avatar ni Lottie
- [x] 60. Point 60 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 61. Point 61 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 62. Point 62 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 64. Point 64 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 65. Point 65 de phase-3.md § 4 · preuve : captures 1440, 390 et contrôle 320 (phase 3)
- [x] 66. Point 66 de phase-3.md § 4 · preuve : lang, title et description par page (audit.mjs 0 FAIL, QA-build.md)
- [x] 67. Point 67 de phase-3.md § 4 · preuve : captures 1440, 390 et contrôle 320 (phase 3)
- [x] 68. Point 68 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log) ; corps mesuré ≥ 17 px hors pied KYW
- [x] 69. Point 69 de phase-3.md § 4 · preuve : tokens.css en OKLCH, sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 70. Point 70 de phase-3.md § 4 · preuve : sloplint --render 9 URL, phase 3 : 0 FAIL, 0 REFLEX (.logs/terra-law-legacy-sloplint.log)
- [x] 71. Point 71 de phase-3.md § 4 · preuve : photos du cabinet seules, captures 1440, 390 et contrôle 320 (phase 3)
