# Helius Avocats · variante legacy · 2026-12-24

## 1. Approche conservée
| | Site d’origine | Legacy |
|---|---|---|
| Type | multipage WordPress/Elementor | multipage Astro, 8 pages et 404 |
| Hero | rendu 3D sombre | titre, phrase, deux actions, salle de réunion |
| Nav | menu caché | liens visibles, menu popover sous 60rem |
| Matières | pages de texte | index avec avocats concernés, page par sections |
| Avocats | fiches | portraits et fiches |
| Animations | Elementor | une signature CSS (la porte s’entrouvre), coupée en mouvement réduit |

## 2. Axes
Voir `AUDIT.md` et `DESIGN.md` (preuve par point). Non traité : aucune photo pour les pages de texte.

## 3. Sloplint
Avant : 14 FAIL, 19 REFLEX. Après : 0 FAIL, 0 REFLEX, 5 WARN, 15 WAIVED (44c, 77, 78), 6 NOTE, rendu fait sur 8 routes.
WARN écartés : 59 (10 sections sur Nos compétences, une par matière) ; kept (le site d’origine n’est pas rejoué dans ce run) ; F3 et raison de reformulation corrigés dans `page.css`.
Build : passe (9 pages).

## 4. QA et revue
- Revue finale en auto-évaluation (pas d’outil Agent). L’ancien site gardait une image d’architecture plein écran (banque d’images, écartée).
- Captures : 9 pages à 390 et 1440 ; aucun débordement, aucune erreur console ni requête en échec ; axe 0 violation sur les pages auditées (accueil, cabinet, 404).
- Corrigé en phase 3 : liens des noms d’avocats à 20 px (44 px) ; boutons collés au texte sous « Comment nous intervenons » ; espace orpheline avant un point en Vie privée ; `og.jpg` et métadonnées Open Graph ajoutés ; titres équilibrés.
- Contrôle métier : 7 ALERTE « titre en question », toutes des questions neutres de FAQ ou de vie privée reprises du cabinet, non adressées à une personne en difficulté : permises. Liens avocats.be en 200, polices tierces 0, protection des données et pied KYW présents.

## 5. Faits manquants, placeholders
Aucun placeholder ni contenu illustratif (seule la mention du pied KYW). Non publiés, donc sans section : horaires, taux horaire, accès PMR.

## Déontologie (§ 9)
La seule occurrence signalée par le contrôle est « frais de justice, d’huissier ou d’expert » (débours) : permise.

## À vérifier avec le cabinet (jamais affiché)
- Politique de vie privée reprise : elle parle de statistiques alors que le nouveau site ne mesure rien ; demande une copie de carte d’identité ; désigne Gilles Vandermeeren responsable avec le BCE de la SRL.
- Photo de la page Contact : pile de dossiers visible, aucun texte lisible (`photos/index.json`) ; accord à confirmer.
- Barreau « Namur-Dinant » (annuaire), BAJ de Namur.

## 6. Demande de matériel
Une photo de la façade ou de l’entrée rue Henri Lemaître 86 (paysage, 1600 px) ; une vue d’ensemble de la salle de réunion en paysage.

## 7. Leçons
Aucune nouvelle leçon structurelle.
