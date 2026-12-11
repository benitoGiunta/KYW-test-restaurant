# Revue portfolio · Pizza Mania Florennes · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : une affiche de pizzeria de quartier en aplats rouge, jaune et vert, où la carte devient une pile de cartes colorées et où la pizza « La Mania » se construit couche par couche jusqu'au prix de 15 €. Idée inchangée depuis la passe 1, rien n'a été cassé.

Méthode : `dist/` (10:05) postérieur à `src/` (`find -newer` vide) ; build relancé, 5 pages, OK. Serveur propre sur le port 4761 (le 4501 du QA est tenu par un processus étranger). `QA-revue2.md` et ses planches lus : ils couvrent accueil, carte et 404 brute, pas `/avis/` ni `/commander/`, et leur « 404 » est la réponse brute de serve.mjs. Mesures refaites par scripts maison : texte coupé (Range contre boîte de carte et fenêtre) et débordement sur 5 pages x 15 largeurs (320 à 1920 px) ; axe-core complet de `node_modules` sur 5 pages x 1440 et 390 px (après défilement et 3 s de repos) ; contraste axe nœud par nœud ; LCP/CLS CPU x4 + 4G sur 2 passes ; reduced-motion, Tab x16, burger ; texte du `dist/` confronté à `donnees.json` et `dossier.md` ; planches `.shots/pm-r2/pl-desk.png` et `pl-mob.png` (cartes à 1024, 1200, 390 px, Mini Mania, menu mobile).

## Vérification des corrections annoncées (REVISION-1.md)
| id | verdict | preuve |
|---|---|---|
| F1-1 cartes coupées 1024-1280 | CONFIRMÉ | 0 texte coupé à 1024, 1100, 1200, 1280, 1366, 1440, 1536, 1920 sur `/` et `/carte/` (75 cas, seuls écarts : 320 px, voir F3-6). `pl-desk.png` : « TARTIFLETTE », « VÉGÉTARIENNE », « 12,50 € » entiers dans leur carte à 1024 et 1200. |
| F1-2 `/carte/` sous 430 px | CONFIRMÉ | 0 écart à 360, 390, 430, 600, 768 ; « LES GOURMANDES » et « LES ACCOMPAGNEMENTS » entiers, Mini Mania 8,90 € lisible et dans l'écran (`pl-mob.png`, 4e vignette). |
| F2-1 contraste petit texte | PARTIEL | Les `small` et aplats « tour du monde » ont disparu et 0 violation à 1440 px. Mais à 390 px axe relève encore `color-contrast` serious : 3 nœuds sur `/`, 27 sur `/carte/` (voir F2-1 ci-dessous). La révision n'a mesuré que les anciens nœuds. |
| F2-2 `aria-prohibited-attr` | CONFIRMÉ | 0 occurrence sur 5 pages x 2 largeurs. |
| F2-3 textes non prouvés | CONFIRMÉ avec un reste | Absents du `dist/` : « mêmes prix », heures de livraison, descripteurs de couches, badges végé/épicé ; « pizzas au Maredsous » ; mention « Dessin illustratif de la pizza » présente ; « zone et frais : à demander au restaurant ». Reste : « Pour l'emporter, confirmez avec le restaurant » (F2-2 ci-dessous). |
| F2-4 avis | CONFIRMÉ | `/avis/` : « Extraits choisis parmi les six derniers avis lus sur Takeaway.com ; orthographe et majuscules corrigées. La note de 4,5/5 porte sur les 92 avis. » ; note, nombre et dates exacts (`donnees.json`). |

Scores /10
- Design 8 : identité intacte, cartes désormais propres à toutes les largeurs testées ; reste le texte clair sur vert à 390 px.
- Usabilité 8 : carte lisible de 320 à 1920 px (hors 320, étapes), prix entiers, menu burger à 5 liens de 58 px, 16 arrêts de Tab avec focus visible, 0 lien mort (7 pages et ressources en 200).
- Créativité 8 : signature « Ça s'empile » et « Le tour du monde » conservées.
- Contenu 8 : prix et faits exacts, dossier non dépassé sauf une consigne d'emporter ; mention, logo unique, noindex et JSON-LD `Restaurant` (adresse, téléphone, 7 horaires) sur les 5 pages.
- Technique 7 : 0 erreur console, 0 requête >= 400, LCP 1,1 s (4 mesures, bureau et mobile), CLS mobile 0, mais contraste à 390 px (30 nœuds) et CLS bureau 0,0467 (limite 0,05).

## Findings

### F0 bloquant
Aucun. Build OK, 0 erreur console, 0 lien mort, 0 fait faux, 0 débordement de page, 0 violation axe critique, mention + logo + noindex présents.

### F1 majeur
Aucun.

### F2 mineur
**F2-1 · Contraste des ingrédients de carte à 390 px (axe `color-contrast` serious, 30 nœuds).** `/carte/` 390 px : `<p>Tomate, mozzarella, viande hachée.</p>` encre #15110f sur rouge #e3352b = 4,29:1, et `<p>Tomate, mozzarella, jambon, champignon.</p>` crème #f4eedf sur vert #1f8a4c = 3,78:1, tous deux à 14,4 px gras (seuil 4,5:1 sous 18,66 px gras). Même défaut sur l'accueil à 390 px (3 nœuds, cartes de la pile). À 1440 px les ingrédients sont plus grands et 0 violation. Correction : sur les cartes vertes, texte encre sur fond jaune ou vert plus sombre (environ #167a41 ou moins clair) ; sur les rouges, rouge plus sombre (environ #c9291f avec texte crème) ou taille >= 18,66 px ; re-mesurer à 390 px, pas seulement à 1440 px.

**F2-2 · Procédure d'emporter non prouvée (`/commander/`).** « Pour l'emporter, confirmez avec le restaurant. » : le dossier dit seulement livraison et emporter via Takeaway.com, sans consigne de confirmation (règle commune : une procédure est une invention). Correction : retirer la phrase ou la remplacer par « Emporter : à confirmer par le restaurant » marqué illustratif.

### F3 finition (non traités, hors liste de la révision)
- **F3-3** Items « Ça s'empile » non allumés à opacité 0,32 : 98 « contraste à vérifier » à 1440 px sur l'accueil, transitoire ; 0 texte masqué en reduced motion.
- **F3-4** `region` (moderate) sur `.footer__adieu`, 2 nœuds, sur les 5 pages et les 2 largeurs : envelopper dans `<section aria-label="Coordonnées">`.
- **F3-5** CLS 0,0467 à 1440 px sur 2 passes (limite 0,05) : `span.pastille` et `nav` bougent au changement de texte de la pastille d'ouverture ; réserver une largeur fixe.
- **F3-6** 320 px : « Commandez » (right 336 px) et « Choisissez » (316 px) dépassent leur boîte (126 à 270 px) dans les étapes de `/commander/` et de l'accueil, sans débordement de page.
- **F3-1** Horaires répétés : 7 cartes identiques « 17h30 → 22h00 » plus pastille, phrase et pied ; formats mêlés « 17h30 → 22h00 » et « 17:30 à 22:00 ».
- **F3-2** Plan « Place Baurain » schématique non signalé.
- Non reproduit : le « contraste serious 2 nœuds » de la 404 dans le QA ; axe complet sur `404.html` à 1440 et 390 px ne le retrouve pas. Les WARN `robots.txt` et sitemap du QA sont des faux positifs (les deux fichiers existent dans `dist/`, 200).

## Ce qui est bien (à ne pas casser)
1. Les cartes de pizzas tiennent à toutes les largeurs grâce aux conteneurs en `cqi` : ne pas retirer `container-type` ni le bloc « Revision 1 » de `base.css`.
2. Les mentions honnêtes (« Dessin illustratif de la pizza », « Extraits choisis… orthographe et majuscules corrigées », « Zone et frais de livraison : à demander au restaurant »).
3. Performance et accessibilité de base : LCP 1,1 s sous CPU x4 + 4G, CLS mobile 0, reduced-motion sans texte caché, Tab complet avec focus visible, burger fonctionnel.
