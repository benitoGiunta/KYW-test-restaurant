# Yayami Sushi, site A : traces de méthode Refero

Skill : Refero (`refero-design`, commit 89174b88), **mode sans MCP** (pas d'abonnement, pas de `refero_search_styles`).
Recherche faite avec : références embarquées (`anti-ai-slop.md`, `typography.md`, `color.md`, `motion.md`,
`copywriting.md`, `visual-workflow.md`) + sources fournies par le client (captures `site-actuel/`, 24 photos, logo).
Début : 18:57. Fin : 19:09 (horloge du conteneur).

## 1. Brief (format de la skill)

```text
Designing un site vitrine de 4 pages for les clients d'un sushi de quartier namurois (emporter, livraison) on web, 390 et 1440 px.
Goal: trouver un plat et son prix, puis appeler ou commander en moins d'une minute.
Tone: net, appétissant, direct ; un comptoir de commande, pas un restaurant gastronomique.
Main objection/risk: « encore un sushi générique » (le site actuel est un thème de plateforme) ; photos de qualité inégale.
Must remember: la carte NUMÉROTÉE (1. Saumon, 10. Avocat, 38. Crevette avocat…) et les plats posés sur un noir pur.
Constraints: aucun fait inventé (pas d'histoire, pas d'avis), Astro statique, AA, reduced-motion, KywFooter.
Research needed: styles (indisponibles : remplacés par les assets client + craft refs), screens (structure carte / infos).
Path: direct build, direction verrouillée par référence (pas d'utilisateur à qui faire choisir : choix documenté).
```

## 2. Recherche (sans MCP)

Source visuelle fournie par l'utilisateur = cible prioritaire (la skill : « lock a user-provided visual source »).

- **Photos 17 à 23** (nigiri, california, maki, gyoza, wakame, Asahi, ramune) : studio sur **noir pur** (pixels de coin
  mesurés à `#000000`). C'est le meilleur matériau du dossier, et il n'existe que sur noir → le canevas doit être `#000`
  pour que les plats flottent sans cadre (anti-slop #9 : préserver le rôle du média).
- **Logo** : capitales géométriques **larges** blanc + rouge, « fond sombre uniquement » (index.json).
- **Site actuel** : noir/anthracite, rouge `#df0505` en boutons « Commandez », script Dancing Script en titres,
  sakura sur ardoise. Points forts : carte complète avec prix, horaires. Faibles : modèle de plateforme, script kitsch,
  boutons rouges répétés 8 fois, bandeau « fermé ».
- **Données** : la carte a des numéros de commande (on commande « un 14 ») ; descriptions quasi absentes ; menus/box
  avec compositions chiffrées (« 3 sushi saumon 3 sushi thon… ») → matériau typographique tabulaire.
- **Craft refs lues** : anti-ai-slop (tells #1 à #9, litmus tests), typography (one-font rule, ALL CAPS tracking,
  tabular numbers, ≤ 8 tailles), color (60/30/10, accent rare, contraste), motion (durées 120/200/320, reduced motion),
  copywriting (faits > adjectifs, prochaine action), visual-workflow (3 directions, visual QA P0-P3).

## 3. Trois directions (visual-workflow) et choix

1. **Comptoir noir numéroté** (retenue) : noir pur, plats détourés par le noir, typo grotesque large (écho du logo),
   numéros de plats en très grand corps comme système, rouge réservé aux actions. Primaire : photos noir + logo.
2. **Ticket de caisse clair** : papier blanc, mono, carte façon ticket. Rejetée : les meilleures photos sont sur noir,
   le logo ne vit que sur fond sombre → on perdrait les deux porteurs de marque.
3. **Ardoise et sakura** (refonte du thème actuel). Rejetée : reconduit le modèle de plateforme et le kitsch script.

Le sombre n'est pas un « dark by default » (tell #3) : il est imposé par le média (noir pur des photos) et le logo.

## 4. Reference lock

```text
Primary reference/direction: assets Yayami (photos studio sur #000 + logo large blanc/rouge).
Preserve: canevas #000 sans cadre autour des photos noires ; capitales larges géométriques ; rouge rare ;
          densité de carte de comptoir (numéro, nom, pièces, prix) ; plats en grand.
Borrow only: (a) du site actuel, les définitions courtes des catégories (nigiri, maki, temaki…) ;
             (b) des tableaux de prix de comptoir, l'alignement tabulaire des prix et des numéros.
Role rules: rouge #df0505 = UNIQUEMENT fond des actions primaires (appeler / commander) et le logo ; jamais en texte,
            bordure décorative ni fond de section. Photos sur noir = plein cadre, sans bordure ni rayon.
            Photos de téléphone (plateaux, plats chauds) = cadrées 4:3, coin droit, jamais en héros.
Media strategy: photos réelles via astro:assets (AVIF/WebP) ; pas de photo de salle/façade/équipe : rien de
                simulé, mention « à confirmer » sur la page maison.
Reject: script manuscrit, sakura, cartes arrondies à ombre, serif éditorial + mot en italique, crème/terracotta,
        héros texte-gauche/image-droite, grille de 8 cartes identiques, bouton rouge répété partout.
Token commitments: fond #000 / surface #0f0f0f / ligne #2a2a2a ; texte #f4f4f2, secondaire #a8a8a4 (AA sur #000) ;
                   Archivo (axe wdth) : 125 % large pour titres et numéros, 100 % pour le texte ; rayon 0 ;
                   pas d'ombre ; accent #df0505 CTA seul (texte blanc dessus : 5,0:1).
```

## 5. Decision ledger

| Décision | Source | Règle / rôle | Pourquoi |
|---|---|---|---|
| Canevas `#000` | photos 17-23 (coins à #000), logo « fond sombre » | noir = fond média | les plats flottent, aucun cadre ; justifie le sombre (tell #3) |
| Archivo seule, wdth 125 pour l'affichage | logo (capitales larges), typography.md one-font rule | une famille, contraste par la largeur | écho direct du logo sans 2e police ; pas de serif éditorial (tell #4) |
| Numéros de plats en grand corps | donnees.json (numéros de carte), copywriting (faits) | numéro = identifiant de commande | « le 14 » se dit au téléphone : détail mémorable propre à Yayami |
| Index des catégories en lignes, pas en cartes | anti-ai-slop #2, site actuel (8 cartes) | ligne = lien vers l'ancre carte | supprime la grille de cartes ; survol desktop : la photo de la catégorie apparaît |
| Rouge `#df0505` seulement sur Appeler / Commander | site actuel (couleur thème), color.md accent rare | CTA only | un seul signal d'action, ≤ 2 par écran |
| Prix en chiffres tabulaires alignés à droite | typography.md tabular numbers | prix = colonne | lecture rapide de la carte |
| Bande « 7/7 · 12–14 h · 18–22 h · livraison dès 30 € · −10 % emporter » | dossier (site), copywriting (conditions) | info pratique | répond aux 3 objections avant toute question |
| Menus/box en compositions chiffrées | donnees.json menus | quantité + élément | pas de description inventée, on montre la composition réelle |
| Page « La maison » sans histoire | brief (rien inventer), dossier « histoire inconnue » | à confirmer explicite | définitions des catégories (site actuel) + ce qui est sûr |
| Aucune animation hors survol/focus ; révélation photo 200 ms | motion.md (durées, reduced motion) | feedback seulement | site utilitaire ; `prefers-reduced-motion` coupe tout |
| Rayon 0, pas d'ombre | logo géométrique, anti-ai-slop #2 | surfaces = filets 1 px | dureté graphique du comptoir |
| Photos téléphone cadrées 4:3 dans la carte | index.json (qualité 3), anti-ai-slop #9 | illustration de catégorie | utiles mais jamais en héros |

## 6. Visual QA (visual-workflow.md)

```text
Source truth: reference lock §4
Implementation evidence: captures Playwright 1440×900 et 390×844 des 4 pages (viewport + pleine page), survol et focus clavier
Final result: passed (aucun P0/P1/P2 ouvert)
```

Corrigé pendant la QA :
- P0 infos 1440 : le numéro géant chevauchait la colonne latérale → numéro sur sa propre ligne, colonnes dessous.
- P1 accueil 390 : « TAKE AWAY » rogné (nbsp + colonne de grille sans minmax(0)) → `minmax(0,1fr)` et corps 11,6vw.
- P1 accueil 1440 : CTA du héros sous la ligne de flottaison → zone photo en 1fr, image absolue `contain`.
- P2 index : colonnes nom/prix décalées d'une ligne à l'autre → prix en colonne fixe 9,5rem alignée à droite ;
  photo de survol qui recouvrait le texte → placée dans le blanc de la colonne numéro, numéro atténué au survol.
- P2 photo 19 : rectangle à peine plus clair que #000 visible sur le canevas → remplacée par 18 (noir propre).
- P2 bordures pleine largeur hors grille (infos, maison/temaki) → filets ramenés dans la colonne de contenu.
- P3 restant : la carte mobile n'a pas de barre de catégories collante (choix : en-tête déjà collant).

Quality gate : pas d'indigo, pas de cartes (lignes et filets), sombre justifié par le média, pas de serif ni de mot
en italique, rouge cantonné aux actions, médias réels (aucun faux visuel), capitales espacées, ≤ 7 tailles de texte,
3 graisses (400/600/700-800), reduced-motion global, focus visible, aucune donnée inventée.

