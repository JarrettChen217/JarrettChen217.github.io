const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.route('https://www.youtube.com/embed/**', route => route.fulfill({ status: 200, contentType: 'text/html', body: '' }));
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

  await expect(page.getByText(/Proximal Policy Optimization/)).toBeVisible();
  const mix = demo.locator('.mixes tbody tr');
  await expect(mix).toHaveCount(5);
  for (const [i, row] of [[100,0,0], [80,20,0], [70,20,10], [40,20,40], [15,5,80]].entries()) {
    await expect(mix.nth(i).locator('td')).toHaveText(row.map(n => n + '%'));
  }
  await expect(demo.locator('.rates b')).toHaveText(['46.5%', '52.1%', '48.8%', '42.6%']);
  await demo.locator('summary').click();
  await expect(demo.locator('details p')).toContainText('66 of 200');
  await expect(demo.locator('.score dd')).toHaveText(['168', '179', '23', '30']);
  await expect(demo.locator('.score p')).toContainText('48.4%');
  await expect(demo.getByText('60 Hz', { exact: true })).toBeVisible();
  await expect(demo.getByText('Game-loop requirement', { exact: true })).toBeVisible();
  await expect(demo.getByRole('img', { name: /Current policy at A.*new checkpoint at B/i })).toBeVisible();
  await expect(starts.getByRole('radio', { name: 'Current at A' })).toBeChecked();
  await expect(selection.getByRole('radio', { name: 'Most likely' })).toBeChecked();

  await starts.getByRole('radio', { name: 'Current at B' }).check();
  await expect(demo.getByRole('img', { name: /Current policy at B.*new checkpoint at A/i })).toBeVisible();
  await expect(selection.getByRole('radio', { name: 'Most likely' })).toBeChecked();
  await selection.getByRole('radio', { name: 'Sample' }).check();
  await expect(demo.locator('.score dd')).toHaveText(['181', '169', '37', '13']);
  await expect(demo.locator('.score p')).toContainText('51.7%');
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

test('Gnome Heist separates the fourth night from the overall result', async ({ page }) => {
  await page.goto('/#project/gnome-heist');
  const demo = page.locator('gnome-analysis');
  const result = demo.locator('.verdict');
  await expect(page.locator('.project-journey h3')).toHaveText('What changed after playtesting');
  await expect(page.locator('.journey-entry')).toHaveCount(3);
  await expect(result.getByRole('heading')).toHaveText('Victory');
  await expect(result.locator('dd')).toHaveText(['Delivered', 'Delivered', 'Delivered', 'Caught']);
  const caught = demo.getByRole('radio', { name: 'Caught', exact: true });
  await caught.press('ArrowRight');
  await expect(result.getByRole('heading')).toHaveText('Victory');
  await expect(result.locator('dd').last()).toHaveText('Returned empty-handed');
  await demo.getByRole('radio', { name: 'Delivered a fourth' }).check();
  await expect(result.getByRole('heading')).toHaveText('Perfect heist');
  await demo.getByRole('radio', { name: 'Timeout' }).check();
  await page.setViewportSize({ width: 320, height: 740 });
  await page.locator('[data-lang=zh]').click();
  await expect(page.locator('.project-journey h3')).toHaveText('试玩之后，我改了什么');
  await expect(result.getByRole('heading')).toHaveText('完美通关');
  await demo.getByRole('radio', { name: '被抓' }).check();
  await expect(result.getByRole('heading')).toHaveText('胜利');
  await expect(demo.getByRole('radio', { name: '超时' })).toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('the two MDA cases distinguish design intent from peer feedback in both languages', async ({page}) => {
  for (const id of ['gnome-heist','tank-maze']) {
    const gnome = id === 'gnome-heist';
    await page.goto('/#project/' + id);
    await page.locator('[data-lang=en]').click();
    const section = page.locator('.project-mda');
    await expect(section.locator('dt')).toHaveText(['Mechanics','Dynamics','Aesthetics']);
    await expect(section.locator('dd').last()).toContainText(gnome ? 'I didn’t ask' : 'frustrating');
    await expect(section.locator('.atlas')).toHaveCount(gnome ? 1 : 0);
    if (gnome) {
      await expect(section.locator('.atlas a')).toHaveAttribute('href','https://github.com/columbia-university-ai-games/motivation-atlas');
      await expect(page.locator('.process-stage-label')).toHaveText([/^G1/, /^G2/, /^G3/, /^G4/]);
    } else {
      await expect(page.locator('.project-journey')).toContainText('30-second');
      await expect(page.locator('.project-journey')).toContainText('78 each');
    }
    await page.setViewportSize({width:320,height:780});
    await page.locator('[data-lang=zh]').click();
    await expect(section.locator('dt')).toHaveText(['机制','动态','体验']);
    await expect(section.locator('dd').last()).toContainText(gnome ? '挑战' : '挫败');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});
