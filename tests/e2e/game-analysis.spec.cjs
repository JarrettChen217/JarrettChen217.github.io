const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('hao-language', 'en'));
});

test('Gnome Heist holds the clues and rule plan constant across model outcomes', async ({ page }) => {
  await page.goto('/#project/gnome-heist');
  const demo = page.locator('gnome-analysis');
  const clues = demo.getByRole('group', { name: 'Visible clues' });
  const rulePlan = demo.getByRole('group', { name: 'Rule alternative' });
  const modelPlan = demo.getByRole('group', { name: 'Model proposal' });
  const finalAction = demo.getByRole('group', { name: 'Final action' });

  await expect(clues).toContainText('Fresh tracks');
  await expect(rulePlan).toContainText('West fence');
  const fixedClues = await clues.innerText();
  const fixedPlan = await rulePlan.innerText();
  const valid = demo.getByRole('radio', { name: 'Valid plan' });
  await expect(valid).toBeChecked();
  await expect(finalAction).toContainText('Model plan');
  await expect(finalAction).toContainText(/orchard path/i);

  await valid.focus();
  await page.keyboard.press('ArrowRight');
  const timeout = demo.getByRole('radio', { name: 'Timeout' });
  await expect(timeout).toBeChecked();
  await expect(timeout).toBeFocused();
  await expect(modelPlan).toContainText('No plan before the deadline');
  await expect(finalAction).toContainText('Rule fallback');
  await expect(finalAction).toContainText(/west fence/i);

  await page.keyboard.press('ArrowRight');
  await expect(demo.getByRole('radio', { name: 'Invalid action' })).toBeChecked();
  await expect(modelPlan).toContainText('Locked shed');
  await expect(finalAction).toContainText('Rule fallback');
  await expect(clues).toHaveText(fixedClues);
  await expect(rulePlan).toHaveText(fixedPlan);
  await expect(demo.getByText('Model call', { exact: true })).toBeVisible();
  await expect(demo.getByText('Decision applied', { exact: true })).toBeVisible();

  await page.setViewportSize({ width: 320, height: 780 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.getByRole('button', { name: '中文' }).click();
  await expect(demo.getByRole('radio', { name: '无效行动' })).toBeChecked();
  await expect(demo.getByRole('group', { name: '最终行动' })).toContainText('规则回退');
  await expect(demo.getByRole('heading', { name: '同一输入的离线对照' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('Tank Maze swaps policy starts and changes action selection independently', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/#project/tank-maze');
  const demo = page.locator('tank-analysis');
  const starts = demo.getByRole('group', { name: 'Starting positions' });
  const selection = demo.getByRole('group', { name: 'Action selection' });

  await expect(demo.getByText('60 Hz', { exact: true })).toBeVisible();
  await expect(demo.getByText('Game-loop requirement', { exact: true })).toBeVisible();
  await expect(demo.getByRole('img', { name: /Current policy at A.*new checkpoint at B/i })).toBeVisible();
  await expect(starts.getByRole('radio', { name: 'Current at A' })).toBeChecked();
  await expect(selection.getByRole('radio', { name: 'Most likely' })).toBeChecked();

  await starts.getByRole('radio', { name: 'Current at B' }).check();
  await expect(demo.getByRole('img', { name: /Current policy at B.*new checkpoint at A/i })).toBeVisible();
  await expect(selection.getByRole('radio', { name: 'Most likely' })).toBeChecked();
  await selection.getByRole('radio', { name: 'Sample' }).check();
  await expect(demo.getByText('Draw an action from the policy’s probability distribution.')).toBeVisible();
  await expect(starts.getByRole('radio', { name: 'Current at B' })).toBeChecked();
  await expect(demo.getByRole('heading', { name: 'Keep the current policy' })).toBeVisible();
  await expect(demo.getByText(/showed no consistent advantage/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await page.getByRole('button', { name: '中文' }).click();
  await expect(demo.getByRole('radio', { name: '现有策略从 B 出发' })).toBeChecked();
  await expect(demo.getByRole('radio', { name: '按概率采样' })).toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
