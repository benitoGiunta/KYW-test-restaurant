# ETAT · pizza-mania-florennes · legacy · TERMINÉ, phase 3 faite (11/12/2026)

## Phase 3 (QA)
- sloplint --render sur 4 routes : 0 FAIL, 0 REFLEX (3 waivers, 4 dismissed). Corrigés : CTA de /review sous le pli (44b), lien Facebook coupé à 320 (49b), ligne « aujourd'hui » à l'étroit (72). Build, `pnpm index`, noindex/KywFooter/mention sur 5 pages, log enrichi, DESIGN.md et RAPPORT.md écrits. Reste : rien de bloquant (voir RAPPORT.md § 5 pour les placeholders).


## Fait (phase 1, reprise)
- Audit, approche Index-First, deal Halftone 1/3, scaffold, comps, contenu réel (75 lignes de carte, horaires, 6 avis mot pour mot), 4 pages + 404, build, pied KYW et noindex sur 5 pages.

## Fait (phase 2)
- Nav slab : bouton « Commander » contour sur la dalle, sous 60rem un `<nav popover id="menu">` + bouton « Menu » (Échap, clic dehors, fermeture au clic sur un lien) ; lien d'évitement « Aller au contenu » (premier Tab). La nav ne passe plus sur deux lignes.
- Boutons à huit états (`:active` 1 px, `aria-disabled`, `aria-busy`), 48 px (nav et Menu 44 px) ; un seul primaire plein par page ; lien typographique pour le téléphone.
- Signature : la ligne du panneau des rubriques s'inverse (encre sur papier) au survol, sous `@media (hover: hover)`. Hero recalé : lignes de 64 px, nom et nombre de lignes sur une ligne, titre `clamp(2.5rem, 4.2vw, 4.5rem)` (2 lignes de 1280 à 1920) ; hero 822 px sur 900.
- Horaires : jour courant (Europe/Brussels) marqué par script (`aria-current="date"`, fond papier-2, tag « aujourd'hui »), accueil et contact ; sept lignes en deux colonnes à 375.
- Correctif d'un bug de phase 1 : `.offre p` écrasait la taille de `.offre__prix` (l'affiche « 8,90 € » ne faisait que 20 px) ; désormais 64 à 128 px (nowrap, tient à 320). Titres « Accompagnements » : taille fluide, plus de coupure de mot à 375.
- Responsive : cibles 44 px (`pointer: coarse`), pied 32 px, `viewport-fit=cover` + safe-area dans `.container`, `overflow-x: clip` aussi dans `Base.astro` (0 FAIL 34), `scrollWidth` = largeur de 320 à 1440 sur les 5 pages. Photo de contact en `fetchpriority="high"` (plus lazy).
- Mouvement : thème still, aucun reveal, aucune animation ; seules transitions d'état (`transform`, couleurs, `opacity`) et le Popover ; reduced-motion couvert par `base.css`.
- Hero review : sloplint `--render --stage hero` 0 FAIL 0 REFLEX ; relecture faite par moi-même (marquée `self`, pas d'outil Agent) : 3 findings, 3 résolus. Comp : reproduction écrite dans `comp.md`, stamp mis à jour.
- Tests ciblés (Playwright, 320/375/768/1440) : menu ouvert/fermé (clic, lien, Échap), 1er Tab sur le lien d'évitement, sans JavaScript la carte (74 lignes) reste rendue, 0 tiret cadratin, noindex + KywFooter + mention sur les 5 pages. Build OK (`dist/pizza-mania-florennes/legacy/`), `pnpm index` fait.

## Reste (phase 3)
- QA navigateur 1440 / 375 complète (planche-contact), `sloplint --render` hors stage hero (Floor 16), 404 et liens cliqués, `--kept`, entrée de log finale.
- WARN 49 sloplint (libellé « Commander sur Takeaway (nouvel onglet) » jugé long) : `nowrap` posé en CSS, faux positif probable ; NOTE 58 : 113 mots sur l'écran horaires et adresse.
- Pas de formulaire, switcher ni reveal : choix assumé (voir DESIGN.md § Composants).
- Leçon structurelle : `data/usage/test-4/lecons-proposees/pizza-mania-florennes.md` (mode figé, `agents/` intact).

## Décisions et hypothèses
- Hero Index, photos de remplacement (four, pâte) créditées, routes `review` et `colofon` gardées, liens Takeaway conservés (voir phase 1).
- Le menu mobile garde « Commander » dans la barre (action principale) et range les 4 liens dans le Popover.
- « aujourd'hui » : calcul navigateur, fuseau Europe/Brussels ; l'ouverture du dimanche reste à confirmer.

## À vérifier avec le client
- Horaires du dimanche (Facebook : lundi à samedi ; site client : 7 jours sur 7). Slots `.fill` de /contact : e-mail, zone de livraison. Photos réelles à fournir. Coordonnées GPS absentes.

## Pièges
- Astro dev toolbar visible sur les captures du serveur de dev (barre sombre en bas) : ce n'est pas le site.
- `capture.mjs` écrase la capture si le même `--out` sert à deux comps ; `sloplint src` n'accepte aucun `waive 58`.
- Le panneau `.screen` (trame) reste sur une piste sans texte.
