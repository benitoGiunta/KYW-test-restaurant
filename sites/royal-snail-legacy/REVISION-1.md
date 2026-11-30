# Révision 1 · royal-snail legacy (corrige F1-1, F2-1 à F2-5 ; F3 hors périmètre)
Build : `pnpm build:site` exit 0, 7 pages. Mesure Playwright + axe (wcag2a/aa/22aa, best-practice) sur 7 pages × 1440 et 390 px : 0 violation, 0 lien < 24 px (hors liens en ligne dans un paragraphe), `scrollWidth` = fenêtre.

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `src/layouts/Base.astro` : JSON-LD `Restaurant` (nom, adresse, tél., geo, `openingHoursSpecification` générée depuis `horaires`, `sameAs`) | `grep -c ld+json` = 1 sur les 7 pages de `dist/` ; horaires lun, mar 19:00-21:00 ; mer à ven 12:00-14:00 + 19:00-21:00 ; sam 19:00-21:00 ; pas de dimanche |
| F2-1 | corrige | `src/components/Footer.astro` : `<footer>` remplacé par `<section aria-label="Coordonnées">` (pas `<div>`, sinon axe `region`) | `<footer` = 1 par page ; axe 0 violation |
| F2-2 | corrige | `src/styles/page.css` (fin) : `min-height: 24px` + `inline-flex` sur nav, colophon, `.fine a`, liens de `dd`, `.close .link` ; padding vertical sur les liens en ligne | mesure : 0 lien < 24 px aux 2 largeurs |
| F2-3 | corrige | nouveau `src/components/TableNote.astro` (une phrase + lien vers `#reserver` de La Table) sur nos-chambres, wellness, séminaire ; bloc complet gardé sur accueil et La Table | `schedule ruled` : 1 sur accueil, La Table, contact, 0 ailleurs. Contact n'importait pas `Reservation` : il ne portait qu'un bloc d'horaires dans la page (+ barre fixe), conservé car c'est le contenu de la page |
| F2-4 | corrige | `page.css` : règle `.index a::before` (compteur) supprimée | `grep counter(ix` = 0 dans le CSS source |
| F2-5 | corrige | `src/pages/wellness.astro` : « Horaires et conditions d’accès : renseignements auprès de l’hôtel, +32 81 57 00 23 », marquage placeholder conservé | grep dans la source |

Non traités (hors liste demandée) : F3-1 à F3-4. DESIGN.md inchangé (aucune décision de design). Non revérifié : sloplint, capture visuelle de TableNote (mesures seulement).
