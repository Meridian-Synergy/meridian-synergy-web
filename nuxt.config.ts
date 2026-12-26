import { fileURLToPath } from 'node:url'
import { readdirSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'

function contentSlugs(dir: string): string[] {
  try { return readdirSync(dir).map(f => f.replace('.md', '')) } catch { return [] }
}

const frServices  = contentSlugs('./content/fr/services')
const enServices  = contentSlugs('./content/en/services')
const frUseCases  = contentSlugs('./content/fr/cas-usage')
const enUseCases  = contentSlugs('./content/en/cas-usage')
const drones      = contentSlugs('./content/fr/drones')
const frDossiers  = contentSlugs('./content/fr/dossiers')
const enDossiers  = contentSlugs('./content/en/dossiers')
const frGuides    = contentSlugs('./content/fr/guides')
const enGuides    = contentSlugs('./content/en/guides')

export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/fonts',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
  ],

  // Les polices sont téléchargées au build et servies depuis notre domaine.
  // AVANT : une feuille de style et six fichiers demandés à fonts.googleapis.com et
  // fonts.gstatic.com AU CHARGEMENT, donc avant que le bandeau de consentement ne
  // s'affiche (mesuré à 0,51 s). Cela transmettait l'IP du visiteur à un tiers sans
  // son accord : 100 Ko sur les 261 Ko de la page d'accueil, et deux domaines de plus
  // dans la chaîne. Une police n'est pas un cookie, donc le bandeau ne la couvrait pas.
  // Cf. LG München I, 20.01.2022, 3 O 17493/20.
  fonts: {
    // ⚠️ Sans cette ligne, le module ne produit RIEN et les polices disparaissent :
    // il ne traite par défaut que les variables `--font-*`, or le design system
    // déclare ses familles dans `--ms-font-display`, `--ms-font-body`, etc.
    // Vérifié au build : 0 fichier .woff2 et 0 @font-face générés avant correction.
    processCSSVariables: 'ms-font',
    families: [
      { name: 'Barlow', provider: 'google', weights: [400, 600, 700, 800], styles: ['normal', 'italic'] },
      { name: 'Barlow Condensed', provider: 'google', weights: [500, 600] },
      { name: 'Space Mono', provider: 'google', weights: [400] },
    ],
  },

  site: {
    url: 'https://meridian-synergy.com',
    name: 'Meridian Synergy',
    defaultLocale: 'fr',
    // GitHub Pages serves directory URLs with a trailing slash (and 301s the
    // no-slash form to it). Generate canonical/og/sitemap WITH the slash so they
    // match the served URL — otherwise every canonical/sitemap entry points to a
    // redirecting URL (GSC "page with redirect" / "duplicate").
    trailingSlash: true,
  },

  sitemap: {
    sitemaps: false,
    includeAppSources: false,
    exclude: ['/fr', '/fr/**'],
    urls: [
      // Homepages
      { loc: '/',    priority: 1.0, changefreq: 'monthly' },
      { loc: '/en/', priority: 1.0, changefreq: 'monthly' },
      // Conseil & Architecture pillar
      { loc: '/conseil/',    priority: 0.9, changefreq: 'monthly' },
      { loc: '/en/consulting/', priority: 0.9, changefreq: 'monthly' },
      { loc: '/contexte-entreprise-ia/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/enterprise-context-ai/', priority: 0.8, changefreq: 'monthly' },
      // Offer + guides for SME owners, in both locales
      { loc: '/audit-de-site/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/website-audit/', priority: 0.8, changefreq: 'monthly' },
      ...frGuides.map(s => ({ loc: `/guides/${s}`, priority: 0.7, changefreq: 'monthly' as const })),
      ...enGuides.map(s => ({ loc: `/en/guides/${s}`, priority: 0.7, changefreq: 'monthly' as const })),
      // Machine-facing reference page — English only, single URL
      { loc: '/en/ai-instructions/', priority: 0.5, changefreq: 'monthly' },
      // Dossiers hub (editorial arm of the Conseil pillar)
      { loc: '/dossiers/',   priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/insights/', priority: 0.8, changefreq: 'monthly' },
      // Dossiers pages
      ...frDossiers.map(s => ({ loc: `/dossiers/${s}`, priority: 0.8, changefreq: 'monthly' as const })),
      ...enDossiers.map(s => ({ loc: `/en/insights/${s}`, priority: 0.8, changefreq: 'monthly' as const })),
      // Produits pillar
      { loc: '/produits/',   priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/products/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/produits/waypoint360/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/products/waypoint360/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/produits/kom360/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/products/kom360/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/produits/productbuilder360/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/products/productbuilder360/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/product-builder/', priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/product-builder/', priority: 0.8, changefreq: 'monthly' },
      // Services hub
      { loc: '/services/',    priority: 0.9, changefreq: 'monthly' },
      { loc: '/en/services/', priority: 0.9, changefreq: 'monthly' },
      // Services pages
      ...frServices.map(s => ({ loc: `/services/${s}`,    priority: 0.8, changefreq: 'monthly' as const })),
      ...enServices.map(s => ({ loc: `/en/services/${s}`, priority: 0.8, changefreq: 'monthly' as const })),
      // Use cases hub
      { loc: '/cas-usage/',   priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/use-case/', priority: 0.8, changefreq: 'monthly' },
      // Use cases pages
      ...frUseCases.map(s => ({ loc: `/cas-usage/${s}`,    priority: 0.7, changefreq: 'monthly' as const })),
      ...enUseCases.map(s => ({ loc: `/en/use-case/${s}`,  priority: 0.7, changefreq: 'monthly' as const })),
      // Drones branch landing (repurposed from the former fleet index)
      { loc: '/drones/',    priority: 0.8, changefreq: 'monthly' },
      { loc: '/en/drones/', priority: 0.8, changefreq: 'monthly' },
      // Fleet hub (moved out of /drones)
      { loc: '/flotte/',   priority: 0.6, changefreq: 'monthly' },
      { loc: '/en/fleet/', priority: 0.6, changefreq: 'monthly' },
      // Fleet detail pages
      ...drones.map(s => ({ loc: `/flotte/${s}`,   priority: 0.5, changefreq: 'monthly' as const })),
      ...drones.map(s => ({ loc: `/en/fleet/${s}`, priority: 0.5, changefreq: 'monthly' as const })),
      // About
      { loc: '/a-propos/', priority: 0.5, changefreq: 'yearly' },
      { loc: '/en/about/', priority: 0.5, changefreq: 'yearly' },
      // Contact
      { loc: '/contact/',    priority: 0.6, changefreq: 'yearly' },
      { loc: '/en/contact/', priority: 0.6, changefreq: 'yearly' },
      // Legal
      { loc: '/mentions-legales/',  priority: 0.2, changefreq: 'yearly' },
      { loc: '/en/legal-notice/',   priority: 0.2, changefreq: 'yearly' },
    ],
  },

  alias: {
    '@meridian-synergy/ui': fileURLToPath(new URL('./lib/ui.ts', import.meta.url)),
  },

  app: {
    head: {
      meta: [
        { property: 'og:site_name', content: 'Meridian Synergy' },
        { property: 'og:image', content: 'https://meridian-synergy.com/og-default.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://meridian-synergy.com/og-default.png' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },

  build: {
    transpile: ['meridian-synergy-ui'],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  nitro: {
    preset: 'github-pages',
    prerender: {
      failOnError: false,
      crawlLinks: true,
      routes: [
        // Static pages — FR (default) + EN
        '/', '/en/',
        '/conseil/', '/en/consulting/',
        '/dossiers/', '/en/insights/',
        '/en/ai-instructions/',
        '/audit-de-site/', '/en/website-audit/',
        ...frGuides.map(s => `/guides/${s}`),
        ...enGuides.map(s => `/en/guides/${s}`),
        '/produits/', '/en/products/',
        '/produits/waypoint360/', '/en/products/waypoint360/',
        '/produits/kom360/', '/en/products/kom360/',
        '/produits/productbuilder360/', '/en/products/productbuilder360/',
        '/product-builder/', '/en/product-builder/',
        '/contexte-entreprise-ia/', '/en/enterprise-context-ai/',
        '/services/', '/en/services/',
        '/cas-usage/', '/en/use-case/',
        '/drones/', '/en/drones/',
        '/flotte/', '/en/fleet/',
        '/a-propos/', '/en/about/',
        '/contact/', '/en/contact/',
        '/mentions-legales/', '/en/legal-notice/',
        // Dynamic content — dossiers
        ...frDossiers.map(s => `/dossiers/${s}`),
        ...enDossiers.map(s => `/en/insights/${s}`),
        // Dynamic content — services
        ...frServices.map(s => `/services/${s}`),
        ...enServices.map(s => `/en/services/${s}`),
        // Dynamic content — use cases
        ...frUseCases.map(s => `/cas-usage/${s}`),
        ...enUseCases.map(s => `/en/use-case/${s}`),
        // Dynamic content — fleet (same content slugs FR/EN, served under /flotte + /fleet)
        ...drones.map(s => `/flotte/${s}`),
        ...drones.map(s => `/en/fleet/${s}`),
      ],
    },
  },

  routeRules: {
    // Umbrella refonte: fleet moved from /drones/[slug] to /flotte/[slug]
    // (/drones is now the drone branch landing). 301 old fleet URLs, both locales
    // and trailing-slash variants (GitHub Pages serves the trailing-slash form).
    ...Object.fromEntries(drones.flatMap(s => [
      [`/drones/${s}`,     { redirect: { to: `/flotte/${s}`,    statusCode: 301 } }],
      [`/drones/${s}/`,    { redirect: { to: `/flotte/${s}`,    statusCode: 301 } }],
      [`/en/drones/${s}`,  { redirect: { to: `/en/fleet/${s}`,  statusCode: 301 } }],
      [`/en/drones/${s}/`, { redirect: { to: `/en/fleet/${s}`,  statusCode: 301 } }],
    ])),
    // Services: EN slugs differ from FR — redirect stray FR slugs on EN
    '/en/services/audit-thermique':          { redirect: { to: '/en/services/thermal-inspection',      statusCode: 301 } },
    '/en/services/securite-surveillance':    { redirect: { to: '/en/services/security-surveillance',   statusCode: 301 } },
    '/en/services/topographie-cartographie': { redirect: { to: '/en/services/topography-mapping',      statusCode: 301 } },
    '/en/services/inspection-infrastructure':{ redirect: { to: '/en/services/infrastructure-inspection', statusCode: 301 } },
    // Legacy: /en/cas-usage/* → /en/use-case/* (hub and old cross-locale redirects)
    '/en/cas-usage':                              { redirect: { to: '/en/use-case',                              statusCode: 301 } },
    '/en/cas-usage/cover-crops':                  { redirect: { to: '/en/use-case/cover-crops',                  statusCode: 301 } },
    '/en/cas-usage/solar-panels':                 { redirect: { to: '/en/use-case/solar-panels',                 statusCode: 301 } },
    '/en/cas-usage/wind-turbine-inspection':      { redirect: { to: '/en/use-case/wind-turbine-inspection',      statusCode: 301 } },
    '/en/cas-usage/construction-monitoring':      { redirect: { to: '/en/use-case/construction-monitoring',      statusCode: 301 } },
    '/en/cas-usage/vineyard-ndvi':                { redirect: { to: '/en/use-case/vineyard-ndvi',                statusCode: 301 } },
    '/en/cas-usage/real-estate-aerial':           { redirect: { to: '/en/use-case/real-estate-aerial',           statusCode: 301 } },
    '/en/cas-usage/building-thermal-inspection':  { redirect: { to: '/en/use-case/building-thermal-inspection',  statusCode: 301 } },
    '/en/cas-usage/heat-network-inspection':      { redirect: { to: '/en/use-case/heat-network-inspection',      statusCode: 301 } },
    '/en/cas-usage/power-line-inspection':        { redirect: { to: '/en/use-case/power-line-inspection',        statusCode: 301 } },
    '/en/cas-usage/bridge-inspection':            { redirect: { to: '/en/use-case/bridge-inspection',            statusCode: 301 } },
    '/en/cas-usage/industrial-chimney-inspection':{ redirect: { to: '/en/use-case/industrial-chimney-inspection',statusCode: 301 } },
    '/en/cas-usage/quarry-3d-modelling':          { redirect: { to: '/en/use-case/quarry-3d-modelling',          statusCode: 301 } },
    '/en/cas-usage/cadastral-survey':             { redirect: { to: '/en/use-case/cadastral-survey',             statusCode: 301 } },
    '/en/cas-usage/crop-spraying':                { redirect: { to: '/en/use-case/crop-spraying',                statusCode: 301 } },
    '/en/cas-usage/industrial-site-surveillance': { redirect: { to: '/en/use-case/industrial-site-surveillance', statusCode: 301 } },
    '/en/cas-usage/event-coverage':               { redirect: { to: '/en/use-case/event-coverage',               statusCode: 301 } },
    // Cross-locale: FR slug on EN → correct EN slug on /en/use-case/
    '/en/use-case/couverts-vegetaux':             { redirect: { to: '/en/use-case/cover-crops',                  statusCode: 301 } },
    '/en/use-case/panneaux-solaires':             { redirect: { to: '/en/use-case/solar-panels',                 statusCode: 301 } },
    '/en/use-case/inspection-eoliennes':          { redirect: { to: '/en/use-case/wind-turbine-inspection',      statusCode: 301 } },
    '/en/use-case/suivi-chantier':                { redirect: { to: '/en/use-case/construction-monitoring',      statusCode: 301 } },
    '/en/use-case/viticulture-ndvi':              { redirect: { to: '/en/use-case/vineyard-ndvi',                statusCode: 301 } },
    '/en/use-case/prise-de-vue-immobilier':       { redirect: { to: '/en/use-case/real-estate-aerial',           statusCode: 301 } },
    '/en/use-case/audit-thermique-batiments':     { redirect: { to: '/en/use-case/building-thermal-inspection',  statusCode: 301 } },
    '/en/use-case/reseaux-chaleur':               { redirect: { to: '/en/use-case/heat-network-inspection',      statusCode: 301 } },
    '/en/use-case/pylones-electriques':           { redirect: { to: '/en/use-case/power-line-inspection',        statusCode: 301 } },
    '/en/use-case/ponts-ouvrages-art':            { redirect: { to: '/en/use-case/bridge-inspection',            statusCode: 301 } },
    '/en/use-case/cheminees-industrielles':       { redirect: { to: '/en/use-case/industrial-chimney-inspection',statusCode: 301 } },
    '/en/use-case/modelisation-3d-carrieres':     { redirect: { to: '/en/use-case/quarry-3d-modelling',          statusCode: 301 } },
    '/en/use-case/releve-cadastral':              { redirect: { to: '/en/use-case/cadastral-survey',             statusCode: 301 } },
    '/en/use-case/epandage-phytosanitaire':       { redirect: { to: '/en/use-case/crop-spraying',                statusCode: 301 } },
    '/en/use-case/surveillance-sites-industriels':{ redirect: { to: '/en/use-case/industrial-site-surveillance', statusCode: 301 } },
    '/en/use-case/couverture-evenementielle':     { redirect: { to: '/en/use-case/event-coverage',               statusCode: 301 } },
    // Cross-locale: EN slug on FR /cas-usage/ → correct FR slug
    '/cas-usage/cover-crops':                { redirect: { to: '/cas-usage/couverts-vegetaux',           statusCode: 301 } },
    '/cas-usage/solar-panels':               { redirect: { to: '/cas-usage/panneaux-solaires',           statusCode: 301 } },
    '/cas-usage/wind-turbine-inspection':    { redirect: { to: '/cas-usage/inspection-eoliennes',        statusCode: 301 } },
    '/cas-usage/construction-monitoring':    { redirect: { to: '/cas-usage/suivi-chantier',              statusCode: 301 } },
    '/cas-usage/vineyard-ndvi':              { redirect: { to: '/cas-usage/viticulture-ndvi',            statusCode: 301 } },
    '/cas-usage/real-estate-aerial':         { redirect: { to: '/cas-usage/prise-de-vue-immobilier',    statusCode: 301 } },
    '/cas-usage/building-thermal-inspection':{ redirect: { to: '/cas-usage/audit-thermique-batiments',  statusCode: 301 } },
    '/cas-usage/heat-network-inspection':    { redirect: { to: '/cas-usage/reseaux-chaleur',            statusCode: 301 } },
    '/cas-usage/power-line-inspection':      { redirect: { to: '/cas-usage/pylones-electriques',        statusCode: 301 } },
    '/cas-usage/bridge-inspection':          { redirect: { to: '/cas-usage/ponts-ouvrages-art',         statusCode: 301 } },
    '/cas-usage/industrial-chimney-inspection':{ redirect: { to: '/cas-usage/cheminees-industrielles',  statusCode: 301 } },
    '/cas-usage/quarry-3d-modelling':        { redirect: { to: '/cas-usage/modelisation-3d-carrieres',  statusCode: 301 } },
    '/cas-usage/cadastral-survey':           { redirect: { to: '/cas-usage/releve-cadastral',           statusCode: 301 } },
    '/cas-usage/crop-spraying':              { redirect: { to: '/cas-usage/epandage-phytosanitaire',    statusCode: 301 } },
    '/cas-usage/industrial-site-surveillance':{ redirect: { to: '/cas-usage/surveillance-sites-industriels', statusCode: 301 } },
    '/cas-usage/event-coverage':             { redirect: { to: '/cas-usage/couverture-evenementielle',  statusCode: 301 } },
    // EN slugs for About / Legal notice (were served with the FR slug and are
    // already indexed by Google under /en/a-propos + /en/mentions-legales).
    '/en/a-propos':           { redirect: { to: '/en/about',        statusCode: 301 } },
    '/en/a-propos/':          { redirect: { to: '/en/about',        statusCode: 301 } },
    '/en/mentions-legales':   { redirect: { to: '/en/legal-notice', statusCode: 301 } },
    '/en/mentions-legales/':  { redirect: { to: '/en/legal-notice', statusCode: 301 } },
    // Trailing-slash variants — GSC-reported missing rules
    '/en/services/audit-thermique/':              { redirect: { to: '/en/services/thermal-inspection',       statusCode: 301 } },
    '/en/cas-usage/solar-panels/':                { redirect: { to: '/en/use-case/solar-panels',             statusCode: 301 } },
    '/en/cas-usage/building-thermal-inspection/': { redirect: { to: '/en/use-case/building-thermal-inspection', statusCode: 301 } },
    '/en/cas-usage/industrial-chimney-inspection/':{ redirect: { to: '/en/use-case/industrial-chimney-inspection', statusCode: 301 } },
    '/en/use-case/audit-thermique-batiments/':    { redirect: { to: '/en/use-case/building-thermal-inspection', statusCode: 301 } },
    '/en/use-case/cheminees-industrielles/':      { redirect: { to: '/en/use-case/industrial-chimney-inspection', statusCode: 301 } },
    '/cas-usage/building-thermal-inspection/':    { redirect: { to: '/cas-usage/audit-thermique-batiments',  statusCode: 301 } },
    '/cas-usage/industrial-chimney-inspection/':  { redirect: { to: '/cas-usage/cheminees-industrielles',    statusCode: 301 } },
  },

  components: {
    dirs: [{ path: '~/components', pathPrefix: false }],
  },

  i18n: {
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français' },
      { code: 'en', language: 'en-US', name: 'English' },
    ],
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'ms-locale',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'fr',
    },
    vueI18n: './i18n.config.ts',
    bundle: { optimizeTranslationDirective: false },
    customRoutes: 'config',
    pages: {
      'cas-usage/index': { fr: '/cas-usage', en: '/use-case' },
      'cas-usage/[slug]': { fr: '/cas-usage/[slug]', en: '/use-case/[slug]' },
      // Umbrella refonte — localized slugs for the new pillars
      'conseil': { fr: '/conseil', en: '/consulting' },
      // English-only reference page for AI systems. It lives on the ENGLISH path, not
      // the default-locale one: @nuxtjs/i18n sets <html lang> from the route's locale
      // and a page-level useHead cannot override it (tried at 'high' and 'critical'
      // priority). Serving English prose under the FR locale would declare
      // lang="fr-FR" on it. `fr: false` removes the French variant, so it exists once.
      // Traduites dans les deux langues par cohérence de site, même là où l'anglais
      // n'a pas d'audience propre. Seule /ai-instructions déroge, ci-dessous.
      'audit-de-site': { fr: '/audit-de-site', en: '/website-audit' },
      'guides/[slug]': { fr: '/guides/[slug]', en: '/guides/[slug]' },
      'ai-instructions': { fr: false },
      'dossiers/index': { fr: '/dossiers', en: '/insights' },
      'dossiers/[slug]': { fr: '/dossiers/[slug]', en: '/insights/[slug]' },
      'produits/index': { fr: '/produits', en: '/products' },
      'produits/waypoint360': { fr: '/produits/waypoint360', en: '/products/waypoint360' },
      'produits/kom360': { fr: '/produits/kom360', en: '/products/kom360' },
      'produits/productbuilder360': { fr: '/produits/productbuilder360', en: '/products/productbuilder360' },
      // Same English term in both locales: "Product Builder" is the market name
      'product-builder': { fr: '/product-builder', en: '/product-builder' },
      'contexte-entreprise-ia': { fr: '/contexte-entreprise-ia', en: '/enterprise-context-ai' },
      // Fleet moved out of /drones (now the drone branch landing) to /flotte
      'flotte/index': { fr: '/flotte', en: '/fleet' },
      'flotte/[slug]': { fr: '/flotte/[slug]', en: '/fleet/[slug]' },
      // These two shipped with the FR slug on /en/ (untranslated URL indexed by
      // Google). EN slugs match the existing CTA labels: nav.about "About",
      // footer.legal "Legal notice".
      'a-propos': { fr: '/a-propos', en: '/about' },
      'mentions-legales': { fr: '/mentions-legales', en: '/legal-notice' },
    },
  },

  css: ['~/assets/css/main.css'],

  compatibilityDate: '2025-01-01',
})
