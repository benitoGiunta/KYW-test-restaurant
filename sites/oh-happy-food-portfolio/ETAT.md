# ETAT : oh-happy-food portfolio, phase 3 sur 3 terminée (30/11/2026)

## Phase 3 (QA)
- Fait : footer du site `<footer>` -> `<section>` (axe 0), `.cell:hover` sous `@media (hover:hover)`, build final OK, RAPPORT.md écrit. La « 404 » du QA-build était la réponse brute de serve.mjs (faux positif).
- Reste : srcset/poids images hero (LCP mobile 3,7 s throttlé), contraste vert, UTILISATION.md (session mère).

# Phase 2 (historique)

## Fait (phase 2)
- Build OK (`scripts/q.sh ohf2-build-final node scripts/build-site.mjs sites/oh-happy-food-portfolio`), 7 pages, 0 erreur console, 0 image cassée.
- Bug corrigé : le tampon du menu « Au programme » affichait « dimanche 6 décembre, midi » (date inventée par `prochainMidi('')`) au lieu de « stage 21 et 22 décembre ». Vérifié.
- Mobile 320/390/1440 : débordement horizontal supprimé (grille `.feuille` et formulaire en `minmax(0,1fr)`, lignes manuscrites `max-width:100%`, tampon qui passe à la ligne, `overflow-x: clip` sur `.page-cahier`/`.couverture`). Mesure : over=0 sur 6 pages × 2 largeurs.
- Reduced motion : 0 texte caché, 0 débordement (6 pages × 1440 et 390).
- Motion : transitions de survol coupées pendant les tweens GSAP (poses, timbres, fiches) puis rendues ; survol polaroid (redressement + ombre, pointeur fin) ; `:active` des boutons.
- États formulaire contact : champ invalide (bord rouge, fond teinté), message `aria-live` (« Il manque une information : … », premier champ seulement), envoi (« Un instant… », bouton désactivé, rétabli au `pageshow`).
- Loader : une fois par session (sessionStorage), ~2,4 s la première fois.
- a11y : id dupliqué `h-postale` corrigé (`h-postale-titre`).
- Vérifiés : clics réels des 5 liens d'en-tête (elementFromPoint = `<a>`, URL change), bas de page 1440 (bande KYW, mention, logo visibles), menu mobile, tracé manuscrit + tampon.

## Reste (phase 3 / captures)
- Shoot complet + audit (agent captures), contraste du vert #2f6b2c sur papier, `srcset`.
- Survol « collé » sur tactile : `.cell:hover` reste vert après un tap (à entourer de `@media (hover:hover)`).
- Message natif de validation en anglais selon la langue du navigateur (acceptable en maquette).
- `gabarits/UTILISATION.md` (cahier : oh-happy-food) à faire par la session mère.

## Hypothèses / pièges
- Inchangé depuis la phase 1 (e-mail, baseline, partenaires à confirmer, prix « à demander »).
- Mesurer après la classe `is-loaded` : sinon reveals non déclenchés (faux « texte caché »).
- Serveur de test arrêté (PID noté, kill).
