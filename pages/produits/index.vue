<script setup lang="ts">
import { MsPageHero, MsCard, MsBadge } from '@meridian-synergy/ui'

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({
  title: () => t('productsPage.meta.title'),
  description: () => t('productsPage.meta.description'),
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('breadcrumb.home'), item: 'https://meridian-synergy.com' },
      { name: t('nav.products') },
    ],
  }),
])

// All products share one card layout; order is publication order.
const products = [
  { key: 'w360', name: 'Waypoint360', path: '/produits/waypoint360', badge: 'active' },
  { key: 'kom360', name: 'Kom360', path: '/produits/kom360', badge: 'pending' },
  { key: 'pb360', name: 'ProductBuilder360', path: '/produits/productbuilder360', badge: 'pending' },
] as const
</script>

<template>
  <div>
    <MsPageHero
      :crumbs="[{ label: t('breadcrumb.home'), href: localePath('/') }, { label: t('nav.products') }]"
      :badge="t('productsPage.hero.badge')"
      :title="t('productsPage.hero.title')"
      :desc="t('productsPage.hero.desc')"
    />

    <section class="products">
      <div class="container">
        <div class="products-grid">
          <MsCard v-for="p in products" :key="p.key">
            <div class="product">
              <div class="product-head">
                <span class="product-tag">{{ t(`productsHub.${p.key}.tag`) }}</span>
                <MsBadge :label="t(`productsHub.${p.key}.status`)" :variant="p.badge" />
              </div>
              <h2 class="product-name">{{ p.name }}</h2>
              <p class="product-desc">{{ t(`productsHub.${p.key}.desc`) }}</p>
              <NuxtLink :to="localePath(p.path)" class="product-link" :data-product="p.key">
                {{ t('productsHub.link') }} →
              </NuxtLink>
            </div>
          </MsCard>
        </div>

        <div class="builder">
          <h2 class="builder-title">{{ t('productsHub.builder.title') }}</h2>
          <p class="builder-text">{{ t('productsHub.builder.desc') }}</p>
          <NuxtLink :to="localePath('/product-builder')" class="builder-link">{{ t('productsHub.builder.link') }} →</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.container { max-width: 1000px; margin: 0 auto; padding: 0 24px; }

.products { padding: 64px 0; background: var(--ms-color-white); }
.products-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
/* Three cards: one column until there is room for all three side by side. */
@media (min-width: 1024px) { .products-grid { grid-template-columns: repeat(3, 1fr); } }

.product { display: flex; flex-direction: column; gap: 12px; padding: 8px 4px; height: 100%; }
.product-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.product-tag {
  font-family: var(--ms-font-condensed);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ms-color-muted-strong);
}
.product-name { font-family: var(--ms-font-display); font-size: 1.75rem; font-weight: 800; color: var(--ms-color-navy); margin: 0; letter-spacing: -0.02em; }
.product-desc { font-size: 1rem; line-height: 1.7; color: var(--ms-color-muted-strong); margin: 0; flex: 1; }
.product-link { font-size: 0.9375rem; font-weight: 600; color: var(--ms-color-sky-dark); text-decoration: none; }
.product-link:hover { text-decoration: underline; }

.builder {
  margin-top: 40px;
  border: 1px solid var(--ms-color-border);
  border-left: 4px solid var(--ms-color-gold);
  border-radius: var(--ms-radius-lg);
  padding: 28px 32px;
  background: var(--ms-color-bg);
}
.builder-title { font-family: var(--ms-font-display); font-size: 1.25rem; font-weight: 800; color: var(--ms-color-navy); margin: 0 0 10px; letter-spacing: -0.02em; }
.builder-text { font-size: 0.9375rem; line-height: 1.7; color: var(--ms-color-muted-strong); margin: 0 0 14px; }
.builder-link { font-size: 14px; font-weight: 600; color: var(--ms-color-sky-dark); text-decoration: none; }
.builder-link:hover { text-decoration: underline; }
</style>
