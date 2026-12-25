# Avocats Huet-Duvivier · variante legacy · 2026-12-25

## 1. Approche conservée vs site d'origine
| Élément | Origine | Legacy |
|---|---|---|
| Type | page à ancres + rgpd.html | page à ancres + `/rgpd/`, plus `/mentions-legales/` et 404 |
| Hero | photo du palais de justice voilée, carte consultations | même composition en texte, sans la photo de décor |
| Nav | collante, six liens, « Appeler le cabinet » | collante, cinq ancres, numéro, menu popover sous 68rem |
| Matières | cartes | index à filets |
| Histoire | chiffres en tuiles | lignée des serments 1967, 1998, 2024 |
| Équipe | portraits et texte | deux fiches en miroir |
| Animations | aucune notable | trait de la lignée (une fois), menu, pression de bouton |

Retirés : avis et étoiles Google, citation, chiffres « 2 / 1998 », comptes bancaires, photo du palais de justice, crédit cofen.be, paragraphe COVID-19 de la politique de confidentialité.

## 2. Axes traités (AUDIT.md)
Contenu non conforme retiré ; mentions légales et lien du code de déontologie ajoutés ; matières, histoire et équipe recomposées.

## 3. sloplint
- Avant : 99 FAIL, 7 REFLEX. Après (accueil, rgpd, mentions) : 0 FAIL, 0 REFLEX ouvert, 7 WAIVED (44c, 77, 78 sur les pages juridiques), 2 REJECTED (waiver 78 côté CSS), 2 WARN, 4 NOTE 58 (densité de texte du cabinet).
- Kept : non comparé (le relevé d'origine porte sur la copie locale, pas sur les URL rendues : 2 WARN). Retraits listés au § 1.
- Render : captures dans `.hallmark/shots/`. Build : OK.

## 4. Reviews et QA
- Hero review `self` : `fix`, 1 résolu, 1 non résolu (aucune image au premier écran).
- Finish review `self` : `ship`. Pas de note de jury.
- QA : accueil, mentions, rgpd et 404 à 1440, 390, 320 et 1024x700 : aucun débordement, aucun texte sous 17 px, aucune police ni image en échec, aucune erreur console, téléphone et adresse au premier écran. axe 0 violation sur accueil, rgpd et 404 (captures).
- Aucun défaut cassé trouvé en phase 3 : pas de changement de code.

## 5. Placeholders, faits manquants, déontologie
Placeholders : aucun (seule la mention du pied KYW est illustrative).

Manquent et ne sont donc pas affichés : accès, parking et PMR, assureur RC professionnelle, tarifs et premier rendez-vous, documents à apporter.

Alertes du contrôle métier et grep du § 9, jugées sans correction :
- deux titres en question : intertitres de la politique de confidentialité du cabinet, aucune personne en difficulté visée ;
- « garantir », « garantissons » : politique de confidentialité, pas une promesse de résultat ;
- « préférentielles » : terme de l'annuaire pour Me Duvivier seulement ;
- « expert », « expertises », « à partir de » : expertise judiciaire ou médicale et collecte de données, ni titre ni prix ;
- pourcentages : valeurs CSS des polices de repli.

À vérifier avec le cabinet : photo de Me Duvivier avec des dossiers en main (aucun texte ni nom lisible au recadrage) ; libellé « Barreau de Namur-Dinant » (le site d'origine dit « Namur ») ; responsabilité médicale non rattachée à Me Huet.

## 6. Demande de matériel
Une photo des bureaux ou de la façade (paysage, 1600 px ou plus) : c'est ce qui améliorerait le plus le premier écran. Un portrait de Me Huet en bonne définition, sans tiers (source actuelle : 395 px).

## 7. Leçons structurelles
Voir `data/usage/avocats-3/lecons-proposees/huet-duvivier.md`.
