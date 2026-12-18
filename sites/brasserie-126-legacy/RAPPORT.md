# Brasserie 126 · variante legacy · 18/12/2026

Phase 3 (QA). Thème Midnight, forme « Conversational FAQ » one-page conservée, accent rose d'origine.

## QA (agent captures + corrections)
| Constat | Action | Preuve |
|---|---|---|
| Script de nav lève une SyntaxError sur /privacy/ et /404 (ancres préfixées par la base) | corrigé : `a.hash` + comparaison de `pathname` | sloplint render : 0 FAIL sur /privacy/ ; capture d-01 de /privacy/ |
| Cible tactile « Page Facebook » 22 px | `.link` : `padding-block: var(--space-sm)` | sloplint 24a propre |
| og:title, og:description, og:type absents | ajoutés dans Base.astro | build |
| REFLEX 77 sur /privacy/ (page de texte légal) | waive en tête de page.css | sloplint : 0 REFLEX |
| axe color-contrast 4,36:1 (note du pied) | hors périmètre : relevé sur la page introuvable factice du serveur de capture, pas sur nos pages (accueil : 0 violation) | QA-build.md |
| Phrase d'horaires répétée 5 fois | écartée : c'est le planning, liste de données | |
| Pas de canonical, robots.txt | écarté : maquette noindex | |
| skipLinkFirst = false | écarté : « Aller au contenu » est bien le premier arrêt clavier | QA-build.md |

Sloplint final : 0 FAIL, 0 REFLEX, 5 WARN (49 libellés longs, kept non comparable), 3 WAIVED (81, 77, 1 autre), render tourné. Build passé, noindex et kyw-footer présents sur index, privacy, 404 ; `pnpm index` fait.
Finish review : non refaite en sous-agent (pas d'outil Agent) ; relecture personnelle de /privacy/ à 1440.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photo terrasse | slot `data-slot=terrasse` | vide (waive 81) | photo réelle de la terrasse |
| Photo hero | Hero | photo client 851 px | version haute définition |
| Phrase « C'est le moment » | NonStop | mardi au samedi 14 h 30 à 18 h 00 (hypothèse) | horaires confirmés |
Alerte du dossier : faillite de la SRL GODELFRAY (06/03/2026), activité à confirmer avant diffusion.

## Demande de matériel
Photo qui manque le plus : la terrasse de nuit, 1600x1200 minimum ; puis la carte actuelle.
