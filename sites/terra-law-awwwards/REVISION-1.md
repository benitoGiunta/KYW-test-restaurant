# Révision awwwards · Terra Law · passe 1

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | `opacity` seule à la place de `autoAlpha`/`visibility: hidden` ; `focusin` aligne la bande d'un coup (`motion/alignement.ts`, `styles/site.css`) | Tab sans molette, 1440 et 390, 5 pages : tous les éléments atteints (45/45, 66/66, 73/73, 33/33, 28/28), 0 invisible |
| F0-2 | corrigé | Sophie Baudoin : « Droit administratif » (`data/site.ts`) | accueil : « Droit administratif et communal, 4 avocats » |
| F0-3 | corrigé | N. Gattucci : « Il pratique notamment le droit de l'urbanisme et le droit administratif. » | `dist` : « préférentielles » seulement sur la fiche Conroux (prouvée) |
| F1-1 | corrigé | `scroll-margin-top` sur `.fiche` et `.bande[id]` (5,5rem, 1rem au téléphone), lu par Lenis | 1440 : titre à 88 px, bas d'en-tête 69 px (URL directe et clic inter-pages) |
| F1-2 | corrigé | minuterie de 5 s qui retire `motion`, annulée par le module (`layouts/Base.astro`) | bundles bloqués : tout visible (34/34, 86/86, 22/22) ; navigation cliente : `motion` gardé, 0 erreur |
| F1-3 | corrigé | « Gautier Beaujean, SRL » (`data/site.ts`) | grep `dist` : ancienne dénomination absente |
| F2-1 | corrigé | U+00A0 avant `: ; ? »` et après `«` (`data/site.ts`, pages) | `dist` : 0 espace ordinaire devant ces signes |
| F2-2 | corrigé | entrée « Autres matières » (trois noms) au sommaire et sous l'index, ancre `#autres-matieres` | captures index et sommaire, clic jusqu'à la section |
| F3-6 | réglé par F1-1 | | |

Autres F3 non traités (hors liste F0 à F2). Texte du premier écran inchangé : image OG conservée. Contrôle métier : seule la ligne §9 « Expertise » (situation listée par le cabinet, conforme).

`a_verifier` : « matières préférentielles » de Nelson Gattucci, publiées par le site du cabinet mais absentes de l'annuaire.
