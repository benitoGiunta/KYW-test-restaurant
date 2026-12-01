# Revue legacy · Chez Rouge · passe 2
Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2 ; 5 F3 restants, hors liste de la révision 1)
Lecture en une ligne de l'idée du site (inchangée) : bistrot sobre, papier blanc, titres noirs très gras, rangées monospace, un seul rouge, façade dessinée et adresse en premier, carte listée comme une addition.
Scores /10 : design 7 (hero comptoir et façade inchangés, bande photo plus honnête avec sa légende, `home/d-05-scroll.png`) ; usabilité 8 (réserver, téléphone, adresse au premier écran ; barre mobile) ; créativité 5 (inchangée, idée fidèle à l'ancien site) ; contenu 8 (plus aucune invention ni phrase non sourcée : 0 occurrence de « service compris », « place du Marché », « Trois adresses » dans les 4 pages du dist) ; technique 8 (0 erreur console, 0 requête en échec, 0 axe sérieux sur accueil/menu/presse, LCP mobile 1,2 s, CLS ≤ 0,063).

## Vérification des corrections annoncées (REVISION-1.md)
Dist (02:34) postérieur aux sources (02:32) et à REVISION-1 ; captures de QA (02:39) postérieures au dist, donc valides.
| id | résultat | preuve |
|---|---|---|
| F1-1 | CONFIRMÉ | grep « service compris » : 0 sur 4 pages ; `menu.astro` modifié |
| F2-1 | CONFIRMÉ | 1 bloc `openingHoursSpecification` par page, mardi à samedi 12:00-14:30 et 18:00-21:30, identique à `donnees.json` (lundi/dimanche restauration fermée, bar exclu) |
| F2-2 | CONFIRMÉ | hero : « Namur : carte courte, assiettes généreuses… », 0 « place du Marché » |
| F2-3 | CONFIRMÉ | `presse/` : « Trois publications parlent de Chez Rouge. », visible sur `presse/d-01-hero.png` |
| F2-4 | CONFIRMÉ | h2 « « Une cuisine sans frontière … cité. » » avec espaces insécables, attribution juste dessous (`home/d-03-scroll.png` de la passe presse) |
| F2-5 | CONFIRMÉ | légende « Photographie d’ambiance illustrative » visible sous la bande (`.band__cap`) ; `object-position: 15% 30%` en CSS ; plus de tuyau sur la bande desktop |
Aucune régression : mention « Maquette KYW, certaines données sont illustratives », 1 logo KYW, `noindex`, `lang="fr"`, 1 h1 présents sur les 4 pages ; liens internes (accueil, menu, presse), favicon et 3 images en 200, URL absente en 404 ; liens externes = URL du dossier (inchangés).
Page `/presse/` (non capturée en passe 1) maintenant mesurée et lue (`.shots-chez-rouge-legacy-revue2/presse/planche.png`) : 0 débordement, 0 texte caché en reduced-motion, 0 violation axe (2 contrastes « à vérifier », même cas que les boutons rouges), CLS 0,026 bureau / 0,023 mobile, LCP 756 / 1224 ms, mise en page desktop (image du Vif à droite) et mobile propres.

## Findings restants (aucun bloquant)
**F3-1 · Espaces insécables encore partielles** : 2 U+00A0 seulement (les guillemets du h2) ; « 9 € », « 23 € », « 12 h 00 », « +32 81 13 74 73 » restent coupables en fin de ligne. Correction : U+00A0 avant « € » et dans les heures et le téléphone.
**F3-2 · Métadonnées de partage** : `og:image` et `twitter:card` absents sur les 4 pages ; pas de `robots.txt` (un sitemap existe désormais). Correction : og:image = façade, twitter:card, ou assumer `noindex` seul.
**F3-3 · Polices** : TTF Google Fonts (389 Ko), sans WOFF2 ni preload ; CLS menu mobile 0,063 (QA revue 2, `chez-rouge-item`), au-dessus du seuil de 0,05. Correction : auto-héberger en WOFF2 + preload des deux graisses du titre. C'est le point à traiter en premier si une passe 3 a lieu.
**F3-4 · Cibles tactiles et crédit photo** : liens du pied et « Toute la carte du moment » de 17 à 20 px de haut (7 sur l'accueil bureau, 1 sur mobile : « Kritzolina » 59 x 13) ; le crédit « Photographie d’ambiance (illustrative) » est toujours répété sur menu, presse et 404 qui n'affichent aucune photo de ce type. Correction : `padding-block` 4 px, crédit limité à l'accueil.
**F3-5 · « aujourd'hui » selon l'horloge du visiteur** : non corrigé (fuseau du navigateur au lieu d'Europe/Brussels).
Constat de QA, non retenu : 404 axe `color-contrast` 4,36:1 (fondu, couleur stable #55646a, déjà écarté en passe 1).

## Ce qui est bien (à ne pas casser)
1. Hero comptoir : adresse, téléphone, Réserver et dessin de façade dès le premier écran.
2. Carte en rangées mono, 14 plats et prix exacts, panneaux visibles sans JavaScript.
3. Technique propre (0 débordement, LCP ~1,2 s, rouge unique, focus visible) et textes désormais tous sourcés.

Hypothèses : les F3 n'étaient pas dans la liste de la révision 1 donc ne bloquent pas ; le build n'a pas été relancé (dist postérieur aux sources, QA-build.md de la passe de construction) pour ne pas modifier `dist/` ; serveur 4577 arrêté (PID 2936).
