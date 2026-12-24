# Leçons · portfolio-evaluation (et captures des références)

Dédoublonné le 23/12/2026 (9 leçons → 6). La planche bureau/mobile illisible est traitée en v2 (planche.py sans option, bureau et mobile séparés ; contrôle des vues vides ou voilées par script).

- Bandeaux de consentement : CookieYes `--supprimer ".cky-overlay"` ; Usercentrics `"#usercentrics-cmp-ui"` / `"#usercentrics-root"` ; tarteaucitron `"#tarteaucitronRoot"` ; CookieHub `--clic .ch2-deny-all-btn --supprimer .ch2-container`. `--clic "<texte>"` peut cliquer le paragraphe du bandeau : passer le sélecteur du bouton lu dans page.html (`#onetrust-accept-btn-handler`…).
- 403, 429, page blanche ou `scrollHeight` nul : retenter avec `--timeout 90000` (un 429 passe en général au second essai, quelques minutes plus tard) avant « inaccessible ».
- Site figé (Lenis, défilement par sections, scroll épinglé) : un petit script Playwright qui défile à `page.mouse.wheel` et capture toutes les 1 600 px rend le site lisible ; les révélations au défilement laissent `mobile-pleine-page.png` vide : noter sur le hero et les vues bureau, et le dire dans `ecart`.
- Accueil « choix d'agence » ou « choix du pays » (hager.com) : capturer la page locale (/fr-be) ou une page intérieure liée dans page.html.
- Une recapture sans `--frames 6` laisse les frames 5 et 6 du premier essai dans le dossier : les ignorer.
- Le champ technos d'infos.json est une recherche de chaîne (« ogl », « next » à tort) : confirmer une mécanique par grep ciblé dans page.html.
