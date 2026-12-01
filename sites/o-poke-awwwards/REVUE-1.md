# Revue awwwards · O’Poké · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site typographique noir et rouge où chaque sauce est une « nappe » de couleur qui coule au défilement et en transition de page, avec un rond de prix (15,90 €) qui respire sur le titre « O’Poké ».

Méthode : QA-revue1.md et planches lues (accueil, carte, 404), puis mesures ciblées sur mon propre serveur (port 4781, arrêté) : axe-core complet (node_modules) sur 5 pages x 1440 et 390 px, console, requêtes, débordement, menu mobile, reduced-motion, LCP/CLS sous CPU x4 + 4G lente (2 passes), captures de reservation et a-propos (absentes du QA), sauces au repos. Texte du `dist/` confronté à `donnees.json` et `dossier.md`.

Scores /10
- Design 7,5 : concept fort et tenu (nappes, aplats, typo Bricolage 800), mobile pensé (bandes pleine largeur, menu plein écran rouge) ; retenu par l'unique photo générique et des pages intérieures nues (planches carte, reservation).
- Usabilité 8 : commander et appeler à deux clics partout, horaires lisibles, menu mobile OK (ouverture, Échap), 0 débordement sur 10 cas.
- Créativité 8 : nappage scrubbé au défilement, rideau de transition tiré au sort parmi les sauces, 404 « Plus une goutte. » cohérente.
- Contenu 6 : prix et noms 100 % conformes (13 prix distincts, 0 écart), horaires exacts ; e-mail non prouvé, page a-propos mince (bloc « espace réservé » + redite de l'accueil).
- Technique 7 : 0 erreur console, 0 requête en échec, LCP mobile x4+4G 1,90 s (2 passes), CLS 0, mais 3 violations axe que le QA n'a pas vues (voir F2).

## Findings

### F1 — majeur
- **T-1 · E-mail info@opoke.be non prouvé, affiché partout.** `donnees.json` : `"email": null`, note « absent du site (non repris) » ; `dossier.md` : aucune adresse e-mail ; le domaine `opoke.be` n'est pas celui du site (o-poke.be). Il vient de `data/restaurants.json` (base de prospection) et site.ts le reconnaît en hypothèse (2). Preuve : pied de page de toutes les pages (« info@opoke.be »), lien `mailto:` de `/reservation/` (« Nous écrire », `src/pages/reservation.astro`), champ `email` du JSON-LD (`dist/…/index.html`). Correction : retirer l'e-mail de `site.ts` (`email`), du pied, de la section « Nous écrire » (remplacer par le téléphone et Takeaway.com) et du JSON-LD ; ou le marquer « illustratif » s'il doit rester.

### F2 — mineur
- **A-1 · `aria-prohibited-attr` (serious) sur les 5 pages.** axe complet : `.hero__phrase` (3 nœuds) sur l'accueil, `.pied__phrase` sur les autres pages. SplitText pose `aria-label` sur des `<p>`. Absent du QA (« 0 violation » annoncé pour accueil et carte). Correction : option `aria: 'none'` de SplitText (ou `role="text"` / `aria-hidden` sur les lettres et libellé sur le titre).
- **A-2 · `scrollable-region-focusable` (serious), accueil mobile 390 px.** `.plein__piste` : `overflow-x: auto`, scrollWidth 960 pour 390 de large, non focalisable au clavier (`site.css:96`, `:220`). Correction : `tabindex="0"`, `role="region"` et `aria-label` sur la figure, ou retirer le défilement (image recadrée).
- **A-3 · `landmark-no-duplicate-contentinfo` (moderate), toutes pages.** `.pied` du site et `kyw-footer` sont deux `contentinfo` de premier niveau. Correction : passer `.pied` en `<div>`/`<section aria-label>` (ne pas toucher à `packages/kyw-footer`).
- **C-1 · a-propos faible.** Capture `1440-a-propos-mid.png` et `390-a-propos-mid.png` : un bloc « Espace réservé » en pointillés, un « 5 sur 5 » géant et un texte qui répète l'accueil (onze sauces, gyoza, Takeaway). Correction : réduire la page à ce qui est prouvé (définition du poké, avis, horaires) sans gros chiffre, ou fusionner avec la page commande ; le bloc placeholder doit rester discret et marqué.

### F3 — finition
- **P-1 · Deux-points orphelin à la ligne** (390 px, `390-reservation-haut/mid.png`) : « quelqu’un / : appelez le … ». Espace insécable manquante avant « : » dans `reservation.astro` (« quelqu’un : appelez »), pied de carte (« Pour commander : Takeaway.com ») et légende « Image illustrative : bandeau… ». Correction : U+00A0.
- **I-1 · Alt trop précis** (`src/lib/photos.ts:4`) : « Trois bols… carotte » ; `photos/index.json` dit « maïs, poulet, avocat » (la carotte et le « trois bols » ne sont pas dans le champ `sujet`). Correction : alt = sujet + « image générique de plateforme ».
- **U-1 · URL `/reservation/` pour une page qui dit qu'il n'y a pas de réservation** (nav : « Commander et venir »). Correction : renommer en `/commander/` (liens, sitemap, 404 à vérifier).
- **T-2 · « Poké, en hawaïen, veut dire couper en morceaux »** (a-propos, titre de page) : fait de culture générale juste mais absent du dossier ; à signaler comme tel ou à retirer de la méta description.
- **T-3 · Avis « 5 sur 5 »** : seul chiffre du site client (276 avis Takeaway.com, légende honnête) ; le dossier relève aussi des réserves tierces sur prix et portions. Ne pas en faire un titre géant ; garder la source en légende.
- **H-1 · Survol sans réaction** : lien du logo (accueil et carte) et liens « la page d'accueil » / « Réalisé par » (404) : `report.json` → `react: none`. Ajouter un soulignement ou une variation de couleur.

## Vérifications sans écart
- Build OK (QA-revue1.md), 5 pages. Serveur de revue arrêté (kill du PID noté).
- Faits : nom, adresse (Marché Saint-Rémy 4, 5000 Namur), téléphone 0493 99 85 99, horaires (mer.-dim. 11 h 30-14 h 15 / 17 h 30-21 h 15, lundi et mardi fermés), Takeaway.com, 13 prix de la carte tous présents dans `donnees.json` ; 11 sauces ; extrait d'avis « Incroyable », Héloïse, 7 août 2026 conforme au dossier ; « à emporter et en livraison » conforme à `type_cuisine`.
- Aucun réseau social, aucune récompense, aucun chiffre inventé. Pas de tiret cadratin, vouvoiement, pas de filler.
- `lang="fr"`, un seul h1 par page, titres et descriptions uniques, OG image, favicon, JSON-LD Restaurant (adresse, horaires), `noindex, nofollow` (conforme au § 3.3 du prompt), mention « Maquette KYW, certaines données sont illustratives » et un seul logo KYW sur chacune des 5 pages.
- 404 : le `color-contrast` du QA ne se reproduit pas après défilement (état de reveal) ; `/404.html` servie en 200 avec h1 « Plus une goutte. ».
- Reduced-motion : 0 texte caché ; mobile x4 + 4G : LCP 1 896 / 1 900 ms, CLS 0.
- Les nappes de sauce sont rognées pendant le défilement (scrub) et complètes au repos (`m-sauces-1.png`) : comportement voulu, pas un défaut.

## Ce qui est bien (à ne pas casser à la révision)
1. Le nappage des onze sauces (couleurs AA, nom et prix lisibles au repos) et le rideau de transition : signature unique et cohérente avec le sujet.
2. Honnêteté du contenu : photo générique légendée « illustrative », aucune histoire inventée, « pas de table à réserver » dit clairement, tous les prix du client exacts.
3. Mobile : menu plein écran fonctionnel, 0 débordement, LCP 1,9 s sous contraintes, CLS 0.
