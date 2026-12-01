# ETAT · pho-bo legacy · phase 2 (construction-2) terminée

## Fait (phases 1 et 2)
Phase 1 : audit, deal/draw, scaffold, comp, contenu, pages `/`, `/carte/`, `404`, photos, build.
Phase 2 : nav sticky + menu popover natif sous 60rem (bouton Menu, Commander en contour) ; skip link + `main tabindex=-1` ; mouvement calme (trame qui se pose, bol qui se place) ; un seul reveal `data-reveal` sous `.js` (IntersectionObserver, retiré si non supporté) ; horaires : jour courant (`is-today`, pastille « Aujourd’hui ») et ligne d’état ouvert/fermé calculée en Europe/Brussels ; états :active partout, hover sous `(hover: hover)`, `(pointer: coarse)` 44 px ; focus visible corrigé sur bande et pied ; sticky de la carte décalé sous la nav ; reduced-motion ; waive 8 reformulé (sloplint accepté) ; overflow-x clip aussi en `<style is:global>` (FAIL 34 faux positif éteint). Comp : trois questions écrites dans `comp.md`, capture 1280x800 côte à côte. Hero review : auto-notation `self` (pas d'outil sous-agent), ship. sloplint hero rendu : 0 FAIL, 2 WARN 28a (faux positifs : logo du pied et photo de rayon sous le pli), 1 NOTE 58. Mesures navigateur : pas de débordement horizontal à 375/768/1440, menu ouvre/ferme, sticky 115 px, ancre 96 px, contenu visible sans JS et en reduced-motion. Build OK (`dist/pho-bo/legacy/`), noindex et pied KYW sur les 3 pages.

## Reste (phase 3 et agent captures)
Shoot complet 375/768/1440 + planche ; RAPPORT.md ; revue Sweep ; `pnpm index` (non lancé : phase finale) ; vérifier en capture : menu mobile ouvert (voile sur la barre, bouton Menu non inversé), note 58 (87 mots sur l'écran du panneau phở), alt « Rice paper rolls… » en anglais sur la photo d'emporter (laissé tel quel, nom de plat).

## Décisions et hypothèses
- Aucun formulaire de réservation : le site d'origine commande via `phobo.be/shop/` (lien conservé, `rel="noopener"`). Pas de switcher ni de vidéo.
- Statut « ouvert maintenant » : calculé depuis les horaires habituels, mention « (horaires habituels) » car jours fériés inconnus ; rien n'est stocké.
- Nav Commander en contour pour garder un seul primaire rempli au premier écran (hero). Horaires garde le primaire rempli (même recette).
- Fond voilé du menu (`::backdrop`) couvre aussi la barre ; le bouton Menu referme par un second clic ou Échap.
- Toujours aucun placeholder, aucun slot `.fill`.

## Pièges
`sloplint src` : un waiver doit avoir 3 parties `waive <n> · preuve · raison` et la raison doit partager un mot ascii de 4 lettres avec la page. Serveur de dev : arrêté en fin de phase (PID dans /tmp/claude-0/phobo-legacy2-dev.pid). Supprimer `.hallmark/` dans `dist/` avant commit.
