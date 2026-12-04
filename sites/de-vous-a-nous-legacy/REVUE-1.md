# Revue legacy · De Vous à Nous · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une page unique sobre et éditoriale, papier crème et encre, qui pose la façade, le Menu Dégustation, la carte de suggestions et les horaires du restaurant de François Duvivier à Montigny-le-Tilleul, sans effet inutile.

Preuves utilisées : QA-revue1.md (captures du 04/12 10:57-11:03, postérieures au dist 10:57:36 et à src 10:40, donc réutilisées), planches et captures d'écran lues (home : d-03, d-07, m-01 à m-06), dossier.md, donnees.json et site-actuel/page.html confrontés au texte du dist, scripts maison sur serveur propre (port 4791, PID 23563 arrêté) : axe-core de node_modules, console, requêtes, débordement, cibles, balises, contraste canvas nœud par nœud (152 nœuds, 1440 et 390 px), 3 largeurs (1440, 390, 320) sur l'accueil et le vrai `404.html`.

Scores /10
- Design 7,5 : hiérarchie nette, serif Sentient + Hanken, grain discret, photos de plats bien cadrées, rien de décoratif ; le hero 1440 px agrandit une façade de 1151 px (F3-1) et la page reste très sage.
- Usabilité 7 : barre de réservation mobile (apparaît après le hero), onglets Entrées/Plats au clavier, ancres toutes valides, aucune cible < 24 px ; le tableau des prix du menu induit en erreur (F1-1).
- Créativité 6 : parti pris juste mais prudent (pas de signature mémorable au-delà de la ligne fine et du papier) ; cohérent avec « legacy ».
- Contenu 7 : texte du client repris fidèlement, vouvoiement, zéro filler, typographie française propre (0 tiret cadratin, 0 apostrophe droite, espaces avant `:` corrects) ; un prix faux (F1-1), une phrase non sourcée (F2-1), des répétitions (F3-2).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe (accueil et 404.html réel, 3 largeurs), scrollWidth = fenêtre à 320/390/1440, LCP 576 ms bureau et 956 ms mobile, CLS ≤ 0,001, un seul h1, lang fr, noindex, mention KYW et logo KYW présents ; JSON-LD sans horaires (F2-2).

## Findings

### F1 majeur
**F1-1 · T-faux · tableau des prix du Menu Dégustation.** `src/data/site.ts:36-37` et `src/pages/index.astro:36` : colonne « Avec vins » = 22 € et 27 €, à côté de « Sans vins » = 45 € et 52 €. Les 22 € et 27 € sont le prix de la sélection de vins seule (donnees.json `menus` : « Sélection de vins, avec 1 entrée : 22 € » ; site actuel : colonnes « Sans sélection de vins » 45 € / « Sélection de vins » 22 €). Lu tel quel, le menu avec vins coûte moins cher que sans vins. Preuve : `d-03-scroll.png` (carte « 45 € 22 € / 52 € 27 € »), `m-02-scroll.png`. Correction : intituler les colonnes « Menu » et « Sélection de vins » (vocabulaire du client), supprimer « Avec vins », et ne calculer aucun total.

### F2 mineur
**F2-1 · T-invente · phrase non sourcée.** `src/pages/index.astro:41` : « La sélection de vins accompagne chaque entrée, le plat et le dessert. » Absente du dossier, de donnees.json et du site actuel (qui dit seulement « carte de vins très variée », reprise à juste titre dans l'à propos). Correction : supprimer la phrase (ou la remplacer par « Sélection de vins avec 1 entrée : 22 €, avec 2 entrées : 27 € », mot pour mot de donnees.json).

**F2-2 · SEO · JSON-LD sans horaires.** `src/layouts/Base.astro:9-14` : le `Restaurant` porte adresse, géo, téléphone, e-mail, mais aucun `openingHoursSpecification` (`grep -c openingHours` = 0 dans le dist), alors que le prompt § C exige adresse et horaires structurés. Correction : générer `openingHoursSpecification` depuis `horaires` (mercredi à vendredi 12:00-14:00 et 19:00-21:00, samedi 19:00-21:00, dimanche 12:00-14:00 ; rien pour lundi et mardi).

### F3 finition
**F3-1 · Hero : image agrandie et enseigne coupée sur mobile.** `01-facade.webp` fait 1151 px de large pour un hero de 1440 px (×1,25, ×1,67 à 1920 px) ; sur mobile, l'enseigne de la façade est tronquée (« De Vous à N », `m-01-hero.png`, `object-position: 50% 60%` dans `index.astro:10`). Correction : décaler `object-position` sous 40 rem pour montrer l'enseigne en entier ; accepter ou plafonner la largeur du hero au-delà de 1440 px (source de 1151 px, pas de meilleure version dans `photos/`).

**F3-2 · Répétitions (audit WARN 1 à 3).** Adresse écrite trois fois (`index.astro:20` crayon sous l'à propos, `:103` bloc horaires, `:124` colophon), horaires dites deux fois (tableau + phrase `:101`), note « Les produits sont frais… » deux fois (`:62` sous le menu et `:81` sous les suggestions), téléphone quatre fois. Correction : retirer la ligne d'adresse sous la phrase d'accroche et la seconde note (`:81`).

**F3-3 · Survol sans retour.** `report.json` : 3 cibles sur 7 inchangées ; surtout « Voir sur la carte » (`index.astro:104`, lien nu sans classe `.link`, `h-04-hover.png` identique à `h-04-rest.png`). Correction : lui donner la classe `link` (couleur d'accent et trait épaissi déjà définis `page.css:15-21`).

**F3-4 · Commentaires de travail dans le HTML livré.** `index.astro:25` et `Nav.astro` sortent dans le dist : « Hallmark · dropped "midi et soir, sauf le mardi" · contredit le bloc Info… ». Correction : passer en commentaire Astro `{/* … */}` ou supprimer.

**F3-5 · « diplômé premier de cuisine ».** `index.astro:23` : le site actuel dit « diplômé 1er de cuisine » (ambigu), le dossier dit « diplômé de cuisine de l'Institut Notre-Dame de Fleurus en 2000 ». « Premier » peut se lire comme un classement. Correction : « Diplômé de cuisine de l'Institut Notre-Dame à Fleurus en 2000 ».

**F3-6 · Poids et dépendances.** Polices chargées depuis Fontshare et Google Fonts (`Base.astro:35-36`, fichiers TTF signalés par l'audit, pas de préchargement local) ; cinq photos livrées dans `dist/…/photos/` sans être utilisées (`08-plat-poitrine-radis`, `11-salle-fresque`, `16-terrasse-tables-vigne`, `17-terrasse-fontaine`, `18-couvert-verres`, ~660 Ko) ; page la plus lourde 1185 Ko. Correction : retirer les cinq photos du build ; polices en woff2 locales si la place le permet (non bloquant, CLS 0).

**F3-7 · Menu : deux lignes « Entrée » sans explication.** `index.astro:44-61` : la formule « 1 entrée, plat, dessert » ne dit pas laquelle des deux lignes d'entrée s'applique (donnees.json : « Mêmes choix, deux entrées »). Correction : n'ajouter aucune règle déduite ; regrouper visuellement les quatre entrées sous un seul intitulé « Entrées » ou le faire confirmer par le client.

### Contrôles sans écart (pour mémoire)
- Faits : nom, adresse, téléphone `071 47 47 03` et `tel:+3271474703`, e-mail, Mastercard et Visa, groupes jusqu'à 40, fermetures (lundi, mardi, samedi midi, dimanche soir), 10 plats du menu, 10 suggestions avec prix (24 à 32 €, 34 à 40 €), supplément biche 4 €, fromages 12 € et 16 € : tous conformes à donnees.json. Les horaires 12-14 / 19-21 sont donnés « à confirmer » en toutes lettres (`index.astro:101`).
- Avis, étoiles, Bib Gourmand, 13,5/20 : non affichés (liens sobres Michelin et Gault&Millau dans le colophon, URL du dossier). Aucune invention de chiffre, de récompense ou de témoignage.
- Liens : 6 ancres internes toutes résolues, liens externes identiques à donnees.json et site-actuel (Facebook, resto.be, Michelin, Gault&Millau, Google Maps sur les coordonnées du dossier).
- sloplint statique (dist HTML) : 4 FAIL et 4 REFLEX sont des faux positifs (CSS externe : `:focus-visible` présent 5 fois, `html,body{overflow-x:clip}` présent) ; WARN « 618 mots » : c'est la carte, acceptable.
- QA : la violation axe « 404 » (contraste du pied KYW 4,36:1) vient de la réponse brute du serveur ; le vrai `404.html` donne 0 violation à 1440, 390 et 320 px. `robots.txt` absent du sous-dossier : attendu (site sous préfixe).
- reduced-motion : 0 texte masqué ; clavier : 12 arrêts, lien d'évitement en premier, aucun focus invisible.

## Ce qui est bien (à ne pas casser à la révision)
1. Le texte est celui du client, vouvoyé, sans filler, avec une typographie française irréprochable ; les horaires issus d'une source tierce sont assumés « indicatifs, à confirmer ».
2. La tenue technique : 0 axe, 0 console, LCP < 1 s, aucun débordement jusqu'à 320 px, pied KYW unique avec mention et noindex sur les deux pages.
3. La mise en page éditoriale du menu (intitulés de service à gauche, deux choix séparés par « ou » en italique) et la barre de réservation mobile qui n'apparaît qu'après le hero.
