# Revue awwwards · THALES Namur (davreux-avocats) · passe 1

Verdict : **BLOQUANT** (2 F0, 1 F1, 3 F2, 5 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la figure de Thalès (un sommet, trois parallèles) classe les matières en Personnes, Entreprises, Territoire, avec une parallèle or qui suit le défilement et le pointeur.

## Scores /10

- Design : 7. La figure est tirée du nom du cabinet et la palette du logo (`d-01-hero.png`), mais un libellé est masqué à 1024x700 et la règle or barre des titres (`cible/barre-1440.png`).
- Usabilité : 8. Téléphone au premier écran de 320 à 1920 px, ancres justes après transition (`scrollY` 460, 1075, 1690, cible à `top` 0), aucun focus masqué sur les pages testées.
- Créativité : 7. Signature propre au cabinet ; les pages intérieures restent des listes sobres.
- Contenu : 7. 25 couples avocat ↔ matière prouvés ; un crédit photo interdit et une procédure non sourcée.
- Technique : 7. 0 violation axe (6 pages x 1440 et 390), 0 erreur console, 0 lien interne mort ; débordement horizontal sur mobile au chargement.

## Contrôles faits

- Build : exit 0, 6 pages (QA-revue1).
- Contrôle métier : aucune ligne ALERTE. La ligne « §9 » (« Expertise immobilière ») est un faux positif : intitulé publié par le cabinet. Les deux « % » du grep sont l'encodage de l'URL OpenStreetMap.
- Couples avocat ↔ matière (script sur `/matieres/`) : 25 matières. Les 5 écarts avec `donnees.matieres[]` figurent dans `avocats[].matieres` de la personne nommée, donc aucun couple faux.
- Tarifs : aucun montant sur le site. Le paragraphe honoraires est le texte général permis (§ 5), la phrase « raisonnables et transparents » est mot pour mot dans `site-actuel/textes/vision.txt`.
- Mentions contre le § 7 : dénomination, forme, 5 avocats et barreau prouvé, BCE 0527.964.169, adresse, `tel:`, `mailto:`, Ordres, lien `https://avocats.be/deontologie` (200). RC et TVA non publiées, donc absentes à juste titre. Seul le paragraphe vie privée pèche (F2-3).
- E-mails personnels : absents des textes enregistrés (masqués), vérifiés le 24/12/2026 sur les 5 fiches en ligne de thales.be (les 5 concordent).
- Mention KYW et `noindex` : 6 pages sur 6. Premier arrêt clavier : lien d'évitement.

## Findings

### F0 (bloquant)

**F0-1 · deontologie · crédit « Photos : THALES » sur toutes les pages** (`src/layouts/Base.astro:78`)
Preuve : texte du `dist/`, pied des 6 pages (`cible/404html-1440.png`). § 1 v2 : un crédit photo n'apparaît que si la source nomme l'auteur ; aucun auteur ni crédit trouvé dans `site-actuel/textes/` et `page.html`. C'est une note de provenance visible.
Correction : supprimer la ligne `pied__credit`.

**F0-2 · deontologie · procédure non sourcée** (`src/pages/matieres.astro:48`)
Preuve : « Appelez le cabinet ou écrivez-lui : il vous oriente vers l'avocat concerné. » Rien sur une orientation dans `donnees.json`, `dossier.md` ni les textes du site (grep « orient » vide).
Correction : « Appelez le cabinet ou écrivez-lui. » (ou renvoyer vers les noms listés par matière).

### F1 (majeur)

**F1-1 · le titre « Personnes » de la figure est masqué à 1024x700, dès le premier écran** (`src/styles/site.css:40,44,55`)
Preuve : `cible/hero-1024x700.png` : seul le bas des lettres de « Personnes » dépasse sous le sommet or, le résumé s'empile sur 4 lignes (« Dommage / corporel, / famille, / circulation »). Mesure : haut du titre à 269 px, bas du sommet à 284 px.
Cause : bande de hauteur fixe (`--h`), résumé borné à 50 % de la figure, contenu coupé par le `clip-path`.
Correction : hauteur minimale au lieu de fixe, ou résumé masqué / élargi sous 1100 px ; contrôler à 900, 1024, 1100 et 1180 px.

### F2 (mineur)

**F2-1 · débordement horizontal sur téléphone** (`src/styles/site.css:50`, `src/motion/thales.ts`)
Preuve : accueil au premier écran, `scrollWidth` 331 pour 320, 371 pour 360, 400 pour 390 ; en contexte mobile, la fenêtre de mise en page s'élargit à 398 px. Élément fautif : `.theoreme__regle` (17 à 394 px), largeur `--rw * 100% + 1.5rem` qui dépasse la gouttière quand la règle approche la base (balayage de repos). Le QA ne l'a pas vu (mesure après défilement).
Correction : retirer le `+ 1.5rem` sous 600 px (ou le borner à la gouttière), puis mesurer pendant le balayage.

**F2-2 · la parallèle or barre les titres de la figure** (`src/motion/thales.ts:75-80`)
Preuve : `cible/barre-1440.png` : « Entreprises » rayé par la flèche après 250 px de défilement. Mesuré aussi à 1024, 1100, 1280, 1366 et 1920 px. La règle suit le défilement de façon continue et revient à cette place après le balayage : le mot se lit comme biffé.
Correction : arrêter la règle sur les bords des bandes (comme au survol, `offsetTop + 1.5`) ou la faire passer sous le texte.

**F2-3 · paragraphe vie privée contradictoire** (`src/pages/mentions.astro:21`)
Preuve : « Le cabinet (…) est responsable du traitement des données reçues par ce site. L'avocat qui recueille directement vos données est responsable de leur traitement. » puis « (…) ne comporte pas de formulaire ». Deux responsables désignés, et des données « reçues par ce site » qui n'en reçoit aucune par formulaire. § 7 : responsable = le cabinet.
Correction : « Le cabinet, Davreux-Avocats-Associés SRL, est responsable du traitement de vos données. Pour toute question, écrivez à namur@thales.be. Ce site ne dépose pas de cookie et ne comporte pas de formulaire. »

### F3 (finition)

- **F3-1** `src/pages/rendez-vous.astro:26` : la photo de luminaires, de ville non précisée, est posée à côté de « Venir au cabinet » et se lit comme le bureau de Namur. La déplacer ou la retirer.
- **F3-2** Espaces sécables avant la ponctuation haute (hero « territoire : dommage », « écrivez-lui : il », Mentions « (BCE) : ») : écrire U+00A0.
- **F3-3** `/cabinet/` : « OBFG » non expliqué (aujourd'hui AVOCATS.BE) ; « UCL, 1995 » pour Me Loute contre « Université Catholique de Louvain » pour les deux autres ; la matière « aspects administratifs de la politique du logement » de la fiche de Me Leprince manque.
- **F3-4** Le long paragraphe « THALES conseille les entreprises (…) » est repris en entier sur l'accueil et sur `/cabinet/` : le raccourcir sur l'un des deux.
- **F3-5** 404 : le h1 « Hors de la figure » est un jeu de mots ; « Page introuvable » serait plus clair pour un public pressé. À 844x390, l'adresse n'est pas au premier écran.

## À confirmer avant envoi au cabinet (hors décompte)

- Me François Davreux est absent de l'annuaire AVOCATS.BE (`a_verifier` déjà noté). Le site le dit « avocat » sans barreau, ce qui est permis, mais un statut honoraire obligerait à changer la mention.

## Ce qui est bien (à ne pas casser)

1. La figure de Thalès, tirée du nom et du triangle du logo, qui mène aux trois groupes de matières (ancres justes).
2. La page Matières : chaque matière avec les avocats qui la pratiquent, et la séparation nette avec les matières du cabinet entier.
3. La page Rendez-vous : numéro en grand, mise en garde de confidentialité, e-mail de chaque avocat, aucun formulaire fictif.
