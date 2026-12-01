# ETAT · chez-rouge-legacy · construction-2 (phase 2 sur 3)
## Fait (phase 1 conservée)
Audit, deal/draw, comps, DESIGN.md, contenu, 4 routes, build OK.
## Fait en phase 2
- Hero review : sloplint rendu `--stage hero --url` (0 REFLEX, seul FAIL 34 faux positif, voir DESIGN.md) ; relecture `self` (pas d'outil Agent). Hero en `svh`, tient dans 1440x900 ; h1 19ch, colonnes `42rem auto`.
- Boutons : huit états utiles (hover voile encre en transform, focus-visible encre, active, disabled), sentence case, 48/44 px, un seul primaire rempli (header en contour ; au téléphone la barre sticky est seule remplie).
- Nav : masthead collant 72 px (56 au téléphone), `popover` sous 60rem (Menu / Fermer, Échap, liens 56 px), trait rouge en `scaleX`, skip link conservé.
- Carte : onglets avec Home/End, fondu de panneau (pas au chargement), sans JS tous les panneaux visibles.
- Horaires : jour courant marqué par script (« aujourd'hui », `aria-current="date"`).
- Reveal unique `[data-reveal]` sous `.js`, fallback reduced motion, mesuré. Responsive 60rem / 40rem, `pointer: coarse` 44 px, safe-area. Aucun débordement aux largeurs 320, 375, 768, 1024, 1440 (4 routes).
- Couleurs : neutres à chroma 0,005, voile de backdrop en token. Build `pnpm build:site` OK, noindex + pied KYW + mention sur les 4 pages.
## Reste (phase 3)
Captures complètes par l'agent « captures », Sweep, RAPPORT.md, entrée de `$LOG`, vrai affichage du `data-placeholder` photo de salle (photo cliente absente), éventuel blanc à droite du hero à 1440 (~300 px) à juger sur capture, `waive 8` à reformuler (sloplint le dit malformé : format à vérifier).
## Hypothèses et pièges
Pas de formulaire (réservation = lien Zenchef du client). Pas d'outil Agent : hero review en auto-notation. Le lien « Réalisé par » du paquet footer fait 24 px (non touché). Le tiret de `.hallmark/shots` (localhost-4321-*) est gitignoré. Horaires du bar toujours `.fill`.
