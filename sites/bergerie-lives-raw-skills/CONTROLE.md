# Contrôle D5 · bergerie-lives · raw-skills (30/12/2026)

Mesures : script Playwright hors dépôt (6 pages, 390 / 768 / 1280 / 1440, mouvement réduit), axe-core (390 et 1440), `verifier-livraison.mjs`, captures de l'agent captures et captures pleine page. Après corrections.

| Règle | État | Preuve |
|---|---|---|
| R1 objet système | tenu | travée à meneaux, pignon et faîtage visibles sur les 6 pages (planches 1440 / 390) |
| R2 charpentes | tenu | motifs rendus conformes à PLAN-SECTIONS.md, ouverture propre à chaque page |
| R3 premier écran | tenu | captures 1440 ; Séjourner réaligné en haut (photo 448 px) |
| R4 h1 dominant | tenu | 120 px à 1440 (Esprit 96 px) |
| R5 photos | tenu (mesure du srcset) | largeurs natives ajoutées ; aucun srcset sous 1,5 × la largeur affichée ; photo de la cour bornée à 36rem (source 886 px) |
| R6 héros | tenu | façade du domaine sur l'accueil |
| R7 sans photo | sans objet | photos disponibles |
| R8 typographie, contraste | tenu | aucun texte HTML sous 15 px ; libellés du plan agrandis en mobile ; axe 0 sur 6 pages × 2 largeurs ; voile ajouté sous le h1 d'accueil |
| R9 palette | tenu | anthracite, crème, pierre ; accent tuile |
| R10 mouvement | tenu (mesures de phase 2, captures de transition relues) | voir ETAT.md, phase 2 |
| R11, R12 carte | sans objet | aucune carte (maison d'hôtes) |
| R13 offres sur l'accueil | tenu | chambres, mariages, séminaires ; aucun prix connu |
| R14 rien d'inventé | tenu | « sur demande » retiré (horaires inconnus) |
| R15 un fait une fois | tenu avec réserve | adresse retirée de la légende du plan ; la ligne d'accueil figure dans le corps et le pied de la page Infos |
| R16 une action | tenu | numéro en très grand sur Infos seulement |
| R17 mobile | tenu | 390×844 : marque, image ou plan et action visibles ; « Lives-sur-Meuse » insécable |
| R18 h1 intérieur | tenu | Séjourner : bas du h1 à 481 px (était 752) ; autres pages sous 420 px |
| R19 livraison | tenu | `verifier-livraison.mjs` code 0 ; polices 42,5 Ko |
| R20 relecture | tenu | voir ci-dessous |
| R21 glyphes | tenu | 0 glyphe dans HTML/CSS/JS ; composant `Fleche.astro` (SVG) |
| R22 largeurs | tenu en partie | 390, 768, 1280, 1440 : scrollWidth = largeur ; seul le carrousel de Recevoir dépasse, dans son conteneur ; enchaînement 390 → 800 → 390 non joué (aucun calcul de largeur en JS) |

## Relecture R20
Six pages à 1440 et 390 : en-tête, héros, carreaux, travées, listes, coupures de presse, plan, bandes d'appel, pieds. Corrigé : h1 d'accueil illisible sur la photo, flèches Unicode, libellés du plan qui chevauchaient la Meuse et le trait, véranda de Recevoir trop basse en mobile, ouverture de Séjourner. Aucune image sous 200 px de large hors icônes et pignon de la 404.
