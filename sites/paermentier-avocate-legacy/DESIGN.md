# DESIGN · Christine Paermentier & Aline Comps · legacy

**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** · full · 1 page d'origine (/) ; ajouts obligatoires : /mentions/, 404
- **Before** · 174 FAIL, 40 REFLEX (code Wix compris) ; les deux fiches colorées sont claires et restent
- **Keeps** · turquoise, prune, esperluette, page unique, champs Nom / E-mail / Objet / Message, téléphone, fax, adresse
- **Files** · create : src/ (Base, Nav, Colophon, index, mentions, 404, site.ts, tokens, base, page.css) ; delete : aucun
- **Shape** · conservée : one-page (draw fcd8ef « Conversational FAQ » refusée : aucune FAQ dans le dossier) · job : book, l'action est l'appel
- **Theme** · brand (couleurs lues sur le site actuel) : pas de deal, la marque du cabinet prime ; police Schibsted Grotesk auto-hébergée (l'origine était l'Helvetica par défaut de Wix)
- **Chrome** · nav : barre simple, noms, trois ancres, téléphone (bannière rétractable du draw écartée : page courte) · pied : letter close (draw)
- **Hero** · Counter (draw) : les deux noms, puis « Appeler »
- **Signature** · l'esperluette sur la couture entre l'aplat turquoise et l'aplat prune
- **Sections** · Hero (duo) · Matières (Rows) · Rendez-vous (statement sur aplat turquoise) · Contact (lieu et formulaire) · Letter close
- **Material** · réel : noms, années 1999 et 2014, six matières, adresse, téléphone, fax, BCE · images : aucune · absent : e-mail, horaires, portraits, tarifs, barreau officiel
- **Comp** · 2 construites, c2 (voir comp.md)
- **Sweep** · phase 3 (statique sur src : 1 FAIL et 1 REFLEX corrigés ; rendu à passer)

## Approche
- Macrostructure : page unique de cabinet, deux fiches puis contact. Empreinte : Heading grotesque 800 | Body même famille | Divider filet | Button rectangle plein | Image aucune | Reveal aucun.
- Posture : calme, sans scroll narratif.
- Dérogations : photo de stock retirée (83) ; carte Google intégrée remplacée par un lien (tiers, poids) ; faux envoi remplacé par `method="dialog"` et `data-endpoint=""` (70).
- Test miroir : un voisin avec deux associés obtiendrait un duo ; l'esperluette et les deux couleurs viennent de ce cabinet, et les matières sont marquées par la couleur de l'avocate.

## Format (tokens.css)
- Couleurs : paper blanc, ink prune très sombre, accent prune `oklch(42.5% 0.027 319)`, turquoise `oklch(72.4% 0.106 197)` (surface seulement, texte encre), teal `oklch(48.7% 0.072 196)` (esperluette, focus).
- Type : Schibsted Grotesk 400 à 900, corps 17 px, titres `--text-display` et `--text-section`.
- Espace : échelle 4 px du scaffold ; rayon 4 px ; aucune ombre.

## Composants
- Matières : Rows (layout.md § 5), nom à gauche, avocate et pastille carrée de sa couleur à droite.
- Signature (phase 2) : l'esperluette est posée SUR la couture (verticale en bureau, horizontale au téléphone) ; chaque moitié prend la couleur de l'aplat d'en face (`.duo__et::before/::after`, texte lu une fois).
- Motion (phase 2) : une seule entrée, les deux moitiés de l'esperluette se rejoignent (600 ms, 150 ms de délai, `transform` seul, CSS sans script, coupée en mouvement réduit). Aucun reveal au scroll. Survol : soulignement épaissi sur les liens, fond sur les boutons.
- Nav (phase 2) : une ligne 64 px ; sous 60rem, Popover natif « Menu » (ancres + téléphone) ; sous 40rem, noms de famille seuls (nom complet en `aria-label`).
- Graisses : 400 et 800 seulement.
- Avocates : dans le hero (nom, « Avocate depuis … ») ; pas de section de portraits.
- Horaires : aucun (non publiés) ; « Consultation uniquement sur rendez-vous ».
- Honoraires : paragraphe général (déontologie § 5), aucun montant.
- Formulaire : étiquettes, validation au blur puis à la saisie, `aria-invalid` et aide par champ, mise en garde au-dessus du bouton, « Rien n'a été envoyé », repli `noscript`.
- Pied : letter close, puis KywFooter.

## Sur-utilisation
- [x] 1. Audit avant refonte · preuve : AUDIT.md, .hallmark/before.txt
- [x] 2. Draw tiré et journalisé · preuve : fcd8ef, .hallmark/log.json
- [ ] 3. Deal de thème · answered : marque du cabinet (brand-truth), scaffold --brand
- [x] 4. Scaffold et stamp · preuve : src/styles/page.css:1
- [x] 5. Comps · preuve : comp.md, .hallmark/comps/
- [x] 6. Sloplint statique · preuve : .logs/paerm-sloplint-src.log

### Phase 2
- [x] 2. Pas de `transition: all` ni d'animation de géométrie · preuve : page.css:58, sloplint 0 FAIL
- [x] 6. `:focus-visible` partout, instantané · preuve : base.css:6
- [x] 7. Mouvement réduit et contenu visible sans script · preuve : page.css:58, base.css:25, contrôle Playwright (`animationName: none`)
- [x] 17. Hero en `svh` · preuve : page.css:45
- [x] 19, 20, 21, 22, 24. Sans objet : ni sticky, ni onglets, ni vidéo, ni reveal au scroll, ni tooltip
- [x] 23. États d'input sur trois canaux · preuve : page.css:94
- [x] 29. Aucun faux envoi · preuve : index.astro:48 (`data-endpoint=""`, `method="dialog"`)
- [x] 30. Aucun SVG décoratif · preuve : src
- [x] 48, 49. Un signal au survol, `:active`, `:disabled`, contrôles de 44 px et plus · preuve : page.css:26-28
- [x] 56, 58. Un seul primaire rempli par écran (Appeler), Envoyer en bas de page ; aucune carte ni pilule · preuve : .hallmark/shots
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : base.css:5
- [x] 72. Responsive 60rem / 40rem, sans défilement horizontal de 320 à 1920 · preuve : contrôle Playwright
- Sloplint statique et rendu : 0 FAIL, 0 REFLEX. WARN 49 (nom en nav : `nowrap` posé en CSS, non vu par la passe statique), NOTE 58 (h1 = les deux noms et les années), waive 23 (les deux aplats de la marque).
- Hero review : `self` (pas de sous-agent dans cette session).

### Phase 3 (QA, auto-contrôle : pas de sous-agent dans cette session)
- [x] 1, 18. Couleurs en tokens, ni `#000` ni `#fff` hors tokens · preuve : grep page.css = 0 (hors commentaires)
- [x] 3, 4, 5. Aucun italique, `overflow-x: clip`, `minmax(0, 1fr)` · preuve : base.css:2, page.css
- [x] 8, 28. Rien d'inventé, aucun tiret long, liste 19 · preuve : grep déontologie vide sur dist, comptage des tirets = 0
- [x] 9, 10, 11. Ni eyebrow ni capitales trackées, ni « A · B · C », ni dégradé violet, emoji ou faux navigateur · preuve : .hallmark/shots
- [x] 12, 13, 14, 27. Hero avec action visible, conteneur 1440 / 64, aucun lien replié · preuve : shots 1280 à 1920 ; NOTE 58 (90 mots sur /mentions/)
- [x] 15, 16, 25, 26. Stamp en tête, sloplint rendu 0 FAIL 0 REFLEX, axe 0 violation sur /, /mentions/, 404, aucune image
- [x] 31, 32, 33, 34, 35. Schibsted Grotesk seule, mesure 65ch, sans carte, posture Counter, forme conservée
- [x] 36, 37, 38, 39. Coutures variées, `--space-*`, accent : waive 23 (aplats de la marque), ni glow ni crème et serif
- [x] 40, 41, 42, 43, 44, 45. Pas de mot accentué, pas de mono, titres à l'échelle, aucune illustration ni compteur · preuve : shots
- [x] 46, 47, 50, 51, 52. Clôture sur coordonnées, chrome nommé, sans icône ni texte décoratif · preuve : Colophon.astro ; le téléphone est répété volontairement (nav, hero, rendez-vous, pied)
- [x] 53, 54, 55, 57. Ni appareil ni gradient text ; guillemets et `balance`/`pretty` ; chiffres tabulaires sur le téléphone
- [x] 59, 60, 61, 62. Ni avatar ni Lottie, soulignement ≤ 2px, aide `1lh`, invariants de page
- [x] 64, 65, 66, 67. Ni sliver ni orphelin, niveaux de titres suivis, `lang`, title, description, rien de caché à 375 hors prénoms dans la nav
- [x] 68, 69, 70. Type, OKLCH, un axe, aucune ombre · preuve : tokens.css
- [x] 71. Sans objet : aucune image

## Révision 1 (24/12/2026)
- Hauteur du hero bureau ramenée à `min(100svh - 17rem, 44rem)` (au lieu de `100svh - 4rem`, 60rem) pour que « Matières » s'amorce dès le premier écran (R6). Duo et esperluette inchangés.
- Adresse (lien carte) dans le pied du hero (R1) ; avis « pas d'envoi » au-dessus du formulaire (R4).
