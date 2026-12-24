# Meridian Synergy — Backlog des propositions Claude

> **Statut : propositions — NON validées, NON planifiées.** Créé le 2026-08-21
> (`meridian-synergy-web` à `0bf3309`, 80 URL au sitemap).
> Chaque item attend un **« go » explicite**. Rien ici n'est engagé.
>
> **Ne pas dupliquer.** Les sujets tracés ailleurs ne sont pas repris ici :
> - **Actions SEO livrées, hypothèses, mesures** : [`MERIDIAN_SEO_LOG.md`](MERIDIAN_SEO_LOG.md).
>   ⛔ Le suivi GSC y est **abandonné** depuis le 2026-08-21 — ne pas relancer les verdicts.
> - **Arborescence et voix éditoriale** : [`refonte-ombrelle/CADRAGE.md`](refonte-ombrelle/CADRAGE.md).
> - **CSP et consentement** : [`security/2026-07-strict-csp-and-ga4.md`](security/2026-07-strict-csp-and-ga4.md).
> - **Conventions réutilisables** (SEO, SEO IA, audit client) : `POC_PLAYBOOK/11`, `20`, `16`.
>   Un item qui vaut pour tous les projets va dans le PLAYBOOK, pas ici.
>
> Convention item : **prio · effort · pourquoi · done**.
> Prio : **P0** (dette structurante / risque), **P1** (fort levier), **P2** (confort).
> Effort : **S** (< ½ j) · **M** (½–2 j) · **L** (> 2 j).
>
> **Déclencheur de nettoyage** : revue périodique — promouvoir, ou supprimer. Un backlog non
> revu est un cimetière, et un cimetière fait perdre confiance dans les autres docs.

---

## Vue d'ensemble

| # | Sujet | Prio | Effort | Bloqué par |
|---|---|---|---|---|
| ~~G1~~ | ~~Page fiche Google~~ — **LIVRÉE le 2026-08-22** | — | — | — |
| T1 | Titre de marque doublé sur `/conseil` et `/services` | P2 | S | — |
| T2 | Stubs de redirection — **services corrigés**, cas d'usage restants | ~~P2~~ **P1** | M | — |
| NC1 | Contenu périmé après navigation par lien (Nuxt Content, cache du navigateur) | P1 | S | — |
| PB1 | Fiche produit ProductBuilder360 sous `/produits/`, liée au site productbuilder360.io | P1 | S | Mise en ligne de productbuilder360.io (lot W6) |

---

### ~~G1~~ — Guide fiche d'établissement Google · **LIVRÉ le 2026-08-22**

Livré en `/guides/fiche-google-entreprise/` ↔ `/en/guides/google-business-profile/`.

⚠️ **Deux erreurs de cette fiche de backlog, relevées par Denis à la reprise** — à ne pas
reproduire sur les items suivants :

1. J'avais écrit l'URL **à la racine**, `/fiche-google-entreprise/`. Faux : la page a la même
   audience et le même rôle que les autres guides, elle appartient au conteneur `/guides/`.
   Vérifier le conteneur avant d'écrire une URL dans un backlog.
2. J'avais écrit « **FR seul, `en: false` comme les guides** ». Périmé le soir même : les guides
   sont devenus bilingues sur demande de Denis, par cohérence de site. Un backlog écrit la veille
   peut décrire un état qui n'existe plus — **relire l'état réel avant d'exécuter**, pas la fiche.

Le déclencheur, lui, a bien joué son rôle : la page attendait que la fiche de Meridian soit en
ligne, elle l'était, et elle a pu être écrite en parlant de la catégorie « Consultant informatique »
réellement choisie.

### T1 — Titre de marque doublé sur `/conseil` et `/services` · P2 · S

**Pourquoi.** `@nuxtjs/seo` ajoute ` | Meridian Synergy` au `<title>`, et ces deux pages
portent déjà la marque dans leur clé i18n. Mesuré en production : `/conseil` sort à
**82 caractères** — « Conseil & Architecture d'entreprise — Meridian Synergy | Meridian
Synergy » — et `/services` à 56. Au-delà de la répétition, `/conseil` dépasse largement le
budget de 60 caractères et sera tronquée en résultats de recherche.

**Done.** Retirer la marque des deux clés `meta.title`, ou poser un `metaTitle` comme sur les
dossiers. Un `quickfix`, une ligne par page.

---

### T2 — Stubs de redirection · ~~P2~~ **P1** · M · services **corrigés le 2026-08-21**

⚠️ **Requalifié P0→P1 après mesure.** Ces stubs n'étaient pas cosmétiques : ils
**excluaient silencieusement quatre vraies pages anglaises du sitemap**. Mesuré avant
correction : `/services` déclarait **7 URL FR pour 3 EN**, alors que six pages anglaises de
~41 Ko existaient au build. Les deux seules déclarées — `agriculture-viticulture` et
`video-cinema` — étaient précisément celles dont les slugs FR et EN sont identiques, donc
sans redirection.

**Cause, établie par test et non par déduction.** Première hypothèse — les redirections
`/en/services/<slug-FR>` — **fausse** : leur retrait ne ramenait aucune page. C'est l'inverse :
une clé `routeRules` côté FR portant un slug EN (`/services/thermal-inspection`) est
**re-préfixée par i18n** en `/en/services/thermal-inspection`, où elle entre en collision avec
la vraie page, que le module de sitemap écarte alors comme redirection. ⚠️ Et il faut retirer
**les deux formes**, avec et sans barre oblique finale : n'en retirer qu'une laissait
`thermal-inspection` absente là où les trois autres revenaient.

**Fait** : `translationKey` posé sur les 12 fichiers de services, `setI18nParams` dans
`pages/services/[slug].vue`, et les 4 redirections `/services/<slug-EN>` retirées. Sitemap
83 → **87**, les 6 services EN déclarés, hreflang appariés dans les deux sens.

**Reste** : les **16 redirections de `cas-usage`**, de même forme. ⚠️ **Aucun dommage mesuré
de leur côté** — les 17 pages EN de cas d'usage sont bien au sitemap. Ne pas les traiter par
symétrie : la correction a un coût (voir ci-dessous) et aucun bénéfice constaté ici. À revoir
seulement si une mesure montre un manque.

⚠️ **Coût assumé de la correction, à connaître avant de refaire le geste ailleurs.** Les 4 URL
`/services/<slug-EN>` passent de redirection à **404 réel**. Elles étaient annoncées en
`hreflang` par les pages anglaises, donc possiblement indexées. C'est un écart délibéré à la
règle « jamais de route publique retirée sans 301 » du `CLAUDE.md` : ces URL n'ont jamais porté
de contenu, ce sont des stubs nés d'un défaut de hreflang, et l'hébergement statique ne permet
pas de garder la redirection sans reproduire l'exclusion du sitemap. Le suivi GSC étant
abandonné, **cette bascule ne sera pas observée**.

---

### NC1 · Contenu périmé affiché après une navigation par lien (Nuxt Content, cache du navigateur) · web · P1 · S

> Relevé le 2026-12-15 depuis Waypoint360, où le défaut a été vu en production et corrigé (web PR #965).
> Ici, `@nuxt/content` est en **3.13.0** ; 9 fichiers interrogent le contenu (67 contenus). Site statique (GitHub Pages) : toute navigation passe par le navigateur ; vérifier d'abord que le patch s'applique à la 3.13.0.

**Le défaut** (nuxt/content#3957, reproduit en amont sur la 3.17.0). Quand on arrive sur une page par un lien,
la requête est faite par le navigateur, dans un SQLite local, et la collection est gardée dans `localStorage`.
Le module écrit le numéro de version **avant** le contenu ; quand le quota (environ 5 millions de caractères
par site dans Chrome) déborde, le numéro neuf reste collé à un **ancien** contenu, servi ensuite pour toujours.
Symptôme chez Waypoint360 : cartes vides et titres d'octobre en décembre ; un F5 (rendu serveur) corrige.

**Le correctif.** La PR amont #3958 (fusionnée le 2026-12-10, **non publiée** au 15/12 : la 3.17.0 a encore le
défaut) écrit le contenu avant la version, rejette un cache dont la version écrite dans le contenu diffère
(ce qui répare les caches déjà corrompus) et corrige la concurrence des requêtes. Waypoint360 l'a portée par
`pnpm patch` : `waypoint360-web/patches/@nuxt__content@3.14.0.patch`, avec le test
`e2e/cache-contenu-perime.spec.ts` (contenu d'une autre collection posé sous la version actuelle ; rouge sans le
patch). pnpm 10 refuse l'installation si la version du module change (`ERR_PNPM_UNUSED_PATCH`) : le patch se
retire alors.

**À faire ici** : mesurer la taille des collections en cache après quelques pages (le risque grandit avec elle),
appliquer le même patch si le fichier `dist/runtime/internal/database.client.js` est identique à celui de la
3.14.0, sinon le porter ; ajouter le test. Ou attendre la version publiée qui contient #3958.

⚠️ **Pour prouver le rouge**, forcer la reconstruction : un script de construction qui ne regarde que les
fichiers du dépôt saute la construction quand seul `node_modules` change (vécu chez Waypoint360).

### PB1 · Fiche produit ProductBuilder360 sous `/produits/` · web · P1 · S

**Pourquoi.** Le site public de ProductBuilder360 (dépôt `productbuilder360-web`, domaine
`productbuilder360.io`) renvoie à son éditeur par le lien « Un produit Meridian Synergy ». Les
fiches `/produits/kom360` et `/produits/waypoint360` existent ; il n'y a pas de fiche pour
ProductBuilder360 (404 le 2026-12-24). En attendant, le lien vise la page de conseil
`/product-builder/`. Rédigé depuis une session ProductBuilder360 (écriture bornée à ce backlog).

**Done.** Une fiche `/produits/productbuilder360` (et ses traductions), au gabarit des deux
autres, qui mène à `https://productbuilder360.io` ; la constante `PUBLISHER_PRODUCT_URL` de
`productbuilder360-web/lib/publisher.ts` passe alors sur cette fiche. Bloqué par la mise en ligne
de productbuilder360.io.

