import { expect, test } from '@playwright/test'

const shops = [
  { id: '1', brand: 'Aurélia' },
  { id: '2', brand: 'Coralina' },
  { id: '3', brand: 'verdea' },
  { id: '4', brand: 'Soléa' },
]

test('a apresentação nomeia Alessandra e Rafael e as quatro propostas', async ({ page }) => {
  await page.goto('/#/')
  await expect(page.getByRole('heading', { name: /Alessandra/ })).toBeVisible()
  await expect(page.getByText('2026').first()).toBeVisible()
  await expect(page.getByRole('link', { name: 'Ver proposta' })).toHaveCount(4)
  await expect(page.getByText('Rosa / Pink').first()).toBeVisible()
  await expect(page.getByText('Vermelho / Coral').first()).toBeVisible()
  await expect(page.getByText('Verde / Natural').first()).toBeVisible()
  await expect(page.getByText('Amarelo / Dourado').first()).toBeVisible()
})

test('cada loja abre, busca, filtra e monta a sacola', async ({ page }) => {
  for (const shop of shops) {
    await page.goto(`/#/loja/${shop.id}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByText(shop.brand).first()).toBeVisible()

    await page.goto(`/#/loja/${shop.id}/catalogo?q=serum`)
    await expect(page.getByRole('link', { name: /Sérum Luz/ }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /Blush Cetim/ })).toHaveCount(0)

    await page.goto(`/#/loja/${shop.id}/catalogo?cat=perfumes`)
    await expect(page.getByRole('link', { name: /Jardim/ }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /Sérum Luz/ })).toHaveCount(0)

    await page.goto(`/#/loja/${shop.id}/produto/serum-luz`)
    await expect(page.getByRole('heading', { name: 'Sérum Luz' })).toBeVisible()
    await expect(page.getByText(/avaliações ilustrativas|notas ilustrativas/)).toBeVisible()
    const add = page.getByRole('button', { name: /sacola/i })
    await add.click()

    await page.goto(`/#/loja/${shop.id}/sacola`)
    await expect(page.getByRole('link', { name: 'Sérum Luz' })).toBeVisible()
    await page.getByRole('button', { name: 'Aumentar quantidade' }).click()
    await expect(page.getByRole('listitem').getByText('2', { exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Remover' }).click()
    await expect(page.getByRole('link', { name: 'Sérum Luz' })).toHaveCount(0)
  }
})

test('a ordenação por menor preço altera a vitrine', async ({ page }) => {
  await page.goto('/#/loja/2/catalogo?sort=menor')
  await expect(page.locator('article').first()).toContainText('Esmalte Pétala')
})

test('a finalização deixa claro que é demonstrativa', async ({ page }) => {
  await page.goto('/#/loja/1/produto/batom-veu')
  await page.getByRole('button', { name: 'Adicionar à sacola' }).click()
  await page.goto('/#/loja/1/sacola')
  await page.getByRole('button', { name: 'Simular finalização' }).click()
  await expect(page.getByText(/não conclui uma compra real/)).toBeVisible()
  await page.getByRole('button', { name: 'Confirmar simulação' }).click()
  await expect(page.getByText('Nenhum pagamento foi processado')).toBeVisible()
  await expect(page.getByText(/DEM-2026-/)).toBeVisible()
})

test('as rotas diretas do catálogo e do produto respondem', async ({ page }) => {
  await page.goto('/#/loja/4/produto/eau-jardim')
  await expect(page.getByRole('heading', { name: 'Eau de Parfum Jardim' })).toBeVisible()
  await page.goto('/#/proposta/3')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Natural')
  await page.getByRole('link', { name: 'Experimentar a loja' }).click()
  await expect(page).toHaveURL(/#\/loja\/3/)
})
