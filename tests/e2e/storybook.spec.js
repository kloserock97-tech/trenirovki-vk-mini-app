import { expect, test } from '@playwright/test';
import { storybookURL } from '../../playwright.config.js';

const groups = 4;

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
            (mounted && !document.querySelector('.wk-screen__content > p[role="status"]'));
        });
        await expect(page.locator('body')).not.toHaveClass(/sb-show-errordisplay/);
        await expect(page.getByText('Не удалось загрузить экран.', { exact: true })).toHaveCount(0);
        expect(errors).toEqual([]);
      });
    }
  });
}
