const {test, expect} = require('@playwright/test');

const gallery = 'https://jarrettchen217.github.io/between-frames/';

test('navigation and About me share the photography destination in both languages', async ({page}) => {
  await page.goto('/');
  for (const [lang, title, name] of [['zh','课外摄影集','取景之间'],['en','Photography','Between Frames']]) {
    await page.locator('[data-lang="' + lang + '"]').click();
    const nav = page.locator('#topnav a');
    await expect(nav).toHaveCount(5);
    await expect(nav.nth(2)).toHaveAttribute('href','#projects');
    await expect(nav.nth(3)).toHaveText(title);
    await expect(nav.nth(3)).toHaveAttribute('href',gallery);
    await expect(nav.nth(4)).toHaveAttribute('href','#contact');
    await expect(page.locator('#about')).toContainText('Photoshop');
    await expect(page.locator('#about').getByRole('link',{name:new RegExp(name)})).toHaveAttribute('href',gallery);
    expect(await page.evaluate(() => localStorage.getItem('hao-language'))).toBe(lang);

    for (const width of [320,360,375,390,480,760,820,821,900,901,1280]) {
      await page.setViewportSize({width,height:800});
      const rows = await nav.evaluateAll(links => links.map(link => link.offsetTop));
      expect(new Set(rows).size,lang + ' at ' + width).toBe(width < 390 ? 2 : 1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
});

test('the gallery preview overrides both destinations together', async ({page}) => {
  await page.route('**/', async route => {
    const response = await route.fetch();
    const body = (await response.text()).replace('</head>', '<meta name="photography-preview" content="/local-gallery/"></head>');
    await route.fulfill({response, body});
  });
  await page.goto('/');
  await expect(page.locator('#topnav a[href="/local-gallery/"], #about a[href="/local-gallery/"]')).toHaveCount(2);
});
