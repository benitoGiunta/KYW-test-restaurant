# Révision 1 · L'Eau Vive (portfolio) · passe 1 (ciblée F0-F2)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `pages/reservation.astro` (chapeau : téléphone, e-mail, en ligne ; bouton « Réserver en ligne », cible inchangée), `pages/privatisation.astro` (« Parlez-nous de votre projet : téléphone ou e-mail. ») | grep dist : chapeau présent, 0 « site de la maison » sur /privatisation/ |
| F1-2 | corrige | `pages/index.astro` : bande `role="region" aria-label="Galerie de photos" tabindex="0"` | axe `scrollable-region-focusable` : 0 violation à 1440/768/390 |
| F2-1 | corrige | `data/site.ts` : `quand` retiré des menus 4 et 6 services (gardé pour le lunch) ; `pages/carte.astro` rend le créneau seulement s'il existe | grep « midi et soir » : 0 sur les 6 pages |
| F2-2 | corrige | `pages/carte.astro` ↔ `pages/menu.astro` échangés ; liens mis à jour (Header, Footer, index, pages) | `<title>` de /carte/ = « La carte », /menu/ = « Les menus » ; sitemap régénéré ; build 7 pages |
| F2-3 | corrige | `styles/base.css` : à partir de 900 px, colonnes `1.1fr / minmax(18rem,1.6fr) / .8fr / .9fr` | colonne Services 368 px (50 px avant) à 1440 ; horaires sur 2 lignes |
| F2-4 | corrige | `components/Footer.astro` : `<footer>` du site en `<section aria-label="Coordonnées et horaires">` (kyw-footer intact) | un seul `<footer>` par page ; axe `landmark-no-duplicate-contentinfo` et `region` : 0 sur home, carte, réservation, privatisation x 3 largeurs |

F3 non traités (hors consigne). Hypothèse : pas de changement de DESIGN.md. Serveur arrêté (kill du PID noté).
Bilan : 6 corrigés, 0 refusé, 0 impossible. Site publiable à notre avis (reste F3).
