# ETAT · andre-ghesquiere · portfolio (3 phases sur 3 terminées, 24/12/2026)

## Fait
- Phase 1 : gabarit d04 adapté ; 6 pages ; contenu dans `src/data/site.ts` ; photos, favicon, og.jpg.
- Phase 2 : scrub de l'accueil mesuré (1024x600 à 1920x1080, les trois mots restent dans le cadre final), 404 sortie
  du scrub, ancres après transition, menu (Échap, clic et focus extérieurs), cibles 44 px, mobile 320-390 et 844x390
  sans débordement, mouvement réduit sans texte caché, portraits recadrés (`scripts/prep-photos.mjs`), heures non
  répétées par le pied, titre en double retiré de la page contact.
- Build OK ; audit 0 FAIL (WARN robots/sitemap : faux positifs sous `base`) ; contrôle métier sans ALERTE ; grep § 9 :
  seuls les « %20 » de l'URL d'itinéraire.

## Fait (phase 3, QA)
- Revue des captures, pages non crawlées (1440 et 390), clics d'en-tête, sans JS, mouvement réduit.
- Espacement de la section « Le cabinet » ; rebuild et contrôle métier sans ALERTE ; RAPPORT.md écrit.

## Reste
- `pnpm index` et publication : laissés à l'agent publication.

## Décisions et hypothèses
- Adresse 343 boîte 4 (BCE et annuaire), le site actuel dit 317 : à vérifier.
- Médiation : agrément publié « en matière familiale » seulement (annuaire) ; le site dit aussi civile et commerciale.
- Mandats non datés de Me Ghesquiere non publiés ; GSM 0475 (site) et non 0495 (BCE).
- Circulation routière (annuaire) rattachée aux deux ; aide juridique d'après l'annuaire.
- Aucun formulaire ; pas de page honoraires (paragraphe général sur la page contact).
- En mouvement réduit à 1440x900, les boutons du hero sont sous le premier écran (état ouvert statique du gabarit) ;
  le téléphone reste visible dans l'en-tête et la tête du hero.

## Pièges
- Captures `fullPage` : en-tête collant et lien d'évitement dessinés en milieu de page, images différées vides (artefacts).
- `engine/index.ts` `enter()` remonte en haut : l'ancre est recalée dans `motion/setup.ts`.
- `.empile--accueil` déclenche le scrub : ne le donner qu'à l'accueil.
