# Révision 1 · Derenne & Associés · legacy

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Mentions : Me Michel Derenne sorti de la liste « Avocats », cité « cofondateur de la société » (`mentions-legales.astro`) ; Équipe inchangée (faits datés du cabinet) | contrôle sur `dist/.../mentions-legales/` |
| F2-1 | corrigé | `join('\u00a0; ')` (`equipe.astro`) | contrôle sur `dist/.../equipe/` |
| F2-2 | corrigé | `enumerer()` : minuscule dès le 2e élément, sigle RC et « Tribunal de Police » gardés (`site.ts`, accueil, index et pages matière, méta) | contrôle sur `dist/` |
| F2-3 | corrigé | listes complètes sur l'accueil (`index.astro`) | contrôle sur `dist/.../index.html` |
| F2-4 | corrigé | ligne « Matières » de Me Lefèvre retirée ; phrase du cabinet « également compétent… » rétablie dans la biographie (`site.ts`) | contrôle sur `dist/`, capture Équipe 1440 |
| F2-5 | corrigé | phrase sur les « plusieurs hypothèses » et clause d'objectivité, sans chiffre (page assurance) | capture 1440 |
| F2-6 | corrigé | mention de derenne.law retirée du chapô (`blog.astro`) | contrôle sur `dist/.../blog/` |
| F2-7 | corrigé | noms des pages matière liés à `/equipe/#<slug>` (`[slug].astro`) | 4 liens de 42 px sur Circulation routière |
| F2-8 | corrigé | grille 5/7 sur Équipe, Honoraires, Mission, Assurance (`page.css`, 4 pages) ; waivers 44c et 77 réécrits avec leur motif | captures 1440 ; 0 débordement à 320, 390, 1024, 1440 ; sloplint 0 FAIL |

F3 : hors périmètre, non traités.

À confirmer par le cabinet (inchangé, `donnees.json`) : statut actuel de Me Michel Derenne. La règle de F1-1 reste à appliquer aux variantes portfolio et awwwards par leurs propres agents.

Contrôle métier : deux ALERTE « préférentiel » justifiées (annuaire, voir REVUE-1). Image OG non régénérée : premier écran de l'accueil inchangé.
