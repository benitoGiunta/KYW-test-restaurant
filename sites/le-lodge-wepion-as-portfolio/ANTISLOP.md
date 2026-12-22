# ANTISLOP : Le Lodge Wépion, portfolio (copie `le-lodge-wepion-as-portfolio`)

antislop active : during (consigne R&D de la session mère, appliquée à une copie existante).
Skills : anti-slop v4.1.4 (miqdadbadjuber/anti-slop, commit 39f240b) : `antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile` ; frontend-design (anthropics/skills, commit c82f95b) ; avoid-ai-writing-fr 1.0.0 (jurigis/avoid-ai-writing-multilingual, commit 1dac06d).
Direction : `DESIGN.md` (repris du gabarit Guinguette). Dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Mesure Impeccable 4.13.20 (`detect --json --no-config`, 7 pages)
| | total | slop | quality | top |
|---|---|---|---|---|
| avant | 99 | 63 | 36 | bounce-easing 32, cramped-padding 20, italic-serif-display 15, low-contrast 13, cream-palette 7 |
| après | 11 | 0 | 11 | cramped-padding 7, low-contrast 4 |

Restes assumés : `cramped-padding` 7 = le mot géant « À table ! » rogné au bas du pied de page (motif d'identité voulu) ; `low-contrast` 4 = faux positif « #e8ecea sur #ef5e47 » : survol réel de chaque lien et bouton vérifié au navigateur (Playwright), aucun texte galet sur corail.

## Changements
1. Palette : fond lin crème `#efe8da` remplacé par le galet de Meuse `#e8ecea` ; corail texte assombri `#b2381f` (5,06:1) ; blanc neutre.
2. Typographie : plus de mot en italique dans les titres (h1, h2, h3, manifeste) ; capitales espacées supprimées (boutons, libellés, noms de plats, pied, « fermé »).
3. Mouvement : courbes à rebond `cubic-bezier(.34,1.56,.64,1)` et `bounce.out` remplacées par des sorties douces ; boucles sans fin retirées (marquee doublon du bandeau, flottement des objets, pastille tournante « attrapez-moi », vague animée).
4. Décor retiré : ornements de coins, mot géant flou « Avis » (remplacé par un vrai titre visible), pastilles autour de chaque prix, verre dépoli sur les cartes d'avis, eyebrows « Erreur 404 », « Où nous trouver », « En ce moment », « À Wépion » (fusionnés dans les titres).
5. Qualité : fond réel au survol du bouton plein (encre sur encre corrigé), retrait latéral des sections à fond plein, interligne des avis 1,4.

## Avoid AI Writing (FR), mode réécriture
Problèmes trouvés
- [CTA générique, P1] « En savoir plus » : ne dit pas où mène le lien.
- [Grammaire de gabarit, P2] « La carte de Le Lodge Wépion », « Le tea-room de Le Lodge Wépion », « les salles de Le Lodge Wépion » : article non contracté, signature de texte assemblé.
- [Formule vague, P2] « La maison Le Lodge Wépion : une brasserie… et la suite. »
- [Vocabulaire d'ambiance, P2] « Deux ambiances à l'intérieur ».
- [Libellés au-dessus des titres] « En ce moment », « À Wépion », « Où nous trouver ».

Version réécrite (9 textes) : « Ce qui s'est passé » ; « La carte du Lodge Wépion : … » ; « Le tea-room du Lodge Wépion : … » ; « … et les salles du Lodge, à Wépion, … » ; « Le Lodge Wépion, brasserie et tea-room au bord de la Meuse depuis 2008 : l'équipe, l'incendie de mai 2026 et l'accueil provisoire à Erpent. » ; « À l'intérieur, deux salles : … » ; « En ce moment : Wine & More, à Erpent » ; « À Wépion : fermé pour l'instant » ; titre visible « Ce qu'en disent les clients ».

Ce qui a changé : CTA précis, articles corrigés, libellés intégrés aux titres ; aucun fait modifié (dates, adresses, téléphones, carte et avis du client intacts).
Second passage : aucun mot Tier 1 (crucial, essentiel, au cœur de…), aucune transition en tête de phrase, aucun tiret cadratin. Résultat : aucun problème supplémentaire. Les avis clients (« tout simplement excellent ») sont des citations réelles, non réécrites.

## frontend-design (liste des clichés)
- Crème + serif + accent corail : fond crème changé (galet) ; serif et corail gardés (identité du gabarit). Appliqué.
- Mot isolé en italique dans un titre : retiré partout. Appliqué.
- Capitales pour les libellés, eyebrows : retirés. Appliqué.
- Chaînes « A · B · C » : le marquee qui les portait est retiré. Appliqué.
- 01/02/03 décoratifs, cartes SaaS identiques, flèche « → » : absents.
- Mouvement d'entrée sur chaque section : la révélation au défilement reste sur quelques blocs, la signature est la table à attraper (geste de l'utilisateur).

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS : 0 « — » dans les 7 pages construites (grep).
- R-03 PASS : débordement horizontal 0 px à 390 px (iPhone 13) et 1 440 px ; nav mobile en pilule basse ; boutons 48 px.
- R-17 PASS : seuls chiffres sourcés (160 couverts, Trouve Ton Resto ; 17 ETP, L'Avenir ; prix de la carte du client).
- R-18 PASS : trois extraits réels Trouve Ton Resto, sans nom ni note inventés, source affichée.
- R-23 PASS : aucun asset créé ; objets au trait du gabarit, photos du client.
- R-24 PASS : 6 liens internes de l'accueil répondent 200.
- R-25 PASS : galet/encre 14,5:1 ; corail texte/galet 5,06:1 ; encre/corail 5,22:1 ; canard/galet 5,04:1 ; reste Impeccable = faux positif vérifié.
- R-26 PASS : tous les boutons agissent (objets et tirages déplaçables à la souris et aux flèches, « Ranger la table »), liens vers pages ou Barestho, tel:, OpenStreetMap.
- R-27 N/A : aucune vue de données dynamiques.
- R-28 N/A : pas de FAQ.
- R-32 PASS : 20 tabulations, 20 focus visibles (contour 3 px canard ou paille).
- R-33 PASS : modifications faites dans les sources (CSS, Astro), aucun script de rustine laissé.
- R-34 N/A : pas de bascule de thème.
- R-35 PASS : build Astro, accueil chargé desktop et mobile, 0 erreur console, liens internes 200, focus clavier parcouru ; glisser-déposer vérifié par lecture du code (`motion/setup.ts`, Draggable + flèches).
- R-36 PASS : aucune revendication inventée.
- R-37 PASS : `DESIGN.md` présent, dials déclarés.
- R-38 PASS : marques « exemple » conservées là où une donnée est illustrative ; horaires d'Erpent absents plutôt qu'inventés.
- R-39 PASS : `cursor: pointer` sur `button` et liens, noms accessibles sur les objets, `lang="fr"`, un h1, landmarks ; plus aucun mouvement de plus de 5 s ; `prefers-reduced-motion` respecté.
- R-40 PASS : images dimensionnées ; pas d'image de héros (héros typographique), première photo en `eager`.

### Bloc 2, Purpose-Gate
- R-01 PASS : aucun dégradé. R-04 PASS : objets au trait liés au sujet (parasol, frites, verre, fourchette, citron, bouteille). R-06 PASS : Zodiak + Satoshi, raison écrite dans DESIGN.md ; plus de capitales espacées. R-07 PASS : aucun fond grillé. R-08 PASS : aucune flèche. R-09 PASS : pastille « végé » = vraie information de la carte ; badge tournant retiré. R-10 PASS : flou sur l'en-tête seulement. R-12 PASS : ombres sur les tirages (photos posées sur la table) et la carte blanche seulement. R-13 PASS : aucune lueur. R-14 PASS : pas de grille de cartes identiques. R-19 PASS : mouvement = geste (attraper, ranger) et entrée du héros ; plus de rebond ni de boucle. R-22 PASS : dessins au trait propres au gabarit.

### Bloc 3, Liveliness
- Dials déclarés : oui. Cohérents : oui (sections variées : affiche, split photo, table libre, carte blanche, aplat corail, cartes de lieux). Point focal : le titre « Au bord de la Meuse » puis la table. Blanc structurel : oui. Un accent : corail. Motif d'identité : les tirages à cadre blanc et objets au trait. Design Read déclaré : oui (DESIGN.md).

### Bloc 4, Craftsmanship & Quality Locks
- C-1 à C-5 PASS (décisions justifiées dans DESIGN.md, aucun contrôle mort, sections au service du contenu, mobile et clavier vérifiés, aucune preuve inventée).
- R-05 PASS : pas de gabarit héros + 3 cartes. R-11 PASS : pilules réservées aux boutons et à la navigation ; prix sans pastille. R-15 PASS : « En savoir plus » remplacé. R-16 PASS : aucun mot à la mode. R-20 PASS : la table à attraper ne se transpose pas à un autre client. R-21 PASS : thème clair fixe, choisi par l'identité (la terrasse de jour, la Meuse). R-29 PASS : galet, canard, corail + paille (accent d'information). R-30 PASS : aucun clone. R-31 PASS : raisons écrites (DESIGN.md, ce rapport).

**Verdict : PASS**, avec deux restes Impeccable documentés ci-dessus.
