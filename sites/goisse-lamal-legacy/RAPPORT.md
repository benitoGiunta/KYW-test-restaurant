# Goisse-Lamal & Associés · variante legacy · 24/12/2026

## Approche conservée face au site d'origine
| Élément | Origine | Legacy |
|---|---|---|
| Structure | multi-pages | mêmes routes conservées (21 pages, 404 comprise) |
| Hero | carrousel de citations latines, photos de banque | titre « Droit rural et bail à ferme » et plan des matières en parcelles |
| Identité | bleu et gris du logo | conservés ; Radio Canada auto-hébergée |
| Matières, avocats, honoraires | pages de texte | listes filetées, portraits du cabinet, méthode complète dans un bloc |
| Animations | carrousel | une seule entrée (plan à l'accueil), coupée en mouvement réduit |

Axes d'amélioration : voir AUDIT.md et la checklist de DESIGN.md.

## QA (phase 3)
- Build : passe (`pnpm build:site sites/goisse-lamal-legacy`).
- Captures 390 et 1440 des 21 pages : aucun débordement, image cassée, erreur console ni police en échec. Aucun débordement à 320 et 1024.
- Premier écran : téléphone et adresse visibles à 320, 360, 390, 900, 1000, 1100, 1280 et 1366 px. Aucun texte sous 17 px (hors pied KYW).
- Contrôle métier : aucune ALERTE ; liens avocats.be en 200, 0 police tierce, 404 du site présente.
- Grep déontologique (§ 9) : « expert(s)/expertises » (honoraires, mots du cabinet, sens juridique), « 10 ans » (conservation des dossiers), les « % » sont des valeurs de `srcset`/`object-position`. Rien à retirer.
- Couples avocat et matière : conformes à donnees.json (7 matières).
- sloplint `--render` : 0 FAIL, 0 REFLEX, waivers 23, 44c, 78 et 49b (nom complet de la matière sur deux lignes à 320 px). `--kept` non relancé en phase 3.
- Corrigé : balises canonical, og:image (public/og.jpg) et twitter:card ajoutées ; titre de page trop long raccourci ; matière à un seul avocat composée avec son parcours ; lien long dans la fiche.
- Non traité : WARN d'audit sitemap/robots (maquette en noindex).
- Revue finale en auto-notation (pas d'outil Agent). Formulaire et menu : vérifiés en phase 2, non rejoués.
- `pnpm index` non lancé (fichier partagé) : à faire par la publication.

## Placeholders et faits manquants
Aucun placeholder sur le site (seule la mention du pied KYW est illustrative). Non repris : citations latines, « spécialisé », « 40 ans d'expérience », conditions de paiement, CGV vides, page cookies, photos de banque, « Permis de lotir ».

À vérifier avec le cabinet : bureau de Bruxelles (absent de la BCE) ; « service rendu » comme composante d'honoraires ; dénomination « SRL G.L. & associés » ; enseignement à Gembloux toujours actuel ; adresse LinkedIn (ancien nom « Mailleux » dans l'URL).

## Demande de matériel
La photo la plus utile : le cabinet rue Pépin ou l'équipe réunie, en paysage, 2400 px de large au moins.

## Leçons
Voir data/usage/avocats-2/lecons-proposees/goisse-lamal.md.
