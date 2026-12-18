import { test, expect, type Locator, type Page } from '@playwright/test'

// Meridian Synergy is a member of La French Tech Bourgogne-Franche-Comté. The
// footer (every page) and the About page show the community logo, linked to
// the community site, and the home JSON-LD declares the membership.
// Charter v2.0: at least 15 mm high, about 57 CSS px.

const COMMUNITY_URL = 'https://lafrenchtechbfc.fr/'
const LOGO_ALT = 'La French Tech Bourgogne-Franche-Comté'
const MIN_LOGO_HEIGHT = 57

async function expectCharterLogo(scope: Locator, file: string) {
  const link = scope.locator(`a[href="${COMMUNITY_URL}"]`).filter({ has: scope.page().locator('img') })
  await expect(link).toHaveCount(1)
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', /noopener/)

  const img = link.locator('img')
  await expect(img).toHaveAttribute('alt', LOGO_ALT)
  await expect(img).toHaveAttribute('src', `/partners/${file}`)
  await img.scrollIntoViewIfNeeded()
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true)
  const box = await img.boundingBox()
  expect(box!.height, 'charter minimum height').toBeGreaterThanOrEqual(MIN_LOGO_HEIGHT)
}

async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
}

for (const [path, caption] of [
  ['/', 'Membre de la French Tech Bourgogne-Franche-Comté'],
  ['/en/', 'Member of La French Tech Bourgogne-Franche-Comté'],
]) {
  test(`footer shows the French Tech BFC membership: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'load' })
    const block = page.getByTestId('footer-frenchtech')
    await expect(block).toContainText(caption)
    await expectCharterLogo(block, 'french-tech-bfc-blanc.png')
  })
}

for (const [path, title] of [
  ['/a-propos/', 'Membre de la French Tech'],
  ['/en/about/', 'Member of La French Tech'],
]) {
  test(`About page has the French Tech section: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'load' })
    const section = page.getByTestId('about-frenchtech')
    await expect(section.locator('h2')).toHaveText(title)
    await expect(section.locator(`p a[href="${COMMUNITY_URL}"]`)).toHaveText(LOGO_ALT)
    await expectCharterLogo(section, 'french-tech-bfc-couleur.png')

    const directory = section.locator('a[href="https://annuaire.lafrenchtechbfc.fr/organisations/meridian-synergy"]')
    await expect(directory).toHaveCount(1)
    await expect(directory).toHaveAttribute('target', '_blank')
    await expect(section.locator(`a[href^="${path.startsWith('/en/') ? '/en/products' : '/produits'}"]`)).toHaveCount(1)
    await expect(section).toContainText('Nièvre')
    // The town belongs to the legal notice only; the About page names the department.
    await expect(section).not.toContainText('Saint-Père')
  })

  test(`About page does not scroll sideways at 390 px: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path, { waitUntil: 'load' })
    await expectNoHorizontalScroll(page)
    const footerLogo = page.getByTestId('footer-frenchtech').locator('img')
    await footerLogo.scrollIntoViewIfNeeded()
    expect((await footerLogo.boundingBox())!.height).toBeGreaterThanOrEqual(MIN_LOGO_HEIGHT)
  })
}

test('home JSON-LD declares the French Tech BFC membership', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
  const nodes = blocks.flatMap((b) => {
    const parsed = JSON.parse(b)
    return Array.isArray(parsed) ? parsed : [parsed]
  })
  const org = nodes.find(n => n['@id'] === 'https://meridian-synergy.com/#organization')
  expect(org?.memberOf).toMatchObject({ '@type': 'Organization', url: COMMUNITY_URL })
})
