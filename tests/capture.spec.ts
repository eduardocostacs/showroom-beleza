import { expect, test, type Browser, type Page } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const layouts = [
  { id: '1', heading: /luz calma/i },
  { id: '2', heading: /30%/i },
  { id: '3', heading: /Mais pele/i },
  { id: '4', heading: /descansada/i },
]

async function waitForShop(page: Page) {
  await page.getByRole('heading', { level: 1 }).waitFor()
  await page.locator('img').first().waitFor()
  await page.evaluate(async () => {
    const images = Array.from(document.images)
    await Promise.all(images.map((image) => (image.decode ? image.decode().catch(() => undefined) : undefined)))
    if (document.fonts) await document.fonts.ready
  })
}

async function shoot(browser: Browser, width: number, height: number, run: (page: Page) => Promise<void>) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
  })
  const page = await context.newPage()
  await run(page)
  await context.close()
}

test('gera as 24 composições a partir das lojas reais', async ({ browser, baseURL }) => {
  test.setTimeout(300000)
  for (const layout of layouts) {
    const dir = path.resolve(`public/previews/layout-${layout.id}`)
    await mkdir(dir, { recursive: true })

    await shoot(browser, 390, 844, async (page) => {
      await page.goto(`${baseURL}/#/loja/${layout.id}`)
      await waitForShop(page)
      await expect(page.getByRole('heading', { level: 1 })).toContainText(layout.heading)
      await page.screenshot({ path: path.join(dir, '01-mobile-home.jpg'), type: 'jpeg', quality: 76 })

      await page.goto(`${baseURL}/#/loja/${layout.id}/catalogo`)
      await waitForShop(page)
      await page.screenshot({ path: path.join(dir, '02-mobile-catalog.jpg'), type: 'jpeg', quality: 76 })

      await page.goto(`${baseURL}/#/loja/${layout.id}/produto/serum-luz`)
      await waitForShop(page)
      await page.screenshot({ path: path.join(dir, '03-mobile-product.jpg'), type: 'jpeg', quality: 76 })
    })

    await shoot(browser, 1280, 1500, async (page) => {
      await page.goto(`${baseURL}/#/estudio/${layout.id}/iphone-home`)
      const frame = page.frameLocator('iframe')
      await frame.getByRole('heading', { level: 1 }).waitFor()
      await page.waitForTimeout(400)
      await page.locator('[data-studio]').screenshot({
        path: path.join(dir, '04-iphone-home.jpg'),
        type: 'jpeg',
        quality: 74,
      })

      await page.goto(`${baseURL}/#/estudio/${layout.id}/iphone-catalog`)
      await page.frameLocator('iframe').getByRole('heading', { level: 1 }).waitFor()
      await page.waitForTimeout(400)
      await page.locator('[data-studio]').screenshot({
        path: path.join(dir, '05-iphone-catalog.jpg'),
        type: 'jpeg',
        quality: 74,
      })
    })

    await shoot(browser, 1480, 1120, async (page) => {
      await page.goto(`${baseURL}/#/estudio/${layout.id}/notebook`)
      await page.frameLocator('iframe').getByRole('heading', { level: 1 }).waitFor()
      await page.waitForTimeout(500)
      await page.locator('[data-studio]').screenshot({
        path: path.join(dir, '06-notebook-home.jpg'),
        type: 'jpeg',
        quality: 74,
      })
    })
  }
})
