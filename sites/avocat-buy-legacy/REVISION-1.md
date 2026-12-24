# Révision 1 (REVUE-1) · avocat-buy legacy

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | photo `entretien` régénérée depuis `05-julien-buy-entretien.jpg` (personne de dos), alt adapté (public/photos, index.astro) | build ; capture accueil |
| R2 | corrigé | bandeau : « GSM » + « Téléphone » (fixe), cellule Adresse retirée (déjà au cartouche) (index.astro) | capture accueil 1440 |
| R3 | corrigé | deux « Dossiers de consultance. » supprimés ; phrase « Les problèmes de bail commercial et les conflits entre actionnaires peuvent aussi… » (portée de la source) (site.ts, index, matières) | grep dist : 0 ; capture |
| R4 | corrigé | titre des rangs-liens souligné en accent (page.css) | capture accueil |
| R5 | corrigé | photo « au téléphone » : accueil et Contact seulement ; ailleurs texte + coordonnées en deux colonnes (RendezVous.astro) | grep dist : `telephone-` sur 2 pages ; capture À propos |
| R6 | corrigé | polices latines auto-hébergées, 2 préchargées, replis ajustés (Base.astro, tokens.css, public/fonts) | 0 requête externe ; CLS 390 CPU x4 réseau lent : À propos 0,047 (seuil 0,05, avant 0,092), 1 passe |
| R7 | corrigé | « code de déontologie » → https://avocats.be/deontologie (HTTP 200, page qui propose le PDF au 30/04/2026) (mentions-legales.astro) | curl ; grep dist |
| R8 | corrigé | JSON-LD LegalService (données du dossier) et og.jpg 1200×630 tirée du portrait (Base.astro) | grep dist |
| R9 | corrigé | 17 titres liés à leur article sur avocat-buy.be (URL relevées sur /news/, date vérifiée) (news.astro) | grep dist : 17 liens |

F3 (R10 à R14) non traités : hors liste de la passe.

Sloplint (accueil, À propos, Actualités) : 0 FAIL, 0 WARN. Actualités : 29 REFLEX 49b (titres d'articles sur plusieurs lignes à 320 px), acceptés : ce sont les titres réels. Waiver 78 rejeté (stamp antérieur), non retouché. Grep déontologie § 9 : aucune occurrence. 0 erreur console, pas de débordement à 390 px sur les 4 pages mesurées.
