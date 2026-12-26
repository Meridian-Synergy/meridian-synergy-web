<script setup lang="ts">
import { MsPageHero, MsValueCard, MsCard, MsCtaBanner } from '@meridian-synergy/ui'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('productBuilderPage.meta.title'),
  description: () => t('productBuilderPage.meta.description'),
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('breadcrumb.home'), item: 'https://meridian-synergy.com' },
      { name: t('nav.conseil'), item: 'https://meridian-synergy.com' + localePath('/conseil') },
      { name: t('nav.productBuilder') },
    ],
  }),
])

const build = [
  { key: 'framing', icon: '<path d="M4 4h16v16H4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 9h8M8 13h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
  { key: 'foundation', icon: '<path d="M3 20h18M5 20V10l7-5 7 5v10" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 20v-5h4v5" stroke="currentColor" stroke-width="2"/>' },
  { key: 'interface', icon: '<rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" stroke-width="2"/><path d="M3 8h18M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
  { key: 'open', icon: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' },
  { key: 'delivery', icon: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 3v4h-4M6 21v-4h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' },
  { key: 'run', icon: '<path d="M12 3l8 4v5c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' },
] as const

const steps = ['s1', 's2', 's3', 's4'] as const

const proofs = [
  { key: 'w360', name: 'Waypoint360', path: '/produits/waypoint360' },
  { key: 'kom360', name: 'Kom360', path: '/produits/kom360' },
] as const
</script>

<template>
  <div>
    <MsPageHero
      :crumbs="[
        { label: t('breadcrumb.home'), href: localePath('/') },
        { label: t('nav.conseil'), href: localePath('/conseil') },
        { label: t('nav.productBuilder') },
      ]"
      :badge="t('productBuilderPage.hero.badge')"
      :title="t('productBuilderPage.hero.title')"
      :desc="t('productBuilderPage.hero.desc')"
    />

    <section class="intro">
      <div class="container">
        <p class="intro-lead">{{ t('productBuilderPage.intro') }}</p>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('productBuilderPage.build.title') }}</h2>
        <div class="grid grid--3">
          <MsValueCard
            v-for="b in build"
            :key="b.key"
            :title="t(`productBuilderPage.build.${b.key}.title`)"
            :desc="t(`productBuilderPage.build.${b.key}.desc`)"
            :icon="b.icon"
          />
        </div>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <h2 class="section-title">{{ t('productBuilderPage.steps.title') }}</h2>
        <ol class="steps">
          <li v-for="(s, i) in steps" :key="s" class="step">
            <span class="step-num">{{ i + 1 }}</span>
            <div>
              <h3 class="step-name">{{ t(`productBuilderPage.steps.${s}.title`) }}</h3>
              <p class="step-text">{{ t(`productBuilderPage.steps.${s}.desc`) }}</p>
            </div>
          </li>
        </ol>

        <div class="callout">
          <span class="callout-badge">{{ t('productBuilderPage.ai.badge') }}</span>
          <h2 class="callout-title">{{ t('productBuilderPage.ai.title') }}</h2>
          <p class="callout-text">{{ t('productBuilderPage.ai.desc') }}</p>
        </div>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('productBuilderPage.proof.title') }}</h2>
        <div class="grid grid--2">
          <MsCard v-for="p in proofs" :key="p.key">
            <div class="proof">
              <h3 class="proof-name">{{ p.name }}</h3>
              <p class="proof-text">{{ t(`productBuilderPage.proof.${p.key}`) }}</p>
              <NuxtLink :to="localePath(p.path)" class="proof-link" :data-product="p.key">{{ t('productBuilderPage.proof.link') }} →</NuxtLink>
            </div>
          </MsCard>
        </div>

        <div class="callout" data-section="tool">
          <span class="callout-badge">{{ t('productBuilderPage.tool.badge') }}</span>
          <h2 class="callout-title">{{ t('productBuilderPage.tool.title') }}</h2>
          <p class="callout-text">{{ t('productBuilderPage.tool.desc') }}</p>
          <NuxtLink :to="localePath('/produits/productbuilder360')" class="callout-link" data-product="pb360">{{ t('productBuilderPage.tool.link') }} →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <h2 class="section-title">{{ t('productBuilderPage.who.title') }}</h2>
        <p class="who-text">{{ t('productBuilderPage.who.desc') }}</p>
      </div>
    </section>

    <MsCtaBanner
      :title="t('productBuilderPage.cta.title')"
      :desc="t('productBuilderPage.cta.desc')"
      :label="t('productBuilderPage.cta.btn')"
      :href="localePath('/contact')"
    />
  </div>
</template>

<style scoped>
.container { max-width: 1000px; margin: 0 auto; padding: 0 24px; }

.intro { padding: 64px 0 48px; background: var(--ms-color-white); }
.intro-lead { font-size: 1.25rem; line-height: 1.7; color: var(--ms-color-navy); font-weight: 500; max-width: 760px; margin: 0; }

.block { padding: 56px 0; background: var(--ms-color-white); }
.block--alt { background: var(--ms-color-bg); }
.section-title { font-family: var(--ms-font-display); font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 800; color: var(--ms-color-navy); letter-spacing: -0.02em; margin: 0 0 28px; }

.grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
@media (min-width: 768px) {
  .grid--2 { grid-template-columns: repeat(2, 1fr); }
  .grid--3 { grid-template-columns: repeat(3, 1fr); }
}

.steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr; gap: 12px; }
@media (min-width: 768px) { .steps { grid-template-columns: repeat(2, 1fr); } }
.step { display: flex; gap: 16px; background: var(--ms-color-white); border: 1px solid var(--ms-color-border); border-radius: var(--ms-radius-lg); padding: 20px; }
.step-num { flex-shrink: 0; width: 36px; height: 36px; border-radius: 50%; background: var(--ms-color-navy); color: var(--ms-color-white); display: flex; align-items: center; justify-content: center; font-family: var(--ms-font-display); font-weight: 800; }
.step-name { font-family: var(--ms-font-display); font-size: 1.0625rem; font-weight: 700; color: var(--ms-color-navy); margin: 0 0 4px; }
.step-text { font-size: 0.9375rem; line-height: 1.6; color: var(--ms-color-muted-strong); margin: 0; }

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
.callout-text { font-size: 1rem; line-height: 1.7; color: var(--ms-color-muted-strong); margin: 0; }
.callout-link { display: inline-block; margin-top: 14px; font-size: 0.9375rem; font-weight: 600; color: var(--ms-color-sky-dark); text-decoration: none; }
.callout-link:hover { text-decoration: underline; }

.proof { display: flex; flex-direction: column; gap: 10px; padding: 8px 4px; height: 100%; }
.proof-name { font-family: var(--ms-font-display); font-size: 1.375rem; font-weight: 800; color: var(--ms-color-navy); margin: 0; }
.proof-text { font-size: 0.9375rem; line-height: 1.7; color: var(--ms-color-muted-strong); margin: 0; flex: 1; }
.proof-link { font-size: 0.9375rem; font-weight: 600; color: var(--ms-color-sky-dark); text-decoration: none; }
.proof-link:hover { text-decoration: underline; }

.who-text { font-size: 1.0625rem; line-height: 1.7; color: var(--ms-color-navy); max-width: 760px; margin: 0; }
</style>
