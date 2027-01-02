# ETAT publication : huile-sur-le-feu / raw-skills (01/01/2027)
Fait : build sites/huile-sur-le-feu-raw-skills OK (noindex, pied KYW), index regeneree (135 restaurants), lien /huile-sur-le-feu/raw-skills/ present dans dist/index.html, verification locale curl OK (footer 1, lien index 1), commit et push sur claude/laughing-wozniak-vxc1fo.
Verdict source : REVUE-3.md = PUBLIABLE.
Reste : rien cote publication. Mise en ligne reelle faite par la session de correction (hors de ce role).
Pieges : data/restaurants/huile-sur-le-feu/ et pnpm-lock.yaml ont des modifications non commitees d'autres sessions, laissees telles quelles. Le rebase a exige un autostash ; dist/index.html, data/suivi.html et dist/suivi/index.html se regenerent a chaque run de index.mjs (conflits possibles).
