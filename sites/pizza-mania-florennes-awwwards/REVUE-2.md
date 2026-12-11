# Revue awwwards · Pizza Mania Florennes · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 4 F3)
Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : le numéro de pizza (1 à 40) sert de fil conducteur (héros « 40 », lignes numérotées, compteur « N° xx /40 » du rail de la carte), en rouge tomate, encre et sable, tout en typographie condensée.

Scores /10 :
- Design 8 : concept tenu sur 5 pages (planches `home/planche.png`, `pizza-mania-florennes-item/planche.png`, captures a-propos et réservation vues en passe 2) ; a-propos et réservation restent plus ternes à 1440 px (F3 D-1).
- Usabilité 8 : 0 contraste sous seuil mesuré par canvas sur 5 pages × 2 largeurs (dont la carte à 390 px), téléphone et Takeaway à portée, 25 liens relevés, 0 interne en erreur.
- Créativité 8 : compteur lié au défilement, numérotation 1 à 40, ton parlé ; pas de photo de plat.
- Contenu 8 : les 3 tournures non prouvées sont corrigées et l'avis est étiqueté ; reste l'espace simple dans les guillemets (F2).
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 débordement (390/390, 1440/1440), axe 0 violation sur 10 cas, LCP mobile 1088 à 1176 ms, CLS 0 à 0,001 (QA-revue2.md).

## Vérification des corrections de REVISION-1.md
Contrôle de fraîcheur : `dist/` (10:01:48) postérieur à tous les fichiers de `src/`, captures QA-revue2 (10:07) postérieures au `dist/`.
- **A11Y-1 (F1) : CORRIGÉ.** `.rail__compteur { color: #9c2112 }` (site.css:257). Axe complet à 390 px sur `/carte/` : 0 violation (était `color-contrast` serious ×2) ; mesure canvas de tous les nœuds texte après défilement : 0 sous le seuil sur `/`, `/carte/`, `/a-propos/`, `/reservation/`, `/404.html` à 1440 et 390 px (script `pm-rev2-contraste.mjs`).
- **T-1 (F2) : PARTIELLEMENT CORRIGÉ.** U+00A0 avant « € » : OK dans le HTML servi (14 occurrences en accueil, 3 en a-propos, 0 espace simple restante). U+00A0 dans les guillemets de la section Avis : **non appliquée dans le `dist/`** (voir F2 ci-dessous) alors que REVISION-1.md l'annonce.
- **T-2 (F2) : CORRIGÉ.** réservation : « La pizzeria est Place Baurain 3, à Florennes » ; a-propos : « une pizza … des pizzas au Maredsous », « jusqu'à la Mania, à 15 € », « Une pizzeria de quartier, Place Baurain, à Florennes » ; accueil : étiquette « La pizza la Mania ». Plus aucune occurrence de « cœur de la commune », « d'ici », « pizza de la maison » dans les 3 pages.
- **T-3 (F2) : CORRIGÉ.** Source du 1er avis : « Client Takeaway.com, 5 décembre 2026 (orthographe corrigée) » (visible sur `home/planche.png`, mobile). Le 2e avis est identique à `donnees.json`.
- F3 non traités, comme annoncé (hors liste).

## Findings

### F2 (mineur)
- **T-1b · espaces simples à l'intérieur des guillemets de la section Avis (accueil).** `dist/pizza-mania-florennes/awwwards/index.html` : `<blockquote>« Pizzas délicieuses… commande. »`, `« Encore une fois … Impeccable ! »` sont servis avec une espace simple après « et avant » (`od -c` : `302 253 ␠ P`, `. ␠ 302 273`), alors que `src/pages/index.astro:72` contient bien U+00A0 (octets 302 240). Le compilateur Astro (`compressHTML`) normalise l'espace insécable adjacente à une expression `{a.texte}`. Correction : écrire `&nbsp;` dans le gabarit (`«&nbsp;{a.texte}&nbsp;»`) ou injecter `{' '}`, rebuilder, puis vérifier par `grep -c` sur le `dist/` (ne pas se fier au source). Effet visible : un « » seul en bout de ligne sur mobile.

### F3 (finition, non bloquant)
- **D-1** a-propos et réservation à 1440 px : colonne de texte étroite en 13 à 14 px, grand vide entre titre et texte, logo client dans une boîte blanche collée sur le sable (inchangé).
- **D-2** page réservation mobile : ligne « Appelez le 071 71 28 92 entre 17 h 30 et 22 h. » plus espacée que ses voisines (lien téléphone ; mettre `line-height` fixe) (inchangé).
- **C-1** 2 avis positifs sur 6 retenus ; 4,5/5 sur 92 avis exact et sourcé (acceptable pour une maquette).
- **S-1** `robots.txt` absent (404) ; sans effet sur des pages `noindex`.

### Non retenus
- 404 du QA (« color-contrast #6b787d ») : réponse brute de `serve.mjs`, la vraie `/404.html` mesurée : 0 violation, h1, mention, logo, noindex.
- `skipLinkFirst: false`, WARN sitemap/robots d'`audit.mjs` (audit sur la racine, site sous `/pizza-mania-florennes/awwwards/`), « Avis des clients » coupé (h2 sr-only), éléments `LI`/`A` « outside » sur la carte (rail d'onglets à défilement horizontal, scrollWidth = 390).

## Contrôles du critère PUBLIABLE
Build OK ; 0 erreur console ; 0 lien mort (internes en 200 ; externes conformes au dossier : Takeaway, Facebook, OpenStreetMap, tel +3271712892, kyngroup.be) ; 0 fait faux ; 0 invention non marquée ; 0 débordement ; 0 violation axe ; mention « Maquette KYW, certaines données sont illustratives », logo KYW (`kywLogo=1`) et noindex présents sur 5 pages × 2 largeurs ; 1 seul h1. Seul écart restant : F2 T-1b (typographie). Une révision 2 d'une ligne suffirait à passer PUBLIABLE.

## Ce qui est bien (à ne pas casser)
1. Le fil « Quarante » : héros « 40 », bandeau rouge « Dix euros la Margherita. Quinze la Mania. », numérotation et compteur du rail.
2. La carte : 75 lignes exactes, rail d'onglets, lisible à 390 px, maintenant sans contraste sous seuil.
3. Honnêteté des données : « à confirmer » explicite, avis sourcés et étiquetés, aucune photo ni note inventée.

## Preuves
`QA-revue2.md` et planches `.shots-pizza-mania-florennes-awwwards-revue2/` ; scripts maison `pm-rev2-mesures.mjs` (axe-core complet, console, requêtes, débordement, 5 pages × 2 largeurs), `pm-rev2-contraste.mjs`, `pm-rev2-pages.mjs` (captures pleine page a-propos et réservation), `pm-rev2-liens.py` ; octets du `dist/` contrôlés par `od -c`. Serveur propre sur le port 4741 (PID noté), arrêté par `kill`.
