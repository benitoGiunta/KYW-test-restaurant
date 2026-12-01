# DESIGN.md : Chez Rouge, variante awwwards

## Brief
- Sujet : Chez Rouge, bistrot de quartier, rue Saint-Jean 7, Namur. Chef Antoine Noel. Carte courte (14 plats), cuisine ouverte sur la salle. Cuisine du mardi au samedi (midi, soir), bar tous les jours.
- Publics : midi (travailleurs du centre), soir (couples, amis), touristes, habitués du quartier. Métier du site : réserver, venir, lire la carte.
- Ressources : un dessin au trait de la façade (le seul rouge est le panneau de la vitrine), le logo rouge (personnage au verre, à la fourchette et à la baguette), un scan de presse (non utilisé). Aucune photo de salle ni de plat.
- Contraintes : statique, `base` /chez-rouge/awwwards/, réservation par liens (Zenchef sur chezrouge.be, téléphone, e-mail).
- Hypothèses : voir RAPPORT.md.

## Trois concepts
1. **Le rouge unique** (territoire : le dessin et le lieu). Tout est tracé à l'encre noire sur papier blanc, comme la façade ; le rouge n'apparaît que là où l'on vous attend (panneau de vitrine, réservation). Ancre : le dessin de façade dont le seul élément rouge est le panneau « CHEZ ROUGE ». Originalité 4, adéquation 5, faisabilité 5, portabilité 1. Test de l'échange : la phrase cite un dessin et un logo propres à ce restaurant, elle ne tient pas ailleurs.
2. **Boire et manger** (territoire : le rythme horaire). Deux horloges : le bar tous les jours, la cuisine du mardi au samedi. Ancre : « Boire : du lundi au dimanche / Manger : du mardi au samedi ». Originalité 3, adéquation 4, faisabilité 5, portabilité 2. Écarté comme concept, retenu comme détail : le tableau de la semaine de l'accueil.
3. **La passe** (territoire : la brigade, la cuisine ouverte). Le site se lit comme un pass entre cuisine et salle. Ancre : cuisine ouverte sur la salle (Le Vif). Originalité 3, adéquation 4, faisabilité 3, portabilité 3 (tout restaurant à cuisine ouverte). Écarté : seul un détail survit (titre « La cuisine est dans la salle »).
Choix : n°1, parce qu'il part des deux seuls objets visuels du client et tient du hero au pied, à la carte, à la réservation et à la 404.

## Concept Card
- **Idée** : une feuille blanche, un trait d'encre, un seul rouge.
- **Métaphore** : le site est le dessin de la façade, redessiné page après page ; le rouge est le panneau allumé dans la vitrine.
- **Signature (et recette)** : le trait se trace (rules et soulignés qui se dessinent de gauche à droite, motion.md « line draw / underline reveal ») ; phase 2 : le panneau « CHEZ ROUGE » de la façade s'allume en rouge à l'arrivée, le reste du dessin se trace au trait.
- **Émotion (3 premières secondes)** : on sait qu'on est dans un bistrot de quartier namurois, net, un peu graphique, qui sait ce qu'il sert.
- **Verbe** : tracer.
- **Capture** : l'accueil à l'arrêt, « CHEZ ROUGE » en condensé noir à gauche, la façade dessinée à droite, un seul bouton rouge.
- **Ancre** : dessin de façade de la rue Saint-Jean 7, logo manuscrit rouge, horaires Boire / Manger.
- **Théâtre** : loader non (le site pèse peu, le premier cadre est déjà l'affiche) ; GL non (un dessin au trait n'en tire rien, le rideau de transition rouge suffit).

## Système
- **Palette** (références : encre de dessinateur, enseigne rouge de bistrot, papier d'architecte) : `ground` #FFFFFF (fond du dessin), `ink` #16110F, `muted` #5B504B (7,5:1), `line` #16110F, `accent` #D83828 (échantillonné sur le logo), `accent-ink` #B52A1C (petit texte rouge), `curtain` #D83828. Défaut n°1 évité : pas de crème, pas de serif, pas de terracotta (rouge franc d'enseigne, blanc pur).
- **Typo** : Big Shoulders 800 (condensé industriel, rappel du bardage et de la typo condensée du site actuel) pour affiches, titres, plats ; DM Mono 400/500 (monospace du site actuel) pour le corps et l'interface. Polices téléchargées par `font.mjs`, 3 fichiers, 2 préchargés. Échelle fluide `--t-mega` (5,6 à 16,5 rem, bornée par 27 svh) `--t-xl` `--t-l` `--t-m` `--t-body` `--t-s` `--t-xs` ; display : interligne 0,82 à 0,92, interlettrage -0,012 à -0,02 em, retrait optique -0,04 em, `text-wrap: balance` ; corps 16 à 17 px, interligne 1,55, mesure 60 car. ; prix `tabular-nums` ; insécables dans « 24 € » et « 12 h 30 », apostrophes courbes.
- **Grille** : 12 colonnes (gouttière fluide), lignes fortes : le trait d'encre de 1,5 px entre toutes les rubriques, et la colonne de gauche des titres. Humeurs d'espacement : serré, normal, aéré. Rayon : 0 partout (angles vifs du dessin).
- **Mouvement (à livrer en phase 2)** : easing `ease.out` pour les tracés, `ease.inOut` pour le rideau ; durées 0,4 à 0,9 s. Hovers : CTA = l'encre monte dans le bouton ; liens et nav = le soulignement se retrace ; plats = trait de la ligne qui s'épaissit. Phase 1 : hovers CSS en place (CTA, liens). État de repos : le panneau de la vitrine respire (opacité 0,85 à 1, très lent) et le jour courant s'allume dans le tableau de la semaine ; coupé sous reduced motion.
- **Plan de composition** : Accueil : affiche (texte 7 col. / dessin 5 col.), données (tableau semaine, deux lignes), index (3 plats phares en grand), paire asymétrique (logo / texte), aplat rouge (pied de réservation). Carte : rubriques à titre collant (3 col.) et liste (9 col.) séparées par le trait. Histoire : texte 7 col. + fiche chef, liste de presse. Réservation : trois actions + formulaire mailto, fiche venir et horaires. 404 : le bonhomme du logo s'éloigne, trait pointillé rouge. Mobile 390 : hero empilé (titre 6 rem+, CTA avant le dessin), tableau semaine abrégé (oui/non), titres de carte au-dessus des listes.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur la liste de carte en lignes ruled : passée en titres display de 9 col. avec titre collant ; oui sur l'accueil centré : remplacé par affiche asymétrique ; oui sur les cartes à 3 colonnes : aucune.

## Sur-utilisation de la skill (preuves)
1. [x] Trois concepts notés, ancre, test de l'échange (§ Trois concepts). 2. [x] Aucun exemple travaillé de concepts.md (pas de braise, pavage, cadre, solde, phrase unique). 3. [x] Concept Card au format exact. 4. [x] Concept au pied (ligne de sol pointillée, pied.astro `.pied__sol`), carte (traits), réservation (aplat rouge), 404 (`404.astro`, trait pointillé rouge). 5. [x] Moment signature et recette (§ Concept Card ; livré en phase 2). 6. [x] Palette 6 rôles, références. 7. [x] Aucun des 8 défauts (crème+terracotta évité, pas de dégradé, pas d'eyebrow systématique, pas de 01/02/03). 8. [x] Test de généricité. 9. [x] Détails : sélection rouge (`::selection` site.css), focus rouge 3 px, favicon porte arquée rouge (public/favicon.svg), og.png composé depuis l'accueil, pied en composition, 404 dans le concept.
10. [x] Polices : Big Shoulders + DM Mono (public/fonts, tokens.css). 11. [x] Échelle fluide unique (tokens.css). 12. [x] Display réglé (`.display`, `.mega`). 13. [x] Corps 16 à 17 px, UI 13 à 14 px. 14. [x] Typographie française (insécables dans site.ts).
15. [x] Grille 12 col., lignes fortes, trait comme cadre. 16. [x] Une famille de section au plus une fois par page. 17. [x] Hero en 3 s : nom, cuisine, CTA visibles à 1440x900 (mesure : CTA bas 860 px). 18. [x] Mobile 390 recomposé : aucun débordement (scrollWidth 390 sur les 5 pages), titres 20 vw, tableau abrégé.
