# ANTISLOP : Café Fleuri, portfolio (copie R&D)

antislop actif : during (consigne de session, R&D anti-slop lot 2). Skills : antislop 4.1.4 (core, ui, copywriting, human, layoutmobile), frontend-design, avoid-ai-writing-fr 1.0.0.
Design Read : site vitrine de café-brunch pour passants et habitués de Namur, langage « journée qui passe », dial ENERGY 3 / RHYTHM 3 / MOTION 2 (`DESIGN.md`).

## Changements
1. Fond « aube » crème `#fbf6ec` remplacé par un ciel du matin `#e9f0f6` (horizon chaud `#f7e3cc`) : tokens, pilote `journee.ts`.
2. Capitales espacées retirées (`.t-xs`, `.tag`) ; étiquette « photos libres » en rayon 4 px (variation de rayon).
3. Pulsations infinies (frise, « moment présent ») limitées à 3 battements.
4. Sur-titres (eyebrows) au-dessus des h1/h2 supprimés ou passés sous le titre en note (histoire, brunch, carte, 404).
5. Réécriture du texte visible (17 textes) : « cocooning », « au cœur de », « Un brunch, trois humeurs », « Une table, une tasse, un peu de temps », « Découvrir la carte », « à un clic », méta 404 qui promettait une réservation inexistante.

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS : aucun tiret cadratin dans le texte rendu (contrôle Playwright `innerText`, 6 pages).
- R-03 PASS : 390 px et 1440 px, `scrollWidth - innerWidth = 0` ; puces des moments défilables au téléphone ; cibles ≥ 44 px (`.btn`, `.chip`).
- R-17 PASS : seuls chiffres : note 4,2/5 (Google, 223 avis, source nommée), tarifs et horaires marqués illustratifs dans les données et couverts par la mention « Maquette KYW, certaines données sont illustratives ».
- R-18 PASS : un seul avis, réel et sourcé (Google via Restaurant Guru).
- R-23 PASS : aucune photo du client ; photos libres annoncées comme telles (« Photos libres de droits, en attendant celles du café »).
- R-24 PASS : 127 liens internes vérifiés, 0 cassé ; ancres `#m-9h`… existantes.
- R-25 PASS : encre-doux 0,72 sur `#e9f0f6` > 7:1 ; corail encre pleine 4,73:1 (inchangé).
- R-26 PASS : chaque contrôle navigue (liens, ancres, tel:, itinéraire OSM) ; aucun bouton placebo.
- R-27 PASS (sans objet) : pas de vue de données chargée ; le badge d'état a un état par défaut rendu au build.
- R-28 PASS : pas de FAQ.
- R-32 PASS : `:focus-visible` encre/ivoire défini, skip link, Tab sur tous les contrôles.
- R-33 PASS : modifications faites dans les sources (le script Python n'a servi qu'à éditer les fichiers sources, pas à patcher un build).
- R-34 PASS (sans objet) : pas de bascule de thème ; le ciel suit l'heure.
- R-35 PASS : build OK ; Playwright desktop + mobile : 0 erreur console, 0 débordement, 1 h1, pied KYW, noindex, mention présents ; liens vérifiés par lecture du HTML construit (clic réel non fait élément par élément).
- R-36 / R-38 PASS : aucun fait inventé ; textes réécrits à faits constants.
- R-37 PASS : direction écrite (`DESIGN.md`).
- R-39 PASS : 0 contrôle visible sans `cursor: pointer` ; alt sur toutes les images ; `prefers-reduced-motion` géré ; plus de boucle infinie.
- R-40 PASS : images avec `width`/`height`, hero `fetchpriority="high"` sans lazy. Web Vitals : non mesurés.
### Bloc 2, Purpose-Gate
- R-01 PASS : dégradé de ciel vertical = motif d'identité (heure du jour), écrit dans DESIGN.md.
- R-04 PASS : icônes dessinées pour les moments (tasse, assiette, couverts, verre, cloche), liées au contenu.
- R-06 PASS : plus de capitales espacées ; Bricolage justifiée.
- R-07, R-08 PASS : pas de grille de fond ; une flèche seulement sur « Tout le brunch » (sens : aller plus loin) et « moment présent » (flèche vers le bas = défilement).
- R-09 PASS : le seul badge au-dessus du titre est l'état ouvert/fermé calculé (fonction réelle).
- R-10, R-12, R-13 PASS : pas de verre, pas d'ombre portée décorative, pas de glow.
- R-14 PASS : cartes du goûter de contenu inégal, une carte photo en tête.
- R-19 PASS : mouvement = la journée qui défile (MOTION 2), réduit respecté.
- R-22 PASS : pas d'illustration générique.
### Bloc 3, Vivacité
- Dials déclarés, sections variées (split, médaillons, index, bande, statement) : PASS. Point focal : le nom + le disque. Accent unique : soleil. Motif : ciel et frise horaire. Design Read déclaré.
### Bloc 4, Craft et verrous
- C-1 à C-5 PASS. R-05 PASS (pas de gabarit IA). R-11 PASS (rayons 999/24/16/4 selon le rôle). R-15 PASS (« Lire la carte », « Appeler le +32… », « Itinéraire »). R-16 PASS. R-20 PASS. R-21 PASS (clair par défaut, nuit selon l'heure, choix de marque). R-29 PASS (soleil + crépuscule + nuit). R-30, R-31 PASS.

## Résiduel assumé
- Impeccable après : 0 signalement.

**Verdict : PASS**
