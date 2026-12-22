# ANTISLOP : Pizzeria Doria, portfolio (copie `pizzeria-doria-as-portfolio`)

antislop actif : after (session override, consigne de la session mère : appliquer toutes les corrections sans liste à approuver).
Skills : antislop 4.1.4 (miqdadbadjuber/anti-slop @39f240b9) + antislop-ui, -copywriting, -human, -layoutmobile ; frontend-design (anthropics/skills @c82f95bc) ; avoid-ai-writing-fr 1.0.0 (jurigis/avoid-ai-writing-multilingual @1dac06d6).
Direction : `DESIGN.md` (tiré de la direction existante). Design Read : site vitrine d'une pizzeria de quartier pour des familles de Malonne et de Namur, langage « nappe dessinée » à objets au trait, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Constats et corrections (audit R-XX)
| # | Règle | Constat | Correction |
|---|---|---|---|
| 1 | frontend-design (cliché 1), R-20 | fond lin crème `#efe8da` + serif Zodiak + accent tomate : le trio « crème + serif + terre cuite » | fond « blanc du filet » `#f5f4f0` (le blanc du filet tricolore du logo), meta theme-color alignée |
| 2 | R-39, R-19, antislop-ui « Endless loops » | trois boucles infinies sans pause : bandeau d'état (38 s), objets flottants, badge tournant | bandeau fixe qui passe à la ligne (adresse et « sur place » masqués en mobile) ; flottement joué une fois (4,5 s) ; badge immobile |
| 3 | frontend-design (capitales), R-06 | capitales espacées sur boutons, bandeau, noms de plats, titres du pied, « fermé », badge, étiquettes | casse de phrase partout, corps des boutons et des noms de plats remonté au corps de texte |
| 4 | frontend-design (mot accentué), Impeccable italic-serif-display | un mot en italique dans 4 titres (« antipasti », « l'assiette », « après », « n'existe pas ») | titres en romain ; l'italique reste au slogan, aux légendes et à la marque (motif d'identité) |
| 5 | R-09, Impeccable hero-eyebrow-chip | « Erreur 404 » en étiquette au-dessus du H1 de la 404 | étiquette supprimée |
| 6 | R-11, R-14, R-12 | prix en pastilles cerclées, suggestions en 3 cartes bordées identiques dans une feuille ombrée (boîtes imbriquées), ombres sans raison d'élévation | prix en texte aligné (chiffres tabulaires), suggestions séparées par un filet, ombres retirées de la carte et des horaires |
| 7 | R-25, Impeccable low-contrast | survol de prix : texte lin sur tomate 3,2:1 (carte, sections vertes) ; calque ::before des boutons | survol de prix en soulignement tomate ; calque ::before supprimé, survol par background-color (encre sur tomate 5,0:1) |
| 8 | Impeccable bounce-easing, R-19 | rebond `cubic-bezier(.34,1.56,.64,1)` sur nav, boutons, survols de photos | ease-out ; un seul rebond gardé : le tirage qui se repose de travers (signature « la tablée », raison écrite) |
| 9 | frontend-design (méta « A · B ») | « Pizzeria Doria · adresse » sous le hero, points médians du bandeau | adresse seule (le nom est dans le H1), bandeau espacé sans séparateur |
| 10 | antislop-copywriting « Title case in list elements » | ingrédients en casse de titre (« Fior di latte, Oignons ») | `lib/casse.ts` : casse de phrase à l'affichage, noms propres gardés (San Marzano, Grana, Bufala, Campari…) ; aucun mot changé |
| 11 | avoid-ai-writing-fr (#3, chute), copywriting « Summary echo » | « … gérée par Rocco et Luigi. Une histoire de famille. » sous le titre « Une histoire de famille » ; « a pris ses quartiers », « signées Eggusto » | 4 paragraphes de l'histoire réécrits à faits constants, titre « Depuis 2017 » |
| 12 | copywriting « Self-answered questions » | « Vous préférez emporter ? Commandez en ligne. » | « Les réservations se prennent par téléphone, au … Pour emporter, commandez en ligne ou appelez le même numéro. » |
| 13 | copywriting « Summary echo » | 404 : « La page que vous cherchez n'existe pas ou plus » répète le H1 | « Le lien est sans doute ancien. Repartez de l'accueil ou de la carte. » |
| 14 | R-03 | liens de la nav mobile 34 px, marque 32 px, lien d'évitement 43 px | 44 px minimum en mobile |
| 15 | Impeccable cramped-padding, tight-leading | aplats colorés sans retrait intérieur ; slogan à interligne 1,05 | gouttière en padding sur les aplats et le pied ; interligne 1,3 |

Gardé et signalé (R-37, voix du propriétaire) : le slogan « un moment chaleureux et convivial aux saveurs de l'Italie » est la baseline du site du client (donnees.json). avoid-ai-writing-fr y verrait une paire d'adjectifs générique ; c'est la voix du propriétaire, à confirmer avec lui.
Gardé, faux positif jugé : 7 × cramped-padding « footer bottom » = le « Buon appetito ! » géant volontairement rogné en bas du pied (motif typographique).

## Delivery Gate (rapport complet)
### Bloc 1 : Hard Gate
- R-02 PASS : `grep —` sur `src/` et sur les 7 pages construites : 0 (hors carte.json source, rendue sans tiret long).
- R-03 PASS : `scrollWidth` = 390 sur 390 (accueil, carte) ; cibles mesurées en mobile, aucune sous 44 px hors liens dans le texte ; captures `pf-final-m`, `pf-carte-m`.
- R-17 PASS : seuls chiffres affichés = prix, horaires, nombre de pizzas (45, compté sur la carte), années 2017 et 2023 (donnees.json).
- R-18 PASS : aucun témoignage sur cette variante.
- R-23 PASS : logo, photos et objets au trait existaient avant cette passe ; photos libres marquées illustratives en légende ; aucun nouvel asset créé.
- R-24 PASS : 6 liens de nav vers 6 pages existantes ; vérif. script : 140 liens internes, 9 ancres, 0 cassé.
- R-25 PASS : encre sur blanc du filet 15,7:1, `--c-muted` 6,9:1, tomate-texte `#b8301f` 5,5:1, encre sur tomate 5,0:1, blanc du filet sur vert sapin 7,2:1 (contrast-check.py de antislop-human) ; Impeccable low-contrast 9 → 0.
- R-26 PASS : chaque bouton agit (réserver → /reservation/, appeler → tel:, Pizzy → URL réelle, « Remettre la table » → remet tirages et objets) ; 0 `href="#"`.
- R-27 PASS : pas de vue de données distante ; le bandeau d'état a un état sans JS (« Horaires du jour ») et calcule ouvert/fermé côté client.
- R-28 PASS : pas de FAQ.
- R-32 PASS : Tab ×6 sur l'accueil : lien d'évitement, marque, Accueil, Carte, Vins, Maison, tous avec contour visible ; objets et tirages déplaçables aux flèches.
- R-33 PASS : toutes les retouches dans les sources Astro/CSS ; aucun script de patch laissé dans le dépôt.
- R-34 PASS : un seul thème (clair), aucun sélecteur de thème livré.
- R-35 PASS : `pnpm build:site` OK ; 0 erreur console (accueil, carte, desktop et mobile) ; click-through : nav → 6 pages existantes, « Réserver une table » → /reservation/, « Voir la carte » → /carte/, « Commander sur Pizzy » → pizzy.be, « Itinéraire » → OpenStreetMap, tel: et mailto: présents, tirages déplaçables au clavier (code `motion/setup.ts`, non modifié).
- R-36 PASS : aucune revendication de performance, sécurité ou classement.
- R-37 PASS : direction = `DESIGN.md` tiré du site existant ; conflit nommé et gardé : baseline du client (voir plus haut).
- R-38 PASS : aucun contenu ajouté ; réécritures à faits constants.
- R-39 PASS : `cursor: pointer` dans engine.css ; boutons natifs, objets en `<button>` avec `aria-label` ; images avec `alt` ; plus aucune animation infinie ; `lang="fr"`, `<title>` unique, header/nav/main/footer, un seul h1 par page ; pas de blocage du zoom.
- R-40 PASS : images avec width/height ; le hero est typographique (pas d'image de hero) ; la photo de la salle des coffres est `eager` ; pas de script tiers dans `<head>` ; aucune mesure Lighthouse annoncée (non mesuré).

### Bloc 2 : Purpose-Gate
- R-01 PASS : aucun dégradé.
- R-04 PASS : pictos = objets au trait dessinés pour la maison (pizza, basilic, tomate, verre, bouteille, fourchette), liés aux rubriques de la carte.
- R-06 PASS : Zodiak = voix d'ardoise de trattoria, Satoshi = lisibilité de 181 lignes de carte ; plus de capitales espacées.
- R-07 PASS : aucun fond à grille ou à points.
- R-08 PASS : aucune flèche sur les boutons.
- R-09 PASS : plus d'étiquette au-dessus d'un H1 ; « exemple »/illustratif = vraie mention d'honnêteté.
- R-10 PASS : flou seulement sur l'en-tête collant (lisibilité au défilement).
- R-12 PASS : ombre seulement sur la barre de nav flottante mobile (élévation au-dessus du contenu) et au survol d'un objet saisissable (il se soulève).
- R-13 PASS : aucune lueur.
- R-14 PASS : plus de cartes identiques : suggestions en rangs à filet.
- R-19 PASS : MOTION 2 tenu : entrée du hero, tirages posés, un rebond (signature) ; aucune boucle.
- R-22 PASS : illustrations = objets de table propres à la maison.

### Bloc 3 : Liveliness
- Dials déclarés : OUI (ENERGY 3 / RHYTHM 3 / MOTION 2, `DESIGN.md`).
- Cohérent avec les dials : OUI (hero poster, table à déplacer, carte papier, aplat tomate, horaires : sections toutes différentes).
- Point focal par écran : OUI (titre « À table, chez Doria », la table, la feuille de carte).
- Blanc structurel : OUI.
- Un accent délibéré : OUI (tomate : slogan, aplat du manifeste, filet).
- Motif d'identité : OUI (objets au trait saisissables + italique Zodiak des légendes).
- Design Read déclaré : OUI (en tête de ce rapport).

### Bloc 4 : Craftsmanship & Quality Locks
- C-1 PASS, C-2 PASS, C-3 PASS (sections = contenu réel : salle, table, carte, midis, manifeste, horaires), C-4 PASS (sans JS, clavier, 390 et 1440 px), C-5 PASS.
- R-05 PASS (pas de gabarit héros + 3 cartes), R-11 PASS (24 px feuilles, ovale boutons, texte pour les prix), R-15 PASS (« Réserver une table », « Commander sur Pizzy », « Appeler le … »), R-16 PASS, R-20 PASS (objets au trait + filet tricolore : pas interchangeable), R-21 PASS (thème clair fixe : palette tirée du logo, raison de marque), R-29 PASS (2 cœurs + 1 accent), R-30 PASS, R-31 PASS (raisons dans `DESIGN.md`).

Checklists ui / copywriting / human / layoutmobile : toutes les lignes OUI ; « textes resizable 200 % » vérifié par code (unités rem/clamp, pas de hauteur fixe sur le texte).

**Gate : PASS**

## Impeccable 4.13.20 (7 pages)
Avant 63 (slop 35, quality 28) → après 8 (slop 1, quality 7) : bounce-easing ×1 (signature gardée), cramped-padding ×7 (« Buon appetito » rogné, voulu).
