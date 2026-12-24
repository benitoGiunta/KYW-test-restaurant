# Révision 1 · Goisse-Lamal & Associés · awwwards

Périmètre : F0, F1, F2 de `REVUE-1.md`. F3 non traités (hors périmètre de cette passe).

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | « Il y a deux raisons essentielles de planifier sa succession : … » (`data/site.ts`) | grep `dist/` : nouvelle phrase 1 fois, ancienne 0 |
| F0-2 | corrigé | crédit « Photos », prop `photos` et export `credit` retirés (`Base.astro`, `site.ts`, `index.astro`, `cabinet.astro`) | grep `dist/` « Photos : » : 0 |
| F1-1 | corrigé | `SplitText` : `aria: 'none'` hors titres (`engine/reveal.ts`) | axe après défilement, 7 pages, 390 et 1440 : 0 violation sérieuse ; `.devise` sans `aria-label`, texte lisible |
| F1-2 | corrigé | adresse sous le numéro dans l'en-tête bureau (`Base.astro`, `site.css`) | 7 pages, 901 à 1440 px : adresse au premier écran, marque sur une ligne, pas de débordement ; en-tête de 92 px |
| F2-1 | corrigé | « puis le droit rural » (`matieres.astro`) | grep `dist/` |
| F2-2 | corrigé | « Maître {prénom} {nom} accepte… » (`cabinet.astro`) | grep `dist/` |
| F2-3 | corrigé | phrase retirée de l'accueil, placée en chapô de la page Cabinet ; l'accueil reprend « La part du conseil… » (`index.astro`, `cabinet.astro`, `site.css` 22ch) | grep `dist/`, mesure du texte |
| F2-4 | corrigé | « Permis de lotir (bail à ferme) » retiré (`site.ts`) | grep `dist/` : 0 |
| F2-5 | corrigé | marque en `flex: 1 1 0` sous 800 px (`site.css`) | 320/360/390/801 : « Menu » sur la ligne de la marque ; en-tête 136 px à 320, 114 px à 360 et 390 |
| F2-6 | corrigé | `.plan li` en papier (`site.css`) | captures à 80 et 450 ms : cases papier, aucun bloc d'encre |
| F2-7 | corrigé | `.seul` sur les deux liens (`rendez-vous.astro`), lien de matière unique à 44 px (`site.css`) | mesure 390 et 1440 : e-mails et matière unique à 44 px, aucune autre cible seule sous 44 px |

Build OK, contrôle métier : aucune ligne ALERTE. `og.jpg` inchangée (aucun de ses textes n'a changé).

## À vérifier avec le cabinet (`a_verifier`, `donnees.json` non modifié)
- Planification successorale : le texte du site actuel présente des buts (« deux raisons »), pas un effet ; `donnees.json` à relire.
- `citation_cabinet` « Être conseillé avant évite le procès après ! » : effet affirmé sans réserve.
- « Permis de lotir (bail à ferme) » : terme remplacé en Wallonie par le permis d'urbanisation.

Publiable : oui, sous réserve de la revue suivante.
