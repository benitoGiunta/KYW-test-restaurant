# ETAT · avocat-buy portfolio (avocat-v1, construction passe 2 sur 3, 24/12/2026)

## Fait
- Phase 1 : gabarit avocats-d06 adapté, 19 pages, contrôles statiques.
- Phase 2 : signature (annotations au stylo) vérifiée, trait toujours joué en fin de page (`clamp`), note du taux alignée
  sur /honoraires/, ovale élargi (ne coupe plus les chiffres) ; renvoi d'une matière vers la fiche avec matière
  présélectionnée (`?matiere=`) ; fiche : erreurs liées et effacées à la saisie, message d'état, e-mail accentué ;
  sommaire mobile fermé par Échap et clic extérieur ; folio masqué en mobile sur les pages intérieures ; CSS `.ex` purgée.
- Build OK. Mesuré (Playwright ciblé) : 19 pages à 390 px sans débordement, cible < 44 px, image cassée ni erreur
  console ; reduced motion sans texte ni trait caché ; clics d'en-tête et libellés du rideau justes ; tél. et adresse
  dans le premier écran mobile de l'accueil ; pied KYW vu à 1440 ; grep déontologie : seulement TVA 21 % et URL encodées.

## Reste
- Phase 3 : shoot complet et audit (agent « captures »), og.jpg déjà regardé (correct), RAPPORT.md, `pnpm index`, push.

## Points ouverts
- En mobile, les pages intérieures (hors contact) n'ont le téléphone que dans « Sommaire » (en-tête trop étroit à 390 px).

## Décisions
Voir DESIGN.md (choix du gabarit, sections, hypothèses).
