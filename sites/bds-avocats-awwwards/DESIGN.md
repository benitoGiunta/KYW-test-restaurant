# BDS Avocats, variante awwwards : DESIGN

## Brief
- Sujet : association d'avocats, 776 chaussée de Dinant à Namur, cabinet secondaire à Embourg ; huit avocats.
- Publics : particuliers (famille, responsabilité, roulage), entreprises et indépendants (insolvabilité, contrats), personne pressée, confrère ou notaire.
- Métier : appeler, prendre rendez-vous, trouver qui suit sa matière, venir au cabinet.
- Ressources : 8 portraits au même endroit (eau et paroi rocheuse), 1 photo d'équipe, dessin de façade au lavis, logo, noms de matières, priorités, honoraires complets, une publication.
- Contraintes : statique, base `/bds-avocats/awwwards/`, déontologie avocat v1. Aucun texte de matière, horaire, langue ni accès publié : sections absentes.

## Concepts
| | A. La même rive | B. Façade au lavis | C. Le registre de la chaussée |
|---|---|---|---|
| Territoire | lieu (les portraits partagent le même bord de l'eau) | identité visuelle du cabinet (dessin) | système formel (liste) |
| Phrase | Huit avocats, une même rive : on choisit sa question, les bonnes personnes restent en couleur | Le trait de la façade se colore matière par matière | Le site est un registre numéroté par l'adresse |
| Mise en page | ligne d'eau horizontale, portraits bord à bord | dessin en fond, lavis par section | tableau |
| Verbe | réunir | colorer | inscrire |
| Typo / palette | Erode + Switzer, brume et eau profonde | idem, bleus | grotesque seule |
| Signature | sélecteur de matière sur la bande de portraits | lavis révélé | ligne surlignée |
| Ancre | les neuf photos du client, même décor | dessin 15-contact | adresse 776 |
| Originalité, adéquation, faisabilité, portabilité | 4, 5, 5, 1 | 3, 3, 3, 2 | 2, 4, 5, 4 |

Choix : A, seul concept qui sert le parcours « trouver sa matière » avec la matière du cabinet. Test de l'échange : un autre cabinet n'a ni ces portraits ni ce décor. Détail gardé de B : le dessin dans « Venir au cabinet ».

## Concept Card
Idée : une équipe au bord de la même eau.
Métaphore : la rive, on se tient du même côté que le client.
Signature (et recette) : bande des 8 portraits ; une matière choisie laisse en couleur les avocats concernés (radios + `:has`, phase 2 : transition FLIP et ligne d'eau qui se déplace).
Émotion (3 premières secondes) : des personnes réelles, calmes, joignables.
Verbe : réunir.
Capture : le titre posé au-dessus de la photo d'équipe en pleine largeur.
Ancre : les photos du cabinet, prises dans le même décor.
Théâtre : loader non (personne pressée) ; GL non (les photos se suffisent).

## Système
- Palette : ground #EDF0EE (ciel de brume des photos), ink #122126 (logo noir), muted #43565B, line #B7C4C2, accent #A8341F (rouge du lavis de la façade), curtain #17343A (eau profonde des portraits).
- Typo : Erode 400/500 (titres, fontshare), Switzer 400/600 (texte). Échelle `--t-mega` à `--t-xs`, corps 17 à 19 px.
- Grille 12 colonnes, deux lignes fortes (colonne 1 et colonne 7), rayon 0, filet double « rive » (`.rive`) sous chaque titre de page.
- Mouvement prévu (phase 2) : ease.inOut, verbe « réunir » (les éléments se rejoignent sur une ligne) ; hover : CTA remplissage, nav soulignement qui monte, portraits retour à la couleur ; repos : immobile (public en situation de stress).
- Composition : accueil = poster, média plein cadre, filmstrip-sélecteur, statement + liste, paire, pied ; matières = index puis registre ; cabinet = paires alternées ; honoraires = données ; rendez-vous = numéro géant + formulaire.
- Généricité : la grille d'icônes et le portrait en carte sont écartés au profit de la bande continue et du sélecteur.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts notés : § Concepts. 2. [x] Aucun exemple travaillé de concepts.md. 3. [x] Concept Card. 4. [x] Pied (`layouts/Base.astro` « de ce côté de l'eau »), matières (vignettes), rendez-vous, 404 (`pages/404.astro` « autre rive »). 5. [x] `components/QuiSurLaRive.astro`. 6. [x] `styles/tokens.css`. 7. [x] Ni crème et terracotta, ni marine et or, ni capitales espacées, ni 01/02/03. 8. [x] § Système. 9. [~] sélection, focus accent, favicon, OG (`public/og.jpg`), pied, 404 faits ; à vérifier en navigateur.
10. [x] 4 woff2, 2 préchargés. 11. [x] tokens.css. 12. [x] site.css h1 à h3. 13. [x] corps ≥ 17 px. 14. [~] insécables à contrôler en phase 3 pour les montants (`white-space` tabulaire).
15. [x] `.grid`, `.col-a/.col-b`. 16. [x] plan ci-dessus. 17. [x] h1, CTA et téléphone au premier écran (mesure 1440, 1280, 1024, 390). 18. [x] bande en `scroll-snap` sous 900 px, lignes empilées, sans débordement à 390.

## Hypothèses et écarts
- Nom écrit « BDS Avocats » (le site écrit « BDS – Avocats » ; les tirets demi-cadratins sont interdits).
- « Huit avocats » : huit fiches ; la photo d'équipe montre neuf personnes, aucune n'est nommée sur cette photo.
- Base KYN (Damien Philippot, rue Henri Lecocq) différente du site : le site fait foi ; seul le BCE de la base figure aux mentions.
- Non repris : « consultation gratuite » (non confirmée), « expertise », comptes bancaires, renvoi à l'article 459 (référence douteuse).
- Barreau de J.-L. David et V. Thirion non précisé : non affiché.
