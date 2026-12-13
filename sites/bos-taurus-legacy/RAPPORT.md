# Bos Taurus · variante legacy · 2026-12-13

## 1. Approche
Variante legacy (one-page + 404) : thème Young Serif / Instrument Sans, nav pilule, carte unique, horaires dynamiques. Détails dans DESIGN.md.

## 2. QA (phase 3)
Source : QA-build.md (captures et audit par l'agent « captures »). Build : 0 erreur, 2 pages.
| Constat | Action | Preuve |
|---|---|---|
| 404 console sur l'accueil (favicon) | favicon SVG inline ajouté | 0 réponse >= 400 au chargement |
| og:image et twitter:card manquants | ajoutés (pieces-boeuf-1400) | présents dans dist |
| Logo de nav sans retour au survol | `:hover` souligné rose | CSS dans dist |
| Lien d'évitement non premier (détecteur) | déjà premier arrêt de tabulation | Tab => « Aller au contenu » |
| Axe 404 : contraste `.kyw-footer__note` 4,36:1 | non reproduit : #55646a sur fond clair, état de transition à la capture ; composant partagé, non modifié | mesure couleur calculée |
| WARN répétition « 18 h 00 à 22 h 00 » x5 | maintenu : horaires par jour, donnée | |
| WARN robots.txt, sitemap | maintenus : maquette noindex | |
| Cible 404 « la page d'accueil » 20 px | absente de la page actuelle (liens >= 44 px, sauf crédit KYW 24 px, composant partagé) | |
Contrôles : noindex, kyw-footer, 0 tiret cadratin dans index et 404. Débordement horizontal : aucun.

## 3. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photos | public/photos | issues de l'original | photos du restaurateur, crédits à confirmer |
| `cote-frites` | inutilisée | | à placer si besoin |
| Avis, tarifs de la carte | src/data/site.ts | repris du site d'origine | à vérifier avec le restaurant |
Limites : sloplint complet, jury et finish review non relancés dans cette passe (budget ; hero review en auto-notation).

## 4. Matériel
Photo manquante la plus utile : plat signature (côte à l'os dressée) en 1400 px paysage pour le hero.
