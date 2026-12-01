# Revue legacy · Brasserie Entre Nous · passe 2
Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une page unique noir et blanc à un seul rouge, qui met le téléphone et la carte en onglets au premier plan, avec trois pièces de viande grillée en gros prix, les horaires du jour et les services d'une brasserie de la rue des Carmes à Namur.

## Preuves et limites
- Fraîcheur : `dist/` (23:08:37) postérieur à tout fichier de `src/` et `public/` (`find -newer` vide) ; captures de `QA-revue2.md` (23:08 à 23:11) postérieures au `dist/` : réutilisées (planches `home/planche.png`, `404/planche.png`, `d-03-scroll`, `d-05-scroll`, `m-01` à `m-06` lues). La « 404 » de la planche est la réponse brute de `serve.mjs` (page racine « Page introuvable »), pas le vrai `404.html` : mesuré à part.
- Mesures maison (serveur propre sur 4771, arrêté) : script unique axe-core complet de `node_modules` + console + requêtes + débordement + cibles < 24 px + balises, accueil et `404.html` à 320, 390, 768 et 1440 px (8 cas) ; CLS et LCP sous CPU x4 + 4G lente, 2 passes à 390 px et 2 à 1440 px ; clavier (14 Tab, flèches, Home, Fin), menu Popover, mouvement réduit, JS coupé, JSON-LD, liens, 46 plats confrontés à `donnees.json`, 5 cartes d'images comparées.
- Build non relancé (dist postérieur à src, build et index faits par la révision). sloplint en mode fichier sans CSS : 2 FAIL (26a focus-visible, 34 overflow-x: clip) qui sont des faux positifs de lecture : le CSS du `dist` contient `:focus-visible` (6), `:active` (5), `overflow-x:clip` (1), `:disabled` (6). WARN 58 « 567 mots » : acceptable pour une carte de 46 plats, le texte de présentation est court.

## Vérification des corrections annoncées (REVISION-1.md)
| id | annonce | verdict | preuve |
|---|---|---|---|
| F1 note interne | description vidée | confirmé | `grep -c "non lisible"` dans `dist/…/index.html` = 0 ; ligne « Tagliatelles au pesto et roquette » suivie de « prix à confirmer » seul (texte extrait) |
| F2-1 photo comptoir | légende ajoutée | confirmé | 2 légendes « Photographie d’illustration, à remplacer par une photo de la salle / du comptoir » ; visibles sur `m-03-scroll` ; alt décrivent la photo (« Comptoir de bar en bois avec des tireuses à bière ») |
| F2-2 deux contentinfo | `<section class="foot" aria-label>` | confirmé | 1 `<footer>` par page ; axe complet : 0 violation sur l'accueil et le 404 à 320, 390, 768, 1440 (region et contentinfo compris) |
| F2-3 CLS | repli de polices à `size-adjust` | confirmé | accueil mobile CPU x4 + 4G : CLS 0,0035 (2 passes, avant 0,064) ; bureau : 0,0019 (avant 0,0487) ; LCP 760 à 804 ms mobile, 456 à 492 ms bureau ; QA : 0,003 / 0,002 |
| F2-4 JSON-LD | bloc `Restaurant` | confirmé | 1 bloc valide : nom, adresse Rue des Carmes 83, 5000 Namur, téléphone, e-mail, `servesCuisine`, `sameAs` (Facebook, Instagram du dossier), 6 `openingHoursSpecification` identiques aux horaires affichés (lun-mer 9 h à 15 h 30, jeu 16 h 30, ven-sam 21 h, dimanche absent), ni avis ni image inventée |
| F2-5 doublon boucher | H2 renommé, sauces retirées, réserve sur l'entrecôte | confirmé | titres : H2 « Trois pièces à la braise » / H3 « Le coin du boucher » (plus homonymes) ; « prix à confirmer » sous 23,00 € (`d-03-scroll`) ; 16,90 et 25,50 € conformes à `donnees.json` |
| F3-2 alt | alt décrivent l'image | confirmé | alt des 3 photos du contenu |

Contrôles complémentaires : 0 erreur console et 0 requête en échec (8 cas) ; 0 débordement de page à 320, 390, 768 et 1440 (seuls les boutons d'onglets dépassent, dans le rail à défilement prévu) ; 0 cible sous 24 px ; 0 violation axe ; contraste du pied du 404 : le `color-contrast` serious relevé par `QA-revue2.md` sur `.kyw-footer__note` (4,36:1) ne se reproduit pas (#55646a sur #f3f2ef, axe `color-contrast` : 0 violation à 1440 et 390 px) ; 15 liens (2 internes en 200, 10 externes dont polices Google, tel, mailto), URL Facebook et Instagram conformes au dossier ; `404.html` réel : title « Page introuvable, Brasserie Entre Nous », h1, `lang="fr"`, noindex, liens vers `/brasserie-entre-nous/legacy/` ; un seul h1, `lang="fr"`, noindex, mention « Maquette KYW, certaines données sont illustratives » et un seul logo `kyw-footer__logo` sur les 2 pages ; mouvement réduit : seul le menu popover fermé est à l'opacité 0 ; JS coupé : 6 panneaux de carte visibles ; carte : les 46 plats à prix du dossier sont rendus, 0 écart (l'entrecôte 23,00 € « à confirmer » du dossier est aussi marquée dans la section boucher) ; « Tagliatelles au pesto et roquette » est bien rangée sous « Les poissons » dans l'image d'origine (`carte-img/les-poissons.png` : pas de prix) ; aucun tiret cadratin, aucune apostrophe droite, aucun tutoiement ; faits (nom, adresse, +32 81 22 16 31, e-mail, horaires du site, paiements, services) = dossier.

## Scores /10
- Design 7,5 : cohérence noir/blanc et un seul rouge, grille de carte et trois gros prix lisibles (`d-03-scroll`) ; sobre, sans effet gratuit.
- Usabilité 8 : téléphone au premier écran (`m-01-hero`), menu Popover Menu/Fermer qui se ferme au clic, Tab dans un ordre logique (lien d'évitement en premier arrêt), focus 2 px sur 14 arrêts, formulaire sincère (« Ce formulaire n’est pas encore relié… »). Home/Fin des onglets absents (F3-1).
- Créativité 6 : exécution propre mais retenue, peu d'identité du lieu (photos de remplacement, annoncées comme telles).
- Contenu 7,5 : plus de note interne, réserves honnêtes, une seule occurrence par idée ; faits et 46 prix exacts ; photos d'illustration encore à remplacer.
- Technique 9 : 0 console, 0 axe, 0 débordement, CLS 0,0035, LCP < 0,85 s mobile throttlé, JSON-LD valide, favicon, sitemap présent, 928 Ko (polices 455 Ko).

## Findings (tous F3, aucun ne bloque la publication)
- **F3-1 Home et Fin absents des onglets de la carte.** `src/components/Carte.astro:43` ne gère que `ArrowRight` et `ArrowLeft` ; mesuré : après flèche droite x2, `End` laisse « Les plats brasserie » actif, `Home` aussi. REVUE-1 et ETAT.md annonçaient « Fin » testé : c'était faux, je corrige ici. Pas obligatoire dans le motif ARIA, mais annoncé. Correction : ajouter `Home` (premier onglet) et `End` (dernier) dans le même gestionnaire, ou retirer l'annonce d'ETAT.md.
- **F3-2 Rail d'onglets mobile sans indice de défilement** (non traité en révision) : à 390 px `.tabs` fait 698 px pour 358 visibles, pas de masque ni de dégradé (`m-01`, `maskImage: none`). Correction : masque en dégradé sur le bord droit de `.tabs` (`page.css:85`).
- **F3-3 Téléphone avec espaces simples** (« +32 81 22 16 31 », 6 occurrences) : peut se couper en fin de ligne (le WARN 49 de sloplint sur le CTA « Réserver au … » va dans le même sens). U+00A0 entre les groupes, `white-space: nowrap` sur le CTA.
- **F3-4 « prix à confirmer » incohérent** : l'entrecôte à 23,00 € porte la réserve dans la section « Trois pièces à la braise » mais pas dans l'onglet « Le coin du boucher » (texte extrait, ligne « L’entrecôte irlandaise (+/- 400 g) | 23,00 € »). Correction : même marque dans l'onglet (`verifier: true` sur la ligne de `carte.json`).
- **F3-5 Finition et poids** : section Horaires mince (grand vide à droite de la liste à 1440 px, `d-05-scroll` ; REFLEX 77 déjà connu) ; polices TTF/OTF livrées (455 Ko) et Google Fonts chargées de l'extérieur sans préchargement ; `og:image` en URL absolue vers le domaine de production, valable seulement après publication. Les horaires du site d'origine restent contredits par Rankeat (noté au dossier, pas sur la page) : à confirmer avec le client.

## Ce qui est bien (à ne pas casser)
1. Le repli de polices `size-adjust` : CLS à 0,0035 mobile sous contrainte, sans changer l'apparence.
2. Le pied de page : un seul `<footer>`, `section` « Coordonnées » nommée, zéro violation axe sur les deux pages.
3. La section « Trois pièces à la braise » : trois gros prix lisibles qui ne répètent plus la carte, avec la réserve honnête sur l'entrecôte ; et le formulaire sincère.
