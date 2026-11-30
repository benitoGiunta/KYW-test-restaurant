# Revue awwwards · Oh Happy Food · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : un site « tout en cercles » (assiette ronde en hero, photos rondes, dates 21 et 22 dans deux disques, pied sombre à gros disque vert) pour une animatrice culinaire qui n'est pas un restaurant, ton chaleureux, palette crème, brun, vert pomme (inchangé depuis la passe 1).

Scores /10
- Design : 7. Inchangé : système cohérent et hero plein cadre (`d-01-hero`, `m-01-hero`) ; À propos et Réservation restent peu denses (grand vide entre le titre et le téléphone sur `reservation-1440.png`).
- Usabilité : 8. Rail de thèmes désormais atteignable au clavier (`tabindex="0"`, contour 2 px vert, ArrowRight : scrollLeft 414 après 3 appuis), 0 lien mort, 0 violation axe sur 5 pages × 2 à 4 largeurs, menu et formulaire corrects.
- Créativité : 7. Concept tenu (404 « il n'y a rien dans cette assiette », `404html-1440.png`) ; pas de nouveau moment signature, ce n'était pas l'objet de la révision.
- Contenu : 8. Les deux F1 de la passe 1 sont levés : plus de procédure inventée, « principalement » repris du dossier sur accueil, ateliers, JSON-LD ; e-mail marqué « (à confirmer) » et retiré du JSON-LD. Reste du filler léger et une date en dur (F3).
- Technique : 7. Build à jour (dist postérieur à `src/`, QA postérieure au dist), 0 erreur console, 0 requête en échec, noindex, `lang="fr"`, 1 `h1`, mais LCP mobile accueil toujours 3 s (F2-1) et élargissement de `scrollWidth` sur accueil mobile et ateliers (F2-2).

Preuves : `QA-revue2.md` et planches de `.shots-oh-happy-food-awwwards-revue2/` (accueil et ateliers lus ; sa « 404 » est la réponse brute de serve.mjs, non utilisée) ; mesures maison (scratchpad `ohf-aw-r2-mesure.mjs`, `-deb.mjs`, `-cible.mjs`, `-rail.mjs`) sur `dist/` servi sur le port 4811 : 5 pages × 390/1440 (+ 768/1024 sur 404, 1024 sur les autres), axe-core complet, débordement avant et après défilement par pas de 300 px, console, requêtes, cibles, LCP/CLS sous CPU ×4 + 4G à 150 ms en deux passes, reduced-motion, liens, JSON-LD ; captures de fenêtre `r2/404html-{390,1440}.png`, `reservation-1440.png`, `apropos-1440.png` ; texte extrait du `dist/` et confronté à `dossier.md`, alt à `photos/index.json`.

## Vérification des corrections annoncées (REVISION-1.md)
| id | annonce | verdict de la passe 2 |
|---|---|---|
| F1-1 | procédures retirées | CONFIRMÉ. grep `dist/` : « confirmation », « inscription », « Gwen répond », « sur demande » = 0. Intro réservation « Appelez Gwen au 0498 57 73 21 ou écrivez-lui… » conforme au dossier (téléphone, e-mail). |
| F1-2 | « principalement » | CONFIRMÉ. « sans gluten ni » = 0 ; accueil, ateliers, JSON-LD `servesCuisine` : « principalement à index glycémique bas, sans gluten et sans lactose de vache » (dossier l.18). |
| F2-1 | 404 sans débordement | CONFIRMÉ pour la 404 : `scrollWidth` = fenêtre et `scrollX` 0 à 390, 768, 1024, 1440. Mais même cause ailleurs, voir F2-2. |
| F2-2 | rail focalisable | CONFIRMÉ. `tabindex="0"`, axe 0 violation à 390 px sur Ateliers, focus visible, défilement clavier OK. |
| F2-3 | hero plafonné à 960 px | NON RÉSOLU (annoncé « partiel »). LCP mobile accueil 3092 et 3072 ms (passe 1 : 2964 ; QA : 3084), voir F2-1. |
| F2-4 | « (à confirmer) » + JSON-LD | CONFIRMÉ. Pied de chaque page « (à confirmer) » ; `"email"` = 0 dans le `dist/` ; le `mailto:` reste, conforme au dossier. |
| F2-5 à F2-8 | textes | CONFIRMÉS par grep : « Tarifs sur demande », « rive gauche », « huit couverts », « Producteurs » = 0 ; présents : « Wépion fait partie de Namur. », « Une date, un atelier, dès huit personnes. », « Partenaires affichés sur le site actuel ». Le seul « couverts » restant est l'alt « Fouets, verres et couverts… » (objets, conforme à `photos/index.json`). |
| F3-1, F3-2 | typographie, « Quelques plats » | CONFIRMÉS (« Ce qui sort » = 0 ; `Pas de carte ici : Gwen…` avec espace insécable). |

## Findings

### F2 mineurs
- **F2-1 · [perf] LCP mobile accueil 3072 à 3092 ms** (deux passes CDP CPU ×4 + 4G, 150 ms, 1,6 Mbit/s) contre 2500 ; l'élément LCP est un paragraphe (`P`, 18 391 px²), pas l'image : le plafonnement du hero à 960 px n'a donc pas été le levier, c'est le texte d'accroche (police ou reveal) qui arrive à 3 s. Ateliers : 2552 ms, élément `IMG ustensiles-atelier.avif`, 2 passes identiques. CLS 0 sur les deux. Correction attendue : mesurer ce qui retarde le paragraphe (`font-display`, préchargement de la police Hanken, révélation par script qui attend `is-loaded`) ; pour Ateliers, `fetchpriority="high"` sur la première image ou réduire l'avif (62 Ko déjà léger : retard de décodage ou de chargement tardif, pas de poids).
- **F2-2 · [layout] `scrollWidth` supérieur à la fenêtre sur l'accueil à 390 px et sur Ateliers à 390, 1024 et 1440 px, même cause que l'ancien F2-1 de la 404.** Mesure `ohf-aw-r2-deb` : après défilement complet par pas de 300 px, accueil 390 : `scrollWidth` 436, `scrollX` 46 après `scrollTo(300, 0)` ; Ateliers : 419/390 (`scrollX` 29), 1064/1024 (40), 1501/1440 (61) ; avant défilement 390/1440 partout. Éléments fautifs : les `.rond` (disques de photos) à rotation pilotée par le défilement (`data-tourne`), hors d'une section `overflow: clip` (seul `body` coupe : `right` 419 à 390, 1501 à 1440 ; sur l'accueil à 1440 les `.rond` sont dans `.mur`, qui clippe, d'où 0). Non atteignable à la molette (`mouse.wheel(400, 0)` : `scrollX` 0, la fenêtre est en `overflow-x: clip`), donc pas de défilement latéral perçu par l'utilisateur mesuré, mais le critère de PUBLIABLE (0 débordement) est la mesure `scrollWidth` utilisée à la passe 1. Correction attendue : `overflow-x: clip` sur le conteneur des `.rond` d'Ateliers (comme `.mur` sur l'accueil) et sur l'accueil mobile le disque `.rond` qui sort à `right` 436 ; contrôler ensuite `scrollWidth` après défilement sur toutes les pages, pas seulement la 404.

### F3 finitions (non traitées, hors périmètre de la révision, restent ouvertes)
- **F3-3 · Filler léger** toujours présent : « Les mains dans la pâte, pour de vrai. » (Ateliers enfants, accueil), « deux métiers qui se rejoignent dans ses ateliers » (À propos), « La table, elle, est toujours dressée. » (404). Remplacer par du concret du dossier (tablier et matériel fournis, mardis après l'école).
- **F3-4 · Date en dur** : stage des 21 et 22 décembre 2026 présenté comme « prochain » (accueil, Ateliers) ; vrai aujourd'hui (30/11/2026), faux après le 22/12 : à signaler à la livraison.
- **F3-5 · Meta description et JSON-LD `description`** : « Cuisine de saison, saine et gourmande » reprend la baseline « à confirmer » du logo (dossier l.16) ; en outre le JSON-LD est identique (même `url` d'accueil) sur les cinq pages.
- **F3-6 · À propos et Réservation peu denses** : titre puis grand vide (`apropos-1440.png`, `reservation-1440.png`) ; pas de portrait, correct tant que l'identité du portrait n'est pas confirmée.
- **F3-7 · Petits textes à 13 px** (légendes, sous-titres de lignes) ; 0 cible < 24 px mesurée sur les 5 pages.
- **F3-8 (nouveau) · Inférence légère** : « Les ateliers ont lieu chez vous, à Wépion ou à La Plante, selon la formule choisie. » (Réservation, bloc Accès). Le dossier (point 7) dit que Gwen se déplace ou accueille à Wépion ou La Plante, sans lier le lieu à la formule : retirer « selon la formule choisie ».

### Conformité (aucun finding)
Mention « Maquette KYW, certaines données sont illustratives » + 1 logo KYW (`kyw-footer__logo`) + `noindex, nofollow` + `lang="fr"` + 1 `h1` + `<title>` unique sur les 5 pages ; 404 dédiée `/404.html` (« Page introuvable | Oh Happy Food ») : axe 0, un seul pied de page ; 0 erreur console et 0 requête en échec sur 5 pages × 2 à 4 largeurs ; 0 violation axe (complet) ; liens internes 0 mort, liens externes conformes au dossier (`tel:+32498577321`, `mailto:gwen.evrard@gmail.com`, Odoo, plan) ; alt conformes à `sujet` de `photos/index.json` (cake pops, croissants, fouets, tajine) ; reduced-motion : 0 texte masqué sur 4 pages, `scrollWidth` 390 ; pas de tiret cadratin. Faux positifs QA ignorés : `skipLinkFirst`, `stuck` sur Ateliers (le rail et les boutons sont atteignables), WARN robots/sitemap sous `base` (les deux existent dans `dist/`), contraste 404 du QA (page brute de serve.mjs, mesurée à 0 sur la vraie `404.html`).

## Ce qui est bien (ne pas casser)
1. Hero « Oh Happy Food » face à l'assiette de légumes ronde, CTA « Appeler Gwen » (`d-01-hero`, `m-01-hero`).
2. Honnêteté sur le fond : « Pas de carte ici », « Sur réservation, il n'y a pas d'horaire d'ouverture », formulaire qui ouvre la messagerie sans rien envoyer, marques « (à confirmer) » et « nom lu sur le site actuel ».
3. Pied de page sombre à gros disque vert repris sur toutes les pages, et 404 qui prolonge le concept d'assiette vide.

## Décompte
F0 : 0 · F1 : 0 · F2 : 2 · F3 : 6 (dont 1 nouveau). Build OK (dist postérieur à src), 0 erreur console, 0 lien mort, 0 violation axe, 0 fait faux, 0 invention non marquée. PUBLIABLE refusé : critère « 0 débordement » non tenu sur accueil mobile et Ateliers (F2-2) et LCP mobile toujours à 3 s (F2-1) ; aucun bloquant de contenu.
