# Revue legacy · Arcis Avocats · passe 1

Verdict : **BLOQUANT** (1 F0, 0 F1, 3 F2, 4 F3)

Lecture en une ligne de l'idée du site : un registre sobre « qui pratique quoi », une colonne par avocate, autour du duo en robe et de deux numéros directs.

Scores /10 :
- design 7 : hiérarchie nette et cohérente (planches accueil et fiches), mais les deux portraits côte à côte n'ont pas le même fond.
- usabilité 7 : téléphones et adresse au premier écran à 320, 360, 390, 900, 1024x700, 1100, 1280x720 et 1366x768, ancres justes depuis une autre page ; les noms du registre composent un numéro sans le dire.
- créativité 6 : le registre filtrable est le seul geste propre au site.
- contenu 7 : tout se rattache au dossier, sauf le libellé « matières préférentielles » de Me Preumont.
- technique 9 : axe 0 violation sur les 6 pages à 320, 390, 1024 et 1440 ; 0 débordement, 0 erreur console, 0 texte < 17 px ; CLS 0, LCP mobile 896 à 1052 ms (QA) ; sloplint 0 FAIL, 1 REFLEX, 3 WARN.

## Contrôles faits

- Contrôle métier : aucune ligne ALERTE. Les trois occurrences « §9 » sont légitimes : « Titre de spécialiste » (l'annuaire affiche « Spécialisation : Droit du travail, Droit de la sécurité sociale » pour Me Preumont), « Expertise » (titre d'un ouvrage), « finalité spécialisée » (intitulé d'un master).
- Couples avocat ↔ matière (script, registre et les deux fiches) : 0 écart avec `donnees.json` (12 matières, 7 + 7 sur les fiches ; fonction publique et pénal social sans avocate).
- Publications : 30 sur 30, identiques à la source au tiret près.
- Tarifs : aucun montant sur le site (rien de publié).
- Mentions contre § 7 : dénomination et forme, deux avocates et barreau, deux BCE, adresse, `tel:`, `mailto:`, Ordre et AVOCATS.BE, `https://avocats.be/deontologie`, vie privée. Rien ne manque (assureur et TVA non publiés par le cabinet).
- Annuaire AVOCATS.BE interrogé le 24/12/2026 (journal `.logs/arcis-avocats-legacy-annuaire.log`).
- Pied KYW et `noindex` sur les 6 pages ; aucun formulaire ; sans JavaScript, le filtre est masqué et les 12 matières restent visibles.

## Findings

### F0-1 · deontologie · « Matières préférentielles » de Me Preumont non conformes à l'annuaire

- Où : `src/data/site.ts:25` (`resume`, carte d'accueil « Les avocates ») et `src/data/site.ts:27` (`preferences`, fiche `/avocats/helene-preumont/`).
- Publié : « droit social, droit des entreprises et de l'insolvabilité ».
- Annuaire (24/12/2026), fiche Preumont : « Matière préférentielle : Droit des biens, Droit social, Droit de la construction ». `dossier.md` (« Avocats ») le note aussi.
- Règle : déontologie § 3 (v2), « matière préférentielle » seulement si l'annuaire emploie ce terme pour cette personne. La liste vient du site du cabinet ; celle de Me Devies vient de l'annuaire : deux sources différentes pour le même libellé.
- Correction : `preferences` = « Droit des biens, droit social, droit de la construction. ». Dans `resume`, retirer le terme « préférentielles » et garder les mots du cabinet sans le libellé, par exemple : « Elle exerce en droit social, en droit des entreprises et de l'insolvabilité, et de manière régulière dans d'autres domaines du droit. » Signaler l'écart site / annuaire en `a_verifier` (RAPPORT.md). Les autres variantes et `donnees.json > matieres_preferentielles` sont probablement touchés (à vérifier par la session mère).

### F2-1 · usabilité · les noms du registre sont des liens d'appel sans indice visible

- Où : `src/pages/index.astro:63` ; captures `d-03-scroll.png`, `d-04-scroll.png` (QA home).
- « Me Preumont » et « Me Devies » sont soulignés comme des liens de page mais pointent vers `tel:` (seul l'`aria-label` dit « appeler »). On attend la fiche ; au bureau, le clic ouvre une application d'appel ou ne fait rien.
- Correction : rendre l'action visible (libellé ou en-tête de colonne « Appeler Me Preumont », ou pictogramme téléphone avec texte), ou pointer vers la fiche et laisser l'appel à la section contact (adapter alors le chapô ligne 49).

### F2-2 · contenu · WhatsApp présenté comme un canal des deux avocates

- Où : `src/pages/index.astro:91` ; capture `d-06-scroll.png`.
- « Par téléphone, par e-mail ou par WhatsApp, directement auprès de l'avocate. » Seule Me Devies a un lien WhatsApp.
- Correction : « Par téléphone ou par e-mail, directement auprès de l'avocate. Me Devies répond aussi sur WhatsApp » ou, plus prudent, « Me Devies a aussi un lien WhatsApp. » À signaler en `a_verifier` : sur le site actuel, les deux numéros (celui de Me Preumont aussi, `site-actuel/page.html:463` et `:473`) pointent vers le WhatsApp de Me Devies.

### F2-3 · design · les deux portraits côte à côte n'ont pas le même fond

- Où : `src/styles/page.css:77` (`.personne .photo`) ; capture `d-02-scroll.png`.
- Le portrait de Me Preumont a un fond blanc opaque, celui de Me Devies laisse voir la teinte bleutée : les deux cartes paraissent dépareillées.
- Correction : même fond pour les deux (blanc pur sur `.personne .photo`), puis vérifier au bureau et à 390 px.

### F3-1 · responsive · filtre du registre à 390 px : alignement en dents de scie

- Où : `src/styles/page.css:86` et `156-160` ; capture ciblée du registre filtré « Me Devies » à 390 px.
- La colonne masquée par `visibility: hidden` garde sa place : « Me Devies » est en retrait sur les matières partagées et au bord sur les autres. De même pour le filtre opposé sur « Me Preumont » seule à gauche.
- Correction : sous 40rem, `.registre__qui.est-autre { display: none; }`.

### F3-2 · typographie · espace sécable avant « : », « ? » et « ! » dans les titres de publications

- Où : `donnees.json > publications`, rendu sur `/avocats/helene-preumont/`.
- Une ponctuation peut passer seule à la ligne au téléphone.
- Correction : remplacer au rendu l'espace avant `: ; ? !` par U+00A0 (sans toucher aux mots).

### F3-3 · contenu · « Nos valeurs » répète son chapô

- Où : `src/pages/index.astro:78`.
- « Efficacité, Écoute et Transparence. » puis les mêmes mots en tête de la liste juste à côté.
- Correction : retirer le chapô (c'est la devise du cabinet : la garder seulement si la liste ne la redit pas).

### F3-4 · à vérifier · « Barreau de Namur » contre « Namur-Dinant »

- Où : cartes, fiches, mentions légales.
- L'annuaire dit « Barreau de Namur-Dinant » ; le site du cabinet dit « Barreau de Namur », ce que les règles § 3 et § 7 autorisent. Déjà noté dans RAPPORT.md : ne rien changer sans le cabinet.

## Ce qui est bien

1. Premier écran : deux numéros directs, noms et adresse visibles à toutes les largeurs mesurées, sans chiffre, promesse ni témoignage (tous ceux du site actuel ont été écartés).
2. Registre « qui pratique quoi » exact, lisible sans JavaScript, qui ne rattache personne à la fonction publique ni au pénal social.
3. Accessibilité et sobriété technique : corps à 17 px partout, cibles de 44 px, contraste AA, polices auto-hébergées, aucun mouvement de repos.
