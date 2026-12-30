import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

// "Cyberattaques 2026" dossier: the map is a client-side canvas, so what search engines
// and AI crawlers read is the table, the JSON-LD and the share tags of the static HTML.
// Those are fetched raw here (no JavaScript), then the hydrated page is checked.
const PATH = '/dossiers/cyberattaques-france-2026/'
const CANONICAL = 'https://meridian-synergy.com/dossiers/cyberattaques-france-2026'

test('the static HTML carries the whole victims table', async ({ request }) => {
  const html = await (await request.get(PATH)).text()
  const data = await (await request.get('/data/cyberattaques-france-2026.json')).json()
  const rows = (html.match(/<tr[\s>]/g) ?? []).length
  // One header row plus one row per victim of the published dataset.
  expect(rows).toBe(data.items.length + 1)
  expect(data.items.length).toBeGreaterThan(700)
  expect(html).toContain('Almerys')
})

// The headline figures are typed in the prose and in the description: they must match
// the published dataset, or an update of one silently contradicts the other.
test('the figures quoted in the text match the dataset', async ({ page, request }) => {
  type Item = { l: string, s: string, d: string }
  const { items } = await (await request.get('/data/cyberattaques-france-2026.json')).json() as { items: Item[] }
  const count = (f: (i: Item) => boolean) => items.filter(f).length
  const state = count(i => i.s === 'etat')
  await page.goto(PATH, { waitUntil: 'load' })
  const description = await page.locator('meta[name="description"]').getAttribute('content')
  expect(description).toContain(`${items.length} organisations`)
  expect(description).toContain(`dont ${state} pour l'État`)
  const prose = page.locator('.prose')
  for (const figure of [
    `${items.length} organisations`,
    `${count(i => i.l === 'A')} confirmées par l'organisation`,
    `${count(i => i.l === 'B')} rapportées par la presse`,
    `${count(i => i.l === 'C')} seulement revendiquées`,
    `L'État compte ${state} victimes, dont ${count(i => i.s === 'etat' && i.l === 'A')} confirmées`,
    `le secteur public totalise ${count(i => i.s === 'etat' || i.s === 'collectivite')} victimes`,
    `(${count(i => i.d.startsWith('2026-12'))} victimes)`,
  ]) await expect(prose).toContainText(figure)
})

test('Article and Dataset JSON-LD are emitted, and the dataset is downloadable', async ({ request }) => {
  const html = await (await request.get(PATH)).text()
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]!))
  const types = blocks.flatMap(b => (b['@graph'] ?? [b]).map((n: { '@type': string }) => n['@type']))
  expect(types).toContain('Article')
  const dataset = blocks.find(b => b['@type'] === 'Dataset')
  expect(dataset, 'Dataset JSON-LD').toBeTruthy()
  expect(dataset.license).toBe('https://creativecommons.org/licenses/by/4.0/')
  const url = new URL(dataset.distribution[0].contentUrl)
  expect(url.origin).toBe('https://meridian-synergy.com')
  expect((await request.get(url.pathname)).status()).toBe(200)
})

test('a French-only dossier never advertises a missing English page', async ({ page }) => {
  await page.goto(PATH, { waitUntil: 'load' })
  const hrefs = await page.locator('link[rel="alternate"][hreflang]').evaluateAll(
    links => links.map(l => [l.getAttribute('hreflang'), l.getAttribute('href')]),
  )
  for (const [, href] of hrefs) expect(href?.replace(/\/$/, '')).toBe(CANONICAL)
  expect(hrefs.map(([lang]) => lang)).toContain('en-US')
})

test('share tags describe a 1200 × 630 image that exists', async ({ page, request }) => {
  await page.goto(PATH, { waitUntil: 'load' })
  const meta = (p: string) => page.locator(`meta[property="${p}"]`).first().getAttribute('content')
  expect(await meta('og:image:width')).toBe('1200')
  expect(await meta('og:image:height')).toBe('630')
  expect(await meta('og:locale')).toBe('fr_FR')
  const image = new URL((await meta('og:image'))!)
  expect((await request.get(image.pathname)).status()).toBe(200)
})

test('the hydrated map draws and the table paginates', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', e => errors.push(e.message))
  await page.addInitScript(() => {
    localStorage.setItem('msy_consent', JSON.stringify({ analytics: false, expires: Date.now() + 10_000_000_000 }))
  })
  await page.goto(PATH, { waitUntil: 'load' })
  const map = page.getByTestId('cyberattacks-map')
  const canvas = map.locator('canvas')
  await expect(canvas).toBeVisible()
  const box = await canvas.boundingBox()
  expect(box!.width).toBeGreaterThan(300)
  expect(box!.height).toBeGreaterThan(300)
  // Pagination starts once mounted: 50 rows + header.
  await expect(map.locator('tbody tr')).toHaveCount(50)
  await expect(map.getByText(/Page 1 sur 16/)).toBeVisible()
  expect(errors).toEqual([])
})

test('the dossier is in the sitemap, on the hub, and lists its sources', async ({ page }) => {
  const sitemap = readFileSync('.output/public/sitemap.xml', 'utf8')
  expect(sitemap).toContain(`<loc>${CANONICAL}/</loc>`)
  await page.goto('/dossiers/', { waitUntil: 'load' })
  await expect(page.locator(`a[href^="/dossiers/cyberattaques-france-2026"]`).first()).toBeVisible()
  await page.goto(PATH, { waitUntil: 'load' })
  await expect(page.locator('.sources-list li')).toHaveCount(10)
})

test('on a phone the map fits: no overflowing timeline, legend unaffected by article prose', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await page.addInitScript(() => {
    localStorage.setItem('msy_consent', JSON.stringify({ analytics: false, expires: Date.now() + 10_000_000_000 }))
  })
  await page.goto(PATH, { waitUntil: 'load' })
  const map = page.getByTestId('cyberattacks-map')
  const timeline = map.locator('.timeline')
  await expect(timeline).toBeVisible()
  const [scroll, client] = await timeline.evaluate(el => [el.scrollWidth, el.clientWidth])
  expect(scroll).toBeLessThanOrEqual(client)
  await expect(map.locator('.legend li').first()).toHaveCSS('font-size', '13px')
  await page.close()
})

test('the map opens full screen and closes again', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('msy_consent', JSON.stringify({ analytics: false, expires: Date.now() + 10_000_000_000 }))
  })
  await page.goto(PATH, { waitUntil: 'load' })
  const map = page.getByTestId('cyberattacks-map')
  // The button is in the static HTML but only works once hydrated: pagination to 50
  // rows is the component's own "mounted" signal.
  await expect(map.locator('tbody tr')).toHaveCount(50)
  await map.getByRole('button', { name: 'Plein écran' }).click()
  const exit = map.getByRole('button', { name: 'Quitter le plein écran' })
  await expect(exit).toHaveAttribute('aria-pressed', 'true')
  const box = await map.locator('canvas').boundingBox()
  expect(box!.height).toBeGreaterThan(600)
  await exit.click()
  await expect(map.getByRole('button', { name: 'Plein écran' })).toHaveAttribute('aria-pressed', 'false')
})

test('the protection section is linked from the introduction and cites its sources', async ({ page }) => {
  await page.goto(PATH, { waitUntil: 'load' })
  await expect(page.locator('h2#se-protéger')).toHaveText('Se protéger')
  await expect(page.locator('.prose p a[href^="#se-prot"]')).toHaveCount(1)
  for (const host of ['messervices.cyber.gouv.fr', 'www.cybermalveillance.gouv.fr', 'www.ncsc.gov.uk', 'www.17cyber.gouv.fr']) {
    await expect(page.locator(`.sources-list a[href*="${host}"]`).first()).toBeVisible()
  }
  await expect(page.locator('h1')).not.toContainText('liées à la France')
})
