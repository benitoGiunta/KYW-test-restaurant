# REVISION-1 — chez-rouge portfolio (révision ciblée, 01/12/2026)

Corrigés : F1-1 loader (MIN 0,5 s, MAX 1,0 s, sortie ~0,65 s : total <= 1,65 s ; src/engine/loader.ts), F1-2 « brigade » retirée (site.ts), F2-1 doublon source (accueil + presse), F2-2 title « Bistrot de quartier à Namur », F2-3 meta réservation sans e-mail + bouton « Une question : écrire », F2-4 meta 404, F2-5 « chez Chez Rouge », F2-6 pied du site passé en `<section aria-label="Coordonnées">`, F2-7 eyebrow et h3 « Au bar » redondants retirés sur l'accueil (prop `sansTitre`).
Vérifié : rebuild OK (scripts/q.sh), grep sur dist/ : plus de doublon Gault&Millau, « brigade », « producteurs », « par e-mail », « chez Chez » ; un seul `<footer` par page.
Non mesuré : temps réel du loader et axe (pas de QA complète, révision ciblée).
