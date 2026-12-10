import { expect, test } from '@playwright/test';

async function openHome(page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Посмотреть без расписания' }).click();
}

test('shows a matching shimmer on a slow screen, respects reduced motion, and opens cached screens immediately', async ({ page }) => {
  let unblock;
  const blocked = new Promise(resolve => { unblock = resolve; });
  await page.route('**/Account-*.js', async route => {
    await blocked;
    await route.continue();
  });

  try {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await openHome(page);
    await page.getByRole('button', { name: 'Профиль', exact: true }).click();
    const skeleton = page.locator('.wk-screen-skeleton[data-route="profile"]');
    const row = skeleton.locator('.wk-shimmer').first();
    const sweep = () => row.evaluate(element => getComputedStyle(element, '::after').animationName);
    await expect(page.getByRole('heading', { name: 'Профиль', exact: true })).toBeVisible();
    await expect(row).toHaveCount(0);
    await expect(row).toBeVisible();
    await expect(page.getByRole('status')).toHaveText('Загружаем экран…');
    await expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    expect(await sweep()).toBe('wk-shimmer');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect.poll(sweep).toBe('none');
    await page.getByRole('button', { name: 'Назад', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Тренировки', exact: true })).toBeVisible();
    unblock();

    await page.getByRole('button', { name: 'Профиль', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Здоровье', exact: true })).toBeVisible();
    await expect(skeleton).toHaveCount(0);
    await page.getByRole('button', { name: 'Назад', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Тренировки', exact: true })).toBeVisible();

    await page.evaluate(() => {
      window.skeletonMounted = false;
      const observer = new MutationObserver(() => {
        if (document.querySelector('.wk-screen-skeleton .wk-shimmer')) window.skeletonMounted = true;
      });
      observer.observe(document.getElementById('root'), { childList: true, subtree: true });
    });
    await page.getByRole('button', { name: 'Профиль', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Здоровье', exact: true })).toBeVisible();
    expect(await page.evaluate(() => window.skeletonMounted)).toBe(false);
  } finally {
    unblock();
  }
});

test('replaces a pending screen with an error and keeps back navigation available', async ({ page }) => {
  await page.route('**/Account-*.js', route => route.abort());
  await openHome(page);
  await page.getByRole('button', { name: 'Профиль', exact: true }).click();
  await expect(page.getByRole('alert')).toHaveText('Не удалось загрузить экран.');
  await expect(page.locator('.wk-screen-skeleton')).toHaveCount(0);
  await page.getByRole('button', { name: 'Назад', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Тренировки', exact: true })).toBeVisible();
});
