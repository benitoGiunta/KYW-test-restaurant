# d14 « Tableau ouvert » : état

## Fait (phase 1, structure et contenu)
- `DESIGN.md`, polices locales (Martian Mono, Supreme), tokens charbon et laiton.
- 13 pages : `/`, remplacement-tableau, conformite-rgie, depannage, domotique, travaux (ajoutée : 14 services, méthode
  bornes, marques, maintenance), realisations (12 fiches, filtres, zoom), tarifs, devis, faq, certifications, zone, 404.
- Signature : `components/Notice.astro` en tête de 11 pages ; `Fiche.astro` pour les réalisations.

## Fait (phase 2, signature et mouvement, 23/12)
- `src/motion/vue.ts` (partagé Notice + fiches) : zoom GSAP `to()` 600 ms `power3.inOut` (xPercent/yPercent/scale lus
  dans `data-vue`, calculés au build par `lib/zoom.ts`), changement de photo en fondu puis approche, repère qui naît au
  centre de la zone et s'ouvre, étiquette posée contre le repère avec filet laiton qui pointe l'organe (sous le repère,
  au-dessus s'il touche le bas ; alignée à droite si la zone est dans la moitié droite), révélée par découpe depuis le
  repère. Interruptible (timeline tuée au clic suivant). Plus de transition CSS sur calque/repère.
- Entrée de chaque Notice : HTML servi zoomé (LCP intact) ; avec JS + mouvement, la classe `is-large` le tient en plan
  large, puis l'intro du moteur zoome sur l'organe ouvert (1,3 s expo.inOut). Ancre `#organe` : ouvre directement.
- < 1000 px : photo épinglée sous l'en-tête (44svh) ; la ligne ouverte défile juste sous la photo. Vérifié 390 et 360 :
  0 débordement, 0 élément de main hors écran, 0 erreur console.
- HD : `sizes` passe à `(min-width:1000px) 140vw, 320vw` (case × zoom 3,2) 1,8 s après chargement ou au premier clic.
- Transition entre pages « porte » : panneau surface à chant laiton qui balaie de gauche à droite (0,6 + 0,65 s).
  Rideau `--c-curtain` = surface (au lieu du blanc).
- États par rôle : boutons = fond laiton qui monte du bas (`btn--plein` : fond clair), `:active` 0,97 ; nav = filet
  tiré de gauche ; liens = soulignement qui s'épaissit ; lignes de notice = libellé qui glisse de 0,4 rem, signe + qui
  pivote en −, filet laiton au-dessus de la ligne ouverte. Hovers sous `@media (hover: hover)`, mêmes états au focus.
- Entrées de l'accueil (cahier) : Remplacer `up`, Garanties `fade`, Questions `clip` (dépliage) ; Conformité et Devis
  sans entrée. Aucun SplitText.
- Mouvement réduit : vue posée sans animation, pas d'intro, fondu 0,2 s du moteur entre pages, défilement instantané.
- Décisions : épinglage = photo sticky (desktop et mobile), pas d'ouverture des lignes au défilement (l'accordéon reste
  piloté par le visiteur, aucune capture de molette) ; pas de mouvement au repos (cahier : idle « aucune », le site vit
  par ses hovers et sa signature). « Retire un accessoire » : chant laiton gauche du rideau retiré (seul le bord
  d'attaque reste).
- Planche contre l'étalon span faite (captures ciblées, port 4526) : même logique objet-tableau sur fond sombre piloté
  par l'accordéon ; la photo du client est plus nette au zoom grâce au `sizes` corrigé.
- Build : `scripts/q.sh d14-build node scripts/build-site.mjs gabarits/installation-electrique-d14` passe. Non commité.

## Reste (phase 3)
- Captures et audit complets (en-tête à 640-1240 px, contraste, CLS, LCP mobile), `apercu.png`, `FICHE.md`, `RAPPORT.md`.
- À surveiller : nav desktop serrée (8 liens + téléphone + Devis) ; `.etiquette` à 0,75 rem sur photo (contraste laiton
  sur charbon OK, texte charbon sur laiton) ; le défilement automatique après ouverture en mobile utilise Lenis 1,4 s.

## Points d'attention
- La photo active est zoomée dès le HTML (accueil : différentiel Q1) ; image préchargée sur l'accueil seulement.
- Sans JS, toutes les lignes sont ouvertes ; étiquette placée par variables CSS calculées au build.
- Données d'exemple : certifications « à confirmer » (marqué). Rôle de K1/K2 dit inconnu ; aucun calibre ni mA.
- `dimensions` reste indexé sur `photos/<nom>.webp` (clé logique), les fichiers sont les variantes suffixées.
- Le plan de zone repose sur des coordonnées géographiques de communes écrites dans `zone.astro`.

## Phase 3 (QA) : faite
- Corrigé : LCP mobile (HD au premier geste), pied d'entreprise en `<section>`, étiquettes du plan de zone. `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits. Build passé. Non commité.

## Révision 1 (23/12) : faite — voir `REVISION-1.md`
- F1 appel mobile (`.header__appel`), F2 ×7 (variantes 2800 des tableaux, `Notice variante="gauche"` + dépannage sur les
  disjoncteurs, FAQ +/− et colonne gauche, formulaire en 3 étapes avec zones de dépôt et date jj/mm/aaaa, délai/visite et
  frais de déplacement marqués « à confirmer », consignes « en attendant » marquées illustratives, fiches « commune et
  année non publiées »), F3 #10 et #11. Non fait : F3 #9 (`reduced.moving`, piste : bascule HD à 1,8 s).
- Build passé. Non commité.
