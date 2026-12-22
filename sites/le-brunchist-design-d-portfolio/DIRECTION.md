# Le Brunchist — direction visuelle (site D, étape Refero)

Méthode : refero-design 1.0.4, sans MCP live (pas d'abonnement) → recherche sur les références
embarquées (`anti-ai-slop.md`, `typography.md`, `color.md`) + faits du dossier. Aucune photo disponible.

## Brief
Designing un site vitrine de 4 pages pour les habitués et visiteurs d'un café-brunch du centre de Namur, web, mobile d'abord.
Goal : savoir quand c'est ouvert, où, ce qu'on y mange, et appeler.
Tone : lumineux, matinal, direct, convivial (sources : « décontracté », « cosy », « local, fait maison »).
Main objection/risk : horaires contradictoires, pas de réservation en ligne, pas de prix → l'honnêteté doit être lisible, pas cachée.
Must remember : **la journée du Brunchist** — une règle horaire 7 h → 18 h où la plage 9:30–15:30 est éclairée et où un repère « maintenant » se place en direct.
Constraints : aucune photo, aucun fait inventé, AA, reduced-motion, Astro statique.
Path : direct build, direction verrouillée ci-dessous.

## Rejets explicites (anti-slop, tells #3, #4, #7, #9)
- Pas de « calm editorial » : pas de crème + serif à fort contraste + mot en italique + terracotta/olive. Le test éditorial
  (« remplacer le logo par un café et ça marche encore ») échouerait précisément ici : un café-brunch est le cas d'école.
- Pas de dark mode par défaut, pas d'indigo/violet, pas de cartes en grille, pas d'emoji, pas de liseré gauche décoratif.
- Pas de fausse photo (blobs CSS, dessins d'assiettes « réalistes »). Le seul graphisme est un primitif géométrique assumé.

## Reference lock
- Primary direction : **affiche de signalétique matinale** — typographie grotesque grasse et serrée sur fond blanc net,
  un disque jaune jaune-d'œuf comme unique image (soleil du matin = jaune d'œuf = brunch), encre bleu profond.
- Preserve : (1) fond blanc froid, pas crème ; (2) titres grotesques très gras, interlignage serré ; (3) disque jaune unique,
  grand, cadré hors grille ; (4) étiquettes mono en capitales espacées pour les données (heures, numéros, « à confirmer ») ;
  (5) filets fins pleine largeur plutôt que cartes.
- Borrow only : (a) la grammaire du **ticket de commande** pour la carte (lignes pointillées, colonne de droite « prix à confirmer »
  en mono) ; (b) la règle horaire comme objet d'information (pas décorative).
- Role rules : jaune = CTA principal (fond, texte encre) + disque soleil, rien d'autre ; bleu encre = texte, liens, filets forts ;
  vert = seulement l'état « ouvert maintenant » ; mono = seulement données (heures, téléphone, statut, prix).
- Media strategy : code-native. Disque SVG/CSS + règle horaire. Pas de placeholder photo (aucune photo prévue : on ne promet pas d'image).
- Token commitments : canvas #FFFFFF / surface #EEF2F9 ; encre #13224A ; bleu action #1D4ED8 → retenu plus sourd #1F44A8 ;
  jaune #FFC233 ; rayon 0 sauf pastilles (999px) ; aucune ombre ; filets 1px #CBD3E3 et 2px encre.

## Decision ledger
| Décision | Source | Règle / rôle | Pourquoi |
|---|---|---|---|
| Fond blanc froid, pas crème | anti-ai-slop #4, #7 | canvas | sortir du gabarit café éditorial |
| Grotesque grasse (Bricolage Grotesque, axes opsz/wdth) | typography §3 « real art direction » + web-typography « type for a moment » | titres, logo-type | voix directe, chaleureuse sans serif littéraire |
| Même famille au corps 18 px (opsz bas) | typography « one-font rule », web-typography mesures | texte | une famille, deux rôles par l'axe optique |
| Mono (DM Mono) pour données | typography « mono accent » | données seulement | lisibilité des heures/numéros, grammaire ticket |
| Jaune œuf CTA + disque | color §2.2 « un accent, rare » | CTA + soleil | un seul accent, sens brunch |
| Règle horaire vivante | brief (horaires = besoin n° 1) + anti-slop « one memorable detail » | information | le détail mémorable est utile |
| Carte en ticket, sans cartes UI | anti-ai-slop #2 | liste à filets | pas de prix → colonne « à confirmer » honnête |
| Bandeau « à confirmer » visible | brief, copywriting honnête | statut | ne rien cacher |
