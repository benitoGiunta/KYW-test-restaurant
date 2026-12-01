# Revue legacy · Pizzeria Napoli Jambes · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : la carte complète d'une pizzeria de livraison de Jambes en typographie chaude (brun, crème, rouge tomate), filets pointillés nom/prix et index collant, pour lire la carte et commander en ligne sur Takeaway.com.

## Conditions de la revue
- `QA-revue2.md` est partiel (shoot interrompu : 17 PNG desktop de l'accueil, aucun `report.json`, aucune capture mobile, /review, /contact, /colofon, 404). Ses captures (23:04) suivent le build (`dist/` 23:03) : lues telles quelles (`d-01-hero`, `d-06-scroll`). Le reste est mesuré ici sur `dist/` actuel, serveur 127.0.0.1:4733 (PID 20042, arrêté par `kill`), scripts du scratchpad `napoli-rev2-*` : 5 pages x desktop 1440 et mobile 390 (console, requêtes en échec, scrollWidth, h1, lang, title, noindex, mention, cibles < 24 px, axe-core complet), LCP/CLS mobile CPU x4 + 4G lente en 2 passes, planche mobile (accueil, carte, bas de page, contact).
- Non refait : sloplint (non fiable sur ce site, cf. REVUE-1), reduced-motion et hover (aucun changement de CSS depuis la passe 1, REVISION-1 ne touche que données, Base.astro et index.astro).

## Vérification des corrections annoncées (REVISION-1.md)
| id | annoncé | constaté | résultat |
|---|---|---|---|
| F1-1 ligne « Votre commande 0,00 € » | supprimée, compteurs 143 / Boissons 20 | grep `dist/**/*.html` : 0 « Votre commande », 0 « 144 références », 1 « 143 références : pizzas en 30 et 50 cm… » ; index carte « Boissons 20 » (`d-06-scroll`) ; `carte.json` 143 lignes = 144 de `donnees.json` moins la ligne panier ; prix et noms de toutes les lignes recomparés au dossier : aucun écart de prix | OK |
| F2-1 « ou par téléphone » | retiré | grep : 0 ; texte « En ligne, sur le site de commande Takeaway.com. » ; numéro gardé en bouton « Appeler le 081 30 45 51 » | OK |
| F2-2 LCP mobile / hero 410 Ko | hero 1100 px, 146 Ko | `public/photos/takeaway-generique-1100.webp` 146 164 octets, seule image hero référencée ; LCP mesuré 1524 ms et 1524 ms (élément IMG), CLS 0, scrollWidth 390 | OK |
| F2-3 libellés boissons | 14 libellés réécrits | grep : 0 « Soft drink », « Lemonade », « SLEEKCAN » ; liste lue : « Coca-Cola 1,5 L », « Fanta Orange 33 cl », « Sprite 33 cl »… virgule décimale | OK (voir F3-1) |
| F2-4 JSON-LD | horaires + hasMenu | JSON-LD parsé : 12 plages `openingHoursSpecification`, identiques aux `horaires` de `donnees.json` (lundi 11:30, vendredi 17:45-23:30, etc.), `hasMenu` `…/legacy/#carte`, pas de `priceRange` | OK |
| F3-1 virgules | corrigé | grep : plus de « épinard,oignons » ni « mozzarella,scampis » | OK |

Aucune régression : 5 pages en 200, 0 erreur console, 0 requête en échec ou 4xx, scrollWidth = largeur de fenêtre (1440 et 390) sur les 5 pages, un seul h1, `lang="fr"`, `<title>` uniques, `noindex`, mention « Maquette KYW, certaines données sont illustratives » et logo `kyw-signature` sur chacune, 0 cible interactive sous 24 px, 0 violation axe critique ou sérieuse.

## Scores /10
- Design 7,5 : inchangé, cohérent et lisible (`d-01-hero`, planche mobile) ; hero toujours porté par une image générique.
- Usabilité 8 : barre Commander / Appeler mobile, index collant, 0 petite cible, pas de débordement.
- Créativité 6,5 : carte typographique sage, trois blocs égaux sous le hero.
- Contenu 8 : 0 fait faux, 0 invention nouvelle, prix tous conformes, ligne panier et « par téléphone » éliminés.
- Technique 8 : LCP mobile 1524 ms (était 2784), CLS 0, 0 console, JSON-LD complet.

## Findings
Comptes : F0 = 0, F1 = 0, F2 = 1, F3 = 4.
- **F2-1 · Accessibilité · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages**, plus `landmark-unique` sur l'accueil mobile. Trois `<footer>` sans rôle explicite : `colophon` (aria-label « Coordonnées »), `kyw-footer` (aria-label « Réalisation ») et `footer.small`. Mesuré par axe-core sur les 10 vues. Correction : ne garder qu'un `contentinfo` (le pied KYW est un paquet partagé, à ne pas toucher) ; passer le colophon en `<div role="group" aria-label="Coordonnées">` ou `<section>`. Non bloquant (impact moderate).
- **F3-1 · Contenu · « Fanta Citron 1,5 L »** : le dossier dit « Fanta Lemon Lemonade 1.5 L » ; la marque vendue en Belgique s'appelle Fanta Lemon, « Citron » est une traduction déduite (annoncée dans REVISION-1). Correction : « Fanta Lemon 1,5 L ».
- **F3-2 · Image de la bande avis** (femme devant un four, `d-06-scroll` bas) : inchangée ; la légende de crédit dit bien « image de bibliothèque », mais l'image suggère une personne du restaurant. Remplacer par une photo du restaurant.
- **F3-3 · Trois blocs égaux sous le hero** : inchangé (voir REVUE-1).
- **F3-4 · SEO** : pas d'`og:image` ni `twitter:card` ; acceptable pour une maquette noindex.
- Point à confirmer avec le client, non corrigeable ici : « Fermé, rouvre à 11:00 » (hero et /contact) calculé sur des horaires que Namur CentreVille contredit ; numéro 081 30 45 51 issu d'annuaires.

## Ce qui est bien (à ne pas casser)
1. La carte en lignes à filet pointillé nom/prix avec index collant (`d-06-scroll` : compteurs corrects, Boissons 20).
2. Fidélité au dossier : prix identiques, horaires du site client repris dans le texte et le JSON-LD, avis verbatim, images stand-in annoncées.
3. Mobile pensé : barre d'action fixe, bouton principal pleine largeur, hero rapide (LCP 1,5 s), aucune largeur parasite (planche mobile).
