import { test, expect } from '@playwright/test'

// Products hub split into one page per product (Waypoint360, Kom360, ProductBuilder360), plus two offer
// pages: Product Builder and Enterprise context for AI. Each pair must be prerendered
// at its localized slug, carry its own canonical, and link to the right outbound CTAs.

const PAGES = [
  { fr: '/produits/', en: '/en/products/' },
  { fr: '/produits/waypoint360/', en: '/en/products/waypoint360/' },
  { fr: '/produits/kom360/', en: '/en/products/kom360/' },
  { fr: '/produits/productbuilder360/', en: '/en/products/productbuilder360/' },
  { fr: '/product-builder/', en: '/en/product-builder/' },
  { fr: '/contexte-entreprise-ia/', en: '/en/enterprise-context-ai/' },
]

const strip = (u: string | null) => (u ?? '').replace(/\/$/, '')

for (const { fr, en } of PAGES) {
  for (const path of [fr, en]) {
    test(`renders with its own canonical: ${path}`, async ({ page }) => {
      const response = await page.goto(path, { waitUntil: 'load' })
      expect(response?.status(), `${path} must be prerendered`).toBe(200)
      await expect(page.locator('h1')).not.toBeEmpty()

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
      expect(strip(canonical)).toBe(strip(`https://meridian-synergy.com${path}`))

      // The <title> budget is 60 characters once the brand suffix is appended.
      const title = await page.title()
      expect(title.length, `title too long: "${title}"`).toBeLessThanOrEqual(60)
    })
  }

  test(`hreflang pairs FR and EN: ${fr}`, async ({ page }) => {
    await page.goto(fr, { waitUntil: 'load' })
    const enAlt = await page.locator('link[rel="alternate"][hreflang="en-US"]').getAttribute('href')
    expect(strip(enAlt)).toBe(strip(`https://meridian-synergy.com${en}`))
  })
}

test('products hub links to every product page and to Product Builder', async ({ page }) => {
  await page.goto('/produits/', { waitUntil: 'load' })
  const main = page.locator('main')
  await expect(main.locator('a[data-product="w360"]')).toHaveAttribute('href', /\/produits\/waypoint360\/?$/)
  await expect(main.locator('a[data-product="kom360"]')).toHaveAttribute('href', /\/produits\/kom360\/?$/)
  await expect(main.locator('a[data-product="pb360"]')).toHaveAttribute('href', /\/produits\/productbuilder360\/?$/)
  await expect(main.locator('a[href^="/product-builder"]')).toHaveCount(1)
})

const CTAS = [
  { path: '/produits/waypoint360/', trial: 'https://app.waypoint360.eu/auth/create-account', site: 'https://waypoint360.eu/' },
  { path: '/produits/kom360/', trial: 'https://app.kom360.com/', site: 'https://kom360.com/' },
  { path: '/produits/productbuilder360/', trial: 'https://productbuilder360.meridian-synergy.com/auth/register', site: 'https://productbuilder360.io/' },
  { path: '/en/products/productbuilder360/', trial: 'https://productbuilder360.meridian-synergy.com/auth/register', site: 'https://productbuilder360.io/en/' },
]

for (const { path, trial, site } of CTAS) {
  test(`product page CTAs point at the product: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'load' })
    await expect(page.locator('[data-cta="trial"]')).toHaveAttribute('href', trial)
    await expect(page.locator('[data-cta="site"]')).toHaveAttribute('href', site)
  })
}

test('header exposes the new pages in the Products and Consulting groups', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const nav = page.locator('header nav').first()
  for (const href of ['/produits/waypoint360', '/produits/kom360', '/produits/productbuilder360', '/product-builder', '/contexte-entreprise-ia']) {
    await expect(nav.locator(`a[href^="${href}"]`), `${href} missing from the header`).toHaveCount(1)
  }
})

// ProductBuilder360 implements the Product Builder practice: each page leads to the other.
test('Product Builder and ProductBuilder360 link to each other', async ({ page }) => {
  await page.goto('/product-builder/', { waitUntil: 'load' })
  await expect(page.locator('main [data-section="tool"] a')).toHaveAttribute('href', /\/produits\/productbuilder360\/?$/)

  await page.goto('/produits/productbuilder360/', { waitUntil: 'load' })
  await expect(page.locator('main [data-section="origin"] a')).toHaveAttribute('href', /\/product-builder\/?$/)
})
