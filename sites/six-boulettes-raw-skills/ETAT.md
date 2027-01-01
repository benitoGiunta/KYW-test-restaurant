# ETAT · six-boulettes raw-skills · fin de phase 2 (01/01/2027)

## Fait (phase 1)
- DIRECTION.md, DESIGN.md, PLAN-SECTIONS.md ; contenu `src/data/site.ts` tiré de donnees.json (58 lignes de carte, tous les prix).
- Pages accueil, carte, maison, infos, 404 ; composants Bol, Six, Etape, Fleche ; Base (og, canonical, JSON-LD, noindex, polices préchargées, pied restaurant + @kyw/footer).

## Fait (phase 2)
- R10, `src/styles/mouvement.css` + `src/scripts/mouvement.ts` (importés par Base) :
  - entrée (accueil) : le bol de tête se pose (rotation -16° → 0, 1 s), son bord se remplit en tomate quart par quart (anneau `conic-gradient` piloté par `@property --remplir`, puis effacé), titre et texte montent en cascade (0,05 à 0,46 s). CSS seul, hero peint au premier rendu (transform, pas d'opacité 0 sur l'image).
  - révélation liée à l'objet (IntersectionObserver, une fois) : le bol des quatre étapes se remplit quart par quart ; les six boulettes de chaque rangée tombent une à une ; les bols sous le pli se posent en tournant d'un huitième. États de départ seulement sous `[data-rev]`, posé par le script et seulement sous le pli : rien de caché sans JS.
  - interaction signature « composer son bol » (accueil, section Le principe) : survol (souris) ou toucher d'une étape allume son quart (les autres passent en désaturé à 45 %), la pastille tourne d'un quart. Carte : survol d'une colonne d'étape fait tourner sa pastille.
  - transition de page inter-documents (`@view-transition { navigation: auto }`, sans JS) : le bol de tête (`view-transition-name: bol-tete`) voyage entre accueil, carte et maison en 560 ms ; l'ancienne page sort en 200 ms avant l'entrée de la nouvelle (délai 180 ms) : aucune superposition de textes (capturé à 150/300/450 ms) ; en-tête figé (`entete`).
  - survols : mesurés par script à 1440 sur accueil et carte, 16 types de liens, tous ≥ 2 propriétés (liens : couleur + épaisseur + décalage du soulignement + flèche ; boutons : fond + rayon ; nav : barre inset + couleur, y compris la page courante ; logo : couleur + « 6 » qui tourne ; rubriques : fond + couleur + rayon). Pied KYW non touché.
  - reduced-motion : tout sous `no-preference`, filet `reduce` ; mesuré : 0 animation en cours, 0 `[data-rev]`.
- R16/R17 : sur l'accueil, le bouton « Commander » de l'en-tête s'efface tant que l'appel du héros est visible (un seul CTA par écran) ; ailleurs l'en-tête sticky porte le CTA (collant en mobile). 390×844 accueil : h1 133–207, bol 188–512, CTA 698–746 (dans l'écran). Nav mobile : gap réduit, tient à 390 (350/350) ; indice de défilement (masque en dégradé) posé par script si une barre déborde (nav, rubriques de la carte).
- R22 : scrollWidth = largeur à 390, 768, 1280 sur les 5 pages, et 390 → 800 → 390.
- R19 : og:image des 4 pages recomposées en Josefin Sans + Serif Texte avec le bol (Playwright, 1200×630). Build OK, `verifier-livraison.mjs` OK.

## Reste (phase 3)
- R20/C : captures complètes (agent captures), CONTROLE.md (tableau R1–R22), mesures contrastes, hauteur mobile de la carte.
- Socle D non installé (Refero, design.md lint/export, web-typography, Modern Web Guidance, Emil) : le mouvement suit les principes d'Emil appliqués de mémoire (ease-out pour les entrées, ease-in-out pour les déplacements, < 300 ms pour l'interface, transform/opacity seulement, pas de boucle).
- Transition de page : Chromium seulement (Firefox/Safari anciens : navigation normale, sans effet). La page infos n'a pas de bol de tête : le bol sortant s'y fond.

## Décisions / hypothèses
- Rien de « à confirmer » repris : ni mercredi Uber Eats, ni congés d'août, ni date de création, ni avis tiers ; pas de statut ouvert/fermé.
- Sauces et boulettes photographiées (11–21) non légendées par recette : alt neutres.
- Bon cadeau : « Prix sur place ».
- Famille CSS de la sérif nommée « Serif Texte » (le contrôle R19 refusait le mot « source » dans le style en ligne).
- Pas d'Astro ClientRouter : la transition inter-documents native suffit et garde le site sans JS de navigation.
