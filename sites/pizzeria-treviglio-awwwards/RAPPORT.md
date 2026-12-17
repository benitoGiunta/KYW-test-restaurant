# RAPPORT : Pizzeria Treviglio, awwwards (phase 1)

## Données douteuses ou non corrigées
- Adresse : donnees.json dit « 5020 Namur », dossier.md « Flawinne (Namur) » ; le site affiche Flawinne (commune de Namur). Non tranché.
- Photos du client : 300 px seulement, affichées en ronds de 340 px au plus ; aucune photo libre ajoutée (rien d'inventé).
- Avis : six extraits du site actuel, auteurs et plateforme non indiqués ; trois repris, présentés comme tels. Notes Restaurant Guru, Facebook, top10pizza : non reprises (à confirmer).

## Éléments fictifs (`placeholder: true`)
Aucun. Histoire, chef, équipe, desserts, boissons, parking, terrasse, privatisation : absents de la source, donc tus. La page « Le four » ne reprend que des faits du site client.

## Manque pour la suite
Formulaire de réservation : `mailto:` seulement ; pas de module en ligne dans la source.

# Phase 3 : QA (17/12/2026)
Self-score, non indépendant : pas d'outil Agent en session ; aucune carte jury produite. Preuves : captures ciblées (`.shots/home`, `carte`, `reservation`) et `audit.txt`.

## Corrigé
- Contraste axe (serious) : `--c-muted` du fond rosso passé de #f6d9d3 à #fdeeea (4,43:1 vers plus de 4,5:1). Axe serious = 0 sur accueil, carte, réservation.
- Cibles de 17 px (liens du pied et de la réservation) : `padding-block: .4rem` ; `smallTargets` vide.
- Débordement horizontal desktop de l'accueil (anneau SVG) : `.hero { overflow-x: clip }` ; `overflowX` false.
- Survol absent sur le logo et le nom du pied : couleur d'accent, marque qui pivote (coupé en mouvement réduit).

## Mesures finales
0 erreur console, 0 requête échouée, `reduced` 0 caché / 0 mouvement, LCP mobile ~1 s (h1), CLS 0, scrollFps 60, JS 61 Ko gz, page la plus lourde 214 Ko, audit 0 FAIL (1 WARN « no sitemap » de la racine de QA, sitemap présent dans le build).

## Écarts justifiés
- `noHoverChange` : lien « Carte » de la page courante (déjà souligné en plein) ; accepté.
- `idleMotion` false sur carte et réservation : pages de lecture, immobiles par choix.
- 404 : contraste de `.kyw-footer__note` (4,36:1) vient du paquet `kyw-footer`, non modifiable ici.
- `skipLinkFirst` false : faux positif connu.
- Pas de passe jury ni de critique indépendant (outil absent) ; OG non régénéré (hero inchangé).

## Placeholders
Aucun (`placeholder: true` absent de `site.ts`). Avis du site actuel repris sans auteur ; formulaire = `mailto:`/`tel:` seulement.
