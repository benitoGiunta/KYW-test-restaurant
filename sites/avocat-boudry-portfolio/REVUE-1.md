# Revue portfolio · Jean BOUDRY Avocats · passe 1

Verdict : **BLOQUANT** (3 F0, 2 F1, 6 F2, 3 F3). Les trois F0 se corrigent en quelques lignes.

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un dossier papier annoté au stylo, numéroté par paragraphes, qui met les honoraires écrits au premier plan.

Preuves : `QA-revue1.md` et planches `.shots-avocat-boudry-portfolio-revue1/`, plus des mesures ciblées (12 pages à 1440 et 390 px ; débordement à 320, 768, 1024 et 1920 px ; formulaire avec et sans JavaScript). Dist postérieur aux sources. Build : OK (12 pages). Console : 0 erreur. Liens internes : 425, 0 mort. noindex, mention et logo KYW : présents.

## Scores /10
- **Design 7** : grille à marge, Boska et Switzer, stylo vert cohérents ; soulignements coupés sur les grands titres et petit texte fin.
- **Usabilité 6** : téléphone et adresse dès le premier écran mobile ; numérotation § désordonnée, débordement à 320 px, transition d'environ 2 s.
- **Créativité 7** : la métaphore du dossier est tenue (annotations, rideau « feuille suivante », 404 « Pièce manquante »).
- **Contenu 8** : riche, propre au cabinet, forfaits et frais conformes à la source ; barème complémentaire tronqué et nom du site remplacé.
- **Technique 7** : CLS 0 à 0,039 et LCP mobile 1,1 s (CPU x4, réseau lent), aucune violation axe grave sur les pages du site ; formulaire qui envoie les données sans JavaScript.

## Findings

### F0 (bloquants, déontologie)
1. **F0-1 · Dénomination remplacée par « Dossier Boudry »** (§ 3 dernier point, § 1). `components/Header.astro:21` (marque de l'en-tête), `layouts/Base.astro:85` (rideau), `pages/matieres/[id].astro:15` via `data/site.ts:311` (fil d'Ariane). « Jean BOUDRY Avocats » n'apparaît jamais dans l'en-tête ; à 390 px la marque se réduit à « Boudry ». Preuve : planches d-01, d-90-transition-b, m-01. Correction : « Jean BOUDRY Avocats » dans la marque (le nom complet aussi en mobile, ou le logo avec alt), dans le rideau et le fil d'Ariane.
2. **F0-2 · Barème de l'honoraire complémentaire pas repris tel quel** (§ 2.7). `components/Bareme.astro:6-8`, page `/honoraires/` § 3.3. La source (CG art. 2) a des colonnes « Cumul » et des lignes « Total cumulé à … » : le barème s'applique par tranches. Le tableau du site les supprime ; on lit par exemple « 5 % à 15 % » sur la totalité d'un enjeu de 20 000 €. Correction : écrire sous le tableau que le barème s'applique par tranches cumulées, chaque pourcentage ne portant que sur sa tranche. Attention avant de recopier les totaux : la source affiche 4 050 € de maximum cumulé à 30 000 € alors que 600 + 15 % de 27 000 donne 4 650 € ; ne pas publier ces totaux sans confirmation du cabinet (à noter dans RAPPORT.md). Dans le même passage, `data/site.ts:149` écrit « le résultat obtenu » là où la source dit « du bon résultat obtenu » (un correctif à la hausse ne vise que le bon résultat) : rétablir « bon ».
3. **F0-3 · Sans JavaScript, la fiche envoie réellement les données au serveur** (§ 4). `components/Fiche.astro:6` : `<form novalidate>` sans `method` ni `action`, donc envoi GET. Mesure : JS désactivé, le clic produit `GET /ouvrir-un-dossier/?profil=…&nom=Test&telephone=…&objet=…`, même fiche vide. Nom, téléphone et objet se retrouvent dans l'URL et les journaux de l'hébergeur, alors que la page dit « rien n'est envoyé par ce site » et les mentions « Ce site ne transmet rien ». Le cas vaut aussi si le script ne se charge pas. Avec JS, le comportement est correct (mailto). Correction : bouton `disabled` dans le HTML, activé par le script, avec `<noscript>` qui donne téléphone et e-mail ; ou `method="dialog"`.

### F1 (majeurs)
4. **F1-1 · Débordement horizontal à 320 px sur toutes les pages** (WCAG 1.4.10). `scrollWidth` dépasse de 15 px sur les 5 pages testées ; fautif : le bouton `a.btn.btn--stylo` de l'en-tête (bord droit à 335 px). 768, 1024 et 1920 px : rien. Correction : laisser l'en-tête passer à la ligne ou réduire le bouton sous 360 px.
5. **F1-2 · Corps sous 17 px** (déontologie § 8). Body à 17,95 px, mais 14,4 px pour l'adresse sous l'appel du hero, le surtitre « Jean Boudry, avocat à Namur », les descriptions de matières (`.ligne__detail`), les libellés du formulaire, les notes de marge, la navigation et le pied ; 16 px italique pour les 24 situations de l'accueil (`.classeur__liste li`) ; 12,48 px pour les onglets § et les titres de familles. Correction : 17 px minimum pour tout texte lu (adresse, descriptions, situations, libellés) ; 14 px au plus bas seulement pour les repères décoratifs.

### F2 (mineurs)
6. **F2-1 · Soulignements au stylo coupés sur les grands titres.** À 1440 px, le trait sous « barreau de Namur » s'arrête avant « amur » (environ 197 px sur 313) ; même défaut sous « complémentaire », « par quelle voie ». Complet à 390 px. Cause probable : `styles/base.css:37` `vector-effect: non-scaling-stroke` avec `stroke-dasharray: 1 1` (`base.css:137`) et `preserveAspectRatio="none"`. Correction : `stroke-dasharray: none` une fois le trait dessiné, ou retirer `vector-effect`.
7. **F2-2 · Numérotation § désordonnée.** L'accueil s'ouvre sur « § 3 Honoraires » (en-tête et sommaire actifs sur § 3), puis § 1, § 2, et de nouveau § 3 « Honoraires, suite » ; à 390 px l'indicateur affiche § 1 après retour en haut ; `/ouvrir-un-dossier/` montre § 6 puis § 5. Correction : numéroter dans l'ordre de lecture (hero sans numéro) et recaler l'indicateur.
8. **F2-3 · Onglets « § 1 … § 7 » de 17 × 22 px** répétés sous chaque section (49 liens sur l'accueil ; audit : « répété 7 fois »), sous les 24 px de WCAG 2.5.8 et les 44 px de la règle métier. Correction : les retirer (le sommaire suffit) ou passer à 44 px.
9. **F2-4 · E-mail préparé avec des libellés sans accents** : « matiere : … », « telephone : … », « samedi : oui » (`Fiche.astro`, clés = attributs `name`). Correction : table de libellés « Matière », « Téléphone », « Protection juridique », « Plutôt un samedi ».
10. **F2-5 · Transition de page d'environ 2,2 s** entre le clic et la page visible (mesuré « Matières » ; `engine/transition.ts:15-17`, `motion/feuille.ts:28-33`), pour un public souvent pressé ou inquiet. Correction : viser 0,8 à 1 s au total.
11. **F2-6 · Répétitions** : « Sur rendez-vous, y compris le samedi » jusqu'à 3 fois par page (hero, note de marge, pied) ; les notes de marge redisent le corps (« Vous pouvez aussi appeler le … »). Correction : garder le hero et le pied, supprimer les notes redondantes.

### F3 (finitions)
12. **F3-1 · Espaces sécables avant « : » et « ; »** (18 passages distincts) ; sur `/mentions/` à 390 px une ligne commence par « ; Ordre des barreaux ». Correction : U+00A0 (ou U+202F).
13. **F3-2 · Juridictions** : « Tribunaux de l'entreprise » sans les divisions publiées (Namur, Dinant, Huy, Marche-en-Famenne, Liège), page `/avocat/`.
14. **F3-3 · axe (modéré)** : `landmark-no-duplicate-contentinfo` (pied du site + `kyw-footer`), `region` sur `.coordonnees` en mobile ; titres d'accordéon en Boska fin et petit, peu lisibles.

## Grep déontologie (§ 9)
12 occurrences : « expertises » (2), « garantie » (locative, décennale), « succès » (honoraire complémentaire publié). Toutes justifiées. Aucun avis, chiffre d'activité, « spécialiste », comparaison ni aide juridique. Formulaire avec mise en garde, sans partie adverse ni pièce jointe.

## Ce qui est bien (à ne pas casser)
1. Neuf forfaits, frais, taux, provisions et assurance conformes à la source, avec méthode et frais à côté de chaque prix ; aucun contenu inventé relevé.
2. Premier écran mobile : « Appeler le +32 81 46 01 45 », adresse, appel clair ; aucun débordement à 390 px, contenu entier sans JS et en mouvement réduit.
3. Ton sobre, sans cliché du métier, et identité visuelle « dossier annoté » propre ; mentions complètes (BCE des deux entités, TVA, barreau, assurance, déontologie, RGPD).
