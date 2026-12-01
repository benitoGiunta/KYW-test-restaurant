# Revue awwwards · Les Terrasses du Prince · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une brasserie de Gembloux montrée comme une journée à deux services, fond bleu nuit et aplats ocre, frise horaire vivante (curseur d'heure sur Midi / Soir), carte en liste typographique et photos de salle en cadres francs.

Preuves : `QA-revue1.md` absent (la carte et la 404 sont en `shootFailed` dans `.shots-terrasses-du-prince-awwwards-revue1/summary.json`). Utilisé : captures `.shots/rev1/` (23:16, postérieures au `dist` de 23:06 ; 5 pages x desktop 1440, mobile 390, reduced-motion), `report.json` de l'accueil, `audit.txt`, planches relues (accueil, carte, histoire + 404, réservation, desktop et mobile). Mesures complémentaires par script maison via q.sh (`.logs/rl1-mesure.log`, `rl1-cible.log`) : 5 pages x 1440/1024/390/320, axe-core, débordements, cibles tactiles, console, requêtes, 24 liens et ressources internes (0 KO). Faits comparés à `data/restaurants/terrasses-du-prince/donnees.json` et `photos/index.json`.

## Scores /10
- Design 7,5 : palette nuit/ocre tenue sur 5 pages, titres serif très grands, hiérarchie nette (`accueil-d-0`, `carte-d-2`) ; plusieurs grandes zones vides ocre/nuit (`histoire-d-1`, `reservation-d-2`, `reservation-d-4`).
- Usabilité 7 : horaires, téléphone et réservation à un clic partout, menu mobile fonctionnel (ouverture, Escape ferme) ; réservation = lien sortant vers une page d'intégration ; défauts à 320 px.
- Créativité 6,5 : la frise horaire avec curseur d'heure et la 404 « Entre deux services » sont propres au lieu ; le reste est sobre, `idleMotion: false`, pas de moment de mise en scène au-delà.
- Contenu 7,5 : prix, horaires, noms, avis, presse conformes au dossier, incertitudes affichées (« à confirmer pour 2026 », « millésime à confirmer ») ; quelques phrases d'ambiance sans fait.
- Technique 7 : LCP mobile 1,05 s, CLS 0, 60 fps, 0 erreur console, 0 requête en échec, page la plus lourde ~639 Ko ; mais JSON-LD faux, 2 violations axe « serious » en mobile, débordements à 320 px.

## Findings

**F0 : aucun.** Build OK (dist du 23:06 cohérent), 0 erreur console, 0 lien mort, mention KYW + logo + `noindex, nofollow` + `lang="fr"` + un seul `h1` sur les 5 pages.

**F1-1 · T-faux · JSON-LD `Restaurant` : le samedi midi est déclaré ouvert.**
Preuve : `dist/terrasses-du-prince/awwwards/index.html`, `openingHoursSpecification` : un bloc `Monday…Sunday 12:00-14:30` et un bloc `Monday…Sunday 18:30-22:00`. `donnees.json` : samedi `18:30-22:00` seulement (« fermé le samedi midi »), et la page affiche bien « Fermé » le samedi midi (`reservation-d-1`). Correction : sortir `Saturday` du bloc 12:00-14:30 (6 jours à midi, 7 jours le soir), idéalement générer le JSON-LD depuis `horaires` de `site.ts`.

**F2-1 · A11y serious · bande de photos défilante non focalisable (390 px et 320 px).**
Preuve : axe `scrollable-region-focusable:serious` sur l'accueil à 390 et 320 (`UL.mur__bande`, `tabindex` absent, 3e photo coupée : « Le dressage, c… » dans `accueil-m-4`). Correction : `tabindex="0"`, `role="region"` et `aria-label` sur `.mur__bande`, ou passer en grille sans défilement sur mobile.

**F2-2 · Mobile 320 px : pied de page rogné et débordement de 52 px sur les 5 pages.**
Preuve : `scrollWidth` 372 pour `clientWidth` 320 ; `.pied__marque`, `.pied__titre`, `address`, `nav.pied__nav` à `right=372` (planche `rl1-320-pied` : « Soir 18 h 30 à 22 » coupé, bloc horaires plus large que l'écran). `body` en `overflow-x: clip` masque le défilement mais pas la coupure. Correction : colonne unique (`minmax(0, 1fr)`) et `flex-wrap` sur la frise des horaires du pied sous 360 px.

**F2-3 · A11y serious · lien du logo sans nom accessible à 320 px.**
Preuve : axe `link-name:serious` sur les 5 pages à 320 ; le lien `.tete__marque` n'a plus que le sigle (`aria-hidden`), `.tete__nom` masqué, lien de 18 x 24 px (`rl1-320-haut`). Correction : `aria-label="Les Terrasses du Prince, accueil"` sur le lien, taille mini 24 px.

**F2-4 · Réservation : le bouton « Réserver en ligne » sort du site vers l'URL d'intégration Tablebooker.**
Preuve : `reservation-d-0`, href `https://embed.tablebooker.be/01253920/fr/light` (outil et URL conformes au dossier, mais c'est l'adresse d'un widget « light », pas d'une page de réservation) ; aucun `iframe` dans la page. Non testé en réseau (hors périmètre). Correction : intégrer le widget en `iframe` titré dans `/reservation/`, ou ouvrir l'URL dans un nouvel onglet avec `rel="noopener"` et dire « s'ouvre dans un nouvel onglet ».

**F2-5 · Typographie : espaces ordinaires avant `:` `;` `!` et dans les guillemets « » (46 occurrences).**
Preuve : dist, 16 « : », 13 « « », 13 « » », 1 « ! », 1 « ; » précédés d'une espace simple, jamais de U+00A0 ni U+202F. Effet visible : `carte-m-1`, « Fondu au parmesan « maison » / » : le guillemet fermant seul sur la ligne suivante ; idem « Croquette de crevettes « maison » ». Correction : U+00A0 à l'intérieur des « » et avant `: ; ! ?` dans `src/data/*` (voir leçon commune sur les guillemets).

**F3-1 · Axe moderate sur toutes les pages : `landmark-no-duplicate-contentinfo`.** Le pied du site et le composant `kyw-footer` portent chacun `contentinfo`. Correction : retirer le rôle sur le bandeau KYW (ne pas repeindre le composant, cf. leçon commune).

**F3-2 · Débordement de 1 px.** `reservation/` à 1440 px (`scrollWidth` 1441) et accueil à 390 px (391, lié à la bande de photos). Correction : `overflow-x: clip` sur le conteneur concerné, ou largeur `min(100%, …)`.

**F3-3 · Zones vides marquées.** `histoire-d-1` (environ la moitié de l'écran en ocre uni), `reservation-d-2` (bloc nuit avec une photo isolée, texte absent), `reservation-d-4` (bandeau ocre vide avant le pied). À confirmer en défilement réel (captures par pas d'écran, états de révélation possibles) ; si c'est du vide de mise en page, réduire les `padding-block` de ces sections.

**F3-4 · Prix à deux valeurs qui se coupent en mobile.** « 1 pièce 11 € | 2 pièces 17 € » passe sur deux lignes avec la barre `|` en fin de ligne (`carte-m-1`). Correction : deux lignes explicites, une valeur par ligne.

**F3-5 · Phrases d'ambiance sans fait.** « Deux services par jour, deux lumières dans la salle. » (hero), « Midi ou soir, la table est prête » (CTA final), « Entre les deux services, la salle se prépare » : poétiques mais interchangeables ; remplacer l'une par un fait du dossier (terrasse, cave visible, plat du jour à 22 €).

**F3-6 · Histoire : « Depuis février 2022, Pierre Résimont … signe la carte ».** Formulation au présent pour un fait de 2022 non confirmé pour 2026 (`donnees.json` : « à confirmer »). La phrase suivante le nuance, mais mieux vaut « En février 2022, … a signé la carte » ; idem « Jonas Tasseroul, En cuisine » (déjà marqué « à confirmer pour 2026 » dans la liste, OK).

**F3-7 · Audit : répétitions signalées** (« Midi 12 h à 14 h 30 », « Soir 18 h 30 à 22 h », « photos : Les Terrasses du Prince » x2) : horaires répétés hero + section + pied, c'est voulu pour la frise ; seule la mention de crédit photo en double dans l'accueil peut être retirée.

Faux positifs écartés : `skipLinkFirst: false` (le premier arrêt clavier est « Aller au contenu »), WARN « no sitemap » de `audit.mjs`, `contrastNeedsReview` 28 (axe : 0 violation de contraste), `noindex, nofollow` conforme au prompt de production § 3.3. Faits vérifiés sans écart : nom, adresse, téléphone `081 877 008` (`tel:+3281877008`), e-mail, horaires affichés, 64 plats et prix de la carte (0 nom absent), menus fêtes 37/44/53/59/69 € et zakouskis 10 €, 9,1/10 et 1 410 avis resto.be, trois citations (dates conformes), presse DH et Paris Match, URL Facebook, Instagram, plan OSM (50,5565702 ; 4,7031057), « banquette en velours » (`photos/index.json`). Aucune donnée inventée (`T-invente` : 0).

## Ce qui est bien
1. Frise horaire Midi / Soir avec curseur d'heure : identité propre au restaurant, réutilisée dans le pied et la 404 (`accueil-d-0`, `404-d-0`), sans casser en reduced-motion (`accueil-reduced`).
2. Carte lisible : sections ancrées, prix alignés, hiérarchie nette sur desktop (`carte-d-2`, `carte-d-5`) et en mobile 390 px.
3. Fiabilité des données et transparence : incertitudes affichées (« à confirmer pour 2026 », « millésime à confirmer »), 0 invention, mention KYW + logo + noindex partout, 404 designée.

Décompte : F0 0 · F1 1 · F2 5 · F3 7.
