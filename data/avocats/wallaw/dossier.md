# Wallaw — dossier factuel (24/12/2026)

Cabinet d'avocats (hors_metier : non). Données structurées : `donnees.json` ; photos : `photos/index.json`.

## Site actuel
https://www.wallaw.be (captures dans `site-actuel/`, texte intégral dans `site-actuel/textes/`). Pages : accueil, équipe,
frais et honoraires, charte, plan, contact, liens. En-tête avec marteau de juge, fond sombre, logo brun, menu à sept
entrées. Formulaire PHP avec hCaptcha, sans mise en garde. Disclaimer en anglais ; pas de mentions légales complètes
ni de page vie privée. Aucun PDF. Accroche en image : « Conseiller, négocier, défendre, plaider ».

## Photos
Toutes petites (448 px de large au plus) : composition à prévoir en conséquence. Utilisables : logo, les deux associés,
quatre portraits (voir `usage_conseille`). Écartées : marteau, ampoule, livres, stylos, enveloppes (ancienne adresse),
captures de plan. Albums « Martine » et ancien bâtiment : « à éviter ».

## Cabinet
- Nom public « Wallaw », « contraction de Wallonie et de Law » (accueil). « WALLAW est une marque déposée » (pied).
- CEKAVOCAT SRL, BCE 0894.702.561, administrateurs Céline Leblanc et Karl Steinier (pied du site, BCE).
- Rue Thémis 10/32, 5000 Namur, « à partir du 05 février 2024 » (contact.php, BCE). Accès et PMR : plan.html.
- 081/21.32.21 (K. Steinier), 081/570.999 (C. Leblanc) ; k.steinier@wallaw.be, c.leblanc@wallaw.be.
- Horaires non publiés. « Consultations sur rendez-vous. »

## Base KYN
L'entrée de `data/avocats.json` est « Alix Embrechts, avocate » (PP 0790.548.812). Le site est celui du cabinet Wallaw
(Steinier et Leblanc) ; Alix Embrechts n'y figure que sur la page équipe, comme « avocat stagiaire ». La maquette est
donc celle de **Wallaw**, pas d'un site personnel d'Alix Embrechts. L'annuaire AVOCATS.BE la donne avec son propre
cabinet (bte 22) : même chose pour Charline Bothy. **À vérifier avant tout envoi** : leur lien actuel avec Wallaw.

## Avocats
Karl Steinier (associé, inscrit juin 1997), Céline Leblanc (associée, septembre 1998), Charline Bothy et Alix
Embrechts (octobre 2022). Détail complet dans `donnees.json` (source : equipe.html et annuaire).
- Barreau : le site dit « Namur », l'annuaire « Namur-Dinant » (retenu pour le présent).
- « Stagiaire » (site) non repris : page non datée, stage en principe terminé, l'annuaire leur donne un cabinet propre.
- « Agréé(e) en droit collaboratif » : Steinier et Leblanc seulement (site). Aucun titre de spécialiste.
- BCE de Charline Bothy (0790.548.515) trouvé par recherche par nom à la BCE (10/32 ; annuaire : 10/22).

## Matières
Aucune page matières : la liste vient des « matières préférentielles » de chaque fiche du site. L'annuaire ajoute pour
A. Embrechts règlement collectif de dettes, jeunesse, malades mentaux (noté, non rattaché dans `matieres[]`).
Aucun texte descriptif par matière ni FAQ.

## Honoraires
Publiés (honoraires.html), sans montant : taux horaire, forfait, pourcentage sur l'enjeu ; débattus avant toute
intervention ; provisions ou états intermédiaires ; TVA 21 % depuis le 01/01/2014. Réserves (voir
`donnees.json.honoraires.note`) : ne pas présenter le pourcentage lié au résultat comme mode autonome ; ne pas reprendre
« article 459 du Code judiciaire ».

## Rendez-vous
Téléphone, e-mail, formulaire. Pas d'agenda en ligne. Coût, durée et documents non publiés.

## Aide juridique
Le site n'en parle pas. L'annuaire indique « Accepte l'aide juridique » pour Steinier, Bothy et Embrechts (pas pour
Leblanc).

## Mentions
CEKAVOCAT S.R.L. ; BCE des trois structures ci-dessus ; TVA, assureur RC et RGPD non publiés.

## Publications
Aucune. « Orateur de rentrée judiciaire (décembre 2005) » (fiche Steinier).

## Réseaux
Facebook : https://www.facebook.com/www.wallaw.be (lien du site).

## Ce qui manque
Horaires, montants, premier rendez-vous, documents, textes par matière, photo des locaux actuels, photos en haute
définition, vie privée, TVA, assureur, statut actuel des deux collaboratrices.

## Matière à site
1. Notre connaissance du droit, à votre service, s'inscrit au cœur de la capitale wallonne.
2. WALLAW est la contraction de Wallonie et de Law.
3. La taille humaine de notre étude permet une relation personnalisée, nécessaire à la confiance entre l'avocat et son client.
4. La structure du cabinet permet une gestion des coûts qui limite les difficultés d'accès à un service juridique de qualité.
5. Nous attachons une importance capitale à une approche pluridisciplinaire et approfondie de votre dossier.
6. Nous écoutons, définissons et hiérarchisons vos objectifs afin de fixer ensemble la stratégie adéquate.
7. La prévention et la maîtrise des risques guident l'analyse.
8. Nous vous assistons jusqu'au terme de votre dossier et vous représentons devant toutes les juridictions.
9. Chaque méthode de calcul des honoraires est débattue avec vous avant toute intervention.
10. Consultations sur rendez-vous, rue Thémis 10/32 à Namur ; le cabinet est accessible aux personnes à mobilité réduite.

**Sections à ne pas faire** : montants ou tarifs, horaires, FAQ, pages matières détaillées, actualités ou publications,
galerie de locaux, avis, références clients.
