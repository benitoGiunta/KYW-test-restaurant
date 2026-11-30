# Revue portfolio · Dumont Bouge · passe 2
Verdict : PUBLIABLE (0 F0, 0 F1, 3 F2, 4 F3)
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une journée de boulangerie-tea-room en six moments (7h à 17h30) dont le ciel, le soleil rose sur la frise et le moment « en cours » suivent l'heure réelle, avec la carte complète.

Scores /10 :
- Design 8 : hero 1440 inchangé et lisible (p2-home-1440.png), 404 sombre cohérente (p2-404html-1440.png), ciel rose du soir conforme à l'heure.
- Usabilité 7 : 0 débordement sur 6 pages x 1440/390 ; loader toujours 2,9 s en desktop (F2-1) ; en-tête tronqué à 320 px (F2-3).
- Créativité 8 : signature « heure réelle » intacte de l'accueil à la 404.
- Contenu 8 : 0 prix faux, « dès 18,00 € » x3, formule alignée sur la carte client, phrase d'archivage retirée ; deux phrases génériques restantes (F3-3).
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, axe 0 violation sur 6 pages x 1440 et 390 (+ 3 pages à 320) ; CLS desktop mesuré à 0,22 (F2-2).

Méthode : `QA-revue2.md` absent ; `.shots-dumont-bouge-portfolio-revue2` inutilisable (accueil sans report.json, carte et 404 en `shootFailed`). `dist/` (17:11) postérieur à `src/` (17:09) : réutilisé, sans rebuild. Serveur propre sur 127.0.0.1:4795 (PID 9194, arrêté). Scripts maison : 6 pages x 1440/390 (+ 3 pages x 320), console, requêtes, scrollWidth, axe-core complet, h1, footers, robots, lang, mention, texte ; loader et CLS (2 passes, mobile bridé CPU x4 + réseau) ; liens (curl, tous 200) ; captures `p2-*.png` et planche mobile lues.

## Vérification des corrections annoncées dans REVISION-1.md
| id | résultat | preuve |
|---|---|---|
| F1-1 404 débordement | CONFIRMÉ | scrollWidth = clientWidth à 1440, 390 et 320 sur /404.html ; disque en bout de frise (p2-404html-390.png, -320.png) ; `clamp(7, var(--heure), 18)` dans `base.css` |
| F1-2 « dès 3,20 € » | CONFIRMÉ | dist accueil : « dès 18,00 € » x3, 0 « 3,20 » ; 3,20 n'apparaît plus que sur la carte (portion de frites, légitime) |
| F1-3 aria-label sur `<p>` | CONFIRMÉ | 0 `aria-prohibited-attr` ; accueil : un seul `p[aria-label]` restant (`.horloge`, statique), axe 0 (voir F3-1) |
| F2-1 phrase d'archivage | CONFIRMÉ | 0 « Second point » dans dist et texte rendu |
| F2-2 double contentinfo | CONFIRMÉ | 1 `<footer>` par page sur 6 pages ; axe 0 violation |
| F2-3 Formule Français | CONFIRMÉ | « 2 sandwichs ou 2 pistolets » présent (accueil), « 2 croissants » absent partout |
| F2-4 loader long | NON CORRIGÉ (annoncé) | `loaderGone` 2,89 s desktop (2 passes : 2892 / 2890 ms) ; 1,25 s en mobile bridé (le 5,8 s de la passe 1 n'est pas reproduit) |
| F2-5 contraste `.t-s.muted` | CONFIRMÉ | couleur calculée rgba(27,27,27,0.88) ; axe `color-contrast` 0 violation sur 6 pages x 2 largeurs, dont 390 px (non remesuré par le réviseur) |
Non traités F3 de la passe 1 : F3-1 « Toasts Sur Pain De Froment » non reproduit (texte « Toasts sur pain de froment » dans dist/brunch, innerText idem) ; F3-2 demi-cadratin « Formules (7h00 – 11h00) » toujours présent sur la carte (1 occurrence).

## Findings
### F2 (mineurs)
- **F2-1 · Loader desktop 2,9 s** (déjà F2-4 de la passe 1, non traité) : `src/engine/loader.ts` MIN 1,1 s / MAX 2,6 s plus sortie ≈ 1,3 s ; contenu prêt à LCP 160-170 ms. Correction : sortie raccourcie (≤ 0,5 s) ou loader sauté hors première visite (sessionStorage).
- **F2-2 · CLS desktop 0,22 (1440) et 0,25 (1280) sur l'accueil** : un seul décalage à t = 250 ms, bloc `.wrap` du hero (y 126 -> 110, hauteur 639 -> 719 px), pendant que le loader couvre la page ; mobile 0. Passe 1 annonçait 0,052 (autre outil, shoot.mjs) : écart à trancher. Correction : réserver la hauteur du hero (`min-height`) avant le découpage SplitText ou masquer le bloc jusqu'à la fin du split.
- **F2-3 · En-tête à 320 px** : le lien « Réserver » est coupé (« Rés », p2-404html-320.png, `sw` = 320 donc rogné par un conteneur). Correction : `flex-wrap`/défilement avec `padding-inline`, ou réduire l'espacement sous 360 px. 390 px OK.

### F3 (finition)
- **F3-1** : `<p class="horloge" aria-label="Heure locale">` reste un `p` avec aria-label (axe ne le signale pas) ; passer en `<div role="img">` ou `aria-hidden` + texte masqué.
- **F3-2** : « Formules (7h00 – 11h00) » avec demi-cadratin sur /carte/ (donnée client) ; écrire « de 7h à 11h ».
- **F3-3** : phrases génériques conservées de la page maison (« passionnés par l'art de la dégustation », « grande variété gustative », citation du client) ; 404 : « contient une coquille » un peu précieux.
- **F3-4** : frise verticale fixe à 1440 px frôle la colonne des prix de la carte (passe 1, non retouché ; non remesuré).

## Vérifié sans écart
Build OK ; 0 erreur console, 0 requête en échec, 0 débordement, `lang="fr"`, 1 `h1`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives » et signature KYW (`packages/kyw-footer`) présentes sur les 6 pages ; liens internes et ressources 200 ; aucune invention nouvelle (diff `src/` limité aux 7 fichiers de REVISION-1.md, DESIGN.md inchangé).

## Ce qui est bien
1. La signature « heure réelle » et la 404 sombre qui garde la frise sont cohérentes et ne gênent pas la lecture.
2. Les corrections de la révision sont précises, minimales et vérifiables (clamp, filtre « portion », aria none).
3. Carte et données restent exactes au centime, formulaire marqué démonstration.
