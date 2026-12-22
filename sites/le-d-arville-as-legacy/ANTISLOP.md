# ANTISLOP : Le D'Arville, variante legacy (copie R&D)

antislop active: during (session override). Skills : antislop 4.1.4 (core, ui, copywriting, human, layoutmobile, archive 39f240b), frontend-design (anthropics/skills c82f95b), avoid-ai-writing-fr 1.0.0 (1dac06d).

Design Read : site de maison pour un restaurant gastronomique en ferme, clientèle namuroise, langage « papier et photographie », dial ENERGY 1 / RHYTHM 2 / MOTION 1 (voir `DESIGN.md`).

## Ce qui a changé
1. Fond crème `oklch(94.5% 0.010 76)` (rgb 241,236,230 ; Impeccable `cream-palette` ×9, frontend-design cliché n° 1) remplacé par une chaux verdie `oklch(94.5% 0.011 150)` tirée de la vigne et de l'étang ; teintes 2 et 3, filets et `theme-color` alignés. Encre brune et accent ardoise gardés.
2. Phrase de pied d'accueil : `line-height` 1,05 passé à 1,3 (Impeccable `tight-leading`), c'est un paragraphe lu, pas un titre.
3. Méta-chaîne au point médian « · aujourd'hui » des horaires remplacée par « , aujourd'hui » (frontend-design, trait 5).
4. `cursor: pointer` posé une fois dans la couche de base pour tout contrôle actif, `not-allowed` pour les désactivés (R-39).
5. Réécriture FR (avoid-ai-writing-fr, mode réécriture) de 16 textes visibles, sans changer un fait : formule publicitaire « Un cadre contemporain pour satisfaire vos papilles » supprimée ; quatre « X : renseignements au +32… » identiques (phrase gabarit, uniformité) réécrits en phrases à verbe ; « Le chèque cadeau est proposé par le restaurant » (passif sans acteur) devenu « Le D'Arville propose un chèque cadeau » ; descriptions d'index, accroche des horaires et phrase de pied reformulées.

Second passage FR : aucune formule de transition, aucun Tier 1 (crucial, essentiel, harmonieux, au cœur de…), aucun tiret cadratin. Résultat : aucun problème supplémentaire.

## Delivery Gate (rapport complet)

### Bloc 1 : Hard Gate
- R-02 PASS : `grep '—'` sur les 9 pages construites : 0 fichier.
- R-03 PASS : `scrollWidth` = largeur à 1440 et 375 (Playwright) ; barre de réservation fixe sous 60 rem, boutons 52 px.
- R-17 PASS : seuls chiffres affichés = prix, menus, 18 € petit-déjeuner, 200 m, 5 hectares, congés, tous issus de `data/restaurants/le-d-arville` ; aucune note ni nombre d'avis.
- R-18 PASS : aucun témoignage.
- R-23 PASS : aucun logo ni avatar créé ; photos du client uniquement ; nom en texte.
- R-24 PASS : 9 liens internes, 0 cassé (fetch de chaque `href`), desktop et mobile.
- R-25 PASS : script `contrast-check.py` : muted #615953 sur fond 5,86:1 et sur teinte 5,37:1 ; crayon #6d6863 sur fond 4,71:1 (utilisé seulement sur le fond) ; ardoise #264d71 7,54:1 / 6,90:1 ; encre 14,5:1.
- R-26 PASS : chaque contrôle a une cible réelle (pages, `tel:`, `mailto:`, Zenchef, PDF des vins, itinéraire) ; bouton Menu ouvre et ferme le popover.
- R-27 PASS (sans objet) : aucune vue de données chargée dynamiquement ; contenu statique.
- R-28 PASS : pas de FAQ.
- R-32 PASS : `:focus-visible` 2 px ardoise partout (`base.css`), aucun `outline: none` ; popover fermé à Escape (vérifié).
- R-33 PASS : modifications faites dans les sources (`tokens.css`, `base.css`, `page.css`, `.astro`), aucun script de patch laissé.
- R-34 PASS (sans objet) : aucune bascule de thème.
- R-35 PASS : build OK ; Playwright : accueil 1440 et 375, 0 erreur console, 0 requête échouée ; Menu mobile → ouvert ; Escape → fermé ; 9 liens internes → 200.
- R-36 PASS : aucune revendication ; Gault&Millau et Tripadvisor absents de cette variante.
- R-37 PASS : direction chargée depuis `DESIGN.md` (reprise de la direction existante).
- R-38 PASS : contenu réel ; les manques (heures, tarifs, capacités) renvoient au téléphone, sans contenu fabriqué.
- R-39 PASS : `lang="fr"`, titre unique, `header/nav/main/footer`, un h1 par page (9/9), `alt` sur toutes les images, bouton Menu nommé, `cursor: pointer` en base, hover/active/disabled dans `page.css`, mouvement coupé sous `prefers-reduced-motion`, pas de blocage du zoom.
- R-40 PASS : toutes les `<img>` ont `width`/`height` (0 sans) ; hero en `<img>` `fetchpriority="high"` non lazy ; aucun script tiers. Web Vitals : non mesurés.

### Bloc 2 : Purpose-Gate
- R-01 PASS : aucun dégradé décoratif (seul le fond de `[data-slot]` avant chargement d'image).
- R-04 PASS : une seule icône (deux traits du bouton Menu), `aria-hidden`.
- R-06 PASS : pas de mono, pas de capitales espacées ; Sentient (carte imprimée) et Hanken (interface) justifiés dans `DESIGN.md`.
- R-07 PASS : aucun motif de fond.
- R-08 PASS : une flèche, uniquement sur les rangées d'index (lien sur toute la rangée, elle signale la destination) ; aucun bouton fléché.
- R-09 PASS : aucun badge, aucune pastille au-dessus du h1.
- R-10 PASS : aucun flou.
- R-12 PASS : une seule ombre, le passe-partout du chef (objet posé au mur).
- R-13 PASS : aucune lueur.
- R-14 PASS : pas de cartes de fonctionnalités ; menus en deux colonnes, carte en rangées.
- R-19 PASS : un reveal (12 px, une fois), conforme à MOTION 1.
- R-22 PASS : aucune illustration.

### Bloc 3 : Liveliness
- Dials déclarés : PASS (ENERGY 1 / RHYTHM 2 / MOTION 1).
- Cohérence : PASS, sections régulières à filets, deux ruptures (bandeau terrasse, passe-partout).
- Point focal par écran : PASS (photo et plaque du hero ; titre de section ailleurs).
- Blanc structurel : PASS (écarts de section 144/96/72 px selon largeur).
- Un accent : PASS (ardoise, liens et focus seulement).
- Motif : PASS (filet d'encre en tête de liste, plaque de papier).
- Design Read déclaré : PASS (en tête de ce fichier).

### Bloc 4 : Craftsmanship et Quality Locks
- C-1 PASS : le défaut crème retiré ; chaque choix restant a sa raison dans `DESIGN.md`.
- C-2 PASS : aucun contrôle inerte.
- C-3 PASS : sections issues du contenu du client (maison, carte, terrasse, Barabas, horaires).
- C-4 PASS : 375 et 1440 vérifiés, clavier, sans JS les reveals restent visibles.
- C-5 PASS : rien d'inventé.
- R-05 PASS : ni hero + 3 cartes, ni bandeau logos, ni pied à 4 colonnes type Produit/Société (le pied est adresse, contact, horaires, suivre).
- R-11 PASS : rayon 0 ou 3 px selon l'élément.
- R-15 PASS : « Réserver une table », « Lire la carte », « Ouvrir la carte des vins », « Ouvrir l'itinéraire ».
- R-16 PASS : aucun mot à la mode.
- R-20 PASS : le nom retiré, la ferme en briques, l'étang et la carte de saison restent propres au lieu.
- R-21 PASS : thème clair fixe justifié par l'identité papier et les photos claires.
- R-29 PASS : fond chaux verdie, encre brune, accent ardoise.
- R-30 PASS : aucun clone de produit.
- R-31 PASS : raisons écrites dans `DESIGN.md`.

Checklists UI, human, copywriting, layoutmobile : passées avec les mêmes preuves (navigation mobile en popover + barre fixe, cibles ≥ 44 px hors lien du pied KYW (paquet partagé, 24 px, hors périmètre), pas d'emoji, pas de majuscules d'emphase).

## Verdict
**PASS**. Impeccable 4.13.20 : avant 10 signalements (cream-palette 9, tight-leading 1), après 0.
Réserve : le lien du pied KYW (`packages/kyw-footer`, interdit de modification ici) reste sous 44 px.
