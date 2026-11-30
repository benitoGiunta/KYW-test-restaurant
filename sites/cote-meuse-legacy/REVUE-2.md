# Revue legacy · Côté Meuse · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : site de brasserie sur le bateau BelRive, crème et brun, hero photo du quai, titres en questions et filet doré, réservation par téléphone en avant ; sobre et honnête (inchangé depuis la passe 1).

Scores /10 :
- Design 7 : hero et rythme crème/brun intacts (QA-revue2 d-01-hero, planche cm2-planche-rev-d : réveillon lisible, photo, liste à filets) ; peu de personnalité hors hero, bloc de clôture au même titre partout.
- Usabilité 8 : saisie de l'heure corrigée (champ `type="text"`, `inputMode` vide, « 19:30 » valide au motif) ; erreurs de formulaire affichées à l'envoi à vide (« Choisissez le nombre de personnes. », « Indiquez une heure, par exemple 19:30. ») ; 0 cible < 24 px à 3 largeurs.
- Créativité 6 : idée « questions + filet » conservée, pages réveillon et listes standard.
- Contenu 8 : réveillon désormais cohérent avec donnees.json (« 4 services » : mises en bouche + 4 plats numérotés 1 à 4, intitulés = les plats) ; clôtures propres à chaque page ; plus d'invention bloquante.
- Technique 9 : 8 pages x 1440/390/360 px = 24 combinaisons, axe complet 0 violation, 0 débordement (scrollWidth = clientWidth), 0 erreur console, 0 requête en échec, 0 lien interne mort (14 uniques), 1 h1, `lang="fr"`, noindex, mention et 1 logo KYW sur chaque page ; reduced-motion sans texte caché sur /reveillon/ ; QA-revue2 : LCP mobile 760 ms, CLS ≤ 0,031.

Méthode : QA-revue2.md réutilisé (dist 18:42 postérieur à src 18:40, QA 18:47 postérieur au dist) mais il ne couvre que 3 pages et sa « 404 » est la réponse brute du serveur ; mesures maison sur les 8 pages x 3 largeurs (axe-core de node_modules, console, requêtes, liens, balises), texte du dist extrait et confronté à donnees.json/dossier.md, captures de défilement de /reveillon/ (1440 et 390), /reservations/ (390) et planche de l'accueil lues, test de formulaire à 390 px, reduced-motion. Le contraste « à vérifier » d'axe (incomplete, texte sur photo/dégradé) n'est pas une violation ; le « color-contrast » du pied KYW sur la 404 noté par le QA est corrigé dans le dist (0 violation à 1440, 390, 360).

## Vérification de REVISION-1
| id | annoncé | constaté |
|---|---|---|
| F1-1 | corrigé | OUI. /reveillon/ : « Quatre services, 68 € par personne », bloc « En ouverture » (mises en bouche non numérotées) puis 4 plats numérotés 1 à 4 ; 4 `li.dish`. Cohérent avec donnees.json (« 4 services : mises en bouche ; terrine ; ravioles ; volaille ; dôme »), qui liste 5 éléments pour 4 services : le choix « mises en bouche hors décompte » est une hypothèse raisonnable (F3-8). |
| F2-1 | corrigé | OUI. Titres = Terrine de foie gras, Ravioles de homard, Volaille de nos Ardennes, Dôme exotique, détails identiques à donnees.json (sauce aux morilles et vin jaune, coulis de cresson, millefeuille, etc.). Plus « Entrée », « Pâtes », « Plat ». |
| F2-2 | corrigé | OUI. Bouton « Traiteur et groupes » (capture rev-d-1, rev-m) vers /groupe-event-traiteur/. |
| F2-3 | corrigé | OUI. `name="heure" type="text"`, `inputMode` vide, motif `HH:MM` ; seul `inputmode="tel"` reste, sur le champ téléphone (correct). |
| F2-4 | corrigé | PARTIEL, acceptable. « le chef et la salle s'occupent du reste » : 0 occurrence ; phrase de clôture propre à chacune des 8 pages (« Pour réserver le menu du réveillon… », « Dites-nous votre préférence en réservant. », etc.) ; /reservations/ : « Les jours d'ouverture sont en bas de page » une seule fois dans le texte visible. Reste le titre « On vous attend à quai. » identique sur les 8 pages (F3-7). |
| F3-5 | corrigé | OUI. Légende « La Meuse à Namur, de nuit. » ; alt « La Meuse et les quais de Namur de nuit » ; photos/index.json : sujet « Feux d'artifice sur la Meuse, Namur de nuit ». Le logo et « www.cotemeuse.com » incrustés dans la photo restent (accepté dans REVISION-1). |

Aucune régression constatée : pages touchées (reveillon, reservations, carte, Footer) sans débordement ni violation à 1440, 390 et 360 px.

## Findings
Aucun F0, F1 ni F2. Restent des F3 (finition), dont les cinq non traités de la passe 1 (non demandés) :
- **F3-1 · JSON-LD sans horaires** (`grep -c openingHours` accueil = 0) sur les 8 pages ; jours connus au dossier (jeudi au samedi le soir, dimanche à midi), heures « à confirmer ». Poser `openingHoursSpecification` des jours ou l'assumer.
- **F3-2 · Résidu d'outil** : `window.hallmarkSlots` toujours dans le HTML des 8 pages (`Base.astro:48`). À retirer au build final.
- **F3-3 · Slop léger** : chiffres décoratifs 1 à 4 devant les questions de l'accueil (planche d'accueil, m-02 à m-05) et surtitres (« Pour finir », « Le 31 décembre », « À quai »).
- **F3-4 · Inférence** : /carte/ « la version d'hiver n'est pas publiée » suppose une version d'hiver que le dossier ne documente pas ; écrire « la carte d'été est celle en ligne sur le site d'origine ».
- **F3-6 · Technique mineure** : `og:image` toujours `quai-1280.webp` (mal lu par plusieurs réseaux, préférer un jpg 1200x630) ; burger sans `aria-expanded` (valeur `null` mesurée) ; Google Fonts sans préchargement ; 37 WARN d'audit (polices TTF/OTF, poids).
- **F3-7 · Répétition résiduelle** : titre « On vous attend à quai. » sur les 8 pages (y compris la 404, qui dit aussi « Pour finir » comme sur l'accueil). Titre propre aux pages ou bloc réduit au téléphone et à l'adresse ; sur la 404, une phrase de retour.
- **F3-8 · Affirmations légères** : « Le téléphone reste le plus direct pour réserver » / « Plus direct » (reservations, contact) n'est pas dans le dossier (simple conseil d'usage) ; « mises en bouche hors décompte des 4 services » est une lecture de donnees.json (5 éléments pour 4 services) à signaler au client dans le rapport.

## Ce qui est bien (à ne pas casser)
- Réveillon fidèle au dossier : 68 €, 4 plats numérotés, descriptions exactes, légende neutre, bouton « Traiteur et groupes » honnête.
- Formulaire sans faux envoi : messages d'erreur précis par champ, heure saisissable au clavier texte, date « jours d'ouverture » signalée une seule fois.
- Robustesse mesurée : 0 violation axe sur 24 combinaisons, 0 débordement, 0 lien mort, reduced-motion sans contenu caché, mention + logo + noindex partout.
