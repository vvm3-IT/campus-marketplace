import { test, expect } from '@playwright/test';

for (const route of ['a', 'b']) {
  test(route + ': Review 3 discovery, preview and repeat activation', async ({ page, browser }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('demo-' + route + '.html');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    const search = page.getByRole('searchbox', { name: 'Search items' });
    await expect(search).toBeFocused();
    await page.keyboard.type('not a fixture');
    await expect(page.getByRole('heading', { name: 'No matching items' })).toBeVisible();
    await page.getByRole('button', { name: 'Reset filters' }).press('Enter');
    await expect(search).toBeFocused();
    await expect(page.locator('#result-count')).toHaveText('5 available sample items.');
    await page.keyboard.type('calculator');
    await page.getByLabel('Category', { exact: true }).selectOption('Calculators');
    await page.getByLabel('Maximum demo price ($)').fill('30');
    const results = page.getByRole('region', { name: 'Available sample listings' });
    await expect(page.locator('#result-count')).toHaveText('2 available sample items.');
    await expect(results).toContainText('Study calculator');
    await expect(results).toContainText('$25.00');
    await expect(results).toContainText('Compact calculator');
    await expect(results).toContainText('$28.00');
    await expect(results).not.toContainText(/Pocket calculator|Graphing calculator/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (route === 'a') await page.getByRole('link', { name: 'View Study calculator' }).press('Enter');
    else await page.locator('summary').filter({ hasText: 'Study calculator' }).press('Enter');
    const open = page.getByRole('button', { name: 'Review demo inquiry' });
    await open.press('Enter');
    const preview = page.getByRole('dialog', { name: 'Review demo inquiry' });
    await expect(preview).toContainText('casing scratch. Solar assist does not work');
    await expect(preview).toContainText('Item ID: calc-01');
    await expect(preview).toContainText('Public campus meeting area (seller proposal, not an approved location)');
    await expect(preview).toContainText('No pickup time proposed');
    await expect(preview).toContainText('Demo Buyer');
    await expect(preview.getByRole('textbox')).toHaveCount(0);
    await expect(preview).toContainText('does not contact a seller');
    await expect(preview.getByRole('button', { name: 'Cancel' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(open).toBeFocused();
    await expect(page.locator('#saved')).toHaveCount(0);
    await open.press('Enter');
    await preview.getByRole('button', { name: 'Save demo inquiry' }).dblclick();
    const historyLink = page.getByRole('link', { name: 'Find it in inquiry history' });
    // A rapid second pointer click may hit the history link after the dialog closes.
    // Either way, expect exactly one record, not a second save.
    await expect(historyLink.or(page.getByRole('heading', { name: 'Inquiry history' }))).toBeVisible();
    if (await historyLink.isVisible()) await historyLink.click();
    await expect(page.locator('.history-record')).toHaveCount(1);
    const reference = await page.locator('.history-record .reference').innerText();
    expect(reference).toMatch(/^CM-/);
    await page.reload();
    await expect(page.locator('.history-record')).toHaveCount(1);
    await expect(page.locator('.history-record')).toContainText(reference);
    await expect(page.locator('.history-record')).toContainText('$25.00');
    console.log(route + ': Chromium ' + browser.version() + ' / 390×844 / ' + reference);
  });
}
