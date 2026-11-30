# Revue awwwards · Dumont Bouge · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : une journée de comptoir lue sur une règle 7 h → 18 h, grandes capitales noires, pinceau rose du logo en signature, photos du client en cadres francs.

Hypothèse de méthode : `QA-revue2.md` n'existe pas pour cette variante (pas de captures préparées par l'agent « captures » ; les dossiers `.shots/dumont-p2` etc. concernent d'autres variantes). Build relancé (exit 0, 5 pages, `git status` propre : dist identique au commit 75d82080) et mesures propres sur le dist servi (port 4831, serveur arrêté) : 5 pages x 1440 / 1024 / 1920 / 390 px, axe-core complet, console, requêtes, débordement, méta, titres de chapitre (Range contre boîte), 111 liens internes confrontés aux fichiers du dist, texte intégral des 4 pages. Planches : `.shots/relsite-dumont-aww2/pl-d.png` et `pl-m.png`.

## Vérification des corrections annoncées (REVISION-1.md)
- **F1-1 titres de rubrique tronqués : CORRIGÉ.** `site.css:106` `clamp(2.6rem, 7vw - 0.4rem, 6.8rem)`. Mesure : largeur du texte / boîte du h2, « La pâtisserie » et « À emporter » : 308/307 (1024), 438/437 (1440), 503/501 (1920), décalage droit 0 px (1 à 2 px = interlettrage, sans rognage). Captures `s-d-carte-emporter.png` (« À / emporter » sur 2 lignes, lisible, le « r » entier) et `s-d-carte-patisserie.png`.
- **F2-1 e-mail comme canal de réservation : CORRIGÉ.** Page réservation : seulement « Appeler le 081 22 96 02 » et « Formulaire de la maison » ; `description` = « par téléphone au 081 22 96 02 ou sur le site de la maison ». Le seul `mailto:` restant est dans le pied (contact public du dossier, `srl-dumontbouge@outlook.com`).
- **F2-2 lacunes affichées : CORRIGÉ.** Grep du texte rendu (histoire, accueil, carte, réservation) : aucune occurrence de « pas encore été présentés », « places … précisé », « Prix non publiés », « maison de quartier ».
- **F2-3 texte déduit : CORRIGÉ pour les citations de la passe 1** (« Deux adresses » devenu « Les adresses de la maison », histoire reformulée sur les faits du dossier, « Croques… servis à table » retiré). Reste deux « à table » voisins, voir F3-9.
- **F2-4 vide de l'accueil : CORRIGÉ.** Mesure : bas de la section « Préparé à la commande » 3769 px, bas de la dernière photo 3649 px, soit 120 px (avant ~370) ; `s-d-paire2.png` : photos alignées en bas, puis bande sombre.

## Scores /10
- Design 8 : hero « Dumont / Bouge » sur pinceau rose, palette tenue sur toutes les pages (`pl-d.png`), titres de carte désormais entiers, vide d'accueil résorbé.
- Usabilité 8 : en-tête fixe avec Réserver, appel et formulaire en deux actions claires sur Réserver, menu mobile (`pl-m.png`), 0 débordement à 4 largeurs.
- Créativité 8 : rail horaire qui suit le défilement, rideau rose, 404 sur le thème du comptoir ; reste le doublon « 7 h 7 h » (F3-1).
- Contenu 8 : faits concordants avec donnees.json (adresses, horaires Bouge 7-18 h et Namur 7-17 h/dimanche fermé, téléphone, SRL/BCE, 26 sandwichs = 15 + 11, formules) ; 0 aveu de lacune ; 6 -> 8.
- Technique 9 : 0 erreur console, 0 requête en échec, 0 violation axe sur 20 cas (5 pages x 4 largeurs), `scrollWidth` = fenêtre partout, un `h1`, `lang=fr`, noindex + mention sur les 5 pages, 111 liens internes, 0 mort, aucun lien hors préfixe, og.png, favicons, JSON-LD présent.

## Findings
Aucun F0, F1 ni F2 nouveau. Reste des F3 (finition, non bloquants).

### F3
- **F3-1 (reconduit)** Rail horaire : « 7 h 7 h » en haut de la règle sur toutes les captures (`s-d-hero.png`, `s-d-resa.png`) ; n'afficher « 7 h » qu'une fois.
- **F3-2/3/4/5/7 (reconduits, non vérifiés cette passe)** hover du logo, `mini-sandwichs` 403 px affiché à 437, baseline du logo illisible à 1440, thés Teatower sans prix et tiret des deux vins, indice de défilement du rail de rubriques à 390 px.
- **F3-6 (reconduit)** « Dumont Bouge, sur son site » sous la citation de l'accueil : écrire « Dumont Bouge, site de la maison » (`texte accueil`, vu).
- **F3-8 (reconduit)** pas de `robots.txt` sous le préfixe (`ls dist/dumont-bouge/awwwards`) ; noindex porté par la méta.
- **F3-9 (nouveau)** « à emporter ou à table » (accueil, section « Préparé à la commande ») et « …coupes glacées, à table » (histoire, Le tea-room) : le dossier dit « à emporter ou sur place (inféré du site) » ; « à table » est une déduction plausible mais non prouvée. Remplacer par « à emporter ou sur place » et retirer « à table » de la ligne du tea-room.
- **F3-10 (nouveau)** réservation : « Un parvis pavé » : « pavé » est déduit de la photo de façade, le dossier dit « parvis avec panneaux de parking ». Écrire « Un parvis devant l'entrée, avec des places de stationnement signalées ».

## Ce qui est bien (à ne pas casser)
1. La carte : titres de rubrique entiers à toutes les largeurs, 211 lignes fidèles, prix alignés à droite.
2. Le pinceau rose du logo en hero et la transition rose entre pages ; aucune trace d'AI slop (pas de dégradé violet, d'eyebrow systématique ni de trois cartes égales).
3. Pied de page : logo KYW unique (`kyw-footer`, signature 720 px) + « Maquette KYW, certaines données sont illustratives » + noindex sur les 5 pages.

Décompte : F0 0 · F1 0 · F2 0 · F3 10 (dont 2 nouveaux). PUBLIABLE : build OK, 0 erreur console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention + logo + noindex présents.
