# RAPPORT : Brasserie 126, variante awwwards (phase 3, QA, 18/12/2026)

## Corrections faites
- Axe `label-content-name-mismatch` (marque de l'en-tête, accueil et carte) : `aria-label` retiré, nom accessible = texte visible + « , accueil » masqué (`Header.astro`). Vérifié : 0 violation sur 4 pages.
- Audit WARN « phrase répétée » sur la réservation : bouton de la page renommé « Téléphoner au … » (le pied garde « Appeler le … »).
- LCP mobile accueil 2492 ms (limite) : délai de révélation de `.hero__faits` ramené de 0,6 à 0,25 s : 2136 ms.
- Rebuild passé, `pnpm index` lancé.

## Mesures finales (captures ciblées accueil, histoire, réservation, 404.html)
Console 0, requêtes échouées 0, débordement horizontal non, texte masqué en mouvement réduit 0, cibles trop petites 0, focus visible partout, lien d'évitement en premier, `noHoverChange` vide, FPS 60. Audit : 0 FAIL, 1 WARN « no sitemap » (sitemap-index.xml existe sous le `base`, l'audit cherche à la racine : faux positif). Poids : JS 61 Ko gz, page ~200 Ko.

## Faux positifs écartés
- 404 du crawl (« la page d'accueil » 128x20, contraste du pied) : réponse brute de `serve.mjs`; la vraie `404.html` est propre.
- `keyboard.stuck` sur la réservation : champ `type="date"` / radios, connu.
- `idleMotion` false hors accueil : voulu.

## Non fait
- Critique jury indépendant (outil Agent absent) : aucun score extérieur, aucune auto-notation. Jury à lancer par le superviseur.
- Passe « retirer un accessoire » non faite. 404 : boutons sous la flottaison à 1440x900 (déjà noté).

## Placeholders
Tous les plats et prix de `src/data/site.ts` (`placeholder: true`, bandeau « Carte illustrative », mention « exemple »). Noms cités par des tiers (`cite: true`) à confirmer : planche apéritive, tapas, fondue savoyarde, raclette, cocktails, suggestion de la semaine, poisson du vendredi. Chalet (STUDIO126, KARAOKE126) et cuisine non-stop 14 h 30 à 18 h : « à confirmer ». Prénoms Del et Geo sans portrait. Photo unique cliente.
Alerte : faillite de la SRL GODELFRAY ouverte le 06/03/2026 ; décision de poursuivre à l'orchestrateur.
