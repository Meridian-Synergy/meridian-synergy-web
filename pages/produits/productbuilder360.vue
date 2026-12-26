<script setup lang="ts">
import { MsPageHero, MsValueCard, MsButton } from '@meridian-synergy/ui'

const { t, locale } = useI18n()
const localePath = useLocalePath()

// The product site serves French at its root and English under /en/.
const isEn = computed(() => locale.value === 'en')
const siteUrl = computed(() => (isEn.value ? 'https://productbuilder360.io/en/' : 'https://productbuilder360.io/'))
const pricingUrl = computed(() => (isEn.value ? 'https://productbuilder360.io/en/pricing' : 'https://productbuilder360.io/prix'))
const trialUrl = 'https://productbuilder360.meridian-synergy.com/auth/register'

useSeoMeta({
  title: () => t('productbuilder360Page.meta.title'),
  description: () => t('productbuilder360Page.meta.description'),
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('breadcrumb.home'), item: 'https://meridian-synergy.com' },
      { name: t('nav.products'), item: 'https://meridian-synergy.com' + localePath('/produits') },
      { name: 'ProductBuilder360' },
    ],
  }),
])

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'ProductBuilder360',
      url: 'https://productbuilder360.io',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      publisher: { '@type': 'Organization', '@id': 'https://meridian-synergy.com/#organization', name: 'Meridian Synergy', url: 'https://meridian-synergy.com' },
      description: t('productbuilder360Page.meta.description'),
    }),
  }],
})

const pillars = [
  { key: 'context', icon: '<path d="M12 3l9 5-9 5-9-5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 13l9 5 9-5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' },
  { key: 'visibility', icon: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>' },
  { key: 'lessons', icon: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 21V5M9 8h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
] as const

const features = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'] as const
const steps = ['s1', 's2', 's3', 's4'] as const
const nots = ['n1', 'n2', 'n3'] as const
</script>

<template>
  <div>
    <MsPageHero
      :crumbs="[
        { label: t('breadcrumb.home'), href: localePath('/') },
        { label: t('nav.products'), href: localePath('/produits') },
        { label: 'ProductBuilder360' },
      ]"
      :badge="t('productbuilder360Page.hero.badge')"
      :title="t('productbuilder360Page.hero.title')"
      :desc="t('productbuilder360Page.hero.desc')"
    />

    <section class="intro">
      <div class="container">
        <p class="intro-lead">{{ t('productbuilder360Page.intro') }}</p>
        <div class="actions">
          <MsButton as="a" :href="trialUrl" :label="t('productbuilder360Page.ctaTrial')" variant="cta" size="lg" data-cta="trial" />
          <MsButton as="a" :href="siteUrl" :label="t('productbuilder360Page.ctaSite')" variant="secondary" size="lg" data-cta="site" />
        </div>
        <p class="status">{{ t('productbuilder360Page.status') }}</p>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('productbuilder360Page.pillars.title') }}</h2>
        <div class="grid grid--3">
          <MsValueCard
            v-for="p in pillars"
            :key="p.key"
            :title="t(`productbuilder360Page.pillars.${p.key}.title`)"
            :desc="t(`productbuilder360Page.pillars.${p.key}.desc`)"
            :icon="p.icon"
          />
        </div>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <h2 class="section-title">{{ t('productbuilder360Page.features.title') }}</h2>
        <ul class="checklist">
          <li v-for="f in features" :key="f">{{ t(`productbuilder360Page.features.${f}`) }}</li>
        </ul>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('productbuilder360Page.how.title') }}</h2>
        <ol class="steps">
          <li v-for="(s, i) in steps" :key="s" class="step">
            <span class="step-num">{{ i + 1 }}</span>
            <div>
              <h3 class="step-name">{{ t(`productbuilder360Page.how.${s}.title`) }}</h3>
              <p class="step-text">{{ t(`productbuilder360Page.how.${s}.desc`) }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <h2 class="section-title">{{ t('productbuilder360Page.not.title') }}</h2>
        <ul class="nots">
          <li v-for="n in nots" :key="n">{{ t(`productbuilder360Page.not.${n}`) }}</li>
        </ul>

        <div class="callout" data-section="origin">
          <span class="callout-badge">{{ t('productbuilder360Page.origin.badge') }}</span>
          <h2 class="callout-title">{{ t('productbuilder360Page.origin.title') }}</h2>
          <p class="callout-text">{{ t('productbuilder360Page.origin.desc') }}</p>
          <NuxtLink :to="localePath('/product-builder')" class="callout-link">{{ t('productbuilder360Page.origin.link') }} →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <div class="pricing">
          <h2 class="pricing-title">{{ t('productbuilder360Page.pricing.title') }}</h2>
          <p class="pricing-text">{{ t('productbuilder360Page.pricing.desc') }}</p>
          <a :href="pricingUrl" class="pricing-link">{{ t('productbuilder360Page.pricing.link') }} →</a>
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

.checklist { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr; gap: 12px 32px; }
@media (min-width: 768px) { .checklist { grid-template-columns: repeat(2, 1fr); } }
.checklist li { position: relative; padding-left: 28px; font-size: 1rem; line-height: 1.6; color: var(--ms-color-navy); }
.checklist li::before { content: '✓'; position: absolute; left: 0; top: 0; font-weight: 700; color: var(--ms-color-sky-dark); }

.steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 768px) { .steps { grid-template-columns: repeat(2, 1fr); } }
.step { display: flex; gap: 16px; background: var(--ms-color-white); border: 1px solid var(--ms-color-border); border-radius: var(--ms-radius-lg); padding: 20px; }
.step-num { flex-shrink: 0; width: 36px; height: 36px; border-radius: 50%; background: var(--ms-color-navy); color: var(--ms-color-white); display: flex; align-items: center; justify-content: center; font-family: var(--ms-font-display); font-weight: 800; }
.step-name { font-family: var(--ms-font-display); font-size: 1.0625rem; font-weight: 700; color: var(--ms-color-navy); margin: 0 0 4px; }
.step-text { font-size: 0.9375rem; line-height: 1.6; color: var(--ms-color-muted-strong); margin: 0; }

.nots { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px; }
.nots li { font-size: 1rem; line-height: 1.6; color: var(--ms-color-navy); }

.callout {
  margin-top: 40px;
  background: var(--ms-color-bg);
  border: 1px solid var(--ms-color-border);
  border-left: 4px solid var(--ms-color-gold);
  border-radius: var(--ms-radius-lg);
  padding: 32px;
}
.callout-badge { display: inline-block; font-family: var(--ms-font-condensed); font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ms-color-navy); margin-bottom: 12px; }
.callout-title { font-family: var(--ms-font-display); font-size: 1.375rem; font-weight: 800; color: var(--ms-color-navy); margin: 0 0 12px; letter-spacing: -0.02em; }
.callout-text { font-size: 1rem; line-height: 1.7; color: var(--ms-color-muted-strong); margin: 0 0 14px; }
.callout-link { font-size: 0.9375rem; font-weight: 600; color: var(--ms-color-sky-dark); text-decoration: none; }
.callout-link:hover { text-decoration: underline; }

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
