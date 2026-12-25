# Rapport : lydie-potelle / portfolio (avocat v3)

Gabarit : avocats-d11 (choix et matrice dans `DESIGN.md`).

## Sections et contenus absents faute de matière
- Aucun montant d'honoraires publié : page Honoraires réduite à la méthode, à la protection juridique et à l'aide juridique.
- Aucun assureur de responsabilité civile professionnelle publié : non cité.

## Faits écartés ou adaptés
- Statut « collaboratrice » chez Derenne & Associés non repris (stage cité au passé).
- « Chacun mérite une défense équitable » : sans la phrase de recherche de résultat.
- « La plus complète et la plus dévouée » (site du cabinet) : superlatif retiré, « une assistance complète et dévouée ».

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.

## QA (phase 3)
- Build : 17 pages, vert.
- Agent captures (accueil, Matières, 404 du site) : 0 erreur console, 0 violation axe, CLS 0, aucun débordement. Audit : 0 FAIL, 7 WARN.
  - WARN « phrase répétée » : intitulés de situations repris entre panneau, listes et pages ; valeur « Écoute » reprise en intertitre sur À propos. Gardés.
  - WARN robots.txt et sitemap : les fichiers sont bien dans `dist/lydie-potelle/portfolio/`.
- Les 14 autres pages, à 390 et 1440 : statut 200, aucune erreur console, aucun débordement, aucun texte de contenu sous 17 px.
- Maj+Tab à 900 et 1440 sur 6 pages : aucun focus masqué (390 : vérifié en phase 2).
- Corrigé : superlatif ci-dessus ; intertitre « Protection des données » collé au texte.
- OG : photo du cabinet, sans texte.

## Contrôle déontologique
- Contrôle métier : aucune ALERTE. Liens avocats.be en 200, code de déontologie sur toutes les pages, aucune police tierce, pied KYW à 17 px.
- Lignes « §9 » restantes, justifiées : intitulés officiels de diplômes (« à finalité spécialisée ») et « experts médicaux » du dommage corporel.

## Points ouverts
- La 404 racine de `dist/` (hors site) a un contraste de pied à 4,36:1 (paquet `kyw-footer`).
- `data/avocats/UTILISATION-gabarits.md` : ligne ajoutée, non commitée (fichier partagé).
- Aucun `pnpm index`, aucun push.
