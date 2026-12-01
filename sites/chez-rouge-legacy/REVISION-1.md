# Révision 1 · Chez Rouge legacy
Passe ciblée sur F1-1 et F2-1 à F2-5 (F3 non traités : hors liste).

| id | décision | changement | vérification |
|---|---|---|---|
| F1-1 | corrige | `menu.astro` : « Les prix sont en euros, service compris. » supprimé | grep dist : 0 occurrence |
| F2-1 | corrige | `Base.astro` : `openingHoursSpecification` mardi-samedi 12:00-14:30 et 18:00-21:30 (conforme à donnees.json), sans bar | grep dist : 1 bloc sur chaque page |
| F2-2 | corrige | `index.astro` : « Namur, place du Marché. » devient « Namur. » | grep dist : 0 |
| F2-3 | corrige | `presse.astro` : « Trois publications parlent de Chez Rouge. » | grep dist : 0 ancienne phrase |
| F2-4 | corrige | `index.astro` : h2 entre « » (U+00A0) ; `page.css` : attribution rapprochée (12 px) | capture ciblée |
| F2-5 | corrige | légende visible « Photographie d'ambiance illustrative » (hors figure : le système `[data-slot]` masque tout enfant non-img) ; `object-position: 15% 30%` exclut le tuyau | capture 1440 : légende visible, tuyau absent ; scrollWidth 1440 et 390 sans débordement |

Hypothèses : légende placée en `<p>` après la figure ; un figcaption dans `[data-slot]` est masqué par base.css. F3-1 à F3-5 laissés pour une passe ultérieure.
Bilan : 6 corrigés, 0 refusé, 0 impossible. Publiable.
