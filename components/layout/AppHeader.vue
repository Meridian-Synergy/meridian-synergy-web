<script setup lang="ts">
import { MsButton, MsLogo } from '@meridian-synergy/ui'

const { t, locale, setLocale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
// CTAs render as real links (MsButton `as`), so they carry an href.
const NuxtLink = resolveComponent('NuxtLink')
const isOpen = ref(false)
const openGroup = ref<string | null>(null)

interface NavLink {
  labelKey: string
  path: string
  children?: { labelKey: string; path: string }[]
}

const links: NavLink[] = [
  {
    labelKey: 'nav.conseil',
    path: '/conseil',
    children: [
      { labelKey: 'nav.enterpriseContext', path: '/contexte-entreprise-ia' },
      { labelKey: 'nav.productBuilder', path: '/product-builder' },
      { labelKey: 'nav.dossiers', path: '/dossiers' },
    ],
  },
  {
    labelKey: 'nav.drones',
    path: '/drones',
    children: [
      { labelKey: 'nav.services',  path: '/services' },
      { labelKey: 'nav.useCases',  path: '/cas-usage' },
      { labelKey: 'nav.fleet',     path: '/flotte' },
    ],
  },
  {
    labelKey: 'nav.products',
    path: '/produits',
    children: [
      { labelKey: 'nav.waypoint360',    path: '/produits/waypoint360' },
      { labelKey: 'nav.kom360',         path: '/produits/kom360' },
      { labelKey: 'nav.productbuilder360', path: '/produits/productbuilder360' },
    ],
  },
  { labelKey: 'nav.about',    path: '/a-propos' },
  { labelKey: 'nav.contact',  path: '/contact' },
]

function isActive(path: string) {
  const resolved = localePath(path)
  return route.path === resolved || route.path.startsWith(resolved + '/')
}

function isGroupActive(link: NavLink) {
  return isActive(link.path) || (link.children?.some(c => isActive(c.path)) ?? false)
}

watch(() => route.path, () => { isOpen.value = false; openGroup.value = null })
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <NuxtLink :to="localePath('/')" class="logo" :aria-label="$t('nav.home', 'Meridian Synergy, accueil')">
        <MsLogo variant="icon" color="navy" :width="28" />
        <span class="logo-name">Meridian Synergy</span>
      </NuxtLink>

      <nav class="nav" aria-label="Navigation principale">
        <template v-for="link in links" :key="link.path">
          <!-- Dropdown group -->
          <div v-if="link.children" class="nav-item">
            <NuxtLink
              :to="localePath(link.path)"
              :class="['nav-link', 'nav-link--group', { 'nav-link--active': isGroupActive(link) }]"
              :aria-haspopup="true"
            >
              {{ t(link.labelKey) }}
              <svg class="caret" width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </NuxtLink>
            <div class="dropdown">
              <NuxtLink
                v-for="child in link.children"
                :key="child.path"
                :to="localePath(child.path)"
                :class="['dropdown-link', { 'dropdown-link--active': isActive(child.path) }]"
              >
                {{ t(child.labelKey) }}
              </NuxtLink>
            </div>
          </div>

          <!-- Simple link -->
          <NuxtLink
            v-else
            :to="localePath(link.path)"
            :class="['nav-link', { 'nav-link--active': isActive(link.path) }]"
          >
            {{ t(link.labelKey) }}
          </NuxtLink>
        </template>
      </nav>

      <div class="actions">
        <div class="lang" role="navigation" aria-label="Langue / Language">
          <button :class="['lang-btn', { 'lang-btn--active': locale === 'fr' }]" @click="setLocale('fr')">FR</button>
          <span aria-hidden="true" class="lang-sep">|</span>
          <button :class="['lang-btn', { 'lang-btn--active': locale === 'en' }]" @click="setLocale('en')">EN</button>
        </div>
        <MsButton
          :as="NuxtLink"
          :to="localePath('/contact')"
          :label="t('nav.cta')"
          variant="primary"
          size="sm"
        />
      </div>

      <button
        class="burger"
        :aria-expanded="isOpen"
        :aria-label="isOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="isOpen = !isOpen"
      >
        <svg v-if="!isOpen" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M2 6h18M2 11h18M2 16h18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
        </svg>
        <svg v-else width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
        </svg>
      </button>
    </div>

    <Transition name="drawer">
      <div v-if="isOpen" class="drawer">
        <nav class="drawer-nav" aria-label="Navigation mobile">
          <template v-for="link in links" :key="link.path">
            <!-- Accordion group -->
            <div v-if="link.children" class="drawer-group">
              <div class="drawer-group-head">
                <NuxtLink
                  :to="localePath(link.path)"
                  :class="['drawer-link', 'drawer-link--grouphead', { 'drawer-link--active': isActive(link.path) }]"
                >
                  {{ t(link.labelKey) }}
                </NuxtLink>
                <button
                  class="drawer-toggle"
                  :aria-expanded="openGroup === link.path"
                  :aria-label="t(link.labelKey)"
                  @click="openGroup = openGroup === link.path ? null : link.path"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
                       :style="{ transform: openGroup === link.path ? 'rotate(180deg)' : 'none' }">
                    <path d="M3 5l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
              <div v-if="openGroup === link.path" class="drawer-children">
                <NuxtLink
                  v-for="child in link.children"
                  :key="child.path"
                  :to="localePath(child.path)"
                  :class="['drawer-link', 'drawer-link--child', { 'drawer-link--active': isActive(child.path) }]"
                >
                  {{ t(child.labelKey) }}
                </NuxtLink>
              </div>
            </div>

            <!-- Simple link -->
            <NuxtLink
              v-else
              :to="localePath(link.path)"
              :class="['drawer-link', { 'drawer-link--active': isActive(link.path) }]"
            >
              {{ t(link.labelKey) }}
            </NuxtLink>
          </template>
        </nav>
        <div class="drawer-foot">
          <div class="lang">
            <button :class="['lang-btn', { 'lang-btn--active': locale === 'fr' }]" @click="setLocale('fr')">FR</button>
            <span aria-hidden="true" class="lang-sep">|</span>
            <button :class="['lang-btn', { 'lang-btn--active': locale === 'en' }]" @click="setLocale('en')">EN</button>
          </div>
          <MsButton :as="NuxtLink" :to="localePath('/contact')" :label="t('nav.cta')" variant="primary" />
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--ms-color-white);
  border-bottom: 1px solid var(--ms-color-border);
}

.header-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  height: 68px;
  display: flex;
  align-items: center;
  gap: 32px;
}

/* ── Logo ── */
.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}
.logo-name {
  font-family: var(--ms-font-display);
  font-weight: 700;
  font-size: 16px;
  color: var(--ms-color-navy);
  letter-spacing: -0.02em;
}

/* ── Desktop nav ── */
.nav {
  display: none;
  align-items: center;
  gap: 2px;
  flex: 1;
}
@media (min-width: 900px) { .nav { display: flex; } }

.nav-item { position: relative; }

.nav-link {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  font-family: var(--ms-font-body);
  font-size: 15px;
  font-weight: 500;
  color: var(--ms-color-muted-strong);
  text-decoration: none;
  border-radius: var(--ms-radius-md);
  transition: color var(--ms-transition-base), background-color var(--ms-transition-base);
  white-space: nowrap;
}
.nav-link:hover { color: var(--ms-color-navy); background: var(--ms-color-bg); }
.nav-link--active { color: var(--ms-color-navy); font-weight: 600; background: var(--ms-color-bg); }
.caret { transition: transform var(--ms-transition-fast); opacity: 0.7; }

/* Dropdown */
.dropdown {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 200px;
  background: var(--ms-color-white);
  border: 1px solid var(--ms-color-border);
  border-radius: var(--ms-radius-lg);
  box-shadow: var(--ms-shadow-md);
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-6px);
  transition: opacity var(--ms-transition-fast), transform var(--ms-transition-fast), visibility var(--ms-transition-fast);
  z-index: 20;
}
.nav-item:hover .dropdown,
.nav-item:focus-within .dropdown {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
.nav-item:hover .caret,
.nav-item:focus-within .caret { transform: rotate(180deg); }

.dropdown-link {
  padding: 9px 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ms-color-muted-strong);
  text-decoration: none;
  border-radius: var(--ms-radius-md);
  transition: color var(--ms-transition-fast), background-color var(--ms-transition-fast);
  white-space: nowrap;
}
.dropdown-link:hover { color: var(--ms-color-navy); background: var(--ms-color-bg); }
.dropdown-link--active { color: var(--ms-color-sky-dark); font-weight: 600; }

/* ── Actions (lang + CTA) ── */
.actions {
  display: none;
  align-items: center;
  gap: 16px;
  margin-left: auto;
}
@media (min-width: 900px) { .actions { display: flex; } }

/* ── Language switcher ── */
.lang { display: flex; align-items: center; gap: 6px; }
.lang-btn {
  font-family: var(--ms-font-condensed);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ms-color-muted-strong);
  text-decoration: none;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: color var(--ms-transition-fast);
}
.lang-btn:hover,
.lang-btn--active { color: var(--ms-color-navy); }
.lang-sep { color: var(--ms-color-border); font-size: 11px; }

/* ── Mobile burger ── */
.burger {
  display: none;
  margin-left: auto;
  padding: 6px;
  background: none;
  border: none;
  border-radius: var(--ms-radius-md);
  color: var(--ms-color-navy);
  cursor: pointer;
  transition: background-color var(--ms-transition-fast);
}
.burger:hover { background: var(--ms-color-bg); }
@media (max-width: 899px) { .burger { display: flex; align-items: center; justify-content: center; } }

/* ── Mobile drawer ── */
.drawer {
  border-top: 1px solid var(--ms-color-border);
  background: var(--ms-color-white);
  padding: 12px 24px 24px;
}
.drawer-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 16px;
}
.drawer-link {
  display: block;
  padding: 12px 16px;
  font-family: var(--ms-font-body);
  font-size: 16px;
  font-weight: 500;
  color: var(--ms-color-navy);
  text-decoration: none;
  border-radius: var(--ms-radius-md);
  transition: background-color var(--ms-transition-fast);
}
.drawer-link:hover { background: var(--ms-color-bg); }
.drawer-link--active { background: var(--ms-color-bg); font-weight: 600; }

.drawer-group { display: flex; flex-direction: column; }
.drawer-group-head { display: flex; align-items: center; }
.drawer-group-head .drawer-link { flex: 1; }
.drawer-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: none;
  border: none;
  color: var(--ms-color-muted-strong);
  cursor: pointer;
  border-radius: var(--ms-radius-md);
}
.drawer-toggle svg { transition: transform var(--ms-transition-fast); }
.drawer-toggle:hover { background: var(--ms-color-bg); }

.drawer-children { display: flex; flex-direction: column; gap: 2px; padding-left: 12px; }
.drawer-link--child { font-size: 15px; font-weight: 500; color: var(--ms-color-muted-strong); padding: 10px 16px; }

.drawer-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid var(--ms-color-border);
}

/* ── Drawer transition ── */
.drawer-enter-active,
.drawer-leave-active { transition: opacity 0.18s ease, transform 0.18s ease; }
.drawer-enter-from,
.drawer-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
