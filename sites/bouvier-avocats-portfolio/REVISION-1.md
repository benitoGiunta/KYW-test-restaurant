# Révision 1 (portfolio, avocats-v3)

F0 : aucun. F1 et F2 corrigés ; F3 hors périmètre de cette révision.

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 roue petite et pâle | corrigé | échelle plancher à 17,2 px rendus, opacité ≥ 0,75, crans tombant dans le fondu masqués, fondu réduit de 8 % à 4 %, survol souligné au lieu de pâli (`Roue.astro`, `base.css`) | 1024, 1280, 1440 : 17,2 px et 0,75 au minimum ; Fin garde le focus ; captures 1024 et 1440 |
| F1-2 cinq matières absentes | corrigé | cinq lignes ajoutées à `matieres[]`, libellés de l'annuaire, sans situations (`site.ts`) | 29 matières sur `/matieres/`, reprises dans `knowsAbout` |
| F2-1 focus sous le menu | corrigé | fermeture au `focusout` (`Header.astro`) | 390 px : menu fermé quand Tab en sort |
| F2-2 « Avocat » au féminin | corrigé | `titreDe()` (`site.ts`, `avocats.astro`, `mentions.astro`) | grep `dist/` |
| F2-3 premier rendez-vous | corrigé | chapô retiré, phrase du cabinet, avis de fixation après les étapes (`index.astro`) | capture 1440 |
| F2-4 « telles que » | corrigé | « Les honoraires couvrent notamment : … » (`site.ts`) | grep `dist/` |
| F2-5 provenance | corrigé | « Délégués à la protection des données : … » (`mentions.astro`) | grep `dist/` : phrase de provenance absente |

Contrôle métier : 3 alertes « préférentiel », jugées justifiées (annuaire, cf. REVUE-1). Image OG conservée : aucun texte du premier écran n'a changé.
