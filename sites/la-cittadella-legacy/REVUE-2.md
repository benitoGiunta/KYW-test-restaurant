# Revue legacy · La Cittadella Pizzeria · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une carte de pizzeria imprimée mise en ligne, crème, brun et rouge, titres Yeseva à gros corps, listes de prix à filets, une seule vraie photo de plat, avec Commander et Réserver partout (inchangé depuis la passe 1).

Base : build OK (8 pages, `dist/` 16:39, postérieur à `src/` et `public/` : rien de plus récent), `QA-revue2.md` (16:47, captures accueil, carte, 404, postérieures au dist) réutilisé. Mesures propres de cette passe : serveur 127.0.0.1:4621 (PID 7851, tué), axe-core de `node_modules` après défilement et 2,8 s de repos sur 8 pages x 1440 et 390 px (16 cas), console, requêtes en échec, `scrollWidth`, h1, `<footer>`, lang, robots, mention, cibles tactiles, CLS et LCP mobile sous CPU x4 + 4G (CDP, 2 passes, 7 pages), 175 liens internes confrontés aux fichiers de `dist/`, JSON-LD parsé et comparé à `donnees.json`, captures ciblées de `contact`, `livraison`, `offres-speciales` (non couvertes par le QA) à 1440 et 390 px.

Scores /10
- Design 7 : le fond blanc du héros est fondu dans le crème (`home/d-01-hero.png`), rythme et typographie réguliers, 0 débordement (16 cas) ; pages intérieures toujours très nues.
- Usabilité 8 : plus de cul-de-sac (formulaire retiré, `form` = 0 sur les 16 cas), menu mobile et ancres fonctionnels, 175 liens internes, 0 mort.
- Créativité 4 : structure standard inchangée, le bandeau brun ECO-10 reste le seul moment fort.
- Contenu 7 : plus d'invention de procédure, grammaire corrigée, horaires et zones marqués « à confirmer » ; reste l'orthographe de la carte héritée du client (F3).
- Technique 9 : 0 violation axe et 0 `incomplete` sur 16 cas, 0 erreur console, 0 requête en échec, CLS mobile 0 sur carte, accueil, contact (0,066 avant), LCP mobile 0,56 à 0,78 s.

## Vérification des corrections annoncées dans REVISION-1.md
| id | résultat | preuve |
|---|---|---|
| F1-1 formulaire muet | confirmé | `contact/index.html` : 0 `<form`, 0 « Nous écrire », chapeau « appelez-nous ou passez par Facebook », meta description sans « formulaire » ; capture `c2-shot-contact` ; `form` = 0 sur 16 cas. Reste du code mort : le gestionnaire de `page.ts` (« Rien n’a été envoyé… ») est encore embarqué, inactif (F3-9). |
| F1-2 procédure inventée | confirmé | `livraison/` : 0 « Sélectionnez » ; chapeau de « Frais de livraison » = les trois zones et frais, tous conformes à `donnees.json` (14/22/40 € ; 0/3/5 €). |
| F2-1 « au Avenue » | confirmé | « Venez les chercher à l’adresse suivante : Avenue des Combattants 2, ou faites-vous livrer dans nos zones. » |
| F2-2 « savoir les premiers » | confirmé | « pour être les premiers à savoir quand une nouvelle promotion arrive ». |
| F2-3 horaires | confirmé | « Horaires relevés sur le site d’origine, à confirmer avec la pizzeria. » sur accueil, contact, réserver (1 occurrence chacune) ; grille intacte, valeurs = `donnees.json`, jeudi « Aujourd’hui » correct. |
| F2-4 CLS carte | confirmé | `la-carte/` CLS 0 et 0 (2 passes), accueil 0 et 0, contact 0 et 0 ; 3 `@font-face` de repli à `size-adjust` présents dans le CSS. Hors périmètre annoncé : `livraison/` 0,035 et `reserver/` 0,031 (sous 0,05, F3-10). |
| F2-5 JSON-LD | confirmé | nom, téléphone, adresse, `url`, `geo` (50.468138, 4.85688), `sameAs` Facebook, 11 `openingHoursSpecification` (mercredi absent, samedi soir seul) = horaires de `donnees.json`. |
| F2-6 photo héros | confirmé, finition | `mix-blend-mode: multiply` : le rectangle blanc a disparu ; reste un léger ton plus froid en bas à gauche du cadre (F3-11). |
| F2-7 zones | confirmé | accueil : « Zones exactes à confirmer avec la pizzeria. » ; livraison : « Les zones exactes sont à confirmer avec la pizzeria ». |

Aucune correction n'a cassé autre chose : 0 régression constatée sur les 16 cas, mention « Maquette KYW, certaines données sont illustratives », signature KYW (un seul `kyw-signature`, un seul `<footer>`) et `noindex` présents sur les 8 pages, `lang="fr"`, un h1 par page, 0 tiret cadratin, 0 image cassée.

## Findings

### F0 / F1 / F2 : aucun

### F3 (finition, non bloquants)
- **F3-1 · Orthographe de la carte, toujours non traitée** · `src/data/carte.json` : « fraiche » x11 (« fraîche »), « Sauce Tomate » x16 contre « Sauce tomate » ailleurs, apostrophes droites (« Huile d'olive »), « Mozza ». Prix et noms restent 87 sur 87 conformes. À corriger en priorité si une dernière passe a lieu : c'est la seule faute d'orthographe visible restante.
- **F3-2 · Note de travail visible** · `index.astro` : « Texte du site d’origine, le pizzaïolo n’y est pas nommé. » s'adresse au client ; retirer ou garder la légende « Photo d'illustration » seule.
- **F3-3 · Filler du client** : « Un goût unique grâce à un savoir-faire unique » (1 occurrence, accueil).
- **F3-4 · Chapeau de la carte** : « de 5 € le dessert à 12 € la lasagne » ignore les boissons à 2 € et les pizzas à 8 € (accueil).
- **F3-6 · Cibles tactiles < 24 px à 390 px** (mesurées, inchangées) : puces de l'accueil (Pizzas 64x23, Pâtes 56x23, Salades 77x23, Desserts 88x23, Classiques 223x23), logo-lien d'en-tête 141x22 sur les 8 pages, crédit « Shixart1985 » 59x17 à toutes largeurs. Correction : `min-height: 24px`.
- **F3-7 · Méta** : `og:image` en `.webp`.
- **F3-9 · Code mort** : le gestionnaire de formulaire de `src/scripts/page.ts` reste embarqué alors qu'il n'y a plus de `<form>` ; à supprimer.
- **F3-10 · CLS** : `livraison/` 0,035 et `reserver/` 0,031 en mobile throttled (sous le seuil de 0,05, mais non nuls ; probablement la bascule de police résiduelle).
- **F3-11 · Héros** : le blanc de studio, fondu par `multiply`, garde un ton légèrement plus froid que le crème en bas à gauche du cadre (`d-01-hero.png`) ; filet ou cadre assumé si l'on veut le masquer.
- **F3-12 · Livraison** : le chapeau de « Frais de livraison » répète le tableau juste en dessous ; « Avenue des Combattants / 2 » se coupe avant le numéro à 1440 px (espace insécable). Sur desktop, la liste « Quartiers desservis » démarre au-dessus de son titre (`c2-shot-livraison-d`), un décalage d'alignement.
- **F3-13 · Contenu héritage client** : entrées « Crée ta pizza » / « Ta pizza » au tutoiement (nom d'article de la carte client, admis).
- **F3-14 · Mobile** : la barre rouge « Aujourd’hui » colle la lettre J de « Jeudi » (`c2-shot-contact-m`).
- Photo d'histoire (mains de femme, citation du pizzaïolo) : inchangé, marquée « photo d'illustration », admis.

### Faux positifs du QA, à ne pas corriger
- 404 `color-contrast` `.kyw-footer__note` 4,36 : 1 : non reproduit (axe complet sur `404.html`, 1440 et 390 px, après repos : 0 violation) ; composant du paquet, ne pas repeindre ici.
- « Focus non visible » Pizzas/Pâtes (anneau porté par le `li`), `skipLinkFirst: false`, « survol sans changement », sitemap/robots, polices TTF/WOFF2 et « fonts 376 KB » (Google Fonts, autorisé en legacy), « Lien d'évitement en premier : non » (lire `keyboard.stops[0]`).
- Le QA ne couvre que 3 pages sur 8 (limite connue de `--crawl` : une page par premier segment) : les 5 autres ont été mesurées ici.

## Ce qui est bien (à ne pas casser)
1. Honnêteté des données : 87 plats et prix exacts, horaires et zones marqués « à confirmer », JSON-LD fidèle à `donnees.json`, crédits photo.
2. Accessibilité et légèreté : axe à 0 sur 16 cas, un h1 par page, aucun débordement, LCP mobile < 0,8 s, page la plus lourde 632 Ko.
3. Révision propre : 9 corrections sur 9 tenues, la police de repli à métriques ajustées a ramené le CLS à 0 sans toucher au design.

Décompte : F0 0 · F1 0 · F2 0 · F3 13.
