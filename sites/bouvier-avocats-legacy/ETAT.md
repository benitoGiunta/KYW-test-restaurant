# ETAT · bouvier-avocats · legacy

## Fait (phase 1)
- AUDIT, DESIGN, comp (c1), tampon, tokens de marque, polices locales, 14 pages + 404, build vert, contrôle métier.

## Fait (phase 2)
- Menu Popover (panneau droit, Fermer, fermeture au lien et au bureau), états des contrôles, champs validés, cartes avocat cliquables, filet ocre tracé (adresses, chronologie), `:target` sur les matières, logo clair sur fond nuit, safe-area, cibles 44 px.
- Contrôles navigateur 320, 390, 1024, 1440 : aucun débordement, aucune erreur ; hero review `self` : ship ; comp reproduite (comp.md).
- sloplint render (accueil, cabinet, domaines, une fiche, faq, contact) : 0 FAIL au dernier passage (avant retrait du défilement lissé et changement de logo) ; build vert, contrôle métier 0 ALERTE.

## Fait (phase 3)
- sloplint render 15 pages : 0 FAIL, 0 REFLEX ; QA 320 à 1920 et axe sans écart ; contrôle métier 0 ALERTE ; build vert ; RAPPORT.md.

## Reste
- `pnpm index` et publication (hors de cet agent). og.jpg reste un recadrage de la façade (sans texte).

## Décisions
- Theme brand ; en-tête non collant (`scroll-padding-top` seul) ; « Droit familial » et « Droit de la famille » en lignes séparées (libellés des fiches), idem circulation et responsabilité civile ; Curateur et Administrateur de biens seulement sur les fiches.
- Alerte métier §9 « spécialisation » : intitulés de diplômes des fiches, conservés.

## Pièges
- Serveur statique 4657, astro dev 6757 (lancer `node <astro>/astro.js`, pas pnpm, pour tuer le bon PID).
- `.hallmark/log.json` partagé : non commité.
