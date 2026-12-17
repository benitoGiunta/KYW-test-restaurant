# Révision 1 · Casa Mia (Vedrin) · portfolio
| id | décision | changé | preuve |
|---|---|---|---|
| C-1 (F1) jargon de production | corrige | reservation.astro (lead : « Pour réserver, appelez la maison au <tel> », étiquette retirée) ; traiteur.astro (bandeau retiré, meta description sans « signalé/à confirmer ») ; sur-place.astro (bandeau retiré) | grep dist : plus de « dossier », « la-carte.be », « documentés » ; restent deux étiquettes discrètes `.illu` (« jours à confirmer » terrasse, date de la carte), voulues par la revue |
| C-2 (F2) vendredi midi | corrige | Marquee.astro (« Du mercredi au dimanche soir, et le vendredi midi ») ; site.ts description (meta accueil, og, JSON-LD) | dist/index.html : bandeau x2 (original + copie), meta et JSON-LD « et le vendredi midi » |
| C-3 (F2) bandeau dupliqué | aucun changement | la copie porte déjà `aria-hidden="true"` (Marquee.astro) | lecture du code et du dist |
| C-4 (F2) contrastes | mesuré | aucun changement nécessaire | axe color-contrast après 2,5 s, accueil/carte/réservation x 1440/390 : 0 violation ; « incomplete » restants = pseudo-éléments / chevauchements (non décidables par axe). Calcul : slogan corail-ink #b8321e sur lin #efe8da 4,9:1 environ (grand corps italique) ; lin sur canard > 9:1 |
F3 (C-5 à C-8) non traités (hors liste F0/F1/F2). Build : OK 7 pages. Hypothèse : aucune mention du traiteur/terrasse n'est plus nécessaire côté public. DESIGN.md inchangé.
