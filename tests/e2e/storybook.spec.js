import { expect, test } from '@playwright/test';
import { storybookURL } from '../../playwright.config.js';

const groups = 4;

test('plays one haptic pulse when liking or unliking a complex in the Storybook preview', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 852 });
  await page.addInitScript(() => {
    window.vibrationPulses = [];
    Object.defineProperty(navigator, 'vibrate', {
      configurable: true,
      value: duration => { window.vibrationPulses.push(duration); return true; },
    });
  });
  const id = encodeURIComponent('компоненты-карточки-и-списки--complex');
  await page.goto(storybookURL + '/?path=/story/' + id);
  const preview = page.frameLocator('#storybook-preview-iframe');
  const like = preview.getByRole('button', { name: 'В избранное', exact: true });
  await like.click();
  const unlike = preview.getByRole('button', { name: 'Убрать из избранного', exact: true });
  await expect(unlike).toHaveAttribute('aria-pressed', 'true');
  expect(await unlike.evaluate(() => window.vibrationPulses)).toEqual([8]);
  await unlike.click();
  await expect(like).toHaveAttribute('aria-pressed', 'false');
  expect(await like.evaluate(() => window.vibrationPulses)).toEqual([8, 8]);
});

test('cancels a workout only after the full swipe threshold and restores it from the toast', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const id = encodeURIComponent('прототипы-свайп-тренировок--today');
  await page.goto(storybookURL + '/iframe.html?viewMode=story&id=' + id);
  const workout = page.locator('[data-swipe-card="full-body"]');
  await expect(workout).toBeVisible();
  const { x, y, halfway, commit } = await workout.evaluate(card => {
    const row = card.getBoundingClientRect();
    const screen = card.closest('.wk-swipe-demo').getBoundingClientRect();
    return {
      x: row.left + row.width * 0.85,
      y: row.top + row.height * 0.35,
      halfway: row.right - screen.left - screen.width / 2,
      commit: row.right - screen.left - screen.width / 3,
    };
  });
  const toast = page.locator('.wk-toast').filter({ hasText: 'Занятие отменено' });
  const buttonGap = () => workout.evaluate(card => {
    const move = card.querySelector('[data-action="move"]').getBoundingClientRect();
    const cancel = card.querySelector('[data-action="cancel"]').getBoundingClientRect();
    return Math.round(cancel.left - move.right);
  });
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - halfway - 12, y, { steps: 10 });
  await expect(workout).toHaveAttribute('data-cancel-armed', 'true');
  await expect.poll(buttonGap).toBe(0);
  await page.mouse.move(x - halfway + 18, y, { steps: 6 });
  await expect(workout).not.toHaveAttribute('data-cancel-armed', 'true');
  await expect.poll(buttonGap).toBe(8);

  await page.mouse.move(x - commit + 3, y, { steps: 6 });
  await expect(toast).toHaveCount(0);
  await page.mouse.move(x - commit - 8, y, { steps: 4 });
  await expect(toast).toBeVisible();
  await page.mouse.up();

  await expect(page.getByRole('alertdialog')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Отменённые занятия' })).toBeVisible();
  // Undo works while the removed card is still animating out.
  await toast.getByRole('button', { name: 'Вернуть' }).evaluate(button => button.click());
  await expect(workout).toBeVisible();
  await expect(toast).toBeHidden();
  await expect(workout).not.toHaveAttribute('data-cancel-armed', 'true');
  await expect.poll(() => workout.locator('.wk-swipe-preview__front')
    .evaluate(front => Math.round(new DOMMatrix(getComputedStyle(front).transform).m41))).toBe(0);
});

for (let group = 0; group < groups; group++) {
  test(`renders Storybook stories (group ${group + 1} of ${groups})`, async ({ page, request }) => {
    test.setTimeout(120_000);
    const manifest = await request.get(storybookURL + '/index.json');
    expect(manifest.ok()).toBeTruthy();
    const { entries } = await manifest.json();
    const stories = Object.values(entries).filter(entry => entry.type === 'story');
    expect(stories.length).toBeGreaterThan(0);

    let errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const entry of stories.filter((_, index) => index % groups === group)) {
      await test.step(entry.id, async () => {
        errors = [];
        await page.goto(storybookURL + '/iframe.html?viewMode=story&id=' + encodeURIComponent(entry.id));
        // Wait for the story to mount and for the deferred screen to resolve.
        await page.waitForFunction(() => {
          const { body } = document;
          const mounted = body.classList.contains('sb-show-main') && document.querySelector('#storybook-root > *');
          return body.classList.contains('sb-show-errordisplay') ||
            (mounted && !document.querySelector('[data-deferred-status]'));
        });
        await expect(page.locator('body')).not.toHaveClass(/sb-show-errordisplay/);
        await expect(page.getByText('Не удалось загрузить экран.', { exact: true })).toHaveCount(0);
        expect(errors).toEqual([]);
      });
    }
  });
}
