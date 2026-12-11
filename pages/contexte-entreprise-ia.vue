<script setup lang="ts">
import { MsPageHero, MsValueCard, MsCtaBanner } from '@meridian-synergy/ui'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('enterpriseContextPage.meta.title'),
  description: () => t('enterpriseContextPage.meta.description'),
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('breadcrumb.home'), item: 'https://meridian-synergy.com' },
      { name: t('nav.conseil'), item: 'https://meridian-synergy.com' + localePath('/conseil') },
      { name: t('nav.enterpriseContext') },
    ],
  }),
])

const problems = [
  { key: 'scattered', icon: '<circle cx="6" cy="6" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="8" r="2.5" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="18" r="2.5" stroke="currentColor" stroke-width="2"/>' },
  { key: 'stale', icon: '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2"/><path d="M12 8v4l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
  { key: 'locked', icon: '<rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2"/>' },
] as const

const steps = ['s1', 's2', 's3', 's4'] as const
const deliverables = ['d1', 'd2', 'd3', 'd4'] as const

// Sources read on 2026-12-11; the AI Act is cited from the official EUR-Lex text.
const sources = [
  { key: 'alation', url: 'https://www.alation.com/blog/what-is-an-enterprise-context-layer/' },
  { key: 'atlan', url: 'https://docs.atlan.com/agents/concepts/context-layer' },
  { key: 'mcp', url: 'https://modelcontextprotocol.io/introduction' },
  { key: 'aiact', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
] as const
</script>

<template>
  <div>
    <MsPageHero
      :crumbs="[
        { label: t('breadcrumb.home'), href: localePath('/') },
        { label: t('nav.conseil'), href: localePath('/conseil') },
        { label: t('nav.enterpriseContext') },
      ]"
      :badge="t('enterpriseContextPage.hero.badge')"
      :title="t('enterpriseContextPage.hero.title')"
      :desc="t('enterpriseContextPage.hero.desc')"
    />

    <section class="intro">
      <div class="container">
        <p class="intro-lead">{{ t('enterpriseContextPage.intro') }}</p>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('enterpriseContextPage.problems.title') }}</h2>
        <div class="grid grid--3">
          <MsValueCard
            v-for="p in problems"
            :key="p.key"
            :title="t(`enterpriseContextPage.problems.${p.key}.title`)"
            :desc="t(`enterpriseContextPage.problems.${p.key}.desc`)"
            :icon="p.icon"
          />
        </div>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <h2 class="section-title">{{ t('enterpriseContextPage.approach.title') }}</h2>
        <ol class="steps">
          <li v-for="(s, i) in steps" :key="s" class="step">
            <span class="step-num">{{ i + 1 }}</span>
            <div>
              <h3 class="step-name">{{ t(`enterpriseContextPage.approach.${s}.title`) }}</h3>
              <p class="step-text">{{ t(`enterpriseContextPage.approach.${s}.desc`) }}</p>
            </div>
          </li>
        </ol>

        <div class="callout">
          <span class="callout-badge">{{ t('enterpriseContextPage.guard.badge') }}</span>
          <h2 class="callout-title">{{ t('enterpriseContextPage.guard.title') }}</h2>
          <p class="callout-text">{{ t('enterpriseContextPage.guard.desc') }}</p>
        </div>
      </div>
    </section>

    <section class="block block--alt">
      <div class="container">
        <h2 class="section-title">{{ t('enterpriseContextPage.deliverables.title') }}</h2>
        <ul class="checklist">
          <li v-for="d in deliverables" :key="d">{{ t(`enterpriseContextPage.deliverables.${d}`) }}</li>
        </ul>
      </div>
    </section>

    <section class="block">
      <div class="container">
        <div class="proof">
          <h2 class="proof-title">{{ t('enterpriseContextPage.proof.title') }}</h2>
          <p class="proof-text">{{ t('enterpriseContextPage.proof.desc') }}</p>
          <NuxtLink :to="localePath('/produits/kom360')" class="proof-link">{{ t('enterpriseContextPage.proof.link') }} →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="block block--sources">
      <div class="container">
        <h2 class="sources-title">{{ t('enterpriseContextPage.sources.title') }}</h2>
        <ul class="sources">
          <li v-for="s in sources" :key="s.key">
            <a :href="s.url" rel="noopener">{{ t(`enterpriseContextPage.sources.${s.key}`) }}</a>
          </li>
        </ul>
        <p class="asof">{{ t('enterpriseContextPage.sources.asof') }}</p>
      </div>
    </section>

    <MsCtaBanner
      :title="t('enterpriseContextPage.cta.title')"
      :desc="t('enterpriseContextPage.cta.desc')"
      :label="t('enterpriseContextPage.cta.btn')"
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
@media (min-width: 768px) { .grid--3 { grid-template-columns: repeat(3, 1fr); } }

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

.checklist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.checklist li { position: relative; padding-left: 28px; font-size: 1rem; line-height: 1.6; color: var(--ms-color-navy); }
.checklist li::before { content: '✓'; position: absolute; left: 0; top: 0; font-weight: 700; color: var(--ms-color-sky-dark); }

.proof {
  background: var(--ms-color-navy);
  border-radius: var(--ms-radius-xl);
  padding: 40px;
  text-align: center;
}
.proof-title { font-family: var(--ms-font-display); font-size: 1.5rem; font-weight: 800; color: var(--ms-color-white); margin: 0 0 16px; letter-spacing: -0.02em; }
.proof-text { font-size: 1rem; line-height: 1.7; color: rgba(255,255,255,0.72); max-width: 620px; margin: 0 auto 20px; }
.proof-link { font-size: 0.9375rem; font-weight: 600; color: var(--ms-color-sky-dark); text-decoration: none; }
.proof-link:hover { text-decoration: underline; }

.block--sources { padding-top: 0; }
.sources-title { font-family: var(--ms-font-display); font-size: 1.125rem; font-weight: 700; color: var(--ms-color-navy); margin: 0 0 12px; }
.sources { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-size: 0.875rem; }
.sources a { color: var(--ms-color-sky-dark); }
.asof { margin: 12px 0 0; font-size: 0.8125rem; color: var(--ms-color-muted-strong); }
</style>
