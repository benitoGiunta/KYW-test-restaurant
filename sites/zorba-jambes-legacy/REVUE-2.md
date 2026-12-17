# Revue legacy · Le Zorba (Jambes) · passe 2

Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une carte-affiche sur parchemin, titres en lettres gothiques, grande photo de façade (néon « Le Zorba » lisible) avec une plaque de texte, carte de 73 lignes en « livre de comptes », téléphone comme seule réservation.

Scores /10 :
- Design 7,5 : hero corrigé (façade du restaurant seule, enseigne lisible à 1440, 1180, 1280, 1920 et à 390/360 px où la plaque passe sous l'image) ; reste le gothique sans lien grec (F2-6 refusé, voir plus bas) et le « L » de l'enseigne caché à 1024 px (`zjlegrev2-hero-1024.png`).
- Usabilité 8 : 11 liens internes uniques, 0 mort ; menu popover à 390 px ouvert (3 liens à 52 px) et fermé par Échap ; premier Tab sur « Aller au contenu », focus 2 à 3 px visible ; appel `tel:` partout.
- Créativité 6 : inchangée (livre de comptes = parti pris, reste = gabarit propre).
- Contenu 8 : fourchettes de l'accueil recalculées juste, descriptions youvetsi corrigées, renvoi thés et cafés juste, JSON-LD d'horaires juste ; restent des répétitions et l'horaire 22 h non signalé (F3).
- Technique 8,5 : 16 cas (8 pages x 1440/390) : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe complet, 0 image cassée, 0 cible < 24 px ; contraste canvas 0 nœud sous le seuil (96 et 94 nœuds, accueil) ; LCP mobile 916 / 908 ms et CLS 0,0017 (CPU x4 + 4G lente, 2 passes) ; LCP desktop 732 / 692 ms, CLS 0,0477 (voir F3-6) ; reduced-motion : 0 texte à opacité 0.

Méthode : dist (21:16:50) postérieur à tout fichier de `src/` et `public/` (`find -newer` vide), captures du QA (21:17 à 21:22) postérieures au dist, donc réutilisées (planche accueil et carte relues). Le QA ne couvre que 3 pages sur 8 : les 8 pages ont été mesurées par script maison (axe-core de `node_modules`, console, requêtes, débordement, cibles, balises, 2 largeurs) sur un serveur propre (port 4883), avec captures de l'accueil à 1920, 1440, 1280, 1180, 1024, 768, 390 et 360 px, de `/desserts/` à 1440 et 390 px, et lecture de `og.jpg`. Texte extrait du `dist/` et confronté à `carte.json` et `donnees.json`.

## Vérification des corrections annoncées par REVISION-1
| id | annoncé | constaté | verdict |
|---|---|---|---|
| F1-1 | fourchettes recalculées | `dist/index.html` : entrées « 16 à 60 € », plats « 22 à 30 € » (juniors « 10 à 15 € » dans la description), grillades « 24 à 31 € », desserts « 3,50 à 12 € », phrase « de 3,50 € (la boule de glace) à 31 €, hors mezze à partager (jusqu'à 60 €) et boissons ». Recalcul sur `carte.json` : entrées 16-60, plats 22-30, juniors 10-15, grillades 24-31, desserts 3,50-12 ; seuls les 3 mezze collectifs (34, 48, 60 €) dépassent 31 € hors boissons | corrigé |
| F1-2 | youvetsi agneau et scampis | « agneau mijoté à la sauce tomate, légumes, pâtes grecques, feta, gratiné » et « scampis décortiqués mijotés à la sauce tomate, … » : même liste d'ingrédients que le youvetsi poulet, aucun ingrédient nouveau ; lignes mezze 2/3/4 inchangées et justes | corrigé |
| F1-3 | façade recadrée, og.jpg | `d-01-hero` et `hero-1440/1024/390/360` : plus aucune vitrophanie voisine ; `og.jpg` 1200 x 630 sur le néon, la façade et les parasols, sans la vitrine voisine | corrigé |
| F2-1 | renvoi boissons, thés, cafés | accueil : « Les boissons sont sur la page de la carte, les thés et cafés avec les desserts » (2 liens) ; méta de `/carte/` : « thés et cafés sur la page des desserts » ; `/desserts/` contient bien la section « Thés et cafés » (5 lignes) | corrigé |
| F2-2 | JSON-LD d'horaires | 2 `OpeningHoursSpecification` (11:30-14:00 et 18:00-22:00, lundi, mercredi à dimanche) sur accueil, contact et 404 ; conforme à `donnees.json` (mardi fermé) | corrigé |
| F2-3 | « selon la carte » | `entrees/` : « Feta végétarien fromage de chèvre 16 € », 0 « selon la carte » | corrigé |
| F2-4 | plaque du hero | 1440 : « Le Zorba » entier à droite de la plaque (plaque x 64-640) ; 1180, 1280, 1920 : lisible ; 390/360 et 768 : image 69-379 puis plaque 404-806, aucun recouvrement. Reste 1024 px : le « L » passe sous la plaque (F3-5) | corrigé (résiduel F3) |
| F2-5 | photo desserts | `/desserts/` : photo de la salle, légende « La salle, ses nappes rouges et le bar au fond. », 0 salade (planche `pl-desserts`) | corrigé |
| F2-6 | Fraktur refusé | Refus recevable : le thème Vellum (parchemin, Grenze Gotisch, outremer) est un tirage du prompt `agents/variante-legacy.md:216`, consigné dans `DESIGN.md:17` ; je ne le rouvre pas | refus accepté |
| F3-1 à F3-4 | non traités | REVISION-1 ne les mentionne pas (ni corrigés ni refusés) ; toujours présents (voir ci-dessous) | non traités, non bloquants |

## Findings (par gravité)

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur
Aucun.

### F3 finition (reliquat de la passe 1 et résiduels)
- **F3-1 · répétitions** (accueil). « depuis 1972 » 3 fois (`<title>`, h1, « Maison existante depuis 1972 ; depuis 1982, … ») ; « Tous nos plats sont à emporter. » 2 fois sur l'accueil (bloc « Plats à emporter » puis pied de page) et en pied sur contact et carte. Correction : retirer la phrase du pied de page de l'accueil ; reformuler « Maison existante depuis 1972 ; depuis 1982 … » en une seule date.
- **F3-2 · formulaire non branché** (`contact.astro:75`, `data-endpoint` vide) : message honnête « Rien n'a été envoyé : ce formulaire n'est pas encore relié. » ; le `mailto:` existe déjà dans la liste de contact (ligne 17). Correction : remplacer le formulaire par le lien `mailto:` ou le brancher.
- **F3-3 · hiérarchie des sous-pages** : titres de rubrique à 16 px sous un h1 de 84 px, chiffres 01 à n décoratifs devant chaque ligne de carte (planche desserts). Inchangé, cohérent avec le thème Vellum.
- **F3-4 · horaires** : 22 h présenté comme certain alors que le dossier (`manques`) cite le flyer 2023 (15 h, 23 h) et Trouve Ton Resto (22 h 30) ; aucun « à confirmer » dans le `dist/` (0 occurrence). REVISION-1 le note en hypothèse mais ne le signale pas au visiteur. Correction : mention « à confirmer » près des horaires.
- **F3-5 · enseigne à 1024 px** (`zjlegrev2-hero-1024.png`) : la plaque (x 64-640) cache le « L » de « Le Zorba » ; lisible à 1180 px et plus, et en dessous de 60 rem. Correction : `object-position` plus à gauche ou plaque plus étroite entre 60 et 72 rem.
- **F3-6 · CLS desktop 0,0477** (accueil, CPU x4 + 4G, 2 passes identiques) : sous le seuil de 0,05 mais au bord ; `layout-shift` nomme `.hero__in`, `nav.site-nav`, `.btn--ghost` (bascule de police au chargement). Déjà présent en passe 1 (QA : 0,048), donc ni une régression ni un échec. Correction possible : `font-display: optional` ou précharger Grenze Gotisch.
- **F3-7 · nom répété** (`plats/`) : « Youvetsi scampis décortiqués » puis description « scampis décortiqués mijotés … » ; lisible mais redondant (idem « Youvetsi agneau / agneau mijoté »).

## Vérifications passées (critères PUBLIABLE)
Build OK (QA et REVISION : exit 0, 8 pages) ; 0 erreur console ; 0 requête en échec ; 0 lien mort (11 liens internes uniques testés par requête) ; 0 débordement à 1440 et 390 ; 0 violation axe (incomplets `color-contrast` de l'accueil : pseudo-éléments, mesurés à la main sur 96 / 94 nœuds, 0 sous le seuil) ; mention « Maquette KYW, certaines données sont illustratives », un seul logo KYW, `noindex` et un seul `contentinfo` sur les 8 pages ; `lang="fr"`, un seul h1 par page ; `<title>` et description uniques ; 73 plats inchangés, aucune donnée nouvelle ni invention introduite par la révision (diff limité aux fourchettes, descriptions et recadrages).

## Ce qui est bien (à ne pas casser)
1. Le hero recadré : l'enseigne néon, les parasols et la terrasse disent le lieu sans photo de tiers ; l'empilement image puis plaque sous 60 rem est propre à 768, 390 et 360 px.
2. La carte de 73 lignes fidèle aux prix du client, et maintenant des fourchettes d'accueil exactes et expliquées (mezze collectifs et juniors nommés).
3. Les mesures : LCP mobile 0,9 s, CLS mobile 0,002, un seul bouton plein bleu par page, menu popover accessible, reduced-motion intact.
