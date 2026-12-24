# Avocats Evrard · variante legacy · 24/12/2026

## 1. Approche conservée et site d'origine
| Élément | Origine | Legacy |
|---|---|---|
| Structure | multi-pages (trois domaines du cabinet) | multi-pages : /, infractions, victimes, autres-matieres, contact, mentions, 404 |
| Hero | marteau de juge | titre + deux panneaux de direction (les deux portes) |
| Couleurs | bleu du logo | conservé, en aplats |
| Retiré | avis clients, « plus de 20 ans », « Ne payez pas votre avocat », bandeau cookies | gate 46a et déontologie § 2 |
| Animation | néant à conserver | un seul reveal (trait des étapes), états de survol et de focus |

## 2. Axes traités
Voir AUDIT.md et DESIGN.md (phases 1 et 2). Phase 3 : titres des pages intérieures sur deux lignes (étaient sur trois) ; second repère contentinfo supprimé ; niveau de titre manquant sur contact ; espacement de la 404 et des têtes de page ; phrase « Le cabinet mentionne… » reformulée.

## 3. Sloplint
- Avant (site d'origine) : 26 FAIL, 17 REFLEX. Après : 0 FAIL, 0 REFLEX, rendu exécuté sur six routes.
- Waivers : 3 (poteau) ; 44c (têtes courtes des pages intérieures) ; 77 (Droit de la famille, Déontologie : aucun fait à ajouter).
- WARN écartés : 23 (pastilles des étapes, très petite surface), F4 (.btn--inverse est le même primaire sur fond bleu), kept (le relevé « avant » porte sur le site d'origine, non rejoué : `kept: nothing recorded`).
- NOTE 58 : densité de texte et paragraphes de tête de 17 à 18 mots, mots du cabinet conservés.
- Build : 7 pages, passe.

## 4. Reviews
- Revue finale auto-notée (pas d'outil Agent dans cette session) sur les captures 1440x900 et 375 : ship. Pas de jury.
- Écart restant : titre d'accueil sur quatre lignes à 1440.
- Mesures de l'agent captures (avant corrections) : LCP mobile 680 à 708 ms, CLS ≤ 0,005, 60 fps, aucun débordement. Alerte axe contraste sur la 404 brute du serveur : non reproduite sur 404.html. WARN d'audit « polices ttf/otf » écarté : Chromium reçoit du woff2 de Google Fonts.

## 5. Faits manquants et contrôle déontologique
Placeholders : aucun. Seule mention illustrative : celle du pied KYW.
Sections absentes faute de fait : équipe, portrait, aide juridique, montants d'honoraires, assureur RC.
Grep § 9 sur dist/ :
- « spécialiste » (accueil) : titre publié par le cabinet, cité dans donnees.json et dossier.md (§ 3) ; non recoupé à l'annuaire.
- « expert » (accueil, victimes) : « expertise médicale », terme légitime.
- « 20% », « 2011% » et analogues : encodage d'URL, aucun chiffre affiché.
noindex et pied KYW présents sur les sept pages.

## À confirmer avec le cabinet (non affiché)
Titre de spécialiste (annuaire), barreau d'inscription, deux numéros d'entreprise (0816.320.425 et 1026.794.983), lien avocats.be/fr/deontologie.

## 6. Demande de matériel
1. Portrait de Me Evrard (vertical, 1200x1500) : la photo qui améliorerait le plus la page d'accueil.
2. Façade ou entrée des cabinets d'Assesse et de Namur (1600x1000).

## 7. Leçons
Voir data/usage/avocats-1/lecons-proposees/evrard-avocat.md.
