const { test, expect } = require('@playwright/test');

const videos = { 'gnome-heist': 'aJv4QYbh3c8', 'tank-maze': 'Jfh3qYhDdbU' };

test.beforeEach(async ({ page }) => {
  await page.route('https://www.youtube.com/embed/**', route => route.fulfill({ status: 200, contentType: 'text/html', body: '' }));
});

const cases = [
  ['gnome-heist', '规则回退', 'LLM', 'academic', 'gnome-analysis'],
  ['tank-maze', '留出地图', 'PPO', 'academic', 'tank-analysis'],
  ['job-search-workflow', '求职流水线', 'Fit Lab', 'personal', 'fit-lab'],
];

for (const [id, zh, en, type, component] of cases) {
  test(`${id} is searchable in both languages and returns to the filtered card`, async ({ page, baseURL }) => {
    const requests = [];
    const allowedEmbed = videos[id] && `https://www.youtube.com/embed/${videos[id]}`;
    page.on('request', request => {
      if (new URL(request.url()).origin === new URL(baseURL).origin) return;
      if (request.url() === allowedEmbed && request.resourceType() === 'document') return;
      requests.push(request.url());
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
    await expect(page.locator('#main video, #main input[type=file]')).toHaveCount(0);
    await expect(page.locator('#main iframe')).toHaveCount(allowedEmbed ? 1 : 0);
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

test('project cards share searchable bilingual context with the overview and details', async ({ page }) => {
  const card = id => page.locator(`.project-entry:has(h3 a[href="#project/${id}"])`);
  await page.goto('/#overview');
  await expect(card('agent-ai').locator('.project-context')).toHaveText('Study assistant · Personal project');
  await expect(card('agent-ai').getByText('Explore the 12 retrieval questions')).toHaveAttribute('href', 'play/agent-ai-retrieval/index.html');
  await page.goto('/#projects');
  await expect(card('job-search-workflow').locator('.project-context')).toHaveText('Web prototype · Personal project');
  await expect(card('mur-simulation').locator('.project-context')).toHaveText('Melbourne, Australia · Mentored project');
  await page.locator('#project-search').fill('墨尔本大学 COMP30024');
  await expect(page.locator('#project-results .entry')).toHaveCount(1);
  await expect(card('tetress').locator('.project-date')).toHaveText('Mar – May 2024');
  await page.locator('[data-lang=zh]').click();
  await expect(card('tetress').locator('.project-context')).toHaveText('墨尔本大学 · COMP30024 · 课程项目');
  await card('tetress').locator('h3 a').click();
  await expect(page.locator('.detail-meta')).toContainText('墨尔本大学 · COMP30024 · 课程项目');
  await expect(page.locator('.project-date')).toHaveText('2024年3–5月');
});

test('game links keep their order and access notices on cards and detail pages', async ({ page }) => {
  for (const [id, notice, zh, count] of [
    ['tank-maze', 'GitHub (access required)', 'GitHub（需权限）', 3],
    ['gnome-heist', 'Playtest (Columbia email required)', '在线试玩（需哥大邮箱）', 2]
  ]) {
    await page.goto('/#projects');
    await page.locator('[data-lang=en]').click();
    const card = page.locator(`.project-entry:has(h3 a[href="#project/${id}"])`);
    const links = card.locator('.entry-links a[target="_blank"]');
    await expect(links).toHaveCount(count);
    await expect(links.last()).toContainText(notice);
    const urls = await links.evaluateAll(nodes => nodes.map(n => n.href));
    await expect(page.locator('#main iframe')).toHaveCount(0);
    await card.locator('h3 a').click();
    const demo = page.locator('.project-youtube-demo');
    const frame = demo.locator('iframe');
    await expect(frame).toHaveAttribute('src', `https://www.youtube.com/embed/${videos[id]}`);
    await expect(frame).toHaveAttribute('title', /gameplay/);
    await expect(demo.locator('.youtube-link')).toHaveAttribute('href', `https://youtu.be/${videos[id]}`);
    await expect(page.locator('.project-youtube-demo ~ .project-examples')).toBeVisible();
    await page.locator('[data-lang=zh]').click();
    const buttons = page.locator('.project-link-bar a');
    await expect(buttons.last()).toContainText(zh);
    expect(await buttons.evaluateAll(nodes => nodes.map(n => n.href))).toEqual(urls);
    await expect(frame).toHaveAttribute('title', /演示/);
    await expect(demo.locator('.media-caption')).toContainText(id === 'gnome-heist' ? '五关教程' : '交换双方起点');
    await expect(demo.locator('.youtube-link')).toContainText('在 YouTube 观看');
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 800 });
      const box = await frame.boundingBox();
      expect(box.width / box.height).toBeCloseTo(16 / 9, 2);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
  }
});
