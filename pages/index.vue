<script setup lang="ts">
const { t } = useI18n()

const ORGANIZATION_ID = 'https://meridian-synergy.com/#organization'

useSeoMeta({
  title:       t('home.meta.title'),
  description: t('home.meta.description'),
  ogTitle:     'Meridian Synergy',
  ogImage:     '/og-default.png',
})

useHead({ titleTemplate: '%s' })

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        // Stable node id: product pages and the product sites (waypoint360.eu,
        // kom360.com, productbuilder360.io) reference this exact entity as their publisher.
        '@id': ORGANIZATION_ID,
        name: 'Meridian Synergy',
        url: 'https://meridian-synergy.com',
        logo: 'https://meridian-synergy.com/android-chrome-512x512.png',
        email: 'contact@meridian-synergy.com',
        telephone: '+33766974874',
        description: 'Meridian Synergy : conseil et architecture d\'entreprise, opérateur drone certifié DGAC et éditeur des produits SaaS Waypoint360, Kom360 et ProductBuilder360. Du cadrage à la réalisation.',
        // Stays exhaustive on purpose: `sameAs` confirms the entity's identity to
        // search engines and is not user-facing, so accounts hidden from the UI
        // (see lib/socials.ts) must remain listed here.
        sameAs: [
          'https://www.linkedin.com/company/meridian-synergy/',
          'https://www.instagram.com/meridian.synergy',
          'https://www.tiktok.com/@meridian.synergy',
          'https://www.youtube.com/@meridian.synergy',
        ],
        // Membership since December 2026 (shown on /a-propos and in the footer).
        memberOf: {
          '@type': 'Organization',
          name: 'La French Tech Bourgogne-Franche-Comté',
          url: 'https://lafrenchtechbfc.fr/',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+33766974874',
          contactType: 'customer service',
          availableLanguage: ['French', 'English'],
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Waypoint360',
        url: 'https://waypoint360.eu',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        publisher: { '@id': ORGANIZATION_ID },
        description: t('waypoint360Page.meta.description'),
        offers: {
          '@type': 'Offer',
          price: '5',
          priceCurrency: 'EUR',
          description: 'Essai gratuit disponible',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Kom360',
        url: 'https://kom360.com',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        publisher: { '@id': ORGANIZATION_ID },
        description: t('kom360Page.meta.description'),
        offers: {
          '@type': 'Offer',
          price: '5',
          priceCurrency: 'EUR',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'ProductBuilder360',
        url: 'https://productbuilder360.io',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        publisher: { '@id': ORGANIZATION_ID },
        description: t('productbuilder360Page.meta.description'),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Meridian Synergy',
        url: 'https://meridian-synergy.com',
      },
    ]),
  }],
})
</script>

<template>
  <div>
    <UmbrellaHero />
    <PillarsSection />
  </div>
</template>
