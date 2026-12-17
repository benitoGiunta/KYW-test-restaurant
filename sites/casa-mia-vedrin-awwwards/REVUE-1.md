# Revue awwwards · Casa Mia (Vedrin) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une pizzeria de village traitée comme une affiche de nappe à carreaux rouges et blancs, posée sur un fond noir charbon, avec des titres géants en capitales larges et une transition « nappe » entre les pages.

Preuves : QA-revue1.md et ses planches (accueil, carte, 404 brute), captures ciblées histoire et réservation à 1440 et 390 px (planches PIL dans le scratchpad), script maison unique (axe-core de node_modules, console, requêtes, débordement, balises, cibles, liens) sur 5 pages x 2 largeurs, script de contraste canvas (texte hors fonds en image) sur 6 cas. Serveur propre sur le port 4871, PID 27411 arrêté. Dist plus ancien que les captures (aucun fichier de `src/` ou `dist/` plus récent que `summary.json`) : captures réutilisées telles quelles.

Scores /10
- Design 8 : identité forte et cohérente (vichy rouge, noir, corail, capitales larges), jamais générique ; planches `home` et `carte`. Le vichy n'est pas un déguisement : il est dans le lieu (photos `salle-nappes`).
- Usabilité 7 : carte en rail de catégories, appel en un geste, menu mobile fonctionnel (planche `m-01`) ; la page Réserver a un bloc de texte collé à l'étiquette ADRESSE sur mobile.
- Créativité 8 : transition nappe puis brique, aperçu photo au curseur sur les lignes de l'index, repos par glissement des carreaux ; reduced-motion sans écran animé (QA).
- Contenu 7 : texte du lieu, vouvoiement, pas de filler ; une consigne inventée (« de préférence avant 18 h ») et une adresse e-mail non confirmée présentée sans réserve.
- Technique 7 : build OK, 0 erreur console, 0 requête en échec, pas de débordement (1440 et 390), LCP mobile 1352 ms, CLS 0,012 ; deux violations axe « serious » à corriger (F1).

## Findings

**F0 : aucun.** Build OK (QA), 0 lien mort (12 liens internes testés), mention KYW, logo unique (`.kyw-footer__logo` = 1) et `noindex, nofollow` présents sur les 5 pages ; `lang="fr"`, un seul `h1`, JSON-LD présent sur chaque page avec `openingHoursSpecification`.

**F1-1 · aria-prohibited-attr (serious), accueil, 1440 et 390 px.** Le paragraphe `p.display.d-xl.decl__mots` (« Simplicité, convivialité, générosité. », `src/pages/index.astro:39`) porte `data-split="lines"` : SplitText pose un `aria-label` sur un `<p>`, interdit par axe (1 nœud, sélecteur `.d-xl`). Preuve : axe-core complet, accueil, 2 largeurs. Les `h1` des autres pages ne sont pas touchés. Correction : option `aria: 'none'` (ou retirer `aria-label`) sur ce découpage, le texte restant lisible tel quel.

**F1-2 · scrollable-region-focusable (serious), accueil, 390 px.** `.mur__grille` devient un défileur horizontal (`overflow-x: auto`, `src/styles/site.css:239`) sans cible clavier. Preuve : axe-core à 390 px (1 nœud). Correction : `tabindex="0"`, `role="region"` et `aria-label="Photos de la maison"` sur `.mur__grille` (`index.astro:97`).

**F1-3 · Consigne de réservation inventée, `src/pages/reservation.astro:14`.** « Appelez la maison, de préférence avant 18 h les soirs d'ouverture. » Le dossier ne donne aucune consigne d'appel (réservation : « téléphone supposé, à confirmer » ; horaires seuls). Règle commune : une procédure ou une fréquence non prouvée est une invention. Correction : « Appelez la maison au numéro ci-dessous. » (ou conserver l'horaire d'ouverture uniquement, déjà affiché plus bas).

**F2-1 · E-mail société présenté comme contact de réservation, `reservation.astro:18` et `:43`.** `famigliadellaquila@dellaquila.be` est l'adresse de la société (dossier : « à confirmer avant publication »). La page ne le dit pas ; seul le bandeau « maquette » protège. Correction : une ligne « adresse relevée sur la fiche la-carte.be, à confirmer » près du bouton, ou retirer l'envoi par e-mail et garder l'appel.

**F2-2 · landmark-no-duplicate-contentinfo (moderate), 5 pages x 2 largeurs.** Le pied du site (`<footer class="pied">`, `components/Footer.astro:7`) et celui de `kyw-footer` sont deux `contentinfo` de premier niveau. Correction : `<div class="pied">` pour le pied du site (le paquet `kyw-footer` garde le `<footer>`), ou `role="presentation"`/`div` avec les liens dans un `nav` étiqueté.

**F2-3 · Mobile réservation, bloc d'aide collé à ADRESSE.** « Pas de module de réservation en ligne. À Vedrin… » est suivi sans marge de l'étiquette « ADRESSE » (planche `390-reservation`, 1re image ; reste déjà noté dans ETAT.md). Correction : `margin-bottom` d'au moins `calc(var(--u) * 3)` sous ce paragraphe à 390 px.

**F2-4 · « Un parking public est tout proche », `reservation.astro:21`.** Le dossier donne « parking public » (suggestion de la fiche), pas la distance. Correction : « Un parking public est signalé à Vedrin. » ou « La maison signale un parking public. »

**F3-1 · « au four à bois » en baseline, titre de section, méta description et alt.** Appuyé par `donnees.json` (spécialités) et par les photos du four, mais le dossier écrit « à confirmer pour le type de chauffe ». Acceptable pour une maquette ; à ajouter à la liste « à confirmer » du RAPPORT.

**F3-2 · Faux positifs de QA-revue1.md à ne pas corriger.** Page 404 « contraste 4,36:1 » et « cible 128 x 20 » : la capture est la réponse brute de `serve.mjs`. Sur `/404.html` réel (1440 et 390 px) : 0 violation de contraste, 0 cible < 24 px, un `h1`, `lang`, `noindex`. « no robots.txt / no sitemap » : `robots.txt`, `sitemap-index.xml` et `sitemap-0.xml` existent dans `dist/casa-mia-vedrin/awwwards/`. `skipLinkFirst: false` : le tab-order commence bien par « Aller au contenu ».

**F3-3 · og.png de 318 Ko** (seul fichier > 150 Ko hors `_astro`) : léger dépassement du seuil de 300 Ko, sans effet sur le chargement de la page.

Contrôles faits sans écart : faits (nom, adresse, téléphone, horaires, 12 catégories de carte : plats et prix identiques à `donnees.json`, 0 écart sur 150 lignes), comptes annoncés (43 pizzas, 61 boissons, 17 pâtes), prix extrêmes, « Du chef » 15,80 €, prénoms relevés dans la carte, `Boucherie Originelle`, petits pains maison, citation attribuée à la-carte.be, liens Facebook et Google conformes au dossier, texte sans tiret cadratin ni tutoiement ni filler repéré, alt décrivant les photos, contraste mesuré à 0 écart sur le texte à fond uni (6 cas ; le texte sur vichy est couvert par axe : 0 violation, 19 et 12 « à vérifier » du QA non jugés bloquants).

## Ce qui est bien (à ne pas casser à la révision)
1. L'identité vichy rouge/noir/corail et les capitales larges : une vraie signature, liée à la salle, pas un gabarit.
2. La page Réserver : honnête (« pas de module en ligne », formulaire qui ouvre la messagerie et dit que rien n'est envoyé), appel en premier, numéro géant lisible.
3. La carte : rail de catégories, prix en corail alignés, comptes et fourchettes par catégorie fidèles aux données, bien lisible à 390 px.
