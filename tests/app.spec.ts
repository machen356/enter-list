import { test, expect, type Page } from '@playwright/test';

const STORAGE_KEY = 'xq-date-playbook:v1';

async function openHome(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('相亲，也可以');
  return errors;
}

async function readStoredState(page: Page) {
  return page.evaluate((key) => {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as { doneIds: string[]; customIdeas: Array<{ id: string; title: string }> }) : null;
  }, STORAGE_KEY);
}

test('首页渲染 20 个提案、专属名字、加载更多与无横向溢出', async ({ page }) => {
  const errors = await openHome(page);

  await expect(page.locator('.hero')).toContainText(/马琛\s*&\s*彭景鑫/);
  await expect(page.locator('.hero')).toContainText('马琛和彭景鑫的 20 件');
  await expect(page.locator('.idea-card')).toHaveCount(9);
  await expect(page.locator('.ledger-count-total')).toHaveText('/ 20');
  await expect(page.locator('.filter-tab').first()).toContainText('全部');
  await expect(page.locator('.filter-tab').first()).toContainText('20');

  await expect(page.locator('.idea-card').first()).toContainText('去唱KTV');
  const loadMore = page.getByRole('button', { name: /再翻 9 个提案/ });
  await loadMore.click();
  await expect(page.locator('.idea-card')).toHaveCount(18);
  await page.getByRole('button', { name: /再翻 2 个提案/ }).click();
  await expect(page.locator('.idea-card')).toHaveCount(20);
  await expect(page.locator('.idea-card').last()).toContainText('去撸猫馆');
  await expect(page.getByRole('button', { name: /再翻/ })).toHaveCount(0);

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

  expect(errors).toEqual([]);
});

test('打卡会更新进度、提示并持久化到本机', async ({ page }) => {
  await openHome(page);

  await expect(page.locator('.ledger-count-done')).toHaveText('00');
  await page.getByRole('button', { name: '打卡：去唱KTV' }).click();

  await expect(page.locator('.ledger-count-done')).toHaveText('01');
  await expect(page.locator('.ledger-percent')).toHaveText('5%');
  await expect(page.getByRole('button', { name: '已打卡：去唱KTV（取消打卡）' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.toast')).toContainText('已打卡《去唱KTV》');
  await expect(page.locator('.ledger-cat').first()).toContainText('1/4');

  await page.reload();
  await expect(page.locator('.ledger-count-done')).toHaveText('01');
  await expect(page.getByRole('button', { name: '已打卡：去唱KTV（取消打卡）' })).toBeVisible();

  await page.getByRole('button', { name: '已打卡：去唱KTV（取消打卡）' }).click();
  await expect(page.locator('.ledger-count-done')).toHaveText('00');
  await expect(page.locator('.toast')).toContainText('已取消打卡《去唱KTV》');

  await page.reload();
  await expect(page.locator('.ledger-count-done')).toHaveText('00');
  expect((await readStoredState(page))?.doneIds ?? []).toEqual([]);
});

test('分类、预算、社恐友好与关键词筛选联动', async ({ page }) => {
  await openHome(page);

  await page.locator('.filter-tab', { hasText: '城市漫游' }).click();
  await expect(page.locator('.filter-summary p')).toContainText('找到 6 个提案 · 城市漫游');
  await expect(page.locator('.idea-card')).toHaveCount(6);

  await page.getByLabel('人均预算').selectOption('over200');
  await expect(page.locator('.empty-state')).toBeVisible();
  await expect(page.locator('.filter-summary p')).toContainText('找到 0 个提案');

  await page.getByRole('button', { name: '清空全部筛选' }).last().click();
  await expect(page.locator('.filter-summary p')).toContainText('找到 20 个提案');

  await page.getByLabel('人均预算').selectOption('over200');
  await expect(page.locator('.idea-card')).toHaveCount(1);
  await expect(page.locator('.idea-card')).toContainText('去游乐场');
  await page.getByLabel('人均预算').selectOption('all');

  await page.getByRole('button', { name: '只看社恐友好' }).click();
  await expect(page.getByRole('button', { name: '只看社恐友好' })).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.filter-tab', { hasText: '宅家慢聊' }).click();
  await expect(page.locator('.idea-card')).toHaveCount(2);
  await expect(page.locator('.filter-summary p')).toContainText('社恐友好');

  await page.getByRole('button', { name: '清空筛选' }).click();
  await page.getByLabel('搜索提案').fill('咖啡 室内');
  await expect(page.locator('.idea-card').first()).toBeVisible();
  const cards = page.locator('.idea-card');
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);
  await expect(page.locator('.idea-card', { hasText: '去咖啡馆' })).toHaveCount(1);

  await page.getByLabel('搜索提案').fill('火星蹦极不存在的关键词');
  await expect(page.locator('.empty-state')).toBeVisible();
  await page.getByRole('button', { name: '清空全部筛选' }).first().click();
  await expect(page.locator('.idea-card')).toHaveCount(9);
});

test('详情弹窗展示玩法，支持 Esc 关闭、焦点归还与弹窗内打卡', async ({ page }) => {
  await openHome(page);

  const titleButton = page.getByRole('button', { name: '去唱KTV', exact: true });
  await titleButton.click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { name: '去唱KTV' })).toBeVisible();
  await expect(dialog.locator('.detail-steps li')).toHaveCount(3);
  await expect(dialog.locator('.detail-tip')).toContainText('防冷场小锦囊');
  await expect(dialog).toContainText('约 3 小时');
  await expect(dialog).toContainText('约 ¥80');

  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(titleButton).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');

  await page.getByRole('button', { name: '看玩法' }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: '打卡这件小事' }).click();
  await expect(page.locator('.detail-done-banner')).toBeVisible();
  await expect(dialog.getByRole('button', { name: '取消打卡', exact: true })).toBeVisible();
  await page.getByRole('button', { name: '先收着' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', { name: '已打卡：去唱KTV（取消打卡）' })).toBeVisible();
  await expect(page.locator('.ledger-count-done')).toHaveText('01');
});

test('手气抽签：换一个、抽中打卡并避开已打卡提案', async ({ page }) => {
  await openHome(page);

  await page.locator('.header-actions .draw-btn').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('.draw-card')).toHaveClass(/is-drawing/);
  await expect(dialog.locator('.draw-card')).toHaveClass(/is-result/, { timeout: 4_000 });

  const firstPick = (await dialog.locator('.draw-card-title').innerText()).trim();
  const acceptButton = dialog.locator('.draw-actions .btn-primary');
  await expect(acceptButton).toBeEnabled();
  await expect(acceptButton).toContainText('就它了，去打卡');

  await dialog.getByRole('button', { name: '换一个' }).click();
  await expect(dialog.locator('.draw-card')).toHaveClass(/is-drawing/);
  await expect(dialog.locator('.draw-card')).toHaveClass(/is-result/, { timeout: 4_000 });
  const secondPick = (await dialog.locator('.draw-card-title').innerText()).trim();
  expect(secondPick).not.toBe(firstPick);

  await acceptButton.click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.ledger-count-done')).toHaveText('01');
  await expect(page.locator('.toast')).toContainText('抽中并打卡');
  await expect(page.locator('.toast')).toContainText(secondPick);

  await page.locator('.header-actions .draw-btn').click();
  await expect(page.getByRole('dialog')).toContainText('从 19 个还没打卡的提案里');
  await expect(page.locator('.draw-card')).toHaveClass(/is-result/, { timeout: 4_000 });
  const thirdPick = (await page.locator('.draw-card-title').innerText()).trim();
  expect(thirdPick).not.toBe(secondPick);
});

test('添加自定义点子：必填校验、分类归档、持久化与删除', async ({ page }) => {
  await openHome(page);

  await page.locator('.header-actions .add-btn').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: '收进清单' }).click();
  await expect(dialog.locator('.field-error')).toHaveText('先给这个点子起个名字吧。');
  await expect(dialog.getByLabel(/点子名称/)).toBeFocused();

  await dialog.getByLabel(/点子名称/).fill('去江边放一次风筝');
  await dialog.locator('.cat-option', { hasText: '周末出逃' }).click();
  await dialog.getByLabel(/一句话说明/).fill('带上风筝和两杯热奶茶，谁放得高谁点晚饭。');
  await dialog.getByRole('button', { name: '收进清单' }).click();

  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.toast')).toContainText('已收进「周末出逃」');
  await expect(page.locator('.filter-tab.is-active')).toContainText('周末出逃');
  await expect(page.locator('.filter-tab.is-active')).toContainText('3');
  await expect(page.locator('.idea-card').first()).toContainText('去江边放一次风筝');
  await expect(page.locator('.idea-card').first()).toContainText('MY IDEA');
  await expect(page.locator('.ledger-count-total')).toHaveText('/ 21');
  await expect(page.locator('.filter-tab').first()).toContainText('21');

  await page.reload();
  await page.getByLabel('搜索提案').fill('风筝');
  await expect(page.locator('.idea-card')).toHaveCount(1);
  await expect(page.locator('.idea-card')).toContainText('去江边放一次风筝');

  await page.getByRole('button', { name: '打卡：去江边放一次风筝' }).click();
  await expect(page.locator('.ledger-count-done')).toHaveText('01');
  await page.getByRole('button', { name: '去江边放一次风筝', exact: true }).click();
  const detail = page.getByRole('dialog');
  await expect(detail).toContainText('MY IDEA');
  await detail.getByRole('button', { name: '删除点子' }).click();
  await detail.getByRole('button', { name: '确认删除' }).click();

  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.toast')).toContainText('已删除自定义点子');
  await expect(page.locator('.empty-state')).toBeVisible();
  await expect(page.locator('.ledger-count-total')).toHaveText('/ 20');
  await expect(page.locator('.ledger-count-done')).toHaveText('00');

  const stored = await readStoredState(page);
  expect(stored?.customIdeas ?? []).toEqual([]);
  expect(stored?.doneIds ?? []).toEqual([]);
});

test('重置记录需要二次确认，取消则保留数据', async ({ page }) => {
  await openHome(page);

  await page.getByRole('button', { name: '打卡：去唱KTV' }).click();
  await page.locator('.ledger-reset').click();
  let dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('清空全部记录？');
  await expect(dialog).toContainText('已打卡的 1 个提案');

  await dialog.getByRole('button', { name: '再想想' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.ledger-count-done')).toHaveText('01');

  await page.locator('.ledger-reset').click();
  dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: '清空记录' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.ledger-count-done')).toHaveText('00');
  await expect(page.locator('.toast')).toContainText('记录已清空');
  await expect(page.locator('.ledger-reset')).toHaveCount(0);
  expect((await readStoredState(page))?.doneIds ?? []).toEqual([]);
});
