# Révision 1 · Proesmans Avocats, portfolio

Liste traitée : F1-1, F2-1 à F2-6 (aucun F0). 7 corrigés, 0 refusé, 0 impossible. F3-5 réglé avec F1-1 ; F3-1 à F3-4 non
traités (hors liste).

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F1-1 | corrigé | `Couture.astro` : étiquettes, consigne, glisser et « Voir » retirés ; bloc « Pour les deux publics », phrases entières. `motion/couture.ts` supprimé, `setup.ts` allégé. Accueil : la section du bas devient « Autres solutions » (pas de doublon). | captures 1440 et 390 ; cartes au-dessus du bas des portes à 1024x700, 1280x720, 1440x900 |
| F2-1 | corrigé | la médiation reprend la phrase source entière (`solutions`), tableau `couture` supprimé | capture accueil |
| F2-2 | corrigé | « Situé à Namur, le cabinet œuvre… Il couvre… » (`site.ts`) | grep dist : « équipe » seulement dans « équipement » |
| F2-3 | corrigé | « Voir aussi : … », « Voir le droit des entreprises » | grep dist : 0 « autre porte », 0 « Voir le côté » |
| F2-4 | corrigé | ligne SRL retirée des Mentions (point déjà noté dans `dossier.md`) | grep dist : 0 « 0835.333 » |
| F2-5 | corrigé | pastilles retirées sur Honoraires, Contact, Votre avocat, Exposer ; bascule retirée de l'en-tête et du menu | grep dist : 0 bascule |
| F2-6 | corrigé | 44 px : navigation, marque, bouton d'en-tête, liens de pied et liens seuls (`.seul`) ; liens de prose inchangés | mesure Playwright, 8 pages x 320/390/1024/1280/1440 : 0 cible sous 44 px |

Contrôle métier : 0 ALERTE. Erreurs console : 0. Défilement horizontal : 0 (les éléments hors écran relevés par la mesure
sont ceux du menu replié). Image OG inchangée (elle ne porte aucun texte modifié). Site publiable.
