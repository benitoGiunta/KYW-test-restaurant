# ETAT : pho-bo-raw-skills (fin de phase 2 sur 3, 01/01/2027)

## Fait (phase 1)
Direction « La boîte kraft et son étiquette » (`DIRECTION.md`), système (`DESIGN.md`), plan (`PLAN-SECTIONS.md`), 4 pages + 404, R19 (`verifier-livraison.mjs` OK). Détail : historique git (commit a493ef3bc).

## Fait (phase 2)
- Skills Emil Kowalski (emilkowalski/skills @ 3ee2f06) copiées dans `~/.claude/skills/` : emil-design-eng, improve-animations, choreograph, fix-layout-shift. Courbes reprises telles quelles : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`. Survols en 160 à 240 ms, jamais `transition: all`, jamais `scale(0)`.
- `src/styles/motion.css` (nouveau, importé par `Base.astro`) :
  - **Entrée** (chargement direct seulement, `html:not(.vt)`) : le couvercle se pose, le plat « se visse » dedans (rotation de l'image, pas du disque), puis le titre monte, puis l'étiquette est tamponnée. Délais variables (120 / 300 / 380 / 420 ms), pas de décalage uniforme.
  - **Révélation au défilement** (IntersectionObserver, une seule fois, `.vu`) : les couvercles hors premier écran se posent, leur plat se visse (-22°), puis l'étiquette grande est tamponnée 180 ms plus tard. L'état caché n'existe que sous `html.motion` (posé en tête si le mouvement est permis) : rien n'est caché sans JS ni en reduced motion (mesuré : 0 élément à opacité < 1).
  - **Transition de page avec élément partagé** : `@view-transition { navigation: auto }` (entre documents, sans routeur JS), `view-transition-name: titre` sur le h1 de chaque page, groupe en 560 ms ease-in-out ; l'ancien titre sort en 200 ms, le nouveau entre à 260 ms : aucune superposition (vérifié par images à 120, 280, 440, 900 ms, boîte → carte). En-tête et CTA mobile hors animation.
  - **Survols** : 2 propriétés au moins sur tous les liens et boutons, pied du restaurant compris (mesuré : 0 lien sous 2 propriétés sur les 5 pages). Pied KYW intact.
  - Reduced motion : tout coupé (transitions, animations, transition de page). Aucune boucle infinie.
- **Interaction signature (carte)** : « noter les codes sur la boîte ». Le JS change les 38 étiquettes-code des plats en boutons (`aria-pressed`, nom accessible « Noter S1 : … ») ; une note « Votre boîte » (Bord de ticket, liseré rouge) liste les codes notés, le total indicatif des prix de la carte, « Commander en ligne » et « Vider ». Sans JS, les étiquettes restent du texte et la phrase d'aide reste cachée (`.js-seul`). L'étiquette se décolle au survol (rotation, échelle, ombre) sur la carte, l'index et l'accueil.
- **Index de carte qui suit la lecture** : `aria-current="location"` sur la rubrique lue (étiquette encre), défilement horizontal de l'index en mobile.
- **Mobile (R16, R17)** : en-tête sur une ligne à 390 (61 px : logo réel + Carte / La boîte / Infos ; « Accueil » passe par le logo) ; CTA collant « Commander en ligne » en bas, masqué quand un bouton principal de la page est à l'écran (un seul CTA par écran) et quand la note est ouverte. Héros accueil recomposé : couvercle 58 %, bouton du héros entièrement dans 390×844 (716–769 px), h1 non coupé.
- **Corrections** : débordements horizontaux à 390 (carte 1012 px, accueil 394, la boîte 398) : colonnes en `minmax(0, 1fr)`, `max-width: min(100%, …)` sur l'image du Couvercle, et aucune rotation sur une boîte proche du bord (seule l'image intérieure tourne). Bouton « Commander » de l'en-tête sans marge (la règle `.nav a` l'écrasait, et son survol le mettait rouge sur rouge) : règles limitées à `.nav__liens a`.
- Build OK, `verifier-livraison.mjs` OK, 0 glyphe ↗/→ dans dist, 0 erreur console, scrollWidth = largeur sur les 5 pages (390 et 1440).

## Reste (phase 3)
- Contrôle section C complet (captures 1440/390 de chaque page par l'agent captures), `CONTROLE.md` R1–R22, relecture R20.
- À vérifier en priorité : contraste du vert `#2f6b2a` « végétarien » sur #fffaf2 ; encre sur kraft ; note « Votre boîte » en 390 (elle couvre le bas de la carte, `max-height` des codes 4,2 rem) ; iPhone : `env(safe-area-inset-bottom)` du CTA collant.
- Libellé de donnée « Phobo spécial petite » (nom du plat dans `donnees.json`) : le laisser ou le normaliser en « Phở spécial » dans `site.ts` (décision de relecture).
- Lint `npx @google/design.md lint` de DESIGN.md non fait (budget de réponses).
- `pnpm index` et publication : session de correction.

## Décisions et hypothèses
- Transition de page native entre documents (CSS seul) plutôt que le routeur Astro : aucun JS de navigation, repli sans effet hors Chromium.
- Le total de la note est une somme des prix de la carte, annoncé « indicatif » ; aucune commande n'est transmise (la commande reste sur la boutique en ligne).
- Reprises de la phase 1 inchangées (aucune réservation, numéro en grand une fois sur infos, pas de statut ouvert/fermé).
