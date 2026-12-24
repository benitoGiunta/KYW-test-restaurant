# Révision 1 · avocat-buy portfolio (revue REVUE-1.md)

Périmètre : F0, F1, F2. F3 non traités. Vérifications : script Playwright ciblé (10 pages à 1440, 390 et 360, journal `.logs/buy-rev-check.log`), grep dans `dist/avocat-buy/portfolio/`, planche des captures accueil et fiche. Pas de QA complète.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | `Fiche.astro` : bouton `disabled` activé par le script, `method="post"` vers `mailto:`, `<noscript>` avec téléphone et e-mail | JS coupé, accueil et fiche : Entrée et clic ne changent pas l'URL ; JS actif : bouton activé |
| F0-2 | corrigé | `h.conditions` (TVA 21 %, frais et débours à part, provisions) dans chaque bloc avec montant : héros, `Rdv.astro`, `honoraires.astro`, `matieres/[id].astro` ; héros en texte courant, sans cercle | grep : chaque page avec montant porte la mention |
| F1-1 | corrigé | héros sans numéro, sections § 1 à § 6 sans « suite » (6 et non 7 : fusion F2-3) | `index.astro`, `site.ts` |
| F1-2 | corrigé | notes de production supprimées, métas reformulées | grep des phrases citées : 0 |
| F1-3 | corrigé | `publications.json` : auteur rendu aux deux titres, années des 3 entrées sans date, tri décroissant | données comparées à `publications.txt` |
| F1-4 | corrigé | `tokens.css` : corps 17 px minimum, secondaire 15 px | mesure : aucun texte sous 15 px, corps ≥ 17 px |
| F1-5 | corrigé | cibles 44 px (`base.css`, liens sous 900 px, sommaire) ; onglets supprimés | mesure 390 et 360 : aucun lien ou bouton d'en-tête, de contenu ou de coordonnées sous 44 px |
| F1-6 | corrigé | « Appeler » dans l'en-tête sous 1100 px ; sous 640 px le folio est masqué, sous 420 px le bouton affiche « Dossier » | captures 390 ; `scrollWidth` ≤ 360 à 360 |
| F2-1 | corrigé | « d'une heure » dans le bloc annoté insécable | `index.astro` |
| F2-2 | corrigé | aucun numéro hors accueil | `Para.astro`, `Header.astro`, pages |
| F2-3 | corrigé | situations dépliées sous chaque matière (§ 2), § 4 « Situations types » supprimé, onglets et renvois retirés de l'accueil ; l'en-tête collant reste la seule mini-navigation | `index.astro` |
| F2-4 | corrigé | portrait en grand dans le héros (retiré du § 1) ; en mobile, sous le texte | captures 1440 et 390 |
| F2-5 | corrigé | `motion/feuille.ts` : rideau raccourci | `h1` découvert en moins de 0,6 s (447 ms à 1440, 423 ms à 390) |
| F2-6 | corrigé | liste en italique à tirets supprimée, situations en romain à la taille du corps | `base.css` |
