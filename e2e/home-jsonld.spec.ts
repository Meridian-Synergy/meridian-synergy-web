import { test, expect } from '@playwright/test'

// The home page declares the company and both products it publishes, so search
// engines and AI assistants tie waypoint360.eu, kom360.com and productbuilder360.io to
// Meridian Synergy.
// Product sites reference the company through the same stable @id.

const ORGANIZATION_ID = 'https://meridian-synergy.com/#organization'

type Node = Record<string, any>

async function jsonLdNodes(page: import('@playwright/test').Page): Promise<Node[]> {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
  return blocks.flatMap((b) => {
    const parsed = JSON.parse(b)
    const list = Array.isArray(parsed) ? parsed : [parsed]
    return list.flatMap((n: Node) => (Array.isArray(n['@graph']) ? n['@graph'] : [n]))
  })
}

for (const path of ['/', '/en/']) {
  test(`home declares the company and every product it publishes: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'load' })
    const nodes = await jsonLdNodes(page)

    const org = nodes.find(n => n['@type'] === 'Organization' && n['@id'] === ORGANIZATION_ID)
    expect(org, 'company node with its stable @id').toBeTruthy()
    expect(org!.description).toContain('Kom360')
    expect(org!.description).toContain('ProductBuilder360')

    for (const [name, url] of [['Waypoint360', 'https://waypoint360.eu'], ['Kom360', 'https://kom360.com'], ['ProductBuilder360', 'https://productbuilder360.io']]) {
      const app = nodes.find(n => n['@type'] === 'SoftwareApplication' && n.name === name)
      expect(app, `${name} node`).toBeTruthy()
      expect(app!.url, `${name} points at its public site, not the app`).toBe(url)
      expect(app!.publisher?.['@id'], `${name} publisher`).toBe(ORGANIZATION_ID)
    }
  })
}

for (const path of ['/produits/waypoint360/', '/produits/kom360/', '/produits/productbuilder360/']) {
  test(`product page names the company by its stable @id: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'load' })
    const app = (await jsonLdNodes(page)).find(n => n['@type'] === 'SoftwareApplication')
    expect(app?.publisher?.['@id']).toBe(ORGANIZATION_ID)
  })
}
