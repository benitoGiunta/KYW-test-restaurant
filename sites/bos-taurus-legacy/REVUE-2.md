# Revue legacy · Bos Taurus · passe 2
Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 2 F3 restants)

Lecture en une ligne de l'idée du site : une page sombre brun-noir et rose saumon en serif, qui pose la côte de bœuf au kilo en gros chiffre (« 130 à 150 € »), puis une carte en lignes nom / prix, les horaires avec statut d'ouverture calculé et un lien de réservation.

Méthode : `dist` (17:51) postérieur à REVISION-1 (17:49), aucun fichier de `src/` ni de `public/` plus récent ; planches `QA-revue2` (home et 404) lues, mais la « 404 » du QA est la réponse brute de `serve.mjs`, donc mesures de ma part sur `/404.html` réel. Serveur propre sur le port 4893 (PID 4852, arrêté par `kill`). Script maison (axe-core de `node_modules`, console, requêtes, débordement, cibles, balises, boîte du chiffre du kilo) : accueil et `404.html` à 390, 768, 1024, 1280, 1440, 1920 px (12 cas) ; captures ciblées `.shots-bos-taurus-legacy-revue2/rel2/` (kilo à 1024, 1440, 1920 ; accueil et 404 à six largeurs) ; horloge simulée (`page.clock`) pour le statut d'ouverture ; grep sur le `dist`.

Scores /10
- Design 7 : hero et palette cohérents, chiffre du kilo désormais contenu dans sa carte (`rel2/kilo-1440.png`) ; la suite reste une pile de blocs sobres.
- Usabilité 8 : bouton Menu correctement nommé, CTA Réserver toujours visible, statut juste (mar 11 h : « Ouvert ce soir dès 18 h 00 », mar 20 h : « Ouvert, jusqu'à 22 h 00 », dim : « Fermé aujourd'hui, réouverture mardi dès 18 h 00 »).
- Créativité 6 : un seul geste (chiffre + filet rose), reveal identique partout.
- Contenu 8 : 0 fait faux, la mention des crudités et frites est rétablie (phrase de `carte-1.txt`), 0 tiret cadratin, 0 apostrophe droite ; filler repris du site client inchangé (F3-4 de la passe 1, sans action).
- Technique 9 : 12 cas sans erreur console ni requête en échec, `scrollWidth` = fenêtre partout, axe : 0 violation (accueil et 404 réelle, six largeurs), 0 élément hors fenêtre à droite, 0 cible < 24 px.

## Vérification des corrections annoncées (REVISION-1)

| id | annoncé | constaté |
|---|---|---|
| F1-1 chiffre du kilo | corrigé | Confirmé. Texte visible contre bord intérieur du puits : 390 327/350, 768 669/720, 1024 481/509, 1280 619/659, 1440 705/752, 1920 945/992 (identique à la révision, marge ≥ 23 px) ; `rel2/kilo-1024/1440/1920.png` : le « € » reste dans la carte, la liste voisine est lisible. |
| F2-1 nom du bouton Menu | corrigé | Confirmé. `aria-label` null à 390 et 768 px (bouton visible), axe 0 violation à 390 px sur accueil et 404 (plus de `label-content-name-mismatch`). |
| F2-2 crudités et frites | corrigé | Confirmé. `grep` : 1 occurrence « Toutes les viandes sont accompagnées de crudités et de frites. » dans le `dist`, identique à `carte-1.txt:28` ; visible sous la liste des plats (planche `m-03`). |
| F2-3 pied de page de la 404 | corrigé | Confirmé sur `/404.html` réel : bas du pied de page = hauteur de fenêtre à 390x844, 768x1024, 1024x768, 1280x800, 1440x900, 1920x1080 (aucun fond sombre sous le bandeau), 0 violation axe (le contraste noté par le QA sur `.kyw-footer__note` concernait la 404 brute du serveur, non reproduit). |
| F3-1 « 18 h 00 » coupé | corrigé (bonus) | Confirmé. Le texte produit par le script contient des U+00A0 (`18~h~00` sous horloge simulée) ; planche `m-05` : « dès 18 h 00. » reste insécable. |
| F3-2 « maturé » | corrigé (bonus) | Partiel : « Danemark, maturé 4 à 6 semaines » (Ribeye Himmerland) est corrigé, mais la ligne voisine « Côte à l'os Himmerland » de la liste des suggestions garde « Maturée » avec une majuscule (voir F3-A). |
| F3-3 barre translucide, F3-4 | non traités | Confirmé non traités (voir F3-B). |

## Findings

**F3-A · Majuscule parasite restante : « Danemark, Maturée 4 à 6 semaines »** (Côte à l'os Himmerland, liste des suggestions)
- Fichier : `src/data/site.ts:73` (`detail: 'Maturée 4 à 6 semaines'`). Preuve : `grep -o` sur `dist/bos-taurus/legacy/index.html` : `<h4>Côte à l’os Himmerland</h4> <p class="row__detail"><i>Danemark</i>, Maturée 4 à 6 semaines`.
- Correction : `'maturée 4 à 6 semaines'`.

**F3-B · Pilule de navigation translucide sans flou : le texte défile lisible dessous**
- Fichier : `src/styles/page.css` (nav). Preuve : `rel2/kilo-1440.png` (« sa profondeur. » visible derrière la pilule) ; calculé : fond `oklab(0.19 … / 0.92)`, `backdrop-filter: none`.
- Correction : fond opaque ou `backdrop-filter: blur(12px)`.

### Points vérifiés sans écart
- Faits et noindex : `lang="fr"`, un seul `h1`, un seul `<footer>`, `meta robots noindex`, mention « Maquette KYW, certaines données sont illustratives » et un seul `.kyw-footer__logo` sur l'accueil et sur la 404 à toutes les largeurs ; JSON-LD présent sur l'accueil (le `404.html` n'en a pas, sans objet).
- Axe « à vérifier » (contraste, 10 à 11 nœuds sur l'accueil) : non relevé en violation ; conclusion de la passe 1 (texte atténué ≈ 6,5:1) conservée.
- Audit QA : 0 FAIL ; WARN répétitions (« 18 h 00 à 22 h 00 », côte Rubia Gallega) voulus ; WARN robots/sitemap faux positifs sous `base` (leçon commune).
- Pas de lien interne mort possible (une page, ancres `#maison`, `#carte`, `#suggestions`, `#venir`, `#contenu` déjà vérifiées en passe 1, source inchangée sauf la note de carte).

## Ce qui est bien (à ne pas casser)
1. Chiffre « 130 à 150 € » dans sa carte à toutes les largeurs, filet rose en signature.
2. Statut d'ouverture calculé exact selon l'horloge, avec espaces insécables.
3. 404 réelle propre : pied de page collé en bas à toutes les largeurs, 0 violation axe, mention et logo présents.
