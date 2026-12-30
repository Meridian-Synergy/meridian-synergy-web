---
title: "Cyberattaques 2026 : la carte des organisations françaises touchées"
description: "753 organisations françaises ou implantées en France touchées par une cyberattaque en 2026, dont 61 pour l'État, avec sources et niveau de preuve."
metaTitle: "Cyberattaques 2026 : carte des victimes"
kind: "dossier"
order: 5
translationKey: "cyberattacks-france-2026"
publishedAt: "2026-12-27"
updatedAt: "2026-12-30"
image: "/images/dossiers/cyberattaques-france-2026.png"
relatedDossiers: []
dataset:
  name: "Organisations françaises ou implantées en France victimes d'une cyberattaque en 2026"
  description: "753 victimes relevées du 1er janvier au 30 décembre 2026, chacune avec ses sources et un niveau de preuve (organisation, presse, revendication)."
  contentUrl: "/data/cyberattaques-france-2026.json"
  temporalCoverage: "2026-01-01/2026-12-30"
  spatialCoverage: "France"
  license: "https://creativecommons.org/licenses/by/4.0/"
  isBasedOn:
    - "https://www.ransomlook.io"
    - "https://haveibeenpwned.com"
seo:
  keywords:
    - "cyberattaques France 2026"
    - "victimes rançongiciel France"
    - "fuite de données entreprises françaises"
    - "carte des cyberattaques"
    - "attaques par prestataire"
sources:
  - label: "RansomLook, revendications publiées par les groupes de rançongiciels (CC BY 4.0)"
    url: "https://www.ransomlook.io"
    date: "2026-12-30"
  - label: "Have I Been Pwned, base des fuites de données (CC BY 4.0)"
    url: "https://haveibeenpwned.com"
    date: "2026-12-30"
  - label: "Jeu de données de la carte, au format JSON (une source par victime)"
    url: "https://meridian-synergy.com/data/cyberattaques-france-2026.json"
    date: "2026-12-30"
  - label: "ANSSI et ministère de la Justice (DACG), Attaques par rançongiciels, tous concernés"
    url: "https://messervices.cyber.gouv.fr/guides/attaques-par-rancongiciels-tous-concernes"
    date: "2020-09-04"
  - label: "Cybermalveillance.gouv.fr et Campus Cyber, 5 recommandations essentielles pour les entreprises"
    url: "https://www.cybermalveillance.gouv.fr/medias/2023/09/5-recommandations-essentielles-pour-les-entreprises-2.pdf"
    date: "2023"
  - label: "ANSSI, Externalisation et sécurité des systèmes d'information : un guide pour maîtriser les risques"
    url: "https://messervices.cyber.gouv.fr/guides/externalisation-et-securite-des-systemes-dinformation-un-guide-pour-maitriser-les"
    date: "2010-12-03"
  - label: "ANSSI, Guide d'hygiène informatique : renforcer la sécurité de son système d'information en 42 mesures"
    url: "https://messervices.cyber.gouv.fr/guides/guide-dhygiene-informatique"
    date: "2017-01-23"
  - label: "NCSC (Royaume-Uni), 10 questions to ask when using AI models to find vulnerabilities"
    url: "https://www.ncsc.gov.uk/blogs/10-questions-ask-using-ai-models-find-vulnerabilities"
    date: "2026-05-11"
  - label: "ANSSI, Recommandations de sécurité pour un système d'IA générative (ANSSI-PA-102)"
    url: "https://messervices.cyber.gouv.fr/guides/recommandations-de-securite-pour-un-systeme-dia-generative"
    date: "2024-04-29"
  - label: "17Cyber, assistance en ligne aux victimes de cybermalveillance"
    url: "https://www.17cyber.gouv.fr"
    date: "2026-12-27"
---

Chaque étoile de cette carte est une organisation française ou implantée en France, victime d'une cyberattaque rendue publique entre le 1er janvier et le 30 décembre 2026. Nous n'en avons retenu que celles qu'une source confirme : la communication de l'organisation elle-même, un article de presse, la base Have I Been Pwned, ou la revendication publiée par un groupe de rançongiciel.

Pour s'en protéger, voir [ce que recommandent les autorités de cybersécurité](#se-protéger), en fin de page.

::cyberattacks-map
::

## Ce que montre la carte

**753 organisations**, dont **318 confirmées par l'organisation** elle-même, **198 rapportées par la presse** et **237 seulement revendiquées par les attaquants**. Une revendication n'est pas une preuve de compromission : elle est signalée comme telle, avec son lien.

**L'État compte 61 victimes, dont 42 confirmées par l'organisme lui-même** : ministères, opérateurs, établissements publics, et jusqu'à l'Assemblée nationale, dont le [site a été défacé](https://lcp.fr/actualites/le-site-internet-de-l-assemblee-nationale-victime-d-une-cyberattaque-447444) dans la nuit du 29 au 30 décembre, comme celui des élections législatives. Quelques jours plus tôt, Bercy confirmait un [vol de données au cadastre](https://presse.economie.gouv.fr/acces-illegitimes-au-service-de-consultation-du-plan-cadastral-de-la-direction-generale-des-finances-publiques/), et le ministère de l'Intérieur une [intrusion dans la gestion de ses mobiles professionnels](https://www.lemondeinformatique.fr/cybersecurite-conformite/cyberattaques-en-serie-a-noel-de-la-place-beauvau-a-suez-et-totalenergies).

**L'industrie et l'énergie forment l'amas le plus dense (107 victimes)**, devant les collectivités (86) et le numérique (76). Les rançongiciels y dominent : ce sont souvent des entreprises de taille moyenne, revendiquées par un groupe sans qu'aucun article ne suive.

**Avec les collectivités, le secteur public totalise 147 victimes**, dont 91 confirmées par l'organisation. Il communique davantage que le privé, souvent parce que la fuite concerne des usagers qu'il faut prévenir.

**Un prestataire peut faire des dizaines de victimes.** Les points orange relient les clients touchés par la même brèche : Almerys, le tiers payant des mutuelles, en relie 13 ; Opper, le gestionnaire d'abonnements de la presse, 10 ; Vivaticket, la billetterie des musées, 9. Une seule faille chez un sous-traitant suffit à exposer toute sa clientèle.

**Décembre est le mois le plus chargé (143 victimes)**, devant août (87). La frise sous la carte rejoue l'année jour par jour.

## Se protéger

Ces recommandations ne sont pas les nôtres : elles résument les guides des autorités de cybersécurité, française (ANSSI, Cybermalveillance.gouv.fr) et britannique (NCSC). Chaque point renvoie à son document d'origine, listé dans les sources en bas de page : lisez-le en entier avant d'agir.

### Contre les rançongiciels

Le guide de l'ANSSI et du ministère de la Justice, [Attaques par rançongiciels, tous concernés](https://messervices.cyber.gouv.fr/guides/attaques-par-rancongiciels-tous-concernes) (2020), commence par réduire le risque :

- **Sauvegarder les données, et garder déconnectées du système d'information au moins les sauvegardes les plus critiques** : les attaquants s'en prennent aussi aux sauvegardes.
- **Installer les correctifs de sécurité dans un délai court**, en priorité sur les ressources exposées sur Internet (messagerie, hébergement web, extranet).
- Utiliser un antivirus à jour, cloisonner le système d'information, limiter les droits des utilisateurs, maîtriser les accès Internet, superviser les journaux, sensibiliser les collaborateurs, préparer un plan de réponse et la communication de crise.

En cas d'attaque, le même guide recommande de **ne jamais payer la rançon**, ce qui ne garantit pas de retrouver ses données, et de **déposer plainte** : la plainte permet l'enquête et conditionne généralement la réparation du sinistre.

### Les cinq gestes de base

[Cybermalveillance.gouv.fr et le Campus Cyber](https://www.cybermalveillance.gouv.fr/medias/2023/09/5-recommandations-essentielles-pour-les-entreprises-2.pdf) en retiennent cinq pour toute entreprise :

1. des mots de passe solides et différents pour chaque service, avec la double authentification partout où elle existe ;
2. des sauvegardes régulières, gardées déconnectées du réseau ;
3. les mises à jour de tous les équipements et logiciels, sans tarder ;
4. la vigilance de tous face aux messages d'hameçonnage ;
5. l'accompagnement par des prestataires à l'expertise reconnue (labels ExpertCyber, PRIS, PASSI).

### Quand la faille vient d'un prestataire

La carte le montre : une brèche chez un sous-traitant expose toute sa clientèle. Pour l'ANSSI, « externalisation et sécurité des systèmes d'information ne doivent pas être opposées ». Son guide sur l'[externalisation](https://messervices.cyber.gouv.fr/guides/externalisation-et-securite-des-systemes-dinformation-un-guide-pour-maitriser-les) (2010) fournit des clauses types pour obtenir du prestataire des engagements contractuels de sécurité, appuyés sur un plan d'assurance sécurité.

### Connaître sa surface d'attaque, avec ou sans IA

- Le [guide d'hygiène informatique](https://messervices.cyber.gouv.fr/guides/guide-dhygiene-informatique) de l'ANSSI consacre un chapitre entier de ses 42 mesures à « connaître le système d'information ».
- Le [NCSC](https://www.ncsc.gov.uk/blogs/10-questions-ask-using-ai-models-find-vulnerabilities), l'agence britannique, conseille à qui veut chercher ses vulnérabilités avec un modèle d'IA de définir d'abord ce qu'il veut obtenir, de prévoir comment corriger ce qui sera trouvé, de commencer par la surface exposée sur Internet et de faire vérifier les résultats à la fois par l'IA et par des personnes. Il cite parmi les risques la fuite d'informations, la conservation des données et les droits accordés au modèle.
- L'ANSSI, dans ses [recommandations pour un système d'IA générative](https://messervices.cyber.gouv.fr/guides/recommandations-de-securite-pour-un-systeme-dia-generative) (2024), demande de proscrire les outils d'IA générative sur Internet pour un usage professionnel impliquant des données sensibles (R34), d'héberger le système d'IA dans des environnements de confiance (R11) et de proscrire son usage automatisé pour des actions critiques sur le système d'information (R9).

Appliquées à l'analyse de sa propre surface d'attaque, qui manipule par nature des informations sensibles, ces recommandations conduisent à une IA hébergée dans un environnement de confiance, dont les résultats sont vérifiés par des personnes avant toute action.

### En cas d'attaque

[17Cyber](https://www.17cyber.gouv.fr), le service de la Police nationale, de la Gendarmerie nationale et de Cybermalveillance.gouv.fr, propose un diagnostic en ligne, des conseils, le signalement et le dépôt de plainte. En cas d'urgence, appelez le 17 ou le 112.

## Méthode

Les victimes ont été relevées mois par mois, en croisant quatre familles de sources : les communications des organisations, la presse générale, régionale et spécialisée, les revendications des groupes de rançongiciels relevées par RansomLook, et Have I Been Pwned. Chaque victime reçoit un niveau de preuve, du plus fort au plus faible : confirmée par l'organisation, rapportée par la presse, revendiquée seulement. La mention « revendication relayée par ZATAZ » signale une revendication reprise par ce média spécialisé.

Un organisme touché par des incidents distincts peut compter plusieurs fois : c'est le cas de la DGFiP. La catégorie « État et administrations » réunit les ministères, les opérateurs et établissements publics nationaux, et les institutions comme l'Assemblée nationale.

Un article qui ne fait que reprendre une autre source, sans rien y ajouter, ne compte pas comme une source supplémentaire. Les signalements qui ne reposent que sur des sites de veille ou des agrégateurs (48), ou sur un seul observatoire sans autre source trouvée (746), ne sont pas repris : aucune source indépendante ne les confirme à ce jour.

La recherche et le tri ont été assistés par l'IA, sans vérification une à une : ouvrez les sources avant toute réutilisation. Le secteur est déduit du nom et des sources. La presse de janvier à avril est moins complète que celle des mois suivants.

Une organisation qui conteste sa présence sur la carte peut nous écrire depuis la [page contact](/contact) pour demander une correction ou un retrait.

Le jeu de données est publié sous licence [Creative Commons BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr) : vous pouvez le réutiliser en citant Meridian Synergy, ainsi que RansomLook et Have I Been Pwned.
