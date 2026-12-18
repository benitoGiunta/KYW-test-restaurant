# Revue portfolio · Le D'Arville · passe 3

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site (inchangée) : une salle vert sapin et cuivre, façade en vigne vierge plein écran, chiffres monumentaux (73, 5, 200, 20) et un filet cuivre qui suit la lecture : la ferme en brique racontée comme une maison de table, sobre.

Scores /10
- Design 8 : hero 390 px et carte (planches QA-revue3 `home/planche.png`, `le-darville-item/planche.png`) cohérents, palette tenue, rien de cassé par la révision 2.
- Usabilité 8 : plus de lien sans nom à 390 px, galerie atteignable au clavier, navigation « La carte → /carte/ », « Menus → /menu/ » juste ; 0 débordement.
- Créativité 7 : inchangé (filet de lecture, chiffres monumentaux) ; la page réservation reste très sobre (moitié droite vide à 1440 px, `dar-r3b-resa-1440.png`).
- Contenu 8 : textes confrontés à `donnees.json` / `dossier.md` / `photos/index.json`, aucun fait faux, aucune invention non marquée, 0 tiret cadratin.
- Technique 9 : axe complet 7 pages x 2 largeurs, 0 violation serious ou critique ; 0 erreur console, 0 requête en échec, 0 lien mort ; CLS 0 à 0,019, LCP mobile throttlé 1,1 à 1,3 s (QA-revue3).

## Vérification des corrections annoncées dans REVISION-2.md

| id | annoncé | constat | preuve |
|---|---|---|---|
| F1-1 | nom du logo visually-hidden sous 768 px | confirmé | axe-core complet (7 pages x 1440 et 390 px, défilement par 300 px puis repos 2,6 s) : `link-name` 0 partout ; `.header__nom` mesuré à 1x1 px `position:absolute` à 390 px, 119x28 à 1440 px ; scrollWidth - innerWidth = 0 |
| F2-1 | galerie de l'accueil focusable | confirmé | `role="region" aria-label="Galerie de photos" tabindex="0"` dans `dist/…/index.html` ; axe `scrollable-region-focusable` 0 à 390 px |
| F2-2 | filigrane « 20 » en pseudo-élément | confirmé | `data-v="20"` dans `histoire/index.html` ; axe `color-contrast` 0 sur les 7 pages aux 2 largeurs ; rendu inchangé sur la planche (chiffre cuivre « 20 » visible) |
| F2-3 | pages `menu` et `carte` permutées | confirmé | dist : « La carte » → `/carte/`, « Menus » → `/menu/`, CTA accueil « La carte et les menus » → `/carte/` ; titres `<title>` « La carte » sur `/carte/`, « Menus » sur `/menu/` ; 36 liens et ressources internes testés (`curl`), tous 200 |

Fraîcheur : `dist/` (09:08) postérieur à tout fichier de `src/` et `public/` (`find -newer` vide) ; captures de QA-revue3 (09:14) postérieures au dist, réutilisées. Pages hors QA (histoire, menu, Barabas, réservation) et vraie `404.html` mesurées par script maison. Régression introduite par la révision : aucune.

## Findings (tous F3, non bloquants)
- **F3-1** · `index.astro` hero : « Découvrir la maison » ancre `#prix` (section du menu à 73 €, `id="prix"` présent). Libellé et cible ne concordent pas : « Découvrir la carte », ou ancre vers la section Villa/maison.
- **F3-2** · `reservation.astro` : bouton « Réserver sur Zenchef » vers `ledarville.be/reservation/` ; Zenchef est bien l'outil du dossier, mais un libellé « Réserver en ligne » éviterait de nommer un outil que l'URL ne montre pas.
- **F3-3** · JSON-LD de l'accueil : `openingHoursSpecification` porte 12:00-14:00 / 19:00-21:00 sans marque « illustratif » (la page réservation, elle, la porte : « Heures illustratives »). Les heures exactes sont « inconnu » dans `donnees.json`.
- **F3-4** · `photos/hero-facade.webp` 494 Ko et `chap-terrasse-1200.webp` 367 Ko (> 300 Ko) ; LCP mobile reste à 1,26 s, sans conséquence mesurée.
- **F3-5** · anneau du curseur figé dans le coin haut gauche tant que la souris n'a pas bougé (visible à (0,0) sur `dar-r3b-resa-1440.png`, desktop) : masquer jusqu'au premier `mousemove`.
- **F3-6** · axe `region` moderate (7 nœuds par page, `.footer__nom`) : texte du pied hors landmark ; loger dans un `<footer>` / `role=contentinfo`.
- **F3-7** · « Restaurant sélectionné » (Michelin) : présent dans `donnees.json`, mais le dossier marque la fiche « à confirmer » ; garder tel quel si confirmé.
- **F3-8** · « Fermetures 2027 » (réservation) viennent d'une ligne du dossier annotée « (traiteur) » : source ambiguë (congés du traiteur ou du restaurant) ; ajouter « illustratif » ou reformuler.
- **F3-9** · offre « Séminaires et cours de cuisine » (Barabas) : « grande table en bois et cuisine ouverte » vient du `sujet` d'une photo de salle de petit-déjeuner ; plausible mais déduit, texte marqué non illustratif.

### Faux positifs écartés (ne pas corriger)
- WARN d'audit « pas de robots.txt / sitemap » : présents dans `dist/le-darville/portfolio/`.
- « 404 » du QA (contraste 4,36:1, cible 128x20, 2 arrêts clavier) : réponse brute de `serve.mjs`/404 racine KYW ; la vraie `404.html` mesurée : 0 violation sérieuse, 1 h1, lang, noindex, mention, logo.
- WARN « phrase répétée 2 fois, 12:00 à 14:00, 19:00 à 21:00 » : vendredi et samedi ont les mêmes services.
- Contraste « 1,44 » de mon script sur « Réserver » (bouton d'en-tête de `/reservation/`) : texte sombre sur fond cuivre, mal détecté par le script (fond du bouton hors chaîne d'ancêtres) ; visuellement net sur `dar-r3b-resa-1440.png`.
- `noindex, nofollow` sur les 7 pages : conforme au prompt de production.

## Contrôles passés
- Build OK (QA-revue3, exit 0, 7 pages). 0 erreur console, 0 requête en échec, 0 réponse >= 400 sur 7 pages x 2 largeurs.
- 0 débordement horizontal ; un seul `h1`, `lang="fr"`, `<title>` unique, `noindex`, mention « Maquette KYW, certaines données sont illustratives », un seul `.kyw-footer__logo`, un JSON-LD : présents sur les 7 pages dont la 404.
- 0 tiret cadratin ou demi-cadratin dans le texte visible ; prix des menus (73, 90, 45, 28 €, accords 40 et 50 €), adresse, téléphone, e-mail, horaires, plats, producteurs, équipe : conformes aux données.
- Contraste canvas 1x1 + opacité cumulée sur ~3 200 nœuds texte (6 pages x 2 largeurs, défilement par 400 px) : 0 sous le seuil (hors le faux positif ci-dessus) ; texte sur photo (hero, onglets Barabas) jugé sur capture, lisible.
- QA-revue3 : CLS 0 / 0,019, LCP mobile throttlé 1128 à 1260 ms, 60 fps, 0 élément caché en reduced-motion, 0 focus invisible, 0 cible tactile < 24 px sur accueil et carte.

## Ce qui est bien (à ne pas casser)
1. Hero plein écran sur la façade en vigne vierge, un seul CTA plein, composition mobile pensée.
2. La carte : lignes pointillées, prix en display, encart « Les menus » propre (« 28 € » insécable).
3. En-tête mobile (cercle « D », « Menu », « Réserver ») et filet cuivre de lecture, sobres et lisibles.

## Notes de méthode
- Serveur propre sur le port 4781 (PID 12187), arrêté par `kill 12187`. Scripts maison `dar-r3b-*.mjs` dans le scratchpad. Planches QA lues : home et carte (la planche 404 non rouverte : faux positif connu).
