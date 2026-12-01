**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 8 routes : /, /menu/, /pizzeria-roma/, /sur-place/, /livraison/, /a-emporter/, /contactez-nous/, 404
- **Before** · Floor 55 FAIL (dont 3 de rendu : jQuery absent hors ligne, logo, h2 sous un bouton), Reflex 14 · hero noir et orange sur photo sombre, vignettes de 400 px, bandeau cookies plein bas, carte en PDF seulement ; la baseline, les deux actions et les quatre slogans restent
- **Keeps** · routes, `tel:`, liens Facebook et Instagram, « Je réserve » vers le formulaire de contact, « Je commande au 081 73 49 38 », texte client (sauf coquilles), horaires, zones de livraison, les 94 plats et prix de la carte
- **Files** · create : tout `sites/pizzeria-roma-legacy/` · edit : aucun fichier hors du paquet · delete : aucun
- **Shape** · Photographic (08, macrostructure d'origine : hero photo, boutons, vignettes), empreinte `Heading Gotisch|Body Hanken|Divider double rule|Button pigment+ghost|Image 4:5 puis plein cadre|Reveal none` ; le tirage proposait Bento Grid, écarté (aucun contenu de type bento)
- **Theme** · Vellum, dealt 1/3, seed `restaurant-namur-italian-pizzeria-c7ba·dc2ce477·2026-12-01·r0` ; écartés : Squeeze (vert, déjà pris par Bayti dans la rotation) et Ink (teal sans matière) ; Vellum porte le « Rome, Ville éternelle » du nom et les vingt ans de métier
- **Chrome** · nav : masthead sticky (nom en Grenze Gotisch à gauche, liens au centre, « Je réserve » et téléphone à droite, double filet dessous) ; footer : colophon block (identité, heures, société) puis KywFooter
- **Hero** · Counter : titre et deux actions en colonnes 1 à 6, la Capricciosa en portrait en colonnes 7 à 12, 640 px au plus, dans le premier écran
- **Signature** · la Capricciosa photographiée de près, à côté d'un titre qui donne les deux façons de passer : réserver ou commander au 081 73 49 38
- **Sections** · Hero · Rows (quatre slogans du client) · photo pleine largeur sans titre (comptoir) · Table en livre de caisse (nouveautés, prix d'appel) · Index (sur place, à emporter, livraison) · bande pigment (réservation) · pied (heures, adresse)
- **Material** · real : tout `donnees.json`, 8 photos du client sur 11 · absent : avis, équipe, chiffres, presse · écartées : carpaccio (verre gravé d'une autre enseigne), logo (blanc sur noir), mosaïque (qualité 2)
- **Comp** · 2 comps du premier écran (poids gauche ou droite), c1 choisie
- **Sweep** · phase 3

## Approche
Site E-net multipage, calme, sans animation au scroll : on garde les 7 routes, l'ordre hero, slogans, spécialités, contact, et la posture calme. Dérogations : carrousel de vignettes supprimé (3 images de 400 px) ; `vh` jamais utilisé ; faux envoi : `data-endpoint=""`. Test miroir : une autre pizzeria obtiendrait-elle le gothique sur parchemin ? Non ; la décision distinctive est l'encre et la double règle d'imprimerie contre le noir et orange générique.

## Système
Genre : editorial · Shape : Photographic · Theme : Vellum (parchment) · Axes : light/blackletter/cool · posture : committed

## Tokens
Source : `src/styles/tokens.css` (scaffold Vellum). Papier `oklch(94% 0.024 82)`, encre `oklch(23% 0.025 55)`, un seul pigment ultramarine `oklch(43% 0.17 268)`. Grenze Gotisch 600 pour h1 et h2 (30 px et plus), Grenze 400 pour les chiffres, Hanken Grotesk pour tout ce qui se lit. Rayon 2 px, aucune ombre, filets 1 px et double filet 4 px.

## Composants
- **Carte** : table « livre de caisse » sous double filet, nom en Hanken 600 et ingrédients dessous, prix à droite en chiffres tabulaires, deux colonnes 33 cm et maxi 50 cm pour les pizzas ; barre d'ancres sticky ; nom et prix visibles à 375 px · réf. layout.md § 5, patterns Table
- **Horaires** : Schedule `<dl>` avec `<time>`, dimanche en `--color-muted` sans barré, jour courant par un fond `--color-paper-3` posé par script (`aria-current="date"`), dits une fois, dans le pied de chaque page
- **Pied** : colophon block, adresse, téléphone, réseaux, société et TVA, crédit photos, ni « Tous droits réservés » ni newsletter ; puis `<KywFooter />`
- **Photo** : `<figure>` avec `data-slot`, `data-alt`, `data-credits`, `width`/`height`, hero `fetchpriority="high"`, autres `lazy`, légende = un fait

## Sur-utilisation
- [x] 1. SKILL, redesign.md, gates, flow, anatomy § book lus · preuve : AUDIT.md
- [x] 2. deal, draw, scaffold dans le journal partagé · preuve : `.hallmark/log.json` (deal r0, draw 491658)
- [x] 3. stamp et critique en tête de `src/styles/page.css` · preuve : page.css:1-9
- [x] 4. sloplint `src` : 0 FAIL · preuve : `.logs/sloplint.log`
- [x] 5. noindex, mention KYW et pied sur les 8 pages · preuve : grep de `dist/pizzeria-roma/legacy/**/index.html` et 404.html
- [ ] 6. sloplint `--render`, captures et audit navigateur : phases 2 et 3
- [ ] 7. états complets des contrôles, thème immobile (aucune animation) : phase 2
