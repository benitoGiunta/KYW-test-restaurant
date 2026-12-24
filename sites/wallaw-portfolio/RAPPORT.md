# Rapport : wallaw / portfolio (avocat v2, gabarit avocats-d04)

## QA (24/12/2026)
- Build OK : 8 pages (dont 404), `dist/wallaw/portfolio/`.
- Captures : accueil, matières et 404 par l'agent captures (QA-build.md) ; avocats, cabinet, contact, honoraires et mentions à 390 et 1440 en phase 3. Aucun débordement ni erreur console.
- Axe : 0 violation sur accueil, matières, 404 (seules pages mesurées) ; CLS 0 ; LCP bureau < 100 ms, mobile 0,9 à 1,0 s.
- `audit.mjs` : 0 FAIL, 5 WARN (matières répétées d'un avocat à l'autre sur `avocats/`, robots.txt et sitemap non servis à la racine).
- Contrôle métier : 0 ALERTE. Lien `https://avocats.be/deontologie` (200) sur la page Mentions, aide juridique 200, 0 police tierce. Lignes « §9 » légitimes (diplôme « études spécialisées », charte de l'avocat).

## Corrections de la phase 3
- 404 : la phrase « Cette page n'existe pas. » s'intercalait entre « Page » et « introuvable » ; elle passe sous le titre.
- Ponctuation française : espaces insécables avant « : ; » et dans les guillemets (données et textes des pages) ; « : » ne commence plus une ligne.

## Placeholders et contenus illustratifs
- Aucun. Seule la mention du pied KYW.

## Sections absentes faute de matière
- Publications, questions fréquentes, montants d'honoraires (non publiés).

## Points ouverts avant envoi
- Lien actuel de Charline Bothy et Alix Embrechts avec Wallaw à vérifier (présentées « avocate » ; mention « stagiaire » du site jugée périmée).

## Révision 1
Voir REVISION-1.md. a_verifier (hors site) :
- Honoraires : le cabinet publie la méthode du pourcentage sur l’enjeu parmi ses méthodes ; le site la donne seulement en complément d’honoraires de base (C. jud. art. 446ter).
- `donnees.json` compose encore « Droit de la famille et des personnes » et « Droit pénal et procédure pénale » : libellés scindés dans `site.ts`, la donnée reste à corriger par la recherche.
