const {test, expect} = require('@playwright/test');

test('internship viewer zooms, navigates and tracks the current full-size file', async ({page}) => {
  await page.goto('/#internship/cummins-us');
  const links = page.locator('#main [data-gallery-preview]');
  const trigger = links.nth(1);
  await trigger.click();
  const viewer = page.locator('.pswp[data-ready]');
  await expect(viewer).toBeVisible();
  const roll = viewer.locator('.proof-roll button');
  await expect(roll).toHaveCount(await links.count());
  await expect(roll.nth(1)).toHaveAttribute('aria-current','true');
  const image = viewer.locator('.pswp__item[aria-hidden="false"] img:not(.pswp__img--placeholder)');
  await image.click();
  await expect(viewer).toHaveClass(/pswp--zoomed-in/);
  await image.click();
  await expect(viewer).not.toHaveClass(/pswp--zoomed-in/);
  await page.keyboard.press('ArrowRight');
  await expect(roll.nth(2)).toHaveAttribute('aria-current','true');
  await expect(viewer.locator('.proof-footer p')).toHaveText(await links.nth(2).locator('../figcaption').textContent());
  await viewer.locator('summary').click();
  const file = viewer.locator('a[download]');
  await expect(file).toHaveAttribute('href',await links.nth(2).getAttribute('href'));
  await page.keyboard.press('Escape');
  await expect(file).toBeHidden();
  await roll.first().click();
  await expect(roll.first()).toHaveAttribute('aria-current','true');
  await page.keyboard.press('Escape');
  await expect(viewer).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('touch controls and localized education captions work with reduced motion', async ({browser}) => {
  const page = await browser.newPage({hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce',locale:'zh-CN'});
  await page.goto('/#education/columbia');
  await page.locator('[data-gallery-preview]').first().tap();
  const viewer = page.locator('.pswp[data-ready]');
  await expect(viewer).toBeVisible();
  await expect(viewer.locator('summary')).toHaveText('原图');
  await expect(viewer.locator('.proof-meta')).toHaveText('哥伦比亚大学');
  const tap = () => page.touchscreen.tap(195,380);
  await tap();
  await expect(viewer).not.toHaveClass(/pswp--ui-visible/);
  await tap();
  await expect(viewer).toHaveClass(/pswp--ui-visible/);
  await tap();
  await tap();
  await expect(viewer).toHaveClass(/pswp--zoomed-in/);
  await page.goto('/#overview');
  await expect(page.locator('.pswp')).toHaveCount(0);
  await page.close();
});

test('landscape sequence diagrams leave room for controls and keep the SVG source', async ({page}) => {
  await page.setViewportSize({width:844,height:390});
  await page.goto('/#project/zooxr');
  await page.locator('.process-diagram img').click();
  const viewer = page.locator('.pswp[data-ready]');
  await expect(viewer).toBeVisible();
  const bounds = await viewer.locator('.pswp__item[aria-hidden="false"] img:not(.pswp__img--placeholder)').boundingBox();
  expect(bounds.y).toBeGreaterThanOrEqual(57);
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(333);
  await expect(viewer.locator('a[download]')).toHaveAttribute('href',/pipeline-en\.svg$/);
  await viewer.locator('.pswp__button--close').click();
  await expect(viewer).toHaveCount(0);
});

test('desktop can zoom a native-size photo and close without shifting the page', async ({page}) => {
  await page.setViewportSize({width:1920,height:1080});
  await page.goto('/#education/columbia');
  const photo = page.locator('[data-gallery-preview]').first();
  await photo.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  await photo.click();
  const viewer = page.locator('.pswp[data-ready]');
  await viewer.locator('.pswp__button--zoom').click();
  await expect(viewer).toHaveClass(/pswp--zoomed-in/);
  await page.keyboard.press('Escape');
  await expect(viewer).toHaveCount(0);
  await expect(photo).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
});
