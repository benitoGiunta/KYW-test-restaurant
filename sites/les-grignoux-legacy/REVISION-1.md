# Révision 1 · les-grignoux · legacy (F2 seulement, ciblée)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F2-1 | corrige | `src/pages/pratique.astro` : « Il n’y en a pas : le service se fait au comptoir. » (téléphone retiré de cette ligne, il reste dans le bloc contact) | grep `dist/…/pratique/index.html` : texte présent |
| F2-2 | corrige | `autres-brasseries.astro` : plus de bloc rendu si `logo` est null ; règle `.autre__logo--vide` supprimée (`page.css`) | grep : 0 occurrence de `autre__logo--vide` dans `dist` |
| F2-3 | corrige | `Base.astro` : `openingHoursSpecification` (7 jours, horaires du bar issus de `horaires`) dans le JSON-LD ; `og:image` (salle-sauveniere-1200.webp, URL absolue) sur toutes les pages | grep : 7 jours corrects (jeudi/vendredi/samedi fermeture 00:00), og:image sur les 4 pages |
| F2-4 | corrige | libellés « Page du Café Le Parc / du Caféo / du Ciné P’tit Dej sur grignoux.be » (`site.ts` champ `court`, `autres-brasseries.astro`) ; classe `.link--bloc` (`padding-block`) | Playwright 390 px : cibles 265×38, 217×38, 266×38 (≥ 24 px) |

F3 non traités (hors périmètre de la passe). Build : OK (`pnpm build:site`). Sloplint : 1 FAIL préexistant (`oklch` littéral sur `.today`, `page.css` l.48), non lié aux corrections, non touché.
Hypothèse : le JSON-LD reprend les horaires du bar ; la cuisine n’est pas modélisée. Aucune décision de design modifiée (DESIGN.md inchangé).
