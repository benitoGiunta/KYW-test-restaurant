# Cabinet d’avocats Bouvier · variante legacy · 24/12/2026

## 1. Approche conservée vs site d’origine
| | Origine | Legacy |
|---|---|---|
| Type | site à routes | site à routes (14 pages et 404) |
| Hero | image de banque | façade du cabinet, titre en colonne |
| Nav | menu clair | bandeau nuit non collant, menu popover sous 75rem |
| Matières | textes génériques | index et lignes, listes « Cela peut inclure », avocats par matière |
| Avocats | fiches | galerie, registre, 6 fiches |
| Animations | effets multiples, compteurs | un filet ocre tracé une fois |

Dérogations : images de banque et compteurs retirés (83, 46a).

## 2. Axes traités
Voir AUDIT.md : hero de banque, neuf polices, superlatifs, compteurs remplacés ; maison, portraits, dates, logo et ocre conservés. Non traité : tarif chiffré, accès (rien de publié).

## 3. Résultat sloplint (15 pages servies, `--genre editorial --render --kept`)
- Before : Floor 189 FAIL, Reflex 190. After : 0 FAIL, 0 REFLEX, 4 WARN, 54 occurrences waived, 3 waivers 49b rejetés sur des pages sans les mots visés (sans effet).
- Waivers : 49b (libellés longs à 320 px), 44c, 77, 78, 79 (têtes et listes des pages intérieures). Cinq gates waivées, au-delà des trois visés par la leçon : à revoir par le relecteur.
- Kept : « nothing recorded » ; les enregistrements `--before` (site d’origine) n’ont pas été rendus à nouveau, la comparaison n’a donc pas été faite par le script.
- Dropped : texte complet de la politique de confidentialité (résumé et lien) ; textes génériques des matières ; citations de Thibault, Geoffroy, Henri et Claire ; distinctions universitaires ; « depuis plus de 25 ans » des curateurs ; LinkedIn personnel ; images de banque et `14-bureau-dossiers`.
- Reworded : questions de la FAQ en intitulés nominaux ; « au mieux nous pourrons vous défendre » en « élaborer la défense avec vous ».
- Build : passe.

## 4. QA (phase 3)
- Script Playwright sur 15 pages à 320, 360, 390, 900, 1024, 1440 et 1920 (mouvement réduit), axe à 390 et 1440 : aucun débordement, aucun texte sous 17 px, aucune image cassée, aucune erreur ni requête en échec, téléphone au premier écran, aucune violation axe. La violation de contraste signalée sur la 404 par l’agent captures ne se reproduit pas sur `404.html` du site.
- Audit des captures : 0 FAIL, 37 WARN (non retraités).
- Corrigé : lien « Réalisé par » du pied KYW à 24 px (porté à 44 px) ; virgule rejetée à la ligne dans les listes d’avocats ; espaces insécables avant « : » et « ; » ; « Droit du travail » listé pour Henri Lesne sur la page Domaines mais absent de sa fiche.
- Couples avocat ↔ matière (fiches et page Domaines contre `donnees.json`) : identiques, sauf « Droit du travail » de Henri Lesne, qui vient de sa fiche annuaire (`matieres_preferentielles_annuaire`).
- Reviews : hero `self` (ship) ; finish review `self`, sans outil Agent (aucune note indépendante). Maj+Tab non rejoué : en-tête non collant.

## 5. Faits manquants, contrôle déontologique
- Placeholders : aucun. Non publiés, donc absents : tarif chiffré, assureur, numéro de TVA confirmé, accès, barreau de Lise Roiseux.
- Contrôle métier : 0 ALERTE ; lien du code de déontologie 200 ; aucune police tierce. Ligne §9 « spécialisation » : intitulés de diplômes des fiches, conservés.
- Grep §9 : « expert » ne vient que de la route `domaines-expertise` conservée ; « 10% » et « 40% » viennent du CSS ; « spécialis » est le diplôme de Geoffroy Bouvier. Aucune promesse, comparaison, avis ni chiffre d’activité.
- À vérifier par le cabinet : statut de Henri Lesne ; barreau et fiche de Lise Roiseux ; numéros de TVA (IBAN affichés) ; article 459 cité (non repris) ; délégué à la protection des données ; photo 14 (dossiers lisibles) sur le site actuel.

## 6. Demande de matériel
Photo d’accueil ou de la salle de réunion en 2400 px ou plus (la plus utile) ; portraits en 1200 px ; accès et stationnement.

## 7. Leçon structurelle
Voir `data/usage/avocats-3/lecons-proposees/bouvier-avocats.md`.
