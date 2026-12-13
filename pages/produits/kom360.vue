<script setup lang="ts">
import { MsPageHero, MsValueCard, MsButton } from '@meridian-synergy/ui'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('kom360Page.meta.title'),
  description: () => t('kom360Page.meta.description'),
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('breadcrumb.home'), item: 'https://meridian-synergy.com' },
      { name: t('nav.products'), item: 'https://meridian-synergy.com' + localePath('/produits') },
      { name: 'Kom360' },
    ],
  }),
])

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Kom360',
      url: 'https://kom360.com',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      publisher: { '@type': 'Organization', '@id': 'https://meridian-synergy.com/#organization', name: 'Meridian Synergy', url: 'https://meridian-synergy.com' },
      description: t('kom360Page.meta.description'),
      offers: { '@type': 'Offer', price: '5', priceCurrency: 'EUR' },
    }),
  }],
})

const pillars = [
  { key: 'memory', icon: '<ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" stroke-width="2"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="currentColor" stroke-width="2"/>' },
  { key: 'recommendation', icon: '<path d="M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' },
  { key: 'measure', icon: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
] as const

const steps = ['s1', 's2', 's3', 's4'] as const
const nots = ['n1', 'n2', 'n3'] as const
</script>

<template>
  <div>
    <MsPageHero
      :crumbs="[
        { label: t('breadcrumb.home'), href: localePath('/') },
        { label: t('nav.products'), href: localePath('/produits') },
        { label: 'Kom360' },
      ]"
      :badge="t('kom360Page.hero.badge')"
      :title="t('kom360Page.hero.title')"
      :desc="t('kom360Page.hero.desc')"
    />

    <section class="intro">
      <div class="container">
        <p class="intro-lead">{{ t('kom360Page.intro') }}</p>
        <div class="actions">
          <MsButton as="a" href="https://app.kom360.com/" :label="t('kom360Page.ctaTrial')" variant="cta" size="lg" data-cta="trial" />
          <MsButton as="a" href="https://kom360.com/" :label="t('kom360Page.ctaSite')" variant="secondary" size="lg" data-cta="site" />
        </div>
        <p class="status">{{ t('kom360Page.status') }}</p>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('kom360Page.pillars.title') }}</h2>
        <div class="grid grid--3">
          <MsValueCard
            v-for="p in pillars"
            :key="p.key"
            :title="t(`kom360Page.pillars.${p.key}.title`)"
            :desc="t(`kom360Page.pillars.${p.key}.desc`)"
            :icon="p.icon"
          />
        </div>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <h2 class="section-title">{{ t('kom360Page.how.title') }}</h2>
        <ol class="steps">
          <li v-for="(s, i) in steps" :key="s" class="step">
            <span class="step-num">{{ i + 1 }}</span>
            <div>
              <h3 class="step-name">{{ t(`kom360Page.how.${s}.title`) }}</h3>
              <p class="step-text">{{ t(`kom360Page.how.${s}.desc`) }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('kom360Page.not.title') }}</h2>
        <ul class="nots">
          <li v-for="n in nots" :key="n">{{ t(`kom360Page.not.${n}`) }}</li>
        </ul>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <div class="pricing">
          <h2 class="pricing-title">{{ t('kom360Page.pricing.title') }}</h2>
          <p class="pricing-text">{{ t('kom360Page.pricing.desc') }}</p>
          <a href="https://kom360.com/prix" class="pricing-link">{{ t('kom360Page.pricing.link') }} →</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.container { max-width: 1000px; margin: 0 auto; padding: 0 24px; }

.intro { padding: 64px 0 48px; background: var(--ms-color-white); }
.intro-lead { font-size: 1.25rem; line-height: 1.7; color: var(--ms-color-navy); font-weight: 500; max-width: 760px; margin: 0 0 28px; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
.status { margin: 20px 0 0; font-size: 0.875rem; color: var(--ms-color-muted-strong); }

.block { padding: 56px 0; background: var(--ms-color-white); }
.block--alt { background: var(--ms-color-bg); }
.section-title { font-family: var(--ms-font-display); font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 800; color: var(--ms-color-navy); letter-spacing: -0.02em; margin: 0 0 28px; }

.grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
@media (min-width: 768px) { .grid--3 { grid-template-columns: repeat(3, 1fr); } }

.steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 768px) { .steps { grid-template-columns: repeat(2, 1fr); } }
.step { display: flex; gap: 16px; background: var(--ms-color-white); border: 1px solid var(--ms-color-border); border-radius: var(--ms-radius-lg); padding: 20px; }
.step-num { flex-shrink: 0; width: 36px; height: 36px; border-radius: 50%; background: var(--ms-color-navy); color: var(--ms-color-white); display: flex; align-items: center; justify-content: center; font-family: var(--ms-font-display); font-weight: 800; }
.step-name { font-family: var(--ms-font-display); font-size: 1.0625rem; font-weight: 700; color: var(--ms-color-navy); margin: 0 0 4px; }
.step-text { font-size: 0.9375rem; line-height: 1.6; color: var(--ms-color-muted-strong); margin: 0; }

.nots { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px; }
.nots li { font-size: 1rem; line-height: 1.6; color: var(--ms-color-navy); }

.pricing {
  background: var(--ms-color-bg);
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
