import { expect, test } from '@playwright/test';
import { storybookURL } from '../../playwright.config.js';

const story = name => storybookURL + '/iframe.html?viewMode=story&id=' + encodeURIComponent('сценарии-онбординг--' + name);
const stage = (page, name) => page.locator('[data-celebration-stage="' + name + '"]');
const pulse = page => page.locator('.wk-onboarding-preview__timeline').getByText('Карточка тренировки', { exact: true });

test('animates onboarding progress and retains the selected goal when going back', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(story('goal'));

  const progress = page.getByRole('progressbar', { name: 'Составление расписания' });
  const fill = progress.locator('.wk-ob-wizard__fill');
  const next = page.getByRole('button', { name: 'Продолжить', exact: true });
  await expect(next).toBeDisabled();
  await expect(progress).toHaveAttribute('aria-valuetext', 'Шаг 1 из 3');
  await expect(fill).toHaveCSS('width', '24px');
  const firstWidth = await next.evaluate(button => button.offsetWidth);

  await page.getByText('Укрепить тело', { exact: true }).click();
  await next.click();
  await expect(progress).toHaveAttribute('aria-valuetext', 'Шаг 2 из 3');
  await expect(fill).toHaveCSS('width', '60px');
  expect(await next.evaluate(button => button.offsetWidth)).toBeLessThan(firstWidth);
  await page.getByRole('button', { name: 'Назад', exact: true }).click();
  await expect(fill).toHaveCSS('width', '24px');
  await expect(page.getByRole('radio', { name: /Укрепить тело/ })).toBeChecked();

  await next.click();
  await expect(page.getByRole('heading', { name: 'Как часто удобно заниматься?' })).toBeVisible();
  await next.click();
  await expect(progress).toHaveAttribute('aria-valuetext', 'Шаг 3 из 3');
  await expect(fill).toHaveCSS('width', '96px');
  await expect(page.getByRole('button', { name: 'Собрать план' }).locator('.wk-ob-wizard__check')).toBeVisible();
});

test('reveals sections in order after the calendar and starts one haptic pulse with the final workout', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(story('celebration'));
  await page.evaluate(() => {
    window.reveals = [];
    window.firstRevealFrame = null;
    window.workoutHeights = [];
    for (const type of ['animationstart', 'animationend']) {
      document.addEventListener(type, event => {
        if (event.animationName === 'wk-plan-reveal') {
          const name = event.target.dataset.planReveal ?? event.target.dataset.planAction;
          window.reveals.push(type + ':' + name);
          if (type === 'animationstart' && name === 'weekly-summary') {
            const captureFrame = () => {
              const animation = event.target.getAnimations().find(item => item.animationName === 'wk-plan-reveal');
              const progress = animation?.effect.getComputedTiming().progress;
              if (progress != null && progress >= 0.22 && progress <= 0.4) {
                const style = getComputedStyle(event.target);
                window.firstRevealFrame = { opacity: Number(style.opacity), y: new DOMMatrixReadOnly(style.transform).m42 };
              } else if (progress != null && progress < 0.22) requestAnimationFrame(captureFrame);
            };
            requestAnimationFrame(captureFrame);
          }
        } else if (event.animationName === 'wk-plan-workout') {
          window.reveals.push(type + ':workout');
          if (type === 'animationstart') {
            const slot = event.target.closest('[data-plan-workout-slot]');
            const captureHeight = () => {
              window.workoutHeights.push(slot.getBoundingClientRect().height);
              if (slot.closest('[data-celebration-stage="workout"]')) requestAnimationFrame(captureHeight);
            };
            requestAnimationFrame(captureHeight);
          }
        }
      });
    }
  });
  await page.getByRole('button', { name: 'Собрать план' }).click();
  await expect(stage(page, 'blue')).toBeVisible();
  await expect(page.locator('.wk-confetti')).toBeVisible();
  await expect(page.locator('[data-plan-reveal]')).toHaveCount(0);
  await expect(stage(page, 'reveal')).toBeVisible();
  const workout = page.locator('[data-plan-workout]');
  const slot = page.locator('[data-plan-workout-slot]');
  await expect(workout).toBeHidden();
  await expect(slot).toHaveCSS('height', '0px');
  await page.locator('.wk-home__scroll').dispatchEvent('pointerdown', { pointerType: 'touch' });
  await expect(stage(page, 'reveal')).toBeVisible();
  await expect(workout).toHaveAttribute('inert', '');
  await expect(pulse(page)).toHaveCount(0);
  await expect(stage(page, 'workout')).toBeVisible();
  await expect(pulse(page)).toHaveCount(1);
  await expect(workout).toBeVisible();
  await expect(page.getByRole('button', { name: 'Начать тренировку', exact: true })).toBeEnabled();

  const trace = await page.evaluate(() => window.reveals);
  expect(trace.filter(event => event.startsWith('animationstart:'))).toEqual([
    'animationstart:weekly-summary', 'animationstart:today', 'animationstart:add-workout',
    'animationstart:limits', 'animationstart:links', 'animationstart:workout',
  ]);
  expect(trace.indexOf('animationstart:workout')).toBeGreaterThan(trace.indexOf('animationend:links'));
  await expect(page.locator('[data-celebration-stage]')).toHaveCount(0);
  await expect(pulse(page)).toHaveCount(1);
  const frame = await page.evaluate(() => window.firstRevealFrame);
  expect(frame.opacity).toBeGreaterThan(0);
  expect(frame.opacity).toBeLessThan(0.8);
  expect(frame.y).toBeGreaterThan(4);
  const heights = await page.evaluate(() => window.workoutHeights);
  const expanded = await slot.evaluate(element => element.getBoundingClientRect().height);
  expect(heights[0]).toBeLessThan(expanded * 0.25);
  expect(heights.some(height => height > expanded * 0.25 && height < expanded * 0.75)).toBe(true);
});

test('reveals the first future workout and skips the effect for reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(story('later-workout'));
  await page.getByRole('button', { name: 'Собрать план' }).click();
  await expect(stage(page, 'reveal')).toBeVisible();
  const first = page.locator('[data-plan-reveal="first-workout"]');
  await expect(first.locator('[data-plan-workout]')).toBeHidden();
  await expect(pulse(page)).toHaveCount(1);
  await expect(first.locator('[data-plan-workout]')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Начать тренировку', exact: true })).toHaveCount(0);
  await expect(page.locator('[data-celebration-stage]')).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(story('celebration'));
  await page.getByRole('button', { name: 'Собрать план' }).click();
  await expect(page.getByRole('button', { name: 'Начать тренировку', exact: true })).toBeVisible();
  await expect(page.locator('[data-celebration-stage], .wk-confetti')).toHaveCount(0);
  await expect(pulse(page)).toHaveCount(0);
});
