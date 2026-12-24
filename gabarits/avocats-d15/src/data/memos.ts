// Titres des mémos et FAQ publiés par le cabinet (client/donnees.json). `reponse` : premier paragraphe de la FAQ du
// site, mot pour mot ; null = titre seul, renvoyé au site du cabinet. Aucune date publiée.
export interface Memo { id: string; titre: string; matiere: string; url: string; reponse: string | null }
export const memos: Memo[] = [
 {
  "id": "comment-determiner-les-dommages",
  "titre": "Comment déterminer les dommages ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/accident-de-la-circulation-comment-evaluer-les-dommages/",
  "reponse": null
 },
 {
  "id": "comment-evaluer-les-prejudices",
  "titre": "Comment évaluer les préjudices ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/accident-de-la-circulation-comment-evaluer-les-prejudices/",
  "reponse": "L’évaluation des préjudices corporels est souvent réalisée par un médecin expert ou par un médecin-conseil."
 },
 {
  "id": "quels-sont-les-prejudices-corporels-indemnisables",
  "titre": "Quels sont les préjudices corporels indemnisables ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/accident-de-la-circulation-quels-sont-les-prejudices-corporels-indemnisables/",
  "reponse": null
 },
 {
  "id": "quest-ce-que-la-capitalisation-du-dommage-corporel",
  "titre": "Qu’est-ce que la capitalisation du dommage corporel ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-capitalisation-du-dommage-corporel/",
  "reponse": "La capitalisation du dommage corporel est une méthode d’évaluation du préjudice subi par une victime d’un dommage corporel."
 },
 {
  "id": "quest-ce-que-le-prejudice-menager-indemnisable",
  "titre": "Qu’est-ce que le préjudice ménager indemnisable ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-le-prejudice-menager-indemnisable/",
  "reponse": "Le préjudice ménager indemnisable correspond au préjudice subi par la victime d’un dommage corporel du fait de ne plus être en mesure d’accomplir les tâches ménagères habituelles, telles que le ménage, la cuisine, les courses, etc."
 },
 {
  "id": "quest-ce-que-le-pretium-doloris-dans-lindemnisation-des-prejudices-cor",
  "titre": "Qu’est-ce que le pretium doloris dans l’indemnisation des préjudices corporels ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-le-pretium-doloris-dans-lindemnisation-des-prejudices-corporels/",
  "reponse": null
 },
 {
  "id": "votre-exploitation-ou-votre-activite-professionnelle-est-responsable-d",
  "titre": "Votre exploitation ou votre activité professionnelle est responsable du dommage causé à un tiers ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/votre-exploitation-ou-votre-activite-professionnelle-est-responsable-du-dommage-cause-a-un-tiers/",
  "reponse": null
 },
 {
  "id": "votre-immeuble-a-subi-un-incendie-ou-a-cause-des-dommages",
  "titre": "Votre immeuble a subi un incendie ou a causé des dommages ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/votre-immeuble-a-subi-un-incendie-ou-a-cause-des-dommages/",
  "reponse": null
 },
 {
  "id": "vous-avez-cause-un-dommage-a-un-tiers",
  "titre": "Vous avez causé un dommage à un tiers ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-cause-un-dommage-a-un-tiers/",
  "reponse": null
 },
 {
  "id": "vous-avez-ete-victime-dimportants-dommages-corporels",
  "titre": "Vous avez été victime d’importants dommages corporels ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-victime-dimportants-dommages-corporels/",
  "reponse": null
 },
 {
  "id": "vous-avez-subi-des-dommages",
  "titre": "Vous avez subi des dommages ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-subi-des-dommages/",
  "reponse": null
 },
 {
  "id": "vous-avez-subi-un-dommage-en-raison-dune-faute-commise-par-un-tiers",
  "titre": "Vous avez subi un dommage en raison d’une faute commise par un tiers ?",
  "matiere": "dommage-corporel",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-subi-un-dommage-en-raison-dune-faute-commise-par-un-tiers/",
  "reponse": null
 },
 {
  "id": "comment-calculer-une-part-contributive-aux-frais-ordinaires-dentretien",
  "titre": "Comment calculer une part contributive aux frais ordinaires d’entretien et d’éducation des enfants ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-calculer-une-part-contributive-aux-frais-ordinaires-dentretien-et-deducation-des-enfants/",
  "reponse": null
 },
 {
  "id": "comment-divorcer",
  "titre": "Comment divorcer ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-divorcer/",
  "reponse": "Vous voulez divorcer mais vous ignorez les procédures existantes ? Quelles sont vos options et quelle procédure est préférable dans votre cas ? Quid si votre conjoint refuse de divorcer, pour quelle procédure opter dans ce cas ? Que signifie exactement la « désunion irrémédiable » ? Vous êtes d’accord avec votre conjoint sur le principe du divorce mais pas sur les modalités, que faire ?"
 },
 {
  "id": "comment-divorcer-par-consentement-mutuel",
  "titre": "Comment divorcer par consentement mutuel ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-divorcer-par-consentement-mutuel/",
  "reponse": "Pour divorcer par consentement mutuel, les époux doivent se mettre d’accord sur toutes les conséquences du divorce sur le plan patrimonial et personnel ainsi que sur les conséquences en termes de pension alimentaire après le divorce, à la fois pour eux-mêmes et pour les enfants qu’ils ont en commun."
 },
 {
  "id": "comment-divorcer-pour-cause-de-desunion-irremediable",
  "titre": "Comment divorcer pour cause de désunion irrémédiable ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-divorcer-pour-cause-de-desunion-irremediable/",
  "reponse": "Pour obtenir un divorce pour cause de désunion irrémédiable, les époux doivent justifier que leur mariage est en état de rupture durable, ce qui signifie que la relation conjugale est irrémédiablement altérée et qu’il n’est plus possible de la restaurer."
 },
 {
  "id": "comment-evaluer-le-montant-de-la-pension-alimentaire-apres-divorce",
  "titre": "Comment évaluer le montant de la pension alimentaire après divorce ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-evaluer-le-montant-de-la-pension-alimentaire-apres-divorce/",
  "reponse": "La pension alimentaire due en vertu de l’article 301 du Code civil n’est pas fixée essentiellement en fonction du train de vie des époux durant la vie commune, de sorte qu’il est possible d’apprécier la dégradation significative de la situation économique de l’époux dans le besoin sans connaître avec précision le montant des revenus de l’autre époux pendant la vie commune."
 },
 {
  "id": "comment-liquider-une-succession",
  "titre": "Comment liquider une succession ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-liquider-une-succession/",
  "reponse": null
 },
 {
  "id": "comment-qualifier-les-donation-recues",
  "titre": "Comment qualifier les donation reçues ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/comment-qualifier-les-donation-recues/",
  "reponse": null
 },
 {
  "id": "faut-il-retroceder-la-moitie-des-allocations-familiales-dans-le-cadre-",
  "titre": "Faut-il rétrocéder la moitié des allocations familiales dans le cadre d’un hébergement égalitaire ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/faut-il-retroceder-la-moitie-des-allocations-familiales-dans-le-cadre-dun-hebergement-egalitaire/",
  "reponse": null
 },
 {
  "id": "peut-on-accepter-une-succession-sous-benefice-dinventaire",
  "titre": "Peut-on accepter une succession sous bénéfice d’inventaire ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/peut-on-accepter-une-succession-sous-benefice-dinventaire/",
  "reponse": null
 },
 {
  "id": "quelle-difference-entre-un-secours-alimentaire-et-une-pension-alimenta",
  "titre": "Quelle différence entre un secours alimentaire et une pension alimentaire après divorce ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quelle-difference-entre-un-secours-alimentaire-et-une-pension-alimentaire-apres-divorce/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-competences-du-tribunal-de-la-famille",
  "titre": "Quelles sont les compétences du Tribunal de la Famille ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-competences-du-tribunal-de-la-famille/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-competences-du-tribunal-de-la-jeunesse",
  "titre": "Quelles sont les compétences du Tribunal de la Jeunesse ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-competences-du-tribunal-de-la-jeunesse/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-mesures-urgentes-et-provisoires-prononcees-par-le-tri",
  "titre": "Quelles sont les mesures urgentes et provisoires prononcées par le Tribunal de la Famille en cas de séparation ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-mesures-urgentes-et-provisoires-prononcees-par-le-tribunal-de-la-famille-en-cas-de-separation/",
  "reponse": null
 },
 {
  "id": "quest-ce-que-la-suspension-du-prononce-de-la-condamnation",
  "titre": "Qu’est-ce que la suspension du prononcé de la condamnation ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-suspension-du-prononce-de-la-condamnation/",
  "reponse": null
 },
 {
  "id": "quest-ce-que-le-divorce-pour-cause-de-desunion-irremediable",
  "titre": "Qu’est-ce que le divorce pour cause de désunion irrémédiable ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-le-divorce-pour-cause-de-desunion-irremediable/",
  "reponse": null
 },
 {
  "id": "quest-ce-quune-pension-alimentaire-apres-divorce",
  "titre": "Qu’est-ce qu’une pension alimentaire après divorce ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quune-pension-alimentaire-apres-divorce/",
  "reponse": null
 },
 {
  "id": "votre-enfant-est-en-danger-ou-a-commis-une-infraction",
  "titre": "Votre enfant est en danger ou a commis une infraction ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/votre-enfant-est-en-danger-ou-a-commis-une-infraction/",
  "reponse": null
 },
 {
  "id": "votre-enfant-mineur-doit-comparaitre-devant-le-juge-de-la-jeunesse",
  "titre": "Votre enfant mineur doit comparaitre devant le Juge de la Jeunesse ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/votre-enfant-mineur-doit-comparaitre-devant-le-juge-de-la-jeunesse/",
  "reponse": null
 },
 {
  "id": "vous-ou-vos-enfants-avez-cause-un-dommage-a-un-tiers",
  "titre": "Vous ou vos enfants avez causé un dommage à un tiers ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/vous-ou-vos-enfants-avez-cause-un-dommage-a-un-tiers/",
  "reponse": null
 },
 {
  "id": "vous-souhaitez-divorcer-ou-vous-separer",
  "titre": "Vous souhaitez divorcer ou vous séparer ?",
  "matiere": "famille",
  "url": "https://www.avocatsheger.be/ufaq/vous-souhaitez-divorcer-ou-vous-separer/",
  "reponse": null
 },
 {
  "id": "comment-demontrer-linsalubrite-dun-logement-loue",
  "titre": "Comment démontrer l’insalubrité d’un logement loué ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-demontrer-linsalubrite-dun-logement-loue/",
  "reponse": "Un logement doit être décent et salubre pour pouvoir être loué. Si un locataire constate des défauts d’entretien ou des problèmes d’insalubrité dans le logement qu’il loue, il doit le signaler au propriétaire."
 },
 {
  "id": "comment-etablir-un-etat-des-lieux-de-sortie",
  "titre": "Comment établir un état des lieux de sortie ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-etablir-un-etat-des-lieux-de-sortie/",
  "reponse": "L’état des lieux de sortie est une étape importante lorsqu’un locataire quitte un logement loué. Il permet de constater l’état dans lequel se trouve le logement à la fin du bail et de déterminer les éventuelles réparations à effectuer ou les retenues à opérer sur la garantie locative."
 },
 {
  "id": "comment-introduire-une-demande-dexpulsion-en-droit-du-bail",
  "titre": "Comment introduire une demande d’expulsion en droit du bail ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-introduire-une-demande-dexpulsion-en-droit-du-bail/",
  "reponse": "L’expulsion d’un locataire est également une mesure grave qui ne peut être prise qu’en dernier recours, après l’épuisement de toutes les autres options de règlement des conflits."
 },
 {
  "id": "comment-mettre-fin-a-un-bail-de-courte-duree",
  "titre": "Comment mettre fin à un bail de courte durée ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-mettre-fin-a-un-bail-de-courte-duree/",
  "reponse": "Il est possible que le preneur et le bailleur concluent un contrat écrit, ou des contrats successifs, pour une durée totale ne dépassant pas trois ans."
 },
 {
  "id": "comment-mettre-fin-a-un-bail-de-longue-duree",
  "titre": "Comment mettre fin à un bail de longue durée ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-mettre-fin-a-un-bail-de-longue-duree/",
  "reponse": "Après la durée de location de neuf ans, le locataire et le bailleur peuvent mettre fin au contrat. Ils ne doivent pas donner de motif pour cette décision. Ils ne doivent pas non plus payer d’indemnité à l’autre partie à condition de résilier le contrat au moins six mois avant l’échéance."
 },
 {
  "id": "comment-recuperer-les-arrieres-de-loyer-dun-locataire",
  "titre": "Comment récupérer les arriérés de loyer d’un locataire ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-recuperer-les-arrieres-de-loyer-dun-locataire/",
  "reponse": null
 },
 {
  "id": "comment-resilier-un-contrat-de-bail",
  "titre": "Comment résilier un contrat de bail ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-resilier-un-contrat-de-bail-en-droit-belge/",
  "reponse": null
 },
 {
  "id": "comment-resoudre-un-conflit-entre-bailleur-et-locataire",
  "titre": "Comment résoudre un conflit entre bailleur et locataire ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/comment-resoudre-un-conflit-entre-bailleur-et-locataire/",
  "reponse": null
 },
 {
  "id": "le-montant-des-charges-du-loyer-et-de-son-indexation-est-il-reglemente",
  "titre": "Le montant des charges, du loyer et de son indexation est-il règlementé ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/le-montant-des-charges-du-loyer-et-de-son-indexation-est-il-reglemente/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-obligations-contractuelles-du-bail",
  "titre": "Quelles sont les obligations contractuelles du bail ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-contractuelles-du-bail/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-obligations-du-bailleur",
  "titre": "Quelles sont les obligations du bailleur ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-du-bailleur/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-obligations-du-locataire",
  "titre": "Quelles sont les obligations du locataire ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-du-locataire/",
  "reponse": null
 },
 {
  "id": "quest-ce-que-la-sous-location",
  "titre": "Qu’est-ce que la sous-location ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-sous-location/",
  "reponse": null
 },
 {
  "id": "quest-ce-quun-contrat-de-bail",
  "titre": "Qu’est-ce qu’un contrat de bail ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quun-contrat-de-bail/",
  "reponse": null
 },
 {
  "id": "votre-territoire-de-chasse-est-a-lorigine-de-degats-de-gibier",
  "titre": "Votre territoire de chasse est à l’origine de dégâts de gibier ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/votre-territoire-de-chasse-est-a-lorigine-de-degats-de-gibier/",
  "reponse": null
 },
 {
  "id": "vous-avez-souscrit-a-un-bail-commercial",
  "titre": "Vous avez souscrit à un bail commercial ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-souscrit-a-un-bail-commercial/",
  "reponse": null
 },
 {
  "id": "vous-avez-subi-des-degats-de-gibier",
  "titre": "Vous avez subi des dégâts de gibier ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-subi-des-degats-de-gibier/",
  "reponse": null
 },
 {
  "id": "vous-etes-proprietaire-ou-locataire-dun-bien",
  "titre": "Vous êtes propriétaire ou locataire d’un bien ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/vous-etes-proprietaire-ou-locataire-dun-bien/",
  "reponse": null
 },
 {
  "id": "vous-etes-victime-dun-trouble-de-voisinage",
  "titre": "Vous êtes victime d’un trouble de voisinage ?",
  "matiere": "bail-voisinage",
  "url": "https://www.avocatsheger.be/ufaq/vous-etes-victime-dun-trouble-de-voisinage/",
  "reponse": null
 },
 {
  "id": "comment-determiner-une-faute-medicale",
  "titre": "Comment déterminer une faute médicale ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/comment-determiner-une-faute-medicale/",
  "reponse": null
 },
 {
  "id": "comment-se-deroule-une-expertise-medicale-judiciaire",
  "titre": "Comment se déroule une expertise médicale judiciaire ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/comment-se-deroule-une-expertise-medicale-judiciaire/",
  "reponse": "Une expertise médicale judiciaire est une procédure qui a pour but de déterminer la nature et l’étendue des dommages corporels subis par une personne à la suite d’un événement ayant donné lieu à une procédure judiciaire."
 },
 {
  "id": "quest-ce-que-la-responsabilite-medicale-en-belgique",
  "titre": "Qu’est-ce que la responsabilité médicale en Belgique ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-responsabilite-medicale-en-belgique/",
  "reponse": "Les professionnels de la santé, y compris les médecins, les dentistes, les infirmières et les autres professionnels de la santé, sont tenus de fournir des soins conformes aux normes de pratique acceptées et de respecter les droits des patients."
 },
 {
  "id": "vous-avez-ete-victime-dune-faute-medicale",
  "titre": "Vous avez été victime d’une faute médicale ?",
  "matiere": "responsabilite-medicale",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-victime-dune-faute-medicale/",
  "reponse": "La responsabilité en matière médicale n’est guère différente de la responsabilité civile classique (contractuelle et extracontractuelle). Ainsi, les principes qui régissent la responsabilité civile trouvent à s’appliquer aux cas de responsabilité médicale."
 },
 {
  "id": "comment-evaluer-les-dommages-en-droit-de-la-construction",
  "titre": "Comment évaluer les dommages en droit de la construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/comment-evaluer-les-dommages-en-droit-de-la-construction/",
  "reponse": null
 },
 {
  "id": "dans-le-cadre-dune-construction-ou-dune-renovation-la-stabilite-et-la-",
  "titre": "Dans le cadre d’une construction ou d’une rénovation, la stabilité et la solidité de l’immeuble est mise en péril ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/dans-le-cadre-dune-construction-ou-dune-renovation-la-stabilite-et-la-solidite-de-limmeuble-est-mise-en-peril/",
  "reponse": "L’assurance RC décennale couvre la responsabilité des acteurs de la construction pour les dommages qui peuvent mettre en péril la solidité ou la stabilité du gros œuvre fermé du bâtiment, sur une période de 10 ans."
 },
 {
  "id": "existe-t-il-une-assurance-obligatoire-pour-les-entrepreneurs",
  "titre": "Existe-t-il une assurance obligatoire pour les entrepreneurs ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/existe-t-il-une-assurance-obligatoire-pour-les-entrepreneurs/",
  "reponse": "Une proposition de loi a été déposée, visant à obliger les entrepreneurs de travaux immobiliers à souscrire une assurance professionnelle du même type que celle qui s’impose à l’architecte."
 },
 {
  "id": "quelle-est-la-procedure-en-droit-de-la-construction",
  "titre": "Quelle est la procédure en droit de la construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelle-est-la-procedure-en-droit-de-la-construction/",
  "reponse": null
 },
 {
  "id": "quelles-responsabilites-dans-le-cadre-dune-construction-ou-renovation-",
  "titre": "Quelles responsabilités dans le cadre d’une construction ou rénovation d’immeuble ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelles-responsabilites-dans-le-cadre-dune-construction-ou-renovation-dimmeuble/",
  "reponse": "Si vous avez fait construire un immeuble ou rénover une habitation et vous avez subi un dommage ? Ou au contraire, vous êtes un professionnel de la construction (maîtres d’ouvrage, entrepreneur, architecte, ingénieur, sous-traitant, etc.) et votre responsabilité est susceptible d’être engagée ?"
 },
 {
  "id": "quelles-sont-les-obligations-de-larchitecte",
  "titre": "Quelles sont les obligations de l’architecte ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-de-larchitecte/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-obligations-professionnelles-de-larchitecte",
  "titre": "Quelles sont les obligations professionnelles de l’architecte ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-professionnelles-de-larchitecte/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-responsabilites-des-acteurs-de-la-construction",
  "titre": "Quelles sont les responsabilités des acteurs de la construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-responsabilites-des-acteurs-de-la-construction/",
  "reponse": null
 },
 {
  "id": "quels-sont-les-responsabilites-en-droit-de-la-construction",
  "titre": "Quels sont les responsabilités en droit de la construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quels-sont-les-responsabilites-en-droit-de-la-construction-en-belgique/",
  "reponse": null
 },
 {
  "id": "quest-ce-quun-defaut-de-conception-de-larchitecte",
  "titre": "Qu’est-ce qu’un défaut de conception de l’architecte ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quun-defaut-de-conception-de-larchitecte/",
  "reponse": null
 },
 {
  "id": "quest-ce-quun-vice-de-construction",
  "titre": "Qu’est-ce qu’un vice de construction ?",
  "matiere": "construction",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quun-vice-de-construction/",
  "reponse": null
 },
 {
  "id": "comment-introduire-une-procedure-de-recuperation-de-creances",
  "titre": "Comment introduire une procédure de récupération de créances ?",
  "matiere": "entreprises",
  "url": "https://www.avocatsheger.be/ufaq/comment-introduire-une-procedure-de-recuperation-de-creances/",
  "reponse": "La procédure de récupération de créances permet aux créanciers de récupérer les sommes d’argent qui leur sont dues par un débiteur en cas de non-paiement."
 },
 {
  "id": "comment-recouvrer-une-creance",
  "titre": "Comment recouvrer une créance ?",
  "matiere": "entreprises",
  "url": "https://www.avocatsheger.be/ufaq/comment-recouvrer-une-creance/",
  "reponse": "La première étape consiste à adresser un courrier recommandé de mise en demeure de régler la facture endéans un délai imparti."
 },
 {
  "id": "quest-ce-quune-creance-impayee",
  "titre": "Qu’est-ce qu’une créance impayée ?",
  "matiere": "entreprises",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quune-creance-impayee/",
  "reponse": "Une créance impayée est une somme d’argent due à un créancier par un débiteur qui n’a pas été réglée à la date d’échéance convenue."
 },
 {
  "id": "vos-factures-restent-impayees-par-vos-clients",
  "titre": "Vos factures restent impayées par vos clients ?",
  "matiere": "entreprises",
  "url": "https://www.avocatsheger.be/ufaq/vos-factures-restent-impayees-par-vos-clients/",
  "reponse": "Vous êtes commerçant ou un professionnel offrant des biens et services en vente ? Certains de vos clients persistent à ne pas vouloir régler vos factures ? Le montant de vos créances ne cesse d’augmenter ?"
 },
 {
  "id": "comment-obtenir-leffacement-ou-la-rehabilitation-des-condamnations-ins",
  "titre": "Comment obtenir l’effacement ou la réhabilitation des condamnations inscrites au casier judiciaire ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/comment-obtenir-leffacement-ou-la-rehabilitation-des-condamnations-inscrites-au-casier-judiciaire/",
  "reponse": "Vous devez en principe avoir subi la peine privative de liberté qui a été prononcée et/ou avoir payé l’amende qui a été infligée et satisfaire à l’obligation de restitution, de dommages-intérêts et de paiement des frais définie dans le jugement. Si la peine ne peut plus être exécutée pour cause de prescription, cette prescription ne peut pas vous être imputée;"
 },
 {
  "id": "comment-se-constituer-partie-civile",
  "titre": "Comment se constituer partie civile ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/comment-se-constituer-partie-civile/",
  "reponse": "Si vous avez été victime d’une infraction pénale et que vous avez subi un dommage, vous devez vous constituer partie civile. Le fait de vous constituer partie civile vous donne également un certain nombre de droits spécifiques dans le cadre d’une instruction et dans le cadre de l’exécution de la peine."
 },
 {
  "id": "comment-se-deroule-une-audience-devant-le-tribunal-correctionnel",
  "titre": "Comment se déroule une audience devant le Tribunal correctionnel ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/comment-se-deroule-une-audience-devant-le-tribunal-correctionnel/",
  "reponse": "Au terme d’une information répressive menée par le Parquet du Procureur du Roi ou d’une instruction qui s’est clôturée par une ordonnance de renvoi."
 },
 {
  "id": "comment-se-deroule-une-cour-dassise",
  "titre": "Comment se déroule une Cour d’assise ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/comment-se-deroule-une-cour-dassise/",
  "reponse": "Il appartient à la Chambre des mises en accusation de renvoyer un inculpé devant une Cour d’assises qui est seule compétente pour connaître des crimes (comme le meurtre, le viol), des délits politiques et des délits de presse (sauf les délits de presse inspirés par le racisme ou la xénophobie)."
 },
 {
  "id": "existe-t-il-une-responsabilite-penale-de-la-personne-morale-en-cas-din",
  "titre": "Existe-t-il une responsabilité pénale de la personne morale en cas d’infractions au Code de la Route ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/existe-t-il-une-responsabilite-penale-de-la-personne-morale-en-cas-dinfractions-au-code-de-la-route/",
  "reponse": "L’article 5 du Code pénal, inséré par la loi du 4 mai 1999, instaure une responsabilité pénale propre des personnes morales, distincte et autonome de celle des personnes physiques qui ont agi pour la personne morale ou qui ont omis de le faire; cette disposition a pour conséquence que l’article 67ter de la loi du 16 mars 1968 relative à la police de la circulation routière est implicitement modifié en ce sens que l’infraction qu’il prévoit peut être mise à charge de la personne morale et/ou de la personne physique."
 },
 {
  "id": "quel-est-le-role-du-tribunal-dapplication-des-peines-tap",
  "titre": "Quel est le rôle du Tribunal d’application des peines (TAP) ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-le-role-du-tribunal-dapplication-des-peines-tap/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-affaires-traitees-par-le-tribunal-correctionnel",
  "titre": "Quelles sont les affaires traitées par le Tribunal correctionnel ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-affaires-traitees-par-le-tribunal-correctionnel/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-competences-de-la-chambre-du-conseil",
  "titre": "Quelles sont les compétences de la Chambre du Conseil ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-competences-de-la-chambre-du-conseil/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-peines-prononcees-par-une-cour-dassises",
  "titre": "Quelles sont les peines prononcées par une Cour d’Assises ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-peines-prononcees-par-une-cour-dassises/",
  "reponse": null
 },
 {
  "id": "quest-ce-que-la-detention-preventive",
  "titre": "Qu’est-ce que la détention préventive ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-detention-preventive/",
  "reponse": null
 },
 {
  "id": "vous-avez-ete-cite-a-comparaitre-du-chef-dune-infraction-penale",
  "titre": "Vous avez été cité à comparaitre du chef d’une infraction pénale ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-cite-a-comparaitre-du-chef-dune-infraction-penale/",
  "reponse": null
 },
 {
  "id": "vous-avez-ete-renvoye-devant-le-tribunal-correctionnel",
  "titre": "Vous avez été renvoyé devant le Tribunal correctionnel ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-renvoye-devant-le-tribunal-correctionnel/",
  "reponse": null
 },
 {
  "id": "vous-etes-en-detention-preventive-ou-faites-lobjet-dune-instruction-pe",
  "titre": "Vous êtes en détention préventive ou faites l’objet d’une instruction pénale ?",
  "matiere": "penal",
  "url": "https://www.avocatsheger.be/ufaq/vous-etes-en-detention-preventive-ou-faites-lobjet-dune-instruction-penale/",
  "reponse": null
 },
 {
  "id": "pourquoi-ai-je-recu-un-pro-justitia",
  "titre": "Pourquoi ai-je reçu un Pro Justitia ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/pourquoi-ai-je-recu-un-pro-justitia/",
  "reponse": "Vous avez reçu un document intitulé « pro justitia » et vous êtes poursuivi du chef d’infractions de roulage par le Parquet de police ? Ou au contraire, vous avez été victime d’une infraction de roulage et souhaitez réclamer l’indemnisation de votre dommage ?"
 },
 {
  "id": "que-couvre-une-assurance-omnium",
  "titre": "Que couvre une assurance omnium ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/que-couvre-une-assurance-omnium/",
  "reponse": "L’assurance omnium est une assurance facultative pour les véhicules à moteur qui offre une couverture plus étendue que l’assurance responsabilité civile obligatoire."
 },
 {
  "id": "quel-est-le-juge-competent-en-cas-daccident-de-la-route",
  "titre": "Quel est le juge compétent en cas d’accident de la route ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-le-juge-competent-en-cas-daccident-de-la-route/",
  "reponse": "C’est le Tribunal de police qui est compétente pour examiner toute action en réparation d’un dommage subi dans le cadre d’un accident de la circulation."
 },
 {
  "id": "quel-est-le-taux-dalcoolemie-autorise-pour-un-conducteur-professionnel",
  "titre": "Quel est le taux d’alcoolémie autorisé pour un conducteur professionnel ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-le-taux-dalcoolemie-autorise-pour-un-conducteur-professionnel/",
  "reponse": null
 },
 {
  "id": "quelle-difference-entre-un-etat-divresse-et-un-etat-dimpregnation-alco",
  "titre": "Quelle différence entre un état d’ivresse et un état d’imprégnation alcoolique ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelle-difference-entre-un-etat-divresse-et-un-etat-dimpregnation-alcoolique/",
  "reponse": "L’état d’ivresse et l’état d’imprégnation alcoolique sont deux notions distinctes en matière de conduite sous l’influence de l’alcool."
 },
 {
  "id": "quelle-est-la-force-probante-dun-radar-automatique",
  "titre": "Quelle est la force probante d’un radar automatique ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelle-est-la-force-probante-dun-radar-automatique/",
  "reponse": "La valeur probante spéciale attachée à une constatation fondée sur des preuves matérielles fournies par un appareil fonctionnant automatiquement au sens de l’article 62, alinéa 3, de la loi relative à la police de la circulation routière ne peut être renversée que par une preuve contraire solide; la persistance d’un doute ne suffit pas à apporter cette preuve contraire."
 },
 {
  "id": "quelle-est-votre-responsabilite-dans-un-accident-de-la-circulation",
  "titre": "Quelle est votre responsabilité dans un accident de la circulation ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelle-est-votre-responsabilite-dans-un-accident-de-la-circulation/",
  "reponse": null
 },
 {
  "id": "quelle-sanction-pour-avoir-circule-en-etat-dimpregnation-alcoolique",
  "titre": "Quelle sanction pour avoir circulé en état d’imprégnation alcoolique ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelle-sanction-pour-avoir-circule-en-etat-dimpregnation-alcoolique/",
  "reponse": null
 },
 {
  "id": "quelles-peines-peuvent-elles-etre-prononcees-par-le-tribunal-de-police",
  "titre": "Quelles peines peuvent-elles être prononcées par le Tribunal de Police ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelles-peines-peuvent-elles-etre-prononcees-par-le-tribunal-de-police/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-hypotheses-dune-perception-immediate-en-cas-dinfracti",
  "titre": "Quelles sont les hypothèses d’une perception immédiate en cas d’infraction au Code de la route ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-hypotheses-dune-perception-immediate-en-cas-dinfraction-au-code-de-la-route/",
  "reponse": null
 },
 {
  "id": "quelles-sont-les-hypotheses-la-procedure-et-la-duree-dun-retrait-immed",
  "titre": "Quelles sont les hypothèses, la procédure et la durée d’un retrait immédiat du permis de conduire ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-hypotheses-la-procedure-et-la-duree-dun-retrait-immediat-du-permis-de-conduire/",
  "reponse": null
 },
 {
  "id": "quels-sont-les-criteres-medicaux-relatifs-au-permis-de-conduire",
  "titre": "Quels sont les critères médicaux relatifs au permis de conduire ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quels-sont-les-criteres-medicaux-relatifs-au-permis-de-conduire/",
  "reponse": null
 },
 {
  "id": "quels-sont-les-exigences-pour-obtenir-le-permis-de-conduire",
  "titre": "Quels sont les exigences pour obtenir le permis de conduire ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/quels-sont-les-exigences-pour-obtenir-le-permis-de-conduire/",
  "reponse": null
 },
 {
  "id": "vous-avez-commis-une-infraction-au-code-de-la-route-exces-de-vitesse-a",
  "titre": "Vous avez commis une infraction au Code de la route (excès de vitesse, alcool, accident, délit de fuite, etc.) ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-commis-une-infraction-au-code-de-la-route-exces-de-vitesse-alcool-accident-delit-de-fuite-etc/",
  "reponse": null
 },
 {
  "id": "vous-avez-ete-implique-dans-un-accident-de-la-circulation",
  "titre": "Vous avez été impliqué dans un accident de la circulation ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/vous-avez-ete-implique-dans-un-accident-de-la-circulation/",
  "reponse": null
 },
 {
  "id": "vous-etes-cite-a-comparaitre-devant-le-tribunal-de-police",
  "titre": "Vous êtes cité à comparaitre devant le Tribunal de Police ?",
  "matiere": "circulation",
  "url": "https://www.avocatsheger.be/ufaq/vous-etes-cite-a-comparaitre-devant-le-tribunal-de-police/",
  "reponse": null
 },
 {
  "id": "quel-est-le-role-dune-rc-incendie-ou-immeuble",
  "titre": "Quel est le rôle d’une RC incendie ou immeuble ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-le-role-dune-rc-incendie-ou-immeuble/",
  "reponse": "Lorsqu’un problème survient chez vous, il peut arriver que d’autres habitations soient également touchées. Un incendie, par exemple, peut se transmettre à d’autres immeubles. Une fuite d’eau dans votre salle de bain peut provoquer des problèmes d’humidité chez vos voisins. Pour l’indemnisation des dommages, vous pouvez faire appel à votre assurance incendie."
 },
 {
  "id": "quel-est-linteret-de-disposer-dune-assurance-protection-juridique-defe",
  "titre": "Quel est l’intérêt de disposer d’une assurance protection juridique (défense en justice) ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quel-est-linteret-de-disposer-dune-assurance-protection-juridique-defense-en-justice/",
  "reponse": "Si vous êtes poursuivi devant la chambre pénale du Tribunal de police ou que vous avez été victime d’un accident de la circulation dont il convient de réclamer l’indemnisation, peut-être bénéficiez-vous d’une assurance protection juridique ?"
 },
 {
  "id": "quelles-sont-les-assurances-de-rc-professionnelles",
  "titre": "Quelles sont les assurances de RC professionnelles ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-assurances-de-rc-professionnelles/",
  "reponse": "Il existe plusieurs types d’assurances responsabilité civile professionnelle que les professionnels peuvent souscrire pour se protéger contre les risques liés à leur activité professionnelle."
 },
 {
  "id": "quelles-sont-les-obligations-professionnelles-du-courtier-en-assurance",
  "titre": "Quelles sont les obligations professionnelles du courtier en assurance ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quelles-sont-les-obligations-professionnelles-du-courtier-en-assurance/",
  "reponse": "Le courtier en assurance est un professionnel réglementé dont le rôle est de conseiller les clients et de les aider à choisir les produits d’assurance les plus adaptés à leurs besoins."
 },
 {
  "id": "quest-ce-que-la-responsabilite-civile",
  "titre": "Qu’est-ce que la responsabilité civile ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-responsabilite-civile/",
  "reponse": "Vous avez subi un dommage en raison d’une faute commise par un tiers ? Vous estimez que sa responsabilité est engagée ? Ou au contraire, une personne soutient que vous êtes responsable de son dommage ?"
 },
 {
  "id": "quest-ce-que-la-responsabilite-civile-familiale",
  "titre": "Qu’est-ce que la responsabilité civile familiale ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-que-la-responsabilite-civile-familiale/",
  "reponse": null
 },
 {
  "id": "quest-ce-quune-assurance-rc-immeuble",
  "titre": "Qu’est-ce qu’une assurance RC immeuble ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/quest-ce-quune-assurance-rc-immeuble/",
  "reponse": null
 },
 {
  "id": "votre-responsabilite-professionnelle-est-engagee",
  "titre": "Votre responsabilité professionnelle est engagée ?",
  "matiere": "assurances",
  "url": "https://www.avocatsheger.be/ufaq/votre-responsabilite-professionnelle-est-engagee/",
  "reponse": null
 }
];
