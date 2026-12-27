const { test, expect } = require('@playwright/test');

const route = '/#project/job-search-workflow';
test.use({ locale: 'en-US' });

test('Fit Lab explains fixed scores for four anonymous roles and keeps the selection on language changes', async ({ page, baseURL }) => {
  const externalRequests = [];
  await page.route('**/*', request => {
    const url = new URL(request.request().url());
    if (url.origin === new URL(baseURL).origin) return request.continue();
    externalRequests.push(url.href);
    return request.abort();
  });
  await page.goto(route);
  const lab = page.locator('fit-lab');
  await expect(lab.getByRole('heading', { name: 'Fit Lab', exact: true })).toBeVisible();
  await expect(lab.getByRole('group', { name: 'Anonymous roles' }).getByRole('button')).toHaveCount(4);
  await expect(lab.getByText('E1', { exact: true }).first()).toBeVisible();
  const backend = lab.getByRole('button', { name: /^Backend Engineer / });
  await expect(backend).toHaveAttribute('aria-pressed', 'true');
  await expect(backend.locator('small')).toHaveCSS('color', await backend.evaluate(el => getComputedStyle(el).color));
  await expect(lab.getByText('9.5 ÷ 10.5 × 100 ≈ 90')).toBeVisible();

  const next = lab.getByRole('button', { name: 'Show AI Agent Evaluation Engineer' });
  await next.focus();
  await page.keyboard.press('Enter');
  const evaluation = lab.getByRole('button', { name: /^AI Agent Evaluation Engineer / });
  await expect(evaluation).toBeFocused();
  await expect(evaluation).toHaveAttribute('aria-pressed', 'true');
  await expect(lab.getByText('7.5 ÷ 9.5 × 100 ≈ 79')).toBeVisible();
  await expect(lab.getByRole('row', { name: /Customer support test cases/ })).toContainText('1 / 2');
  await expect(lab.getByRole('row', { name: /Customer support test cases/ })).toContainText('E3');
  await expect(lab.getByText('Remote, with overlap during Eastern working hours.', { exact: true })).toBeVisible();
  await expect(lab.getByRole('table').getByText('Remote, with overlap during Eastern working hours.')).toHaveCount(0);

  const analytics = lab.getByRole('button', { name: /^Analytics Engineer / });
  await analytics.focus();
  await page.keyboard.press('Space');
  await expect(analytics).toHaveAttribute('aria-pressed', 'true');
  await expect(lab.getByText('6 ÷ 9 × 100 ≈ 67')).toBeVisible();
  await expect(lab.getByRole('row', { name: /Financial metric reconciliation/ })).toContainText('1 / 2');

  await lab.getByRole('button', { name: /^Streaming Data Engineer / }).click();
  await expect(lab.getByText('5.5 ÷ 9.5 × 100 ≈ 58')).toBeVisible();
  await expect(lab.getByText('Below the cutoff by 2 points. No preparation tier.', { exact: true })).toBeVisible();
  await expect(lab.getByRole('row', { name: /Late events/ })).toContainText('0 / 2');
  await expect(lab.getByRole('link', { name: 'career-ops' })).toHaveAttribute(
    'href', 'https://github.com/career-ops-hq/career-ops/tree/eb0a0bf0d4251ba35da1721f527ffc56621d6cc7',
  );

  await page.getByRole('button', { name: '中文' }).click();
  await expect(page).toHaveURL(/#project\/job-search-workflow$/);
  await expect(lab.getByRole('heading', { name: '岗位匹配实验室' })).toBeVisible();
  await expect(lab.getByRole('button', { name: /流式数据工程/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(lab.getByRole('row', { name: /迟到事件/ })).toContainText('0 / 2');
  await expect(lab.getByText('主要缺口　流式数据发布、迟到事件。')).toBeVisible();
  await lab.getByText('查看英文 JD 原文', { exact: true }).click();
  await expect(lab.getByText('Handle late events using event-time watermarks.', { exact: true })).toBeVisible();
  await expect(lab.getByText('5.5 ÷ 9.5 × 100 ≈ 58')).toBeVisible();
  expect(externalRequests).toEqual([]);
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 320, height: 800 }, hasTouch: true });

  test('Fit Lab exposes row explanations and switches roles at narrow touch widths', async ({ page }) => {
    await page.goto(route);
    const lab = page.locator('fit-lab');
    await lab.getByRole('button', { name: /^AI Agent Evaluation Engineer / }).tap();
    await expect(lab.getByRole('row', { name: /Customer support test cases/ })).toContainText(
      'Route planning and multi-turn support conversations have different failure modes.',
    );
    const reason = lab.locator('tbody .reason').first();
    expect(await reason.evaluate(cell => cell.offsetWidth / cell.closest('tr').offsetWidth)).toBeGreaterThan(0.8);
    expect(await lab.evaluate(element => element.scrollWidth)).toBeLessThanOrEqual(
      await lab.evaluate(element => element.clientWidth),
    );
    expect(await page.locator('body').evaluate(body => body.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
