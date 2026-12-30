# Révision 1 · Dumont Bouge raw-skills (revue REVUE-1.md)

12 findings F0/F1/F2 traités : 11 corrigés, 1 corrigé avec réserve (F2-6), 0 refusé, 0 impossible. F3 non traités (hors périmètre de la révision ciblée).

Vérification : build OK ; script Playwright sur les 5 pages à 320/390/1024/1440 (axe à 390 et 1440 : 0 violation ; 0 erreur console ; 0 débordement de page) ; capture des titres à 390 et 1440.

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 | corrigé | Pinceau en fond de chaque fragment de ligne (`box-decoration-break: clone`, nouveau `public/pinceau-rose.webp`) ; la peinture anime `background-size` (`site.css`, `Base.astro`). La rotation de -2,5° disparaît. | Captures : tout le texte surligné, y compris sur deux lignes |
| F1-2 | corrigé | « En vitrine », « Nos heures », « Bouge et Namur », « Au comptoir » ; phrase des serviettes et « geste rose » supprimés (pages) | grep `dist/` : 0 occurrence |
| F1-3 | corrigé | « Ce qui se fait chaque jour » ; « préparés chaque jour à l'atelier Dumont » (`maison.astro`, `data.ts`) | grep « cuits chaque » : 0 |
| F1-4 | corrigé | 4,30 € sur les 6 thés (`data.ts`, source `Carte-tearoom-Bouge.txt:49` ; `donnees.json` inchangé, partagé avec les autres variantes) | « Prix sur place » : 0 |
| F1-5 | corrigé | Colonne du filtre en `minmax(0,1fr)`, champ à 100 % (`site.css`) | `scrollWidth` = 320 sur la carte |
| F2-1 | corrigé | Numéro de Namur en lien `tel:` (`infos.astro`, `data.ts`) | 081 61 72 38 présent |
| F2-2 | corrigé | Allergies et paiement en pied de carte (`carte.astro`) | présent dans `dist/` |
| F2-3 | corrigé | « Prix à confirmer » sur les deux formules (accueil) et la rubrique Formules (carte) | grep : présent |
| F2-4 | corrigé | `tabindex="0"` et `aria-label` sur les deux listes défilantes | axe 390 : 0 violation |
| F2-5 | corrigé | Sous 48 rem, une ligne par garniture avec les 5 formats étiquetés | débordement 0 à 320 et 390 ; capture |
| F2-6 | corrigé | `sizes` 150vw et qualité AVIF 45 : 295 Ko vers 128 Ko | LCP mobile (CPU x4, 1,6 Mbit/s, DPR 2) 3,1 s vers 2,2 s |

## À confirmer avec le client
Formule Dumont : `donnees.json` donne 13,80 € ; la ligne 32 du dossier cite 13,50 €. Valeur conservée, marquée « à confirmer ».
