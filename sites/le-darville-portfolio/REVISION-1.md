# Révision 1 · Le D'Arville · portfolio

| id | décision | changé (fichier) | vérification |
|---|---|---|---|
| F1-1 | corrigé | `src/pages/histoire.astro` : meta description sans « Bourguignon » | grep dist histoire : 0 occurrence |
| F2-1 | corrigé | `src/pages/menu.astro` (espace insécable avant €), `src/styles/base.css` (`.menu__options strong` nowrap, flex-shrink 0) | grep dist : règle CSS et nbsp présents ; pas de capture (hypothèse : nowrap suffit) |
| F2-2 | corrigé | `src/pages/reservation.astro` : eyebrow « Jeudi, vendredi et samedi soir ; vendredi, samedi et dimanche midi » | grep dist |
| F2-3 | corrigé (minimal) | `src/pages/index.astro:46` : CTA « La carte et les menus » pointe `/menu/` ; URL de la nav inchangées (hypothèse : permuter les adresses toucherait trop de liens) | grep dist |

F3 non traités (hors liste de la passe). Build OK (7 pages), `dist/` régénéré. Aucun commit ni publication.
