# Revue legacy · Brasserie Le Bovesse · passe 1

Verdict : A_CORRIGER (0 F0, 1 F1, 4 F2, 6 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une brasserie namuroise en vert sapin, un héros escalope-sauce avec une carte « Réserver une table » crème et orange, puis un menu de Noël à 55 € en grand chiffre, la carte en listes à prix et les horaires ; sobre, lisible, mais d'un seul vert d'un bout à l'autre.

Fraîcheur des preuves : `dist/` 10:08, captures de QA-revue1 10:15, `src/` plus ancien que `dist/` (`find -newer` vide) : captures réutilisées. Le QA ne couvrait ni la page Contact ni la vraie `404.html` (« 404 » du QA = réponse brute de `serve.mjs`) : mesurées ici (serveur propre port 4791, PID 2750, arrêté par `kill`).

## Scores /10
- Design : 6. Typographie nette (Gabarito 800 / Manrope), hiérarchie claire, carte réservation du héros bien posée (`d-01-hero.png`) ; mais trois verts voisins (`--color-paper` 41 %, `-2`, `-3`) sur toutes les sections, aucun contraste de rythme ni de matière (`planche.png` accueil).
- Usabilité : 8. Réservation, téléphone et horaires dans le premier écran, lien d'évitement premier arrêt de Tab (`k-01-focus.png`), 0 cible < 24 px sur 4 pages × 2 largeurs, 0 débordement (scrollWidth = 1440 et 390), menu mobile et ancres de rubriques de la carte.
- Créativité : 5. Aucun parti pris propre à Le Bovesse (ni terrasse en héros, ni véranda, ni gibier de saison mis en scène) ; le héros pourrait ouvrir n'importe quelle brasserie.
- Contenu : 8. Horaires, adresse, téléphone, e-mail, URL Zenchef, Facebook, Instagram, menu de Noël et 102 plats confrontés à `donnees.json` (0 écart de prix ; 2 « écarts » apparents = `œ` de « bœuf »). Aucune invention (avis, histoire, équipe, presse absents, « à emporter » marqué à confirmer). Un défaut de copie (F2-3).
- Technique : 7. Build OK, 0 erreur console, 0 requête en échec, axe 0 violation sur les 4 pages × 2 largeurs, LCP mobile 0,83 s, CLS 0 (QA) ; manquent JSON-LD et `og:image`, polices externes.

## Findings

### F1
- **F1-1 · Visages reconnaissables mis en grand (photos).**
  - Accueil, section « Ouvert tous les jours dès 9 h » : portrait en gros plan d'un homme (`photos/serveur-1600.webp`, source `07-serveur-plateau.jpg`), visage cadré sur la moitié de la fenêtre (`home/d-06-scroll.png`). L'alt annonce « Un serveur souriant porte un plateau de bières et de jus sur la terrasse » alors que le cadrage ne montre ni plateau ni terrasse.
  - Contact : l'image du héros (`photos/facade-1600.webp`, source `05-terrasse-facade.jpg`) montre des clients attablés de face et de profil, nettement identifiables (`bov-rev1-1440-contact.png`, scratchpad). `dossier.md` § Photos : « clients reconnaissables : recadrer ou flouter, usage d'ambiance » ; `index.json` : qualité 3.
  - Correction : recadrer le portrait sur le plateau ou le remplacer par une photo de plat ou de salle sans visage ; pour Contact, recadrer sur la façade vitrée (haut de l'image) ou flouter les visages au premier plan ; réécrire les alt d'après le cadrage réel.

### F2
- **F2-1 · JSON-LD `Restaurant` absent.** `grep -c ld+json` = 0 sur `index`, `menu`, `contact` et `404` (le prompt § C exige adresse et horaires structurés). Correction : un bloc `Restaurant` dans `Base.astro` avec `address` (Avenue Gouverneur Bovesse 4F, 5100 Namur), `telephone`, `email`, `openingHoursSpecification` (lun-jeu 09:00-23:00, ven-sam 09:00-00:00, dim 09:00-23:00), sans note ni avis.
- **F2-2 · Pas d'`og:image`** sur les 4 pages (méta OG : title, description, type seulement ; le QA ne le notait que pour `contact/`). Correction : `og:image` absolue relative au `base` (l'escalope `escalope-1600.webp` convient) + `og:url`.
- **F2-3 · Coquille de copie « environ250 gr ».** `src/data/carte.json:61` : `"environ250 gr, salade…"` (Hamburger d'agneau, accueil `d-02`/`focus-carte.png` et page carte) ; la donnée source dit « +/-250 gr » ; `carte.json:173` écrit correctement « environ 250 gr ». Correction : « environ 250 gr » (U+00A0 avant l'unité).
- **F2-4 · Design monochrome (rythme).** Toutes les sections sont en trois verts de même teinte (oklch 168°) : accueil `planche.png` du haut au bas ; seules la carte « Réserver » et les pastilles orange cassent l'ensemble. Correction : une section claire (crème de la carte, déjà dans les tokens) pour les horaires ou le menu de Noël, et une photo de terrasse ou de véranda plus grande à l'accueil (sans visage identifiable).

### F3
- **F3-1 · Formulaire de contact non relié.** `contact.astro:39` `data-endpoint=""` : le statut dit honnêtement « Rien n'a été envoyé : ce formulaire n'est pas encore relié… » (`contact.astro:96`). Pas de faux merci, donc pas de faute ; à garder tant qu'aucun endpoint n'existe, ou le remplacer par un `mailto:`.
- **F3-2 · Polices.** Gabarito et Manrope viennent de `fonts.googleapis.com` (feuille externe, sans `preload`) ; le QA signale en outre 3 TTF/OTF (286 Ko) par page. À héberger en WOFF2 si la maquette doit rester sans tiers.
- **F3-3 · « Menu de Noël 55 € » trois fois sur l'accueil** (carte du héros, bloc 55 € géant, liste) : en garder deux. Le lien « Voir le menu des fêtes » ouvre un JPG de 517 Ko (affiche de qualité 1) hors gabarit du site.
- **F3-4 · `href="tel:+32 81 30 76 65"`** avec espaces : écrire `tel:+3281307665`.
- **F3-5 · « Suggestion du mois : le gibier »** coiffe aussi les scampis au curry, le chicon et le magret de canard (`donnees.json`, rubrique « Suggestion du mois ») : titre « Suggestion du mois » seul, ou « Les suggestions du mois ».
- **F3-6 · Pas de `robots.txt`** (`noindex` posé sur chaque page, donc sans effet) ; `sitemap-index.xml` et `sitemap-0.xml` existent dans `dist/…/legacy/` (le QA les dit absents : faux).

## Points du QA non retenus (faux positifs ou non reproduits)
- « Pas de lien d'évitement en premier » : faux, `k-01-focus.png` montre « Aller au contenu » au premier Tab (lesson commun).
- « Focus invisible sur Voir toute la carte » : non reproduit ; `getComputedStyle` après Tab : contour 2 px `oklch(0.88 0.14 85)`, décalage 2 px, sur fond vert (`base.css:8`).
- 404 « contraste 4,36 » et « cible 128 × 20 » : mesurés sur la réponse brute du serveur ; la vraie `404.html` a lang, title, h1, 0 violation axe, 0 cible < 24 px.
- Hover « sans changement » sur « Réserver en ligne » : le CSS le prévoit (`page.css:31`, accent vers accent-2) ; « Accueil » est la page courante. Preuve visuelle non refaite (aucune capture h-* ouverte ici).
- sloplint (genre `modern-minimal`, `--render` non utilisé) : FAIL 20/26a = faux positifs (CSS externe lu hors rendu ; `:focus-visible` existe en `base.css:8`) ; WARN 58 « 751 mots » sur la page carte : normal pour une carte de 102 plats. Auto-notation `self`, pas de jury indépendant.

## Ce qui est bien (à ne pas casser)
1. Le héros : un seul plat net, titre à deux lignes, carte « Réserver une table » avec téléphone et la règle « plus de 18 personnes » (`d-01-hero.png`).
2. Les données : prix, horaires (badge « Aujourd'hui » calculé en fuseau Europe/Brussels, juste un vendredi) et coordonnées exacts, sans aucune invention.
3. L'accessibilité de base : lien d'évitement, un seul `h1`, `lang="fr"`, noindex, mention « Maquette KYW… » et logo KYW sur les 4 pages, 0 débordement à 390 px.

## Pièges et hypothèses
- Hypothèse : le genre `modern-minimal` pour sloplint (aucun genre « restaurant » n'existe ; DESIGN.md non lu, conformément au prompt).
- Pages vues à l'œil : accueil (planche + 3 plein format), carte (planche), contact (2 captures 1440 + mesures 390). Non ouvertes : captures mobiles de Contact (mesurées seulement : 0 débordement, 0 axe), `h-*`.
