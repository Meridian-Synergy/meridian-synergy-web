---
title: "Cyberattaques 2026 : la carte des victimes liées à la France"
description: "735 organisations liées à la France victimes d'une cyberattaque en 2026, chacune avec ses sources et son niveau de preuve."
metaTitle: "Cyberattaques 2026 : carte des victimes"
kind: "dossier"
order: 5
translationKey: "cyberattacks-france-2026"
publishedAt: "2026-12-27"
updatedAt: "2026-12-27"
image: "/images/dossiers/cyberattaques-france-2026.png"
relatedDossiers: []
dataset:
  name: "Organisations liées à la France victimes d'une cyberattaque en 2026"
  description: "735 victimes relevées du 1er janvier au 27 décembre 2026, chacune avec ses sources et un niveau de preuve (organisation, presse, revendication)."
  contentUrl: "/data/cyberattaques-france-2026.json"
  temporalCoverage: "2026-01-01/2026-12-27"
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
    date: "2026-12-27"
  - label: "Have I Been Pwned, base des fuites de données (CC BY 4.0)"
    url: "https://haveibeenpwned.com"
    date: "2026-12-27"
  - label: "Jeu de données de la carte, au format JSON (une source par victime)"
    url: "https://meridian-synergy.com/data/cyberattaques-france-2026.json"
    date: "2026-12-27"
---

Chaque étoile de cette carte est une organisation liée à la France, victime d'une cyberattaque rendue publique entre le 1er janvier et le 27 décembre 2026. Nous n'en avons retenu que celles qu'une source confirme : la communication de l'organisation elle-même, un article de presse, la base Have I Been Pwned, ou la revendication publiée par un groupe de rançongiciel.

::cyberattacks-map
::

## Ce que montre la carte

**735 organisations**, dont **301 confirmées par l'organisation** elle-même, **196 rapportées par la presse** et **238 seulement revendiquées par les attaquants**. Une revendication n'est pas une preuve de compromission : elle est signalée comme telle, avec son lien.

**L'industrie et l'énergie forment l'amas le plus dense (107 victimes)**, devant les collectivités (84) et le numérique (72). Les rançongiciels y dominent : ce sont souvent des entreprises de taille moyenne, revendiquées par un groupe sans qu'aucun article ne suive.

**Les collectivités et l'État totalisent 148 victimes**, dont 89 confirmées par l'organisation. Le secteur public communique davantage que le privé, souvent parce que la fuite concerne des usagers qu'il faut prévenir.

**Un prestataire peut faire des dizaines de victimes.** Les points orange relient les clients touchés par la même brèche : Almerys, le tiers payant des mutuelles, en relie 13 ; Vivaticket, la billetterie des musées, 11 ; Opper, le gestionnaire d'abonnements de la presse, 10. Une seule faille chez un sous-traitant suffit à exposer toute sa clientèle.

**Décembre est le mois le plus chargé (124 victimes)**, devant août (87). La frise sous la carte rejoue l'année jour par jour.

## Méthode

Les victimes ont été relevées mois par mois, en croisant quatre familles de sources : les communications des organisations, la presse générale, régionale et spécialisée, les revendications des groupes de rançongiciels relevées par RansomLook, et Have I Been Pwned. Chaque victime reçoit un niveau de preuve, du plus fort au plus faible : confirmée par l'organisation, rapportée par la presse, revendiquée seulement. La mention « revendication relayée par ZATAZ » signale une revendication reprise par ce média spécialisé.

Un article qui ne fait que reprendre une autre source, sans rien y ajouter, ne compte pas comme une source supplémentaire. Les signalements qui ne reposent que sur des sites de veille ou des agrégateurs (48), ou sur un seul observatoire sans autre source trouvée (746), ne sont pas repris : aucune source indépendante ne les confirme à ce jour.

La recherche et le tri ont été assistés par l'IA, sans vérification une à une : ouvrez les sources avant toute réutilisation. Le secteur est déduit du nom et des sources. La presse de janvier à avril est moins complète que celle des mois suivants.

Une organisation qui conteste sa présence sur la carte peut nous écrire depuis la [page contact](/contact) pour demander une correction ou un retrait.

Le jeu de données est publié sous licence [Creative Commons BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr) : vous pouvez le réutiliser en citant Meridian Synergy, ainsi que RansomLook et Have I Been Pwned.
