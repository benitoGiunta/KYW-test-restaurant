# RAPPORT, La Chine, awwwards (phase 1)
- Données réelles : coordonnées, horaires, 104 plats et prix, menus, famille Chen, histoire auto-déclarée, photos du client, carte PDF 2026 (copiée dans `public/`).
- Fictif : aucun plat, avis, note, presse ou prix inventé. `placeholder: false` partout dans `site.ts`.
- Douteux, non corrigé : « années 80 » (La Chine Jemappes) et 2000 (Namur) auto-déclarés ; photos des plats, façade et jardin possiblement retouchées ou générées ; la carte PDF n'a ni boissons ni desserts ; numéros de plats non consécutifs (carte réelle).
- Texte de réservation : « pas de réservation en ligne » tiré de `dossier.md` (téléphone seulement).

# QA (phase 3, passe test)
Auto-évaluation par mesures (outil Agent absent). Self-score, non indépendant : aucun score chiffré de critique produit.
- Corrigé : contraste du texte atténué sur fond cinabre du pied (`--cinabre-muted` #f0cdbd devient #f8e0d3, 4,41 à conforme) ; `label-content-name-mismatch` du logo (aria-label retiré, le texte visible « La Chine » fait le nom) ; meta description d'accueil sous 160 caractères ; horaires et adresse répétés sur /reservation/ (le pied du site y est omis, la page porte déjà ces blocs) ; cibles de pointeur de 18 à 23 px portées à 28 px minimum (pied, liens de réservation, lien « Toute la carte »).
- Vérifié par capture ciblée (accueil, réservation) : axe 0 violation, 0 erreur console, 0 requête en échec, aucun débordement horizontal, texte caché en mouvement réduit 0, petites cibles vides, LCP mobile 1136 ms (accueil) et 1016 ms (réservation), CLS au plus 0,003. Audit global : 0 FAIL, 1 WARN (sitemap absent de la racine de QA, justifié : `sitemap-index.xml` est écrit par le build).
- Non corrigé, justifié : `idleMotion` false sur /reservation/ (page sans cadran, immobilité voulue ; accueil : true). `.kyw-footer__note` flagué à 4,36:1 sur la 404 (couleur #55646a du paquet partagé `packages/kyw-footer`, non touché ; mesure probablement prise pendant un fondu).
- Non refait cette passe : planches carte, histoire, 404 (couvertes par la passe captures, 0 erreur) ; image OG ; retrait d'un accessoire.
## Placeholders
Aucun (`placeholder: false` partout dans `site.ts`). Le texte « maison blanche à toit d'ardoise, enseigne rouge » vient de `photos/index.json`.
