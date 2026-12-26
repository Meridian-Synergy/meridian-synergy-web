<script setup lang="ts">
import { MsSocialLinks, MsLogo } from '@meridian-synergy/ui'
import type { SocialLinkItem } from '@meridian-synergy/ui'
import { visibleSocialAccounts } from '~/lib/socials'

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()

// Social accounts first, then the direct channels, which are always shown.
const socialLinks: SocialLinkItem[] = [
  ...visibleSocialAccounts.map(({ network, href, label }) => ({ network, href, label })),
  { network: 'whatsapp', href: 'https://wa.me/33766974874',           label: 'WhatsApp' },
  { network: 'email',    href: 'mailto:contact@meridian-synergy.com', label: 'Email' },
]
</script>

<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-main">
        <div class="footer-brand">
          <NuxtLink :to="localePath('/')" class="footer-logo" aria-label="Meridian Synergy">
            <MsLogo variant="icon" color="white" :width="26" />
            <span class="footer-brand-name">Meridian Synergy</span>
          </NuxtLink>
          <p class="footer-tagline">{{ t('footer.tagline') }}</p>

          <MsSocialLinks :links="socialLinks" variant="dark" />
        </div>

        <nav class="footer-nav" aria-label="Liens du pied de page">
          <NuxtLink :to="localePath('/conseil')">{{ t('nav.conseil') }}</NuxtLink>
          <NuxtLink :to="localePath('/drones')">{{ t('nav.drones') }}</NuxtLink>
          <NuxtLink :to="localePath('/produits')">{{ t('nav.products') }}</NuxtLink>
          <NuxtLink :to="localePath('/a-propos')">{{ t('nav.about') }}</NuxtLink>
          <NuxtLink :to="localePath('/contact')">{{ t('nav.contact') }}</NuxtLink>
          <NuxtLink :to="localePath('/audit-de-site')">{{ t('footer.audit') }}</NuxtLink>
          <NuxtLink :to="localePath('/mentions-legales')">{{ t('footer.legal') }}</NuxtLink>
          <!-- Machine-facing reference page. Linked so crawlers reach it: an orphan page
               is not crawled, and this one only works if it is. -->
          <NuxtLink to="/en/ai-instructions">{{ t('footer.aiInstructions') }}</NuxtLink>
        </nav>
      </div>

      <!-- One bottom band: copyright on the left, French Tech membership on the right
           (stacked on mobile, copyright last). -->
      <div class="footer-bottom">
        <p class="footer-copy">{{ t('footer.copyright', { year }) }}</p>

        <!--
          French Tech BFC membership. Usage charter v2.0: unmodified community file
          (white version, the footer is navy), never the rooster alone, never the
          national "La French Tech" logo, at least 15 mm high (about 57 CSS px);
          rendered at 80 px so the text inside the logo stays legible. The caption
          states a membership, not a label.
        -->
        <div class="footer-frenchtech" data-testid="footer-frenchtech">
          <a
            href="https://lafrenchtechbfc.fr/"
            target="_blank"
            rel="noopener"
            class="footer-frenchtech-logo"
          >
            <img
              src="/partners/french-tech-bfc-blanc.png"
              alt="La French Tech Bourgogne-Franche-Comté"
              width="71"
              height="80"
              loading="lazy"
              decoding="async"
            >
          </a>
          <p class="footer-frenchtech-caption">{{ t('footer.frenchTechMember') }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--ms-color-navy);
  color: var(--ms-color-white);
}

.footer-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.footer-main {
  padding: 40px 0 32px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}
@media (min-width: 768px) {
  .footer-main {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
  }
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  margin-bottom: 8px;
}
.footer-brand-name {
  font-family: var(--ms-font-display);
  font-weight: 700;
  font-size: 15px;
  color: var(--ms-color-white);
  letter-spacing: -0.02em;
}
.footer-tagline {
  font-size: 13px;
  /* Pas d'opacité sur un texte : une opacité n'est pas une couleur, c'est une
     fonction du fond, et elle se dérobe dès que le fond change. Le blanc à 45 %
     donnait #828AA2, soit 4,00:1 sur le navy — sous le seuil AA de 4,5.
     `--ms-color-muted` est le token prévu pour du texte sur fond sombre (4,58:1). */
  color: var(--ms-color-muted);
  line-height: 1.55;
  max-width: 280px;
  margin-bottom: 16px;
}


.footer-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}
.footer-nav a {
  font-size: 14px;
  /* Conforme avant correction (5,93:1), mais posé par une opacité : on fige la
     valeur pour qu'elle ne dépende plus du fond. */
  color: #A4AABB;
  text-decoration: none;
  transition: color var(--ms-transition-fast);
}
.footer-nav a:hover { color: var(--ms-color-white); }

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 20px 0;
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-start;
  gap: 16px;
}
@media (min-width: 768px) {
  .footer-bottom {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
}

.footer-frenchtech {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}
/* Desktop: caption on the left of the logo, pushed against it. */
@media (min-width: 768px) {
  .footer-frenchtech { flex-direction: row-reverse; text-align: right; }
}
/* Charter clear space: the logo touches neither the caption nor the rule.
   `flex: none` keeps it from shrinking on a narrow screen. */
.footer-frenchtech-logo {
  flex: none;
  display: block;
  padding: 4px;
  line-height: 0;
}
.footer-frenchtech-logo img { height: 80px; width: auto; }
.footer-frenchtech-caption {
  font-size: 13px;
  line-height: 1.5;
  color: var(--ms-color-muted);
  margin: 0;
  overflow-wrap: anywhere;
}

.footer-copy {
  margin: 0;
  font-family: var(--ms-font-condensed);
  font-size: 12px;
  letter-spacing: 0.03em;
  /* Le blanc à 30 % donnait #5F6B89, soit 2,56:1 : le texte le moins lisible de
     tout le site avant correction. */
  color: var(--ms-color-muted);
}
</style>
