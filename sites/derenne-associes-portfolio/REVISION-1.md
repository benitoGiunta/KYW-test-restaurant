# Révision 1 · Derenne & Associés · portfolio (avocat v3)

Portée : F0 (aucun), F1 et F2 de `REVUE-1.md`. Les 8 F3 ne sont pas traités.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 ancres mortes | corrigé | Lenis `anchors: false`, le routeur traite seul le clic (`engine/scroll.ts`) | 5 liens à 390 et 1440, souris et clavier, plus 2 après arrivée par le menu : section à 76 px du haut dans les 24 cas |
| F1-2 focus sous la barre d'appel | corrigé | `scroll-padding-bottom` sous 768 px (`styles/base.css`) | Tab à 390x844 sur accueil, Matières, Avocats, Honoraires, Mentions, Rendez-vous : 0 élément sous la barre (58 à 65 arrêts par page) |
| F1-3 « Avocat associé » | corrigé | lignes « Avocats associés » (3), « Avocats collaborateurs » (4), « Inscrits au barreau de Namur-Dinant » (6, sans Me Derenne) (`pages/mentions.astro`) | grep `dist/`, captures 1440 et 390 |
| F2-1 retour arrière | corrigé | position lue dans `history.state` avant l'échange, reposée après les découpes (`engine/astro.ts`) | retour identique à l'aller à 390, 900, 1440 et 390 en mouvement réduit |
| F2-2 LCP 4488 ms | corrigé | « Procédure au Tribunal de Police » passe en premier message (`data/site.ts`) | LCP 128 ms à 1440 (message du panneau), 68 ms à 390 (serveur local, sans bridage) |
| F2-3 protection juridique | corrigé | 2e phrase retirée sans réécriture (`data/site.ts`) ; `a_verifier` ajouté à `donnees.json` | 0 occurrence dans `dist/` |
| F2-4 phrase sans sujet | corrigé | « Le cabinet est situé au cœur de Namur… » (`data/site.ts`) | présent sur accueil et Contact |

Image OG inchangée : elle ne reprend aucun des textes modifiés. Build passé, contrôle métier sans ligne ALERTE.
