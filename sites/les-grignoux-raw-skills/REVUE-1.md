# Revue raw-skills · Brasserie Sauvenière (Les Grignoux) · passe 1

Verdict : A_CORRIGER (0 F0, 4 F1, 5 F2, 5 F3)

Idée du site, sans avoir lu DESIGN.md : la brasserie est traitée comme une séance de cinéma (photo projetée sur un écran, lettres qui sautent comme le logo, formules en tickets, carte en générique de fin).

Scores /10
- design : 7. Identité tenue sur 5 pages (écran, tickets, palette du logo) ; l'affiche du label est étirée et les panoramas font 167 px de haut à 1440.
- usabilité : 8. Aucun débordement à 1440, 768, 390 et 320 px, 17 liens internes sans erreur ; le bouton principal de l'accueil ne mène pas à ce qu'il annonce.
- créativité : 7. La métaphore de la salle est propre à ce lieu (« Bobine introuvable », billet CinéMiam).
- contenu : 7. 41 lignes de carte sur 41 exactes ; la terrasse et le wifi, mis en avant par le client, sont absents.
- technique : 8. 0 erreur console, CLS 0, LCP mobile 1,0 s, 1 violation axe sérieuse (contraste).

Mesures : 5 pages (accueil, carte, la-maison, infos, 404.html) à 1440, 768, 390 et 320 px. Mention, logo KYW, noindex, lang fr-BE, 1 seul h1 : vérifiés à 1440 px sur les 5 pages. Horloge et liens externes (hors article DH) non testés.

## Findings

### F1

1. **Téléphone illisible sur /infos/** · `src/styles/site.css:156`. `#80b539` sur `#4c6971` = 2,4:1 à 96 px (il faut 3:1), violation axe `color-contrast` sérieuse à 1440, 768, 390 et 320 px. Correction : numéro en `--toile`, ou section sur fond `--encre`.
2. **Affiche du label déformée** · `src/pages/la-maison.astro:47`, `src/styles/site.css:188`. À 1440 px la boîte mesure 238 × 456 px pour une image de 238 × 304 (étirée de 50 % en hauteur) : `height: auto` n'est posé que dans la media query étroite. Correction : `.cartons__label img { height: auto }` hors media query.
3. **Terrasse et wifi absents.** Le site client met en avant la « vaste terrasse ombragée et isolée des bruits de la ville » et le « réseau wifi gratuit » (`site-actuel/pages/brasserie-sauveniere.txt`, l. 103-105 ; dossier, « Matière à site » 5 et 6). Aucun texte visible des 5 pages ne dit « ombragée » ni « wifi ». Correction : les écrire sur l'accueil et sur La maison, avec « à la belle saison » pour la terrasse.
4. **Affirmation non sourcée sur l'agenda** · `src/pages/infos.astro:45`. « La programmation des concerts et expositions vit sur les réseaux des Grignoux » : le dossier ne le dit pas, et le site client a un agenda (`fr/agenda`, « voir l'agenda ci-dessous »). Aucun lien du site maquette n'y mène. Correction : renvoyer vers l'agenda de grignoux.be, ou supprimer la phrase.

### F2

5. **« Venir sans réserver » ouvre Google Maps** · `src/pages/index.astro:22`. Le lien va vers `google.com/maps/dir/`. Correction : libellé « Itinéraire » (ou « Venir sans réserver » vers /infos/).
6. **Plan inventé** · `src/pages/infos.astro:59`. Les deux voies, la place et le bâtiment du SVG sont placés sans source, et rien ne le marque illustratif (planche 1440, infos). Correction : retirer le plan et garder l'adresse et l'itinéraire, ou tracer un plan fidèle et sourcé.
7. **Horaires sans réserve de saison hors de /infos/** · `src/components/Pied.astro:11`. Le pied de chaque page annonce « Bar dès 11 h […] » alors que le dossier ne les garantit que du 1er avril au 31 décembre (nous sommes le 02/01). Correction : ajouter la saison ou renvoyer vers /infos/.
8. **JSON-LD sans horaires** · `src/layouts/Base.astro:29`. Le prompt de revue (§ C) attend adresse et horaires. Correction : `openingHoursSpecification` avec `validFrom` et `validThrough` de la saison.
9. **Prix de la bière sans volume sur l'accueil** · `src/pages/index.astro:32`. « La Grignoux dorée 5,2 % 4,50 € » : la carte précise 25 cl. Correction : passer le volume au bloc.

### F3

10. **Panoramas en bandelettes** : 771 × 167 px à 1440 (comptoir, cour, 404), détails illisibles. Correction : recadrage plus haut (2:1, déjà fait en mobile) à une largeur que la source permet.
11. **Index de la carte désynchronisé** · `src/layouts/Base.astro` (observer). Après lecture puis saut direct en haut, « Softs, limonades, vins » reste `aria-current` à 1440 et 390 px (à 390, barre défilée de 782 px). Correction : réinitialiser quand `scrollY` repasse au-dessus de `#formules`.
12. **« Projet Duo2Change avec l'asbl INTERRA »** sans un mot d'explication, dans un carton orphelin en pleine largeur à 1440 px. Correction : une phrase sourcée, ou retirer le carton.
13. **« À l'affiche, tous les jours »** · `src/pages/index.astro:30`. Le dossier ne le garantit pas (saison, jours de fermeture exceptionnelle). Correction : « À la carte ».
14. **Apostrophe droite** dans la meta description de la 404 (`src/pages/404.astro`, « Cette page n'existe pas »).

## Vérifié sans défaut
- Carte : 41 noms et prix identiques à `donnees.json` (script, 0 écart) ; horaires de /infos/ conformes.
- Frise : l'article DH lié confirme 1975, l'origine « grincheux » contre Chiroux et les 50 ans.
- Les cadres sombres et les tickets pâles des captures pleine page sont des états d'animation au défilement : en fenêtre réelle, la photo est nette dès que son bas atteint 60 % de l'écran.

## Ce qui est bien (à ne pas casser)
1. La mise en scène cinéma (écran, faisceau, tickets CinéMiam, 404) : elle n'irait sur aucun autre restaurant.
2. La carte complète en HTML, avec index par rubrique et volumes des boissons, là où le client n'a qu'un PDF.
3. La page Infos : tableau bar et cuisine, dernier verre, jours fériés et avertissement de saison.

Preuves : planches `.shots-les-grignoux-raw-skills-revue1/{home,les-grignoux-item}/planche.png` ; mesures `.logs/relecteur-grignoux-raw-mesure.log` et `.logs/relecteur-contraste.log`.
