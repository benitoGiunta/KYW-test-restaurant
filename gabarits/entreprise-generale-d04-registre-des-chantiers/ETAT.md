# d04 · Registre des chantiers : état

## Fait (phase 1, 22/12/2026)
- Copie du socle, paquet `gabarit-entreprise-generale-d04-registre-des-chantiers`, Switzer auto-hébergée, loader retiré.
- `site.ts` : `typeLibelle`, `metiers`, `phases` (lues photo par photo), `couverture` ; marque « * » + mention sous le
  registre et sur chaque fiche.
- Photos : variantes 640/960 px (<= 80 Ko) dans `public/photos/r/`, `Photo.astro` avec srcset.
- Pages : accueil-registre (tri Numéro/Type/Phase sans filtre, zone, 4 lignes, devis court), 7 fiches, services,
  entreprise, devis (préremplissage `?type=&projet=&commune=`), 404 « ligne vide ». DESIGN.md. Build OK.
- Aperçu au survol : version CSS (clip-path) sous `html.motion` + pointeur ; sinon vignette fixe.

## Fait (phase 2, 22/12/2026)
- Ligne -> fiche : morph natif View Transitions (Astro ClientRouter) de la vignette vers la photo d'en-tête
  (`photo-<slug>`) et du type vers le cartouche (`type-<slug>`), bureau et 390 px ; plus de rideau (`motion/setup.ts`),
  fondu papier 0,25 s seulement sans View Transitions. Racine : l'ancienne page sort en 0,18 s, la nouvelle entre à
  0,22 s (jamais deux pages lisibles superposées) ; en-tête nommé `entete` (fixe pendant la transition).
- `engine/astro.ts` : décode l'image `fetchpriority=high` de la page suivante avant la capture (plafond 600 ms).
- « Réalisation suivante » : nom `type-<slug>` posé au clic seulement (`data-vt`), sinon le registre ferait voler une
  autre ligne vers le bas de la fiche.
- Retour fiche -> registre : la photo revient dans sa ligne (aperçu rouvert 1,3 s, classe `est-retour`, `depuis`).
- Registre : entrée ligne à ligne (intro, bureau) ou au défilement (mobile, opacité seule), jamais h1 ni 1re vignette ;
  tri en Flip GSAP (0,75 s expo.inOut) ; aperçu qui suit le pointeur en x (quickTo, colonnes 5-12) et s'ouvre en
  clip-path de haut en bas avec image 1,12 -> 1 ; n° en bleu pierre sur la ligne active.
- Fiche : cartouche posé ligne à ligne en CSS (h1 jamais animé), vues en `data-reveal="clip"`.
- Reduced motion : animations View Transitions à zéro, ni Flip ni entrées, vignettes fixes. Vérifié en navigateur
  (port 4506) : survol, tri, morph aller/retour, suivante, mobile, réduit ; 0 erreur console. Build OK.
- Planche à deux avec builtenvirons : tient sur la composition et la typo ; décision : rien au repos (le registre est
  un instrument, pas une vitrine animée).

## Reste
- Phase 3 : captures complètes, apercu.png, FICHE.md, RAPPORT.md ; og.jpg est celui du socle.
- À vérifier en QA : libellés à fond papier sur l'aperçu (lisibles, un peu « étiquettes ») ; ordre clavier du tri
  collé en bas en mobile ; navigateurs sans View Transitions (fondu papier).

## Pièges et écarts
- « Filtre actif repris dans le formulaire » : le registre trie sans filtrer, rien à reprendre ; la fiche transmet le
  type de travaux et le titre du projet (commune inconnue au dossier).
- Mobile : tri collé en bas (`order: 3`), donc avant la liste dans l'ordre clavier : à vérifier en QA.
- Aperçu : les libellés ont un fond papier pour rester lisibles sur la photo ; ne pas le retirer sans revoir le contraste.
- Photos portrait (transformation) : recadrées 4:3 au registre, ratio conservé en fiche.
- Libellés « Transformation », « Abords », « Garage et piscine » repris des albums du client, `type` des données inchangé.
- `pnpm-lock.yaml` (racine) modifié par l'install ; rien n'est commité.
- Ne jamais remettre `transition:animate` sur `<html>` : Astro donne alors à la racine un nom différent par page
  (non apparié), les deux pages se fondent 0,7 s l'une sur l'autre.
- Les tweens d'entrée du registre finissent par `clearProps` : un `transform` résiduel sur une cellule crée un contexte
  d'empilement et fait passer les libellés (z-index 2) sous l'aperçu.

## Phase 3 (22/12/2026) : terminée
QA passée (voir RAPPORT.md), apercu.png, FICHE.md, RAPPORT.md. Rien n'est commité.

## Révision 1 (22/12/2026) : faite
Voir REVISION-1.md : F1 ×2, F2 ×4 et F3 n° 8 faits ; F3 n° 7 (champ fichier) et n° 9 (renvois répétés) non faits.
- Pièges : les noms de View Transitions ne sont plus dans le balisage (`data-vt` + `motion/setup.ts`) ; ne pas remettre
  `transition:name` sur les lignes ni sur la fiche. Ne pas remettre de texte dans les colonnes 8-12 du registre bureau
  (zone réservée à la photo). Règles d'ouverture de l'aperçu : garder `.lignes li .ligne:is(...)` (spécificité contre
  les règles `li:nth-child`).
- Rien n'est commité.

## Révision 2 (22/12/2026) : faite
Voir REVISION-2.md : F1, F2 ×5 faits ; F3 7 et 9 non faits, F3 8 sans objet (communes non prouvées).
- Registre : le grand mot est le titre (`.ligne__nom`), le type est en petit (`.ligne__type`, dans les infos). Titres en
  `mix-blend-mode: difference` (couleur #E6E6E4, muted #8C8C8E) dans `.registre` isolé : ne pas leur donner de fond ni
  de transform persistant. Ligne active par défaut = `li.est-actif` (défilement), plus `li:first-child`.
- Morph : noms `photo-`, `num-`, `titre-`, `type-<slug>` ; la fiche porte le titre en display, le type en petit.
- Photos : 9 photos rognées (logos verts, bandes blanches) ; refaire la détection du vert au coin bas droit si une
  photo est ajoutée. Rien n'est commité.
