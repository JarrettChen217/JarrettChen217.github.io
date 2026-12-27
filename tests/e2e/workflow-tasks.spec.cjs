const { test, expect } = require('@playwright/test');

const projectUrl = '/#project/job-search-workflow';

async function openSimulator(page) {
  await page.goto(projectUrl);
  await page.getByRole('button', { name: 'Task simulator', exact: true }).click();
  const simulator = page.locator('workflow-tasks');
  await expect(simulator.getByRole('heading', { name: 'Parallel tasks' })).toBeVisible();
  return simulator;
}

test('sample tabs show independent progress, review and recovery with keyboard controls', async ({ page, baseURL }) => {
  const simulator = await openSimulator(page);
  const requests = [];
  page.on('request', request => {
    if (request.isNavigationRequest() || ['xhr', 'fetch'].includes(request.resourceType()) ||
        new URL(request.url()).origin !== new URL(baseURL).origin) {
      requests.push(request.url());
    }
  });
  const read = simulator.getByRole('tab', { name: /Read posting/ });
  const check = simulator.getByRole('tab', { name: /Check criteria/ });
  const notes = simulator.getByRole('tab', { name: /Draft notes/ });

  await expect(read).toHaveAttribute('aria-selected', 'true');
  await expect(read).toHaveAccessibleName(/Running/);
  await expect(check).toHaveAccessibleName(/Running/);
  await expect(notes).toHaveAccessibleName(/Waiting/);
  await read.focus();
  await read.press('ArrowRight');
  await expect(check).toBeFocused();
  await expect(check).toHaveAttribute('aria-selected', 'true');
  await check.press('End');
  await expect(notes).toBeFocused();
  await expect(simulator.getByRole('tabpanel')).toHaveAccessibleName(/Draft notes/);
  await notes.press('Home');
  await expect(read).toBeFocused();
  await read.press('ArrowLeft');
  await expect(notes).toBeFocused();

  await simulator.getByRole('button', { name: 'Simulate interruption' }).press('Enter');
  await expect(read).toHaveAccessibleName(/Needs review/);
  await expect(check).toHaveAccessibleName(/Complete/);
  await expect(notes).toHaveAccessibleName(/Waiting/);
  await expect(notes).toHaveAttribute('aria-selected', 'true');
  await expect(simulator.getByRole('status').filter({ hasText: 'Spreadsheet formulas required' })).toBeVisible();

  await simulator.getByRole('button', { name: 'Confirm text and resume' }).press('Space');
  await expect(read).toHaveAccessibleName(/Resumed/);
  await expect(simulator.getByRole('button', { name: 'Finish sample tasks' })).toBeFocused();
  await simulator.getByRole('button', { name: 'Finish sample tasks' }).click();
  await expect(read).toHaveAccessibleName(/Complete/);
  await expect(notes).toHaveAccessibleName(/Complete/);
  await simulator.getByRole('button', { name: 'Reset task simulation' }).click();
  await expect(read).toHaveAccessibleName(/Running/);
  expect(requests).toEqual([]);
});

test('routing settings are scoped by task and host and new starts capture their own settings', async ({ page }) => {
  const simulator = await openSimulator(page);
  const existing = simulator.getByRole('group', { name: 'Already running' });
  const latest = simulator.getByRole('group', { name: 'Latest start' });
  const task = simulator.getByRole('combobox', { name: 'Task type' });
  const host = simulator.getByRole('combobox', { name: 'Host' });
  const model = simulator.getByRole('combobox', { name: 'Model' });
  const effort = simulator.getByRole('combobox', { name: 'Reasoning effort' });

  await expect(existing).toContainText('Compact model, light reasoning');
  await expect(latest).toContainText('Start a sample task to compare its settings.');
  await model.selectOption('general');
  await effort.selectOption('deep');
  await host.selectOption('workbench');
  await expect(model).toHaveValue('compact');
  await expect(effort).toHaveValue('light');
  await host.selectOption('browser');
  await expect(model).toHaveValue('general');
  await expect(effort).toHaveValue('deep');
  await task.selectOption('check');
  await expect(effort).toHaveValue('balanced');
  await task.selectOption('read');
  await expect(effort).toHaveValue('deep');

  await simulator.getByRole('button', { name: 'Start sample task' }).click();
  await expect(latest).toContainText('General model, deep reasoning');
  await expect(existing).toContainText('Compact model, light reasoning');
  await model.selectOption('compact');
  await effort.selectOption('light');
  await expect(latest).toContainText('General model, deep reasoning');
  await simulator.getByRole('button', { name: 'Simulate interruption' }).click();

  await page.setViewportSize({ width: 320, height: 760 });
  await page.getByRole('button', { name: '中文', exact: true }).click();
  const toggle = page.getByRole('button', { name: '任务模拟', exact: true });
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(simulator.getByRole('tab', { name: /读取示例职位/ })).toHaveAccessibleName(/待确认/);
  await expect(simulator.getByRole('group', { name: '已有任务' })).toContainText('轻量');
  await expect(simulator.getByRole('group', { name: '最近启动' })).toContainText('深入');
  await expect(simulator.getByRole('combobox', { name: '模型', exact: true })).toHaveValue('compact');
  expect(await simulator.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
  await simulator.getByRole('combobox', { name: '宿主' }).selectOption('workbench');
  await simulator.getByRole('button', { name: '启动示例任务' }).click();
  await expect(simulator.getByRole('group', { name: '最近启动' })).toContainText('本地工作台');
  await expect(simulator.getByRole('group', { name: '已有任务' })).toContainText('浏览器会话');
});
