import { expect, test } from '@playwright/test';
import { storybookURL } from '../../playwright.config.js';

const story = name => storybookURL + '/iframe.html?viewMode=story&id=' + encodeURIComponent('сценарии-мини-приложение--' + name);

test('saves custom workout time, then enables reminders explicitly', async ({ page }) => {
  await page.goto(story('add-workout-time'));
  const sheet = page.getByRole('dialog', { name: 'Ещё одно занятие' });
  const reminder = sheet.getByRole('switch', { name: 'Включить напоминания для всех занятий' });
  await expect(reminder).not.toBeChecked();
  await sheet.getByRole('button', { name: 'Другое', exact: true }).click();
  const wheel = sheet.getByRole('group', { name: 'Точное время' });
  const hours = wheel.getByRole('spinbutton', { name: 'Часы' });
  const minutes = wheel.getByRole('spinbutton', { name: 'Минуты' });
  await expect(hours).toHaveAttribute('aria-valuenow', '19');
  await hours.press('ArrowDown');
  await hours.press('ArrowDown');
  await expect(hours).toHaveAttribute('aria-valuenow', '17');
  await minutes.evaluate(column => { column.scrollTop = 45 * column.firstElementChild.offsetHeight; });
  await expect(minutes).toHaveAttribute('aria-valuenow', '45');
  await reminder.press('Space');
  await expect(reminder).toBeChecked();
  await expect(sheet.getByRole('button', { name: '13:00', exact: true })).toHaveCount(0);
  await expect(sheet.getByRole('button', { name: /Точное время.*17:45/ })).toBeVisible();
  await sheet.getByRole('button', { name: 'За 15 мин', exact: true }).click();
  await expect(sheet.getByText('Напоминание в 17:30', { exact: true })).toBeVisible();
  await sheet.getByRole('button', { name: 'Добавить на сегодня', exact: true }).click();
  await expect(page.locator('[data-plan-reveal="today"]').getByText(/^(В |По плану в )?17:45$/)).toBeVisible();
  await page.getByRole('button', { name: 'Уведомления', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Уведомления', exact: true })).toBeVisible();
  const notification = page.locator('.wk-notification').filter({ hasText: 'Тренировка сегодня' }).filter({ hasText: '17:45' });
  await expect(notification).toHaveCount(1);
  await expect(notification.getByText('17:30', { exact: true })).toBeVisible();
});

test('leaves only available times on the wheels when scheduling for today', async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 11, 3, 17, 31));
  await page.goto(story('add-workout-time'));
  const sheet = page.getByRole('dialog', { name: 'Ещё одно занятие' });
  await sheet.getByRole('button', { name: 'Другое', exact: true }).click();
  const hours = sheet.getByRole('spinbutton', { name: 'Часы' });
  const minutes = sheet.getByRole('spinbutton', { name: 'Минуты' });
  await expect(hours).toHaveAttribute('aria-valuemin', '17');
  await hours.press('Home');
  await expect(minutes).toHaveAttribute('aria-valuemin', '31');
  await expect(minutes).toHaveAttribute('aria-valuenow', '31');
  await minutes.press('ArrowDown');
  await expect(minutes).toHaveAttribute('aria-valuenow', '31');
  await hours.press('ArrowUp');
  await expect(minutes).toHaveAttribute('aria-valuemin', '0');
  await minutes.press('Home');
  await expect(minutes).toHaveAttribute('aria-valuetext', '00');
  await expect(sheet.getByRole('button', { name: 'Добавить на сегодня', exact: true })).toBeEnabled();
});

test('keeps training time on Home with reminders off and opens a future reminder date', async ({ page }) => {
  await page.goto(story('workout-time-on-home'));
  await expect(page.getByText(/^(В |По плану в )?19:00$/)).toBeVisible();
  await page.getByRole('button', { name: 'Уведомления', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Уведомления', exact: true })).toBeVisible();
  await expect(page.locator('.wk-notification').filter({ hasText: '19:00' })).toHaveCount(0);

  await page.goto(story('workout-time-in-reminders'));
  const scheduled = page.locator('.wk-notifications').filter({ has: page.getByRole('heading', { name: 'Запланировано', exact: true }) });
  const overnight = scheduled.getByRole('button', { name: /в 00:15.*Напомним 6 декабря.*23:15/ });
  await expect(overnight).toBeVisible();
  const item = scheduled.getByRole('button', { name: /Подвижность и баланс.*17:45/ });
  await expect(item).toBeVisible();
  await expect(item.getByLabel('Не прочитано')).toHaveCount(0);
  await item.click();
  const month = page.getByRole('dialog', { name: 'Календарь на месяц' });
  await expect(month.getByText(/в 17:45/)).toBeVisible();
});

test('supports setting a time when adding from the catalog calendar', async ({ page }) => {
  await page.goto(story('catalog-confirm-date'));
  const sheet = page.getByRole('dialog', { name: 'Добавить в календарь' });
  await sheet.getByRole('button', { name: '13:00', exact: true }).click();
  await sheet.getByRole('button', { name: 'Добавить занятие', exact: true }).click();
  await expect(page.locator('.wk-session-overline').getByText(/в 13:00/)).toBeVisible();
});
