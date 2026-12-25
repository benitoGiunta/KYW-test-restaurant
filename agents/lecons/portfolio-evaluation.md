# Leçons · portfolio-evaluation (et captures des références)

Intégré à la v3 le 25/12 : rien (bandeaux et sites particuliers).

Dédoublonné le 23/12/2026 (9 leçons → 6). La planche bureau/mobile illisible est traitée en v2 (planche.py sans option, bureau et mobile séparés ; contrôle des vues vides ou voilées par script).

- Bandeaux de consentement : CookieYes `--supprimer ".cky-overlay"` ; Usercentrics `"#usercentrics-cmp-ui"` / `"#usercentrics-root"` ; tarteaucitron `"#tarteaucitronRoot"` ; CookieHub `--clic .ch2-deny-all-btn --supprimer .ch2-container`. `--clic "<texte>"` peut cliquer le paragraphe du bandeau : passer le sélecteur du bouton lu dans page.html (`#onetrust-accept-btn-handler`…).
- 403, 429, page blanche ou `scrollHeight` nul : retenter avec `--timeout 90000` (un 429 passe en général au second essai, quelques minutes plus tard) avant « inaccessible ».
- Site figé (Lenis, défilement par sections, scroll épinglé) : un petit script Playwright qui défile à `page.mouse.wheel` et capture toutes les 1 600 px rend le site lisible ; les révélations au défilement laissent `mobile-pleine-page.png` vide : noter sur le hero et les vues bureau, et le dire dans `ecart`.
- Accueil « choix d'agence » ou « choix du pays » (hager.com) : capturer la page locale (/fr-be) ou une page intérieure liée dans page.html.
- Une recapture sans `--frames 6` laisse les frames 5 et 6 du premier essai dans le dossier : les ignorer.
- Le champ technos d'infos.json est une recherche de chaîne (« ogl », « next » à tort) : confirmer une mécanique par grep ciblé dans page.html.
- Iubenda : `--supprimer "#iubenda-cs-banner"` ne retire pas la fenêtre centrale ; cliquer `.iubenda-cs-reject-btn`. `capture-site.mjs` affiche « ✓ » même sur une page 429 (2 requêtes) : vérifier la vue avant de noter.
- Fenêtre SumoMe (`.sumo-form-wrapper`, reboot.io) qui survit à `--supprimer` car injectée tard : script Playwright qui retire les éléments `position:fixed` de plus de 150 px avant chaque vue.
- `desktop-haut.png` peut montrer une page déjà défilée (progressconsulting.be : hero absent, bandeau cookies non signalé) : si la vue ne commence pas par un hero, recapturer par un script Playwright avec clic sur le bouton de refus avant de noter.
- Bureau en 429 persistant alors que le mobile passe (vandelanotte.be) : noter sur `mobile-pleine-page.png` découpée en 4 colonnes (PIL) pour la lire d'un coup, et le dire dans `ecart`.
- Une vue « ok » au résumé peut être la page sans feuille de style (cecca, mobile : CSS refusé en 429) ou porter un bandeau dans un coin (carlfinance, bouton « Ablehnen ») : les mesures de voile ne le voient pas, ouvrir la planche mobile à part ; si le CSS reste refusé, noter sur les vues bureau et le dire dans `ecart`.
- Captures bureau unies (to-top.ch) ou frames toutes identiques (vo2-group.com) : un script maison avec launch() de browser.mjs, 12 s d'attente puis défilement à la molette, rend les deux sites lisibles ; recopier les vues sur desktop-haut / desktop-frame-* avant de noter.
