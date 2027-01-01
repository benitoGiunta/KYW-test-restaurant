# Revue raw-skills · L'Essentiel · passe 1

Verdict : **BLOQUANT**
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la maison comme un appareillage de panneaux (ardoise, brique, laiton, chaux), avec la signature manuscrite de la façade reprise en trait de plume.

Scores /10 :
- design 6,5 : hero fort (enseigne en laiton et plaque titre, `home/d-01-hero.png`), mais chambres en vignettes perdues, plan fictif et trait de séparation qui ne se dessine jamais.
- usabilité 5 : réservation, téléphone et prix accessibles, mais photo absente sur mobile, sous-navigation de la carte coupée et état de fermeture figé.
- créativité 6 : le système de panneaux et le paraphe tiennent d'une page à l'autre ; les pages intérieures restent des gabarits sages.
- contenu 6 : carte, prix et horaires conformes au relevé ; fermetures incomplètes, citation Michelin reprise à la première personne, quelques phrases de remplissage.
- technique 6 : build OK, 0 erreur console, 13 liens internes en 200, 0 débordement de page sur 5 pages x 1440/768/390/360, mais deux bugs de révélation au défilement.

Périmètre : QA-revue1 (accueil, carte, sonde 404) complété par des mesures ciblées sur `/`, `/carte/`, `/maison/`, `/infos/` et `/404.html`. Les preuves `r1-*.png` sont dans `.shots-l-essentiel-raw-skills-revue1/`.

## Findings

### F0 bloquant

**F0-1. La photo de la salle n'apparaît jamais sur mobile et tablette (accueil).**
- Où : `src/styles/mouvement.css:69` (`@media (max-width: 52rem)`) contre `:60`.
- Cause : les deux règles ont la même spécificité. La règle mobile `clip-path: inset(100% 0 0 0)`, écrite après, écrase `.panneau.vu ... { clip-path: inset(0) }`.
- Preuve : à 390 px, après défilement complet, `.panneau.salle` porte bien `.vu` mais l'image reste à `inset(100% 0px 0px)` et n'est pas chargée (`complete=false`). Un bloc noir de 260 px remplace la photo (`r1-home-salle-390.png`, aussi visible sur `home/m-04-scroll.png`).
- Touche tout écran de 832 px ou moins avec le mouvement actif, soit le réglage par défaut.
- Correction : dans la media query, ajouter `html.motion main .panneau.vu .panneau__plaque--a img { clip-path: inset(0); }` après la ligne 69. Vérifier à 390 et 768 px.

### F1 majeur

**F1-1. L'état « Fermeture annuelle » est figé à la date du build.**
- Où : `src/data/site.ts:58-70`, `src/components/Etat.astro`, `src/pages/infos.astro:14`.
- Preuve : avec l'horloge du navigateur au 07/01/2027 puis au 25/02/2027, `/infos/` affiche encore « Fermeture annuelle jusqu'au 5 janvier 2027. Réouverture le mercredi 6 janvier. ». Au 25/02 le restaurant est de nouveau fermé (21/02 au 10/03) et le site ne le dit pas comme état en cours.
- Le texte devient faux le 6 janvier, dans cinq jours. La surbrillance du jour dans le tableau est figée de la même façon.
- Correction : recalculer l'état côté client à partir des dates sérialisées, avec un repli HTML neutre (horaires habituels et liste des fermetures datées).

**F1-2. Deux fermetures publiées manquent (T-faux par omission).**
- Où : `src/pages/infos.astro:14` (`e.aVenir.slice(0, 4)`).
- Preuve : `/infos/` liste quatre périodes et s'arrête au 21 septembre (`r1-infos-404.png`). `donnees.json` en donne aussi du 07/11 au 11/11/2027 et à partir du 19/12/2027. La liste s'intitule « Fermetures annuelles à venir », donc un client se croit autorisé à venir à ces dates.
- Correction : retirer le `slice`.

**F1-3. La sous-navigation de la carte glisse sous l'en-tête sur mobile et tablette.**
- Où : `src/styles/global.css:174` (`top: var(--entete)`, soit 72 px) alors que l'en-tête replié sur deux lignes mesure 94 px (`:87-92`).
- Preuve : à 390 px, `headerBas=93,6`, `navHaut=72`, haut du texte des liens à 88,4. Le haut des mots « Menus », « Première assiette » est rogné, et le soulignement de « La carte » les touche (`r1-carte-sous-nav-390.png`).
- Correction : redéfinir `--entete` à la hauteur réelle sous le point de rupture (ou `top: 5.875rem`), ce qui corrige aussi `scroll-padding-top`.

**F1-4. Une phrase du Guide Michelin est présentée comme la voix du restaurant.**
- Où : `src/pages/index.astro:79` (`citations.salle`, `src/data/site.ts:23`).
- Preuve : section « La salle » : « À l'intérieur, le décor romantique est chaleureux et le service bien huilé. », sans guillemets ni source (`r1-home.png`). C'est le texte de l'inspecteur selon `donnees.json`, et le restaurant paraît vanter son propre service.
- Correction : la citer (« … », Guide MICHELIN Belgique 2026) ou la remplacer par un texte factuel.

**F1-5. Le plan d'accès est inventé.**
- Où : `src/pages/infos.astro:57-69`.
- Preuve : un SVG dessine un carrefour et deux routes qui ne viennent d'aucune donnée du dossier. Rien de visible ne dit qu'il est illustratif (« Plan stylisé » n'est que dans le `<title>` du SVG). La route dorée traverse en plus le mot « L'Essentiel » (`r1-infos-404.png`).
- Correction : supprimer le tracé au profit d'un bloc adresse et itinéraire, ou utiliser un fond cartographique réel statique avec attribution.

### F2 mineur

**F2-1. Le paraphe de séparation ne se dessine jamais (pied de toutes les pages et citation de l'accueil).**
- Où : `src/styles/mouvement.css:56`, observateur dans `src/layouts/Base.astro:127`.
- Preuve : l'élément observé est lui-même rogné par `clip-path: inset(0 100% 0 0)`, donc son intersection reste nulle : `vu=false` après défilement complet à 1440 et 390 px. En mouvement réduit le trait est visible (`home/r-02-mid.png`), en mouvement normal non.
- Correction : observer un parent, ou masquer le tracé interne et non la boîte observée.

**F2-2. Phrases inventées ou de remplissage.**
- `maison.astro:15` : « la salle la plus claire de la maison », affirmation absente du dossier.
- `maison.astro:46` : « Plusieurs salles, une même lumière », slogan qui irait sur n'importe quel site.
- `site.ts:76` : « 4 services. Le menu en quatre temps. » dit deux fois la même chose.
- `infos.astro:71` : « Sur la route de Namur », l'adresse est rue Roger Clément.
- « 800 m » écrit dans le titre puis dans la phrase suivante (Chambres).
- `maison.astro:61` « La maison a aussi une terrasse, et un parking. » et `infos.astro:73` « Parking sur place. Terrasse. » : phrases de fiche. Le dossier donne mieux : terrasse avec vue sur les jardins.
- Correction : supprimer ou remplacer par ces faits.

**F2-3. « Fromages et dessert » est hors écran dans la sous-navigation mobile.**
- Preuve : la liste mesure 572 px pour 390 visibles, la barre de défilement est masquée et aucun fondu ne signale la suite (`global.css:175`, `l-essentiel-item/m-01-hero.png`).
- Correction : passage à la ligne, libellés courts ou fondu comme sur la navigation principale.

**F2-4. Le supplément écrase le nom du homard sur la carte mobile.**
- Preuve : « Suppl. selon le cours du marché » occupe la moitié droite et le nom du plat tient sur une colonne étroite de plus de sept lignes (`l-essentiel-item/m-04-scroll.png`, `r1-maison-et-carte-ancres.png`).
- Correction : sous 30rem, placer le supplément sous le nom.

**F2-5. La section des chambres et les salles de `/maison/` sont mal composées.**
- À 1440 px, deux vignettes d'environ 300 px flottent dans une demi-largeur vide (`r1-maison.png`).
- La liste des chambres passe à la ligne sur un point médian (« · Rouille · Réglisse », `maison.astro:70`).
- Les numéros « 01 » et « 02 » sont décoratifs (`maison.astro:54`).
- Correction : photos en grand, chambres en liste, numéros supprimés.

**F2-6. Les citations Michelin n'ont pas de guillemets français.**
- Preuve : les deux grandes citations (`index.astro:65`, `maison.astro:39`) sont composées comme des titres, sans « » (`r1-home.png`, `r1-maison.png`).
- Correction : ajouter « » avec espaces insécables.

### F3 finition

- **F3-1.** axe complet : `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages, à 1440 et 390 px (`.pied` et pied KYW sont deux `<footer>`). Passer `.pied` en `<div>` ou l'englober.
- **F3-2.** Apostrophes mélangées dans les sources : 28 droites contre 9 typographiques (« La carte d'hiver » et « Selon l’inspiration »). Tout passer en ’.
- **F3-3.** L'accueil ne montre que les deux plats à supplément (`index.astro:16`), sans le gibier qui fait la carte d'hiver (chevreuil, lièvre). Choisir les plats à montrer.
- **F3-4.** La fermeture en cours n'apparaît qu'en bas de l'accueil, loin du premier bouton « Réserver une table ». La signaler près du hero une fois F1-1 traité.

Non retenu : les deux alertes de contraste et la petite cible de la « 404 » du QA viennent d'une sonde d'URL inexistante, pas de `404.html` du site (hypothèse : page racine servie par `serve.mjs`). `404.html` n'a que F3-1. Les WARN « tirets » visent les plages horaires (« 12 h – 14 h »). Le sitemap signalé absent est présent dans `dist/` (`sitemap-index.xml`).

## Ce qui est bien (à ne pas casser)

1. Le hero : l'enseigne en laiton plein cadre, le titre situé (« tannerie », « Temploux, près de Namur »), les deux distinctions datées et le bouton dans le premier écran à 1440 et 390 px.
2. La carte : plats, prix, suppléments, accords et conditions de table conformes au relevé du 01/01/2027 à la lecture du texte servi, avec quatre formules lisibles côte à côte.
3. La base technique : JSON-LD, metas et OG par page, `noindex` et mention KYW partout, 0 erreur console, 0 lien interne mort, LCP mobile sous 1 s, CLS 0.
