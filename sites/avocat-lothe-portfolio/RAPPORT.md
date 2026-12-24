# Rapport · avocat-lothe · portfolio (23/12/2026)

Base `gabarits/avocats-d13` (choix argumenté dans DESIGN.md). 14 pages, build `dist/avocat-lothe/portfolio/` qui passe.

## QA (phase 3)
- 14 pages en 1440 et 390 : un h1, `lang="fr"`, `noindex, nofollow`, pied KYW visible, aucun débordement, aucune erreur console ni requête en échec, pas de tiret cadratin.
- Clics réels de l'en-tête (bureau et menu téléphone) : les six liens aboutissent.
- axe (8 pages, dont 404.html) : 0 violation après correction.
- Corrigé : second repère « contentinfo » (pied du cabinet en `section` nommée) ; pastille Rendez-vous hors repère (mise dans un `nav`).
- audit.mjs (13 pages) : 0 FAIL, 7 WARN laissés (phrases répétées par les affiches ; robots/sitemap : faux positifs sous base).
- Faux positifs : contraste et petite cible de la « 404 » capturée (réponse brute du serveur) ; lien d'évitement (premier arrêt clavier : « Aller au contenu »).
- Lien « Réalisé par » du pied KYW : 24 px (composant partagé, conforme au minimum AA 2.2).
- Déontologie (grep sur dist) : seules occurrences « expertises », « 21 % » (TVA, tarif publié) et encodages d'URL.

## Placeholders
Aucun contenu inventé ni illustratif. Seule la mention « Maquette KYW, certaines données sont illustratives » (pied KYW).

## Non trouvé ou retiré (à confirmer avec le cabinet)
- Téléphone : absent partout (le site actuel et la BCE se contredisent).
- Pas de publications ni de FAQ (aucune matière).
- Formulaire sans envoi (mailto), mise en garde de confidentialité présente.
