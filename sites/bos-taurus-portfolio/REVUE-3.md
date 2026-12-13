# Revue portfolio · Bos Taurus · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 3 F3)

Lecture en une ligne de l'idée du site : une salle de viande vue comme une cuisson, avec un thermomètre latéral qui descend de 900 °C à 20 °C au fil du défilement, sur bois sombre et cuivre puis crème, grandes photos réelles et carte en lignes de prix.

Périmètre et preuves : 5 pages (accueil, carte, maison, reservation, 404.html). `dist/` (20:21) postérieur à `src/` (dernière modif 20:17) et à `REVISION-2.md` (20:20), `QA-revue3.md` (20:28) postérieur au `dist/` : réutilisés, planches accueil et carte lues. Mes mesures sur `dist/` servi (port 4851, arrêté) : axe-core 4.14 `color-contrast` à 13 positions de défilement (attente 1,9 s) sur accueil, carte, maison, réservation à 1440 et 390 px (104 cas) ; axe complet, console, requêtes, débordement, balises, cibles tactiles sur 5 pages dont `404.html` réel x 2 largeurs ; 32 liens internes testés (HTTP) ; texte du `dist/` confronté à `donnees.json` et `dossier.md`.

## Vérification des corrections annoncées (REVISION-2)
| id | annoncé | constaté |
|---|---|---|
| F1-1 contraste pendant la bascule sombre vers crème | encre choisie par la luminance du fond, bascule 125 vers 122 °C | confirmé : 0 nœud sur 104 cas (accueil, carte, maison, réservation, 1440 et 390, 13 positions), contre 14 nœuds à 1,68:1 en passe 2. Code présent : `braise.ts:13-49`, seuil 0,173. Sur les planches, `d-06-scroll` (accueil) et `d-05/06-scroll` (carte) montrent des textes lisibles sur crème ; l'état sable intermédiaire (3 °C de défilement) n'a pas de nœud sous le seuil. |
| F2-1 numéros de plats | `--c-accent` suit le fond, `.det` à 0,92 | confirmé : `base.css:162,163,197` ; 0 nœud color-contrast sur la carte aux 13 positions. |
| F2-2 mots du manifeste | départ `#8f857a` | confirmé : `base.css:150` ; 0 nœud sur l'accueil 1440 aux 13 positions. |

Constats inchangés : 0 erreur console et 0 requête en échec sur 5 pages x 2 largeurs ; axe complet : 0 violation (la « violation » de la 404 de la QA vient de la réponse brute de `serve.mjs`, `404.html` réel : 0) ; `scrollWidth` = fenêtre partout (seuls hors cadre : bandeau défilant voulu, aperçu de survol `aria-hidden` à -100 px) ; `lang="fr"`, un `h1`, un `footer`, un logo `kyw-footer__logo`, `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives », title/description/OG/JSON-LD présents ; premier arrêt Tab = « Aller au contenu » (le `skipLinkFirst: false` du shoot est le faux positif connu) ; 32 liens internes à 200 ; liens externes conformes au dossier (Zenchef rid 376775, Facebook, Instagram, bons cadeaux) ; LCP mobile 1,28 s et 1,08 s (QA), CLS 0.

Contenu : 20 prix du texte tous présents dans `donnees.json` ; 22 plats sur 24 retrouvés par nom, les 2 autres (côtes à l'os au kilo) sont libellés « Côte à l'os Himmerland (Danemark), maturée 4 à 6 semaines » avec le prix au kg dans la colonne de prix, sans écart ; adresse, téléphone, horaires 18 h à 22 h mardi à samedi, règles de la maison (23 h 30, un paiement, Bancontact) et décor (vache highland, mur de signatures, mosaïque cuivrée) tous tirés du dossier ; 0 « — », 0 filler repéré, vouvoiement, « bœuf », « 12 h ».

## Scores /10
- Design 8 : identité bois/cuivre/crème intacte, bascule désormais propre ; planches accueil et carte cohérentes sur 19 vues chacune.
- Usabilité 8,5 : lisible à toute position (0 nœud sur 104 cas), parcours court, en-tête et barre mobile Réserver/Appeler stables.
- Créativité 8 : thermomètre et scène « cuisson » inchangés, fond qui refroidit jusqu'au crème.
- Contenu 8,5 : faits conformes, aucune invention non marquée, note d'agence retirée.
- Technique 8,5 : build OK, 0 console, 0 axe, 0 débordement, LCP mobile ~1,1 à 1,3 s, CLS 0.

## Findings (par gravité)

### F3 finition (non traités, sans effet sur la publication)
- **F3-1 Plat de la scène « cuisson »** : « Filet de bœuf, tomates confites, frites » (`src/data/site.ts:141`) n'est pas dans `donnees.json` ; les étapes sont annoncées « illustratives » à l'écran, donc toléré ; nom plus neutre possible (« L'assiette du moment »).
- **F3-2 « Fermé aujourd'hui » calculé avec `new Date()` local** (`src/motion/braise.ts:187`) : à un visiteur hors fuseau belge l'état peut décaler ; `Intl.DateTimeFormat('fr-BE', { timeZone: 'Europe/Brussels', weekday: 'long' })`.
- **F3-3 Lien « Bos Taurus » de l'en-tête à 72 x 18 px sur mobile** (4 pages sur 5 à 390 px, seule cible sous 24 px) : ajouter un padding vertical de 0,4 rem.

### Vérifié et non retenu
- WARN robots/sitemap de l'audit : faux positif connu (fichiers sous la base).
- `incomplete` color-contrast d'axe (3 à 20 nœuds par page) : textes sur photo ou en fondu, aucun ne devient violation après repos de 1,9 s.
- Formulaire de réservation : n'envoie rien et le dit (« Formulaire de démonstration sans envoi »).
- « droits à confirmer » dans le colophon photos : honnête pour une maquette.

## Ce qui est bien (à ne pas casser)
1. Bascule sombre vers crème : seuil de luminance 0,173 dans `braise.ts`, ne pas réintroduire d'interpolation séparée fond/encre.
2. Exactitude des données et français : prix, horaires, adresse, Zenchef, règles de la maison sourcées ; mention KYW, un logo, `noindex`.
3. Structure accessible et performante : un seul contentinfo, skip link en premier arrêt, 0 console, LCP mobile ~1,2 s, CLS 0.
