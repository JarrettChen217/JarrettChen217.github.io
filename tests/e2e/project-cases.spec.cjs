const { test, expect } = require('@playwright/test');

const cases = [
  ['gnome-heist', '规则回退', 'LLM', 'academic', 'gnome-analysis'],
  ['tank-maze', '留出地图', 'PPO', 'academic', 'tank-analysis'],
  ['job-search-workflow', '求职流水线', 'Fit Lab', 'personal', 'fit-lab'],
];

for (const [id, zh, en, type, component] of cases) {
  test(`${id} is searchable in both languages and returns to the filtered card`, async ({ page, baseURL }) => {
    const requests = [];
    page.on('request', request => {
      if (new URL(request.url()).origin !== new URL(baseURL).origin) requests.push(request.url());
    });
    await page.goto('/#overview');
    const link = `h3 a[href="#project/${id}"]`;
    await expect(page.locator('#selected').locator(link)).toHaveCount(0);
    await page.locator('#topnav a[href="#projects"]').click();
    const result = page.locator('#project-results').locator(link);
    await expect(result).toBeVisible();
    await page.locator('#type').selectOption(type);
    if (type === 'academic') await page.locator('#region').selectOption('ny');
    const query = zh + ' ' + en;
    await page.locator('#project-search').fill(query);
    await expect(page.locator('#project-results .entry')).toHaveCount(1);
    await result.press('Enter');
    await expect(page.locator('#main h2')).toBeFocused();
    await expect(page.locator(component)).toBeVisible();
    await page.locator('[data-lang=zh]').click();
    await expect(page.locator(component)).toHaveAttribute('lang', 'zh');
    await expect(page.locator('#main iframe, #main video, #main input[type=file]')).toHaveCount(0);
    await page.locator('.back').press('Enter');
    await expect(result).toBeFocused();
    await expect(page.locator('#project-search')).toHaveValue(query);
    await expect(page.locator('#type')).toHaveValue(type);
    await expect(page.locator('#region')).toHaveValue(type === 'academic' ? 'ny' : 'all');
    await result.press('Enter');
    await expect(page.locator(component)).toBeVisible();
    await page.goBack();
    await expect(result).toBeFocused();
    expect(requests).toEqual([]);
  });
}

test('the workflow keeps the active demonstration when translating on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/#project/job-search-workflow');
  await page.getByRole('button', { name: 'Task simulator', exact: true }).press('Space');
  await expect(page.locator('workflow-tasks')).toBeVisible();
  await expect(page.locator('fit-lab')).toBeHidden();
  await page.locator('[data-lang=zh]').click();
  await expect(page.getByRole('button', { name: '任务模拟' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('workflow-tasks')).toBeVisible();
  await page.getByRole('button', { name: /Fit Lab/ }).press('Enter');
  await expect(page.locator('fit-lab')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
