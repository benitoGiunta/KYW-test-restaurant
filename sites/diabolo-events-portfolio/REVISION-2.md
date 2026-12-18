# REVISION-2 · La Piste Mettet (portfolio) · révision ciblée de REVUE-2
| Point | Correction | Vérification |
|---|---|---|
| F1-A méta réservation | « …jusqu'au 7 février. Inscription en ligne sur le site de La Piste. » (plus de procédure par téléphone/e-mail) ; `og:description` suit la même prop | grep `dist/…/reservation/index.html` : 0 « par téléphone » |
| F2-A CLS bureau | `.pastille` : `min-width: 24em` + centrage ; texte de repli statique raccourci (« Du jeudi au dimanche dès 18 h », 2 pastilles de `Header.astro`) car l'ancien repli (439 px) était plus large que l'état calculé (312 px) | PerformanceObserver 1440 et 1024 x accueil et réservation : 0,025 à 0,040 (avant 0,058 / 0,067) ; pastille 312 px stable |
| F2-B contraste scène | opacité d'attente des lignes 0,32 vers 0,6 (`base.css`) | axe `color-contrast` à 390/1024/1440, scroll 0 et 15 % : 0 violation |
| F3-1 (bonus) | espace insécable avant « : » dans la baseline (`site.ts`) | présent dans le dist |
Non traités (F3-2, F3-3) : hors liste demandée. Hypothèse : opacité 0,6 sur la scène suffit visuellement (0 violation axe ; pas de nouvelle capture).
Rebuild via `scripts/q.sh` OK ; serveur de mesure arrêté.
