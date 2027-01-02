# ETAT · diabolo-events-raw-skills · phase 3 sur 3 faite (02/01/2027)

## Fait en phase 3
- QA et corrections (voir RAPPORT.md, CONTROLE.md) ; build + verifier-livraison OK.

## Reste
- `pnpm index`, push et publication : session qui clôt (jamais pnpm-lock.yaml).
- Réserves : en-tête mobile 116 px ; socle D partiel ; og en DejaVu.

## Fait en phase 1
- DIRECTION.md, DESIGN.md, PLAN-SECTIONS.md ; site Astro 5 pages (accueil, carte, grand-prix, infos, 404) ; og 1200×630, favicon, apple-touch-icon, JSON-LD, polices 58,4 Ko ; verifier-livraison.mjs.

## Fait en phase 2
- **Mouvement R10** : `src/styles/mouvement.css` (importé par Base.astro), détail dans DESIGN.md § R10.
  - Entrée : la meule pivote sur son bras, le h1 monte par rideau, chapeau et action en décalé, le damier part ; virages de la carte qui se rangent (`--i` par li).
  - Révélation au défilement (CSS scroll-driven `view()`, transform seul) : coulée qui s'écoule, dossards qui roulent, cases de grille (formules, tours, jours) qui se rangent.
  - Signature « racler la chicane » : les 3 Chicane de l'accueil sont devenues des liens vers `carte/#<virage raclettes>` ; survol/focus = bande fromage à bord ondulé qui coule de gauche à droite, tour de roue du dossard, prix qui recule, flèche SVG.
  - Transition de page cross-document : `@view-transition` + `view-transition-name: titre` sur chaque h1, balayage clip-path de la nouvelle page, en-tête fixe. Images à 80/200/320/480/650 ms contrôlées : aucun texte superposé.
  - Survols : 86 liens testés (getComputedStyle avant/après survol), 0 écart (≥ 2 propriétés dont une de forme) ; ajout btn-trait (flèche de forme + translate), logo, liens du pied (translate), nav (translate, lien courant compris), pression `scale .97` sur les boutons.
  - Reduced motion : 0 animation sur les 5 pages (`document.getAnimations()`), `@view-transition` placé dans `no-preference`. Sans JS : tout est peint (aucune opacité au défilement, le site n'a aucun script).
- **Mobile / R17** : héros accueil recomposé à 390×844 (photo 3:2, scrim plus dense sous le sur-titre, em et chapeau réduits) : logo, photo, h1 entier (bas à 471 px) et CTA (bas à 638 px) dans le premier écran. En-tête mobile fixé à 116 px de 360 à 860 px ; `.virages` collant à 116 px (chevauchement de 12 px corrigé) ; `scroll-padding-top` 150/184 px ; liste des virages : padding UA retiré (décalage de 40 px) et fondu à droite comme indice de défilement.
- **Bureau** : scrim en dégradé sur le bord gauche de la photo de tête + ombre du h1 (le h1 chevauche la photo à 1440).
- Build OK (`scripts/q.sh diabolo-events-raw-skills-build node scripts/build-site.mjs sites/diabolo-events-raw-skills`), `verifier-livraison.mjs` OK, scrollWidth = largeur sur les 5 pages à 390 et 1440, glyphes Unicode R21 = 0, aucune erreur console.

## Décisions / hypothèses
- Pas de CTA collant mobile : lieu sur inscription/réservation, pas de commande ; le bouton « Réserver » de l'en-tête collant en tient lieu.
- Transition de page native (cross-document), sans ClientRouter ni JS.
- Révélations en transform seul pour que les captures pleine page (sans défilement) montrent tout le contenu.
