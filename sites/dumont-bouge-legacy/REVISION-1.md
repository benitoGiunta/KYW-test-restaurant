# Révision legacy · Dumont Bouge · passe 1 (ciblée)
Corrigés : F1-1, F2-1, F2-2, F2-3, F2-4, F2-5. Non traités (hors liste F0/F1/F2) : F3-1 à F3-5.

- F1-1 : `.carte-wrap` reçoit `grid-template-columns: minmax(0, 1fr)`. Mesure sur /emporter/ : `section.carte` et `.carte__scroll` = 328, 358, 380 px à 360, 390, 412 px (avant 564) ; scrollWidth du tableau 564 : les cinq colonnes sont atteignables par défilement (tabindex déjà posé). 1440 px : 1312 = 1312, sans défilement.
- F2-1 : `max-width` retiré du blockquote, `22ch` sur le `<p>` ; blockquote 1312 px à 1440 (avant 287), hauteur du `<p>` 264 px à 1440, 158 px à 390.
- F2-2 : `.foot` devient `<div role="group" aria-label="Coordonnées et navigation">`, la source de la citation un `<p class="statement__src">` ; `grep -o "<footer"` = 1 sur accueil, emporter, pâtisserie (le pied kyw-footer seul). Axe non relancé.
- F2-3 : JSON-LD `Bakery` (nom, adresse, téléphone, horaires 7 h à 18 h, sameAs) + `og:image` (façade) + `twitter:card` dans `Base.astro` ; 1 `ld+json` et 1 `og:image` sur les pages contrôlées.
- F2-4 : titre « Nos gâteaux » (carte.json), « Les prix ne sont pas publiés. » et l'étiquette « à la commande » par ligne supprimés ; restent la phrase de commande au 081 22 96 02 et « Prix des gâteaux : à confirmer par la maison. ».
- F2-5 : facade.webp 393 Ko à 196 Ko (1600 px), pains-torchon.webp 414 Ko à 199 Ko (1200 px), w/h mis à jour dans `site.ts`. Polices Google Fonts laissées (auto-hébergement non fait, `fetchpriority` déjà présent sur le héros) ; LCP non remesuré.

Build : `pnpm build:site` exit 0, 7 pages. Hypothèse : la formule « 13,80 € » reste (F3-4, hors liste).
Piège : dans un layout Astro, un `import` placé après du code dans le frontmatter fait échouer esbuild (« Unterminated regular expression ») ; regrouper les imports en tête.
