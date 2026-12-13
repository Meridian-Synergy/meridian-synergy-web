<script setup lang="ts">
import { MsPageHero, MsValueCard, MsButton } from '@meridian-synergy/ui'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('waypoint360Page.meta.title'),
  description: () => t('waypoint360Page.meta.description'),
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('breadcrumb.home'), item: 'https://meridian-synergy.com' },
      { name: t('nav.products'), item: 'https://meridian-synergy.com' + localePath('/produits') },
      { name: 'Waypoint360' },
    ],
  }),
])

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Waypoint360',
      url: 'https://waypoint360.eu',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      publisher: { '@type': 'Organization', '@id': 'https://meridian-synergy.com/#organization', name: 'Meridian Synergy', url: 'https://meridian-synergy.com' },
      description: t('waypoint360Page.meta.description'),
      offers: { '@type': 'Offer', price: '5', priceCurrency: 'EUR' },
    }),
  }],
})

const audiences = [
  { key: 'pros', icon: '<path d="M4 7h16v12H4zM9 7V5h6v2" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' },
  { key: 'public', icon: '<path d="M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' },
  { key: 'clients', icon: '<circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4.5-4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
  { key: 'hobby', icon: '<path d="M5 4h11l3 3v13H5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 10h8M8 14h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
] as const

const features = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'] as const
</script>

<template>
  <div>
    <MsPageHero
      :crumbs="[
        { label: t('breadcrumb.home'), href: localePath('/') },
        { label: t('nav.products'), href: localePath('/produits') },
        { label: 'Waypoint360' },
      ]"
      :badge="t('waypoint360Page.hero.badge')"
      :title="t('waypoint360Page.hero.title')"
      :desc="t('waypoint360Page.hero.desc')"
    />

    <section class="intro">
      <div class="container">
        <p class="intro-lead">{{ t('waypoint360Page.intro') }}</p>
        <div class="actions">
          <MsButton as="a" href="https://app.waypoint360.eu/auth/create-account" :label="t('waypoint360Page.ctaTrial')" variant="cta" size="lg" data-cta="trial" />
          <MsButton as="a" href="https://waypoint360.eu/" :label="t('waypoint360Page.ctaSite')" variant="secondary" size="lg" data-cta="site" />
        </div>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('waypoint360Page.audiences.title') }}</h2>
        <div class="grid">
          <MsValueCard
            v-for="a in audiences"
            :key="a.key"
            :title="t(`waypoint360Page.audiences.${a.key}.title`)"
            :desc="t(`waypoint360Page.audiences.${a.key}.desc`)"
            :icon="a.icon"
          />
        </div>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <h2 class="section-title">{{ t('waypoint360Page.features.title') }}</h2>
        <ul class="checklist">
          <li v-for="f in features" :key="f">{{ t(`waypoint360Page.features.${f}`) }}</li>
        </ul>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <div class="pricing">
          <h2 class="pricing-title">{{ t('waypoint360Page.pricing.title') }}</h2>
          <p class="pricing-text">{{ t('waypoint360Page.pricing.desc') }}</p>
          <a href="https://waypoint360.eu/tarifs" class="pricing-link">{{ t('waypoint360Page.pricing.link') }} →</a>
        </div>
      </div>
    </section>

    <!-- Meridian Synergy listed on the Waypoint360 marketplace -->
    <MarketplaceTeaser />
  </div>
</template>

<style scoped>
.container { max-width: 1000px; margin: 0 auto; padding: 0 24px; }

.intro { padding: 64px 0 48px; background: var(--ms-color-white); }
.intro-lead { font-size: 1.25rem; line-height: 1.7; color: var(--ms-color-navy); font-weight: 500; max-width: 760px; margin: 0 0 28px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }

.block { padding: 56px 0; background: var(--ms-color-white); }
.block--alt { background: var(--ms-color-bg); }
.section-title { font-family: var(--ms-font-display); font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 800; color: var(--ms-color-navy); letter-spacing: -0.02em; margin: 0 0 28px; }

.grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }

.checklist { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr; gap: 12px 32px; }
@media (min-width: 768px) { .checklist { grid-template-columns: repeat(2, 1fr); } }
.checklist li { position: relative; padding-left: 28px; font-size: 1rem; line-height: 1.6; color: var(--ms-color-navy); }
.checklist li::before { content: '✓'; position: absolute; left: 0; top: 0; font-weight: 700; color: var(--ms-color-sky-dark); }

.pricing {
  background: var(--ms-color-white);
  border: 1px solid var(--ms-color-border);
  border-left: 4px solid var(--ms-color-gold);
  border-radius: var(--ms-radius-lg);
  padding: 28px 32px;
}
.pricing-title { font-family: var(--ms-font-display); font-size: 1.375rem; font-weight: 800; color: var(--ms-color-navy); margin: 0 0 10px; }
.pricing-text { font-size: 1rem; line-height: 1.7; color: var(--ms-color-muted-strong); margin: 0 0 14px; }
.pricing-link { font-size: 0.9375rem; font-weight: 600; color: var(--ms-color-sky-dark); text-decoration: none; }
.pricing-link:hover { text-decoration: underline; }
</style>
