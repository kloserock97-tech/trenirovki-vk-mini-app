import { expect, test } from '@playwright/test';
import { storybookURL } from '../../playwright.config.js';

const story = name => storybookURL + '/iframe.html?viewMode=story&id=' + encodeURIComponent('сценарии-мини-приложение--' + name);
const storageKey = 'wk-state-v1';

test('creates an onboarding plan, reloads it, and opens the updated catalog', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.wk-ob-card__image')).toHaveCount(3);
  await page.getByRole('button', { name: 'Составить расписание' }).click();
  await page.getByText('Укрепить тело', { exact: true }).click();
  await page.getByRole('button', { name: 'Продолжить' }).click();
  await expect(page.getByRole('heading', { name: 'Как часто удобно заниматься?' })).toBeVisible();
  await page.getByRole('button', { name: 'Продолжить' }).click();
  await page.getByText('Не напоминать', { exact: true }).click();
  await page.getByRole('button', { name: 'Собрать план' }).click();
  await expect(page.getByRole('heading', { name: 'Тренировки', exact: true })).toBeVisible();

  const stored = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), storageKey);
  expect(stored.schedule.key).toBe('body-20');
  expect(stored.schedule.days.length).toBeGreaterThan(0);
  expect(stored.reminderMode).toBe('off');
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Тренировки', exact: true })).toBeVisible();
  await expect(page.locator('.wk-ob')).toHaveCount(0);
  await page.getByRole('button', { name: /^Подборки тренировок/ }).click();
  await expect(page.getByRole('heading', { name: 'По темам', exact: true })).toBeVisible();
  await expect(page.locator('.wk-catalog__topics .wk-collection-card')).toHaveCount(4);
});

test('opens the month from the compact calendar and restores the expanded header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(story('calendar-on-scroll'));
  const week = page.locator('.wk-week');
  const scroll = page.locator('.wk-home__scroll');
  const height = () => week.evaluate(element => Math.round(element.getBoundingClientRect().height));
  const initialViewport = await scroll.evaluate(element => element.clientHeight);
  await expect.poll(height).toBe(172);
  await scroll.evaluate(element => { element.scrollTop = 130; });
  await expect.poll(height).toBe(90);
  await expect(page.getByRole('button', { name: 'Профиль', exact: true })).toHaveCount(0);
  expect(await scroll.evaluate(element => element.clientHeight)).toBe(initialViewport);
  await week.getByRole('button', { name: /Открыть календарь на месяц/ }).click();
  const month = page.getByRole('dialog', { name: 'Календарь на месяц' });
  await expect(month).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(month.getByRole('button', { name: 'Свернуть календарь' }).first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(month).toBeHidden();
  await scroll.evaluate(element => { element.scrollTop = 0; });
  await expect.poll(height).toBe(172);
  await expect(page.getByRole('button', { name: 'Профиль', exact: true })).toBeVisible();
});

test('moves a scheduled session, undoes the move, and restores a cancellation', async ({ page }) => {
  await page.goto(story('move'));
  await page.getByRole('button', { name: /Сб\s*5.*Свободно/ }).click();
  await page.getByRole('button', { name: /Перенести на 5 декабря/ }).click();
  await expect(page.getByText(/Перенесли на сб, 5 декабря/i)).toBeVisible();
  await page.getByRole('button', { name: 'Вернуть', exact: true }).click();
  await page.locator('.wk-week').getByRole('button', { name: /^3, чт/ }).click();
  await expect(page.getByRole('button', { name: 'Начать тренировку', exact: true })).toBeVisible();

  await page.goto(story('cancel-workout'));
  await page.getByRole('button', { name: 'Отменить занятие', exact: true }).click();
  await expect(page.getByText('Занятие 3 декабря отменено', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Вернуть', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Начать тренировку', exact: true })).toBeVisible();
});

test('opens details from the featured card and keeps a cancellation on a full day', async ({ page }) => {
  await page.goto(story('full-day-with-cancellation'));
  const cancelled = page.getByRole('region', { name: 'Отменённые занятия' });
  const hintButton = cancelled.getByRole('button', { name: /^Почему нельзя вернуть занятие:/ });
  const hint = cancelled.getByRole('tooltip');
  await expect(hint).toBeHidden();
  await hintButton.tap();
  await expect(hint).toHaveText(/Освободите место, чтобы вернуть отменённое/);
  await expect(hint).toBeInViewport({ ratio: 1 });
  await expect(hintButton).toHaveAccessibleDescription(/Освободите место/);
  const cardBox = await cancelled.boundingBox();
  const hintBox = await hint.boundingBox();
  expect(hintBox.y - cardBox.y - cardBox.height).toBeGreaterThanOrEqual(7);
  await page.keyboard.press('Escape');
  await expect(hint).toBeHidden();
  await hintButton.tap();
  await expect(hint).toBeVisible();
  const remove = cancelled.getByRole('button', { name: /^Удалить отменённое занятие:/ });
  await expect(remove).toBeEnabled();
  await expect(remove).toHaveCSS('color', 'rgb(198, 40, 40)');
  await remove.tap();
  const toast = page.locator('.wk-toast').filter({ hasText: 'Отменённое занятие удалено' });
  await expect(toast).toBeVisible();
  await toast.getByRole('button', { name: 'Вернуть', exact: true }).click();
  await expect(hintButton).toBeVisible();
  const smallCardMenu = page.getByRole('button', { name: 'Управлять занятием: Занятие на всё тело', exact: true });
  await expect(smallCardMenu).toHaveAttribute('data-corner', 'rounded');
  await expect(smallCardMenu).toHaveAttribute('data-size', '40');
  await smallCardMenu.click();
  const menu = page.getByRole('dialog');
  const close = menu.getByRole('button', { name: 'Закрыть', exact: true });
  await expect(close).toHaveAttribute('data-corner', 'rounded');
  await expect(close).toHaveAttribute('data-size', '40');
  await menu.getByRole('button', { name: /^Отменить занятие/ }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Отменить занятие', exact: true }).click();
  await expect(hintButton).toHaveCount(0);
  await expect(cancelled.getByRole('button', { name: /^Вернуть занятие: Подвижность/ })).toBeEnabled();
  await expect(page.getByText('Повторить последнее занятие', { exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: /Открыть занятие: Занятие на всё тело/ }).click();
  await expect(page.getByRole('heading', { name: 'Упражнения', exact: true })).toBeVisible();
});

test('surfaces the right workout, keeps one primary action, and reopens a saved result', async ({ page }) => {
  const featured = page.locator('[data-today-featured]');
  await page.goto(story('today-scheduled-slot'));
  await expect(featured.getByText('19:00', { exact: true })).toBeVisible();
  await expect(featured.getByRole('button', { name: 'Начать тренировку', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Продолжить', exact: true })).toHaveCount(0);

  await page.goto(story('today-free-window'));
  await expect(featured.getByText('В любое время', { exact: true })).toBeVisible();
  await expect(page.getByText('В 19:00', { exact: true })).toBeVisible();
  await page.goto(story('today-upcoming-slot'));
  await expect(featured.getByText('В 19:00', { exact: true })).toBeVisible();
  await expect(featured.getByRole('button', { name: 'Начать тренировку', exact: true })).toHaveCount(0);
  await featured.getByRole('button', { name: /^Открыть занятие:/ }).click();
  await expect(page.getByRole('button', { name: 'Начать раньше', exact: true })).toBeVisible();

  await page.goto(story('today-continue'));
  await expect(featured.getByRole('button', { name: 'Продолжить', exact: true })).toBeVisible();
  await featured.getByRole('button', { name: 'Управлять занятием', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: /^Оставить незавершённой/ }).click();
  await expect(page.getByRole('heading', { name: 'Итоги дня', exact: true })).toBeVisible();
  await page.locator('[data-plan-reveal="today-results"]').getByRole('button', { name: /Незавершено.*1 из 5/ }).click();
  await expect(page.getByRole('button', { name: 'Продолжить тренировку', exact: true })).toBeVisible();
});

test('waits for a workout swipe to finish before promoting its scheduled start', async ({ page }) => {
  await page.clock.install({ time: new Date(2026, 11, 3, 18, 59, 50) });
  await page.addInitScript(key => {
    localStorage.setItem(key, JSON.stringify({ welcomed: true, schedule: { days: [4], key: 'body-20' },
      addedSessions: { '2026-12-03': [{ id: 'evening', key: 'balance-15', time: '19:00', oneOff: true }] } }));
  }, storageKey);
  await page.goto('/');
  const featured = page.locator('[data-today-featured="evening"]');
  await expect(featured.getByText('В 19:00', { exact: true })).toBeVisible();
  const menu = await featured.locator('[data-swipe-menu]').boundingBox();
  const x = menu.x + menu.width / 2;
  const y = menu.y + menu.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 30, y, { steps: 5 });
  await page.clock.fastForward(15_000);
  await expect(featured.getByText('В 19:00', { exact: true })).toBeVisible();
  await page.mouse.up();
  await expect(featured.getByRole('button', { name: 'Начать тренировку', exact: true })).toBeVisible();
});

test('uses the full swipe in the app and restores the original session with Undo', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-03T12:00:00Z'));
  await page.addInitScript(key => {
    const weekday = (new Date().getDay() + 6) % 7;
    localStorage.setItem(key, JSON.stringify({ schedule: { days: [weekday], key: 'body-20' } }));
  }, storageKey);
  await page.goto('/');
  const workout = page.locator('[data-swipe-card^="featured:"]');
  await expect(workout).toBeVisible();
  const { x, y, reveal, commit } = await workout.evaluate(card => {
    const row = card.getBoundingClientRect();
    const frame = card.closest('.wk-app__frame').getBoundingClientRect();
    return { x: row.left + row.width * 0.85, y: row.top + row.height * 0.35,
      reveal: row.right - frame.left - frame.width / 2 - 15,
      commit: row.right - frame.left - frame.width / 3 + 10 };
  });
  const revealActions = async () => {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - reveal, y, { steps: 10 });
    await page.mouse.up();
  };
  const move = workout.getByRole('button', { name: 'Перенести', exact: true });
  await revealActions();
  await expect(move).toBeVisible();
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('Escape');
  await expect(move).toBeHidden();
  await expect.poll(() => workout.locator('.wk-swipe-preview__front')
    .evaluate(front => Math.round(new DOMMatrix(getComputedStyle(front).transform).m41))).toBe(0);
  await revealActions();
  await move.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);

  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - commit, y, { steps: 14 });
  const toast = page.locator('.wk-toast').filter({ hasText: /Занятие.*отменено/ });
  await expect(toast).toBeVisible();
  await page.mouse.up();
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
  await toast.getByRole('button', { name: 'Вернуть', exact: true }).click();
  await expect(workout).toBeVisible();
  await expect(page.getByRole('button', { name: 'Начать тренировку', exact: true })).toBeVisible();
});

test('filters the catalog and saves a complex through lazy screens', async ({ page }) => {
  await page.goto(story('explore'));
  await expect(page.locator('.wk-catalog__topics .wk-collection-card')).toHaveCount(4);
  await page.getByRole('button', { name: 'До 10 мин', exact: true }).click();
  await expect(page.locator('.wk-catalog__topics')).toHaveCount(0);
  await page.locator('.wk-catalog__cards').getByRole('button', { name: /Перерыв на стуле/ }).click();
  await expect(page.getByRole('heading', { name: 'Упражнения' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Добавить в календарь', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Начать/ })).toHaveCount(0);
  const save = page.getByRole('button', { name: 'В избранное' });
  await save.click();
  await expect(page.getByText('Комплекс сохранён', { exact: true })).toBeVisible();
  await page.locator('.wk-screen--complex').getByRole('button', { name: 'Назад' }).click();
  await page.getByRole('button', { name: 'Сохранённые комплексы' }).click();
  await expect(page.locator('.wk-collection-card')).toHaveCount(1);
  await expect(page.locator('.wk-collection-card')).toContainText('Перерыв на стуле');
});

test('freezes the timer in the pause sheet and advances through both sides of a timed exercise', async ({ page }) => {
  test.setTimeout(55_000);
  await page.goto(story('timer'));
  const currentSide = page.locator('.wk-player__body > .wk-caption');
  await expect(currentSide).toHaveText('Левая нога');
  await page.getByRole('button', { name: 'Пауза и выход' }).click();
  const pause = page.getByRole('dialog');
  await expect(pause).toBeVisible();
  const pausedAt = await pause.textContent();
  // Hold the modal across a full timer tick and verify the paused value stays fixed.
  await new Promise(resolve => setTimeout(resolve, 1_200));
  await expect(pause).toHaveText(pausedAt);
  await pause.getByRole('button', { name: 'Продолжить', exact: true }).click();
  await expect(pause).toBeHidden();
  await expect(currentSide).toHaveText('Правая нога', { timeout: 19_000 });
  await expect(page.getByRole('heading', { name: 'Результат', exact: true })).toBeVisible({ timeout: 25_000 });
});

test('updates restrictions, returns via browser back, and reloads a legacy account', async ({ page }) => {
  await page.addInitScript(key => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, '{"history":null,"measurements":{"weight":"64"}}');
  }, storageKey);
  await page.goto('/');
  await page.getByRole('button', { name: 'Профиль', exact: true }).click();
  await page.getByRole('button', { name: /Физические ограничения/ }).click();
  await page.getByRole('button', { name: 'Добавить ограничение' }).click();
  const input = page.getByRole('textbox');
  await input.fill('Без прыжков');
  await page.getByRole('button', { name: /Сохранить/ }).click();
  await expect(page.getByRole('main').getByText('Без прыжков', { exact: true })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Профиль', exact: true })).toBeVisible();
  const state = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), storageKey);
  expect(state.limits).toBe('Без прыжков');
  expect(state.measurements.weight).toBe('64');
});

test('marks notifications as read and saves the reminder mode', async ({ page }) => {
  await page.goto(story('reminders'));
  await page.getByRole('button', { name: 'Отметить все прочитанными' }).click();
  await expect(page.getByText('Все уведомления прочитаны', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Настройки напоминаний' }).click();
  const disabled = page.getByRole('radio', { name: 'Не напоминать' });
  await page.getByText('Не напоминать', { exact: true }).click();
  await expect(disabled).toBeChecked();
  await page.getByRole('button', { name: 'Назад', exact: true }).click();
  await page.getByRole('button', { name: 'Настройки напоминаний' }).click();
  await expect(disabled).toBeChecked();
});

test('chooses a catalog workout and preserves the time already selected for the day', async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 11, 3, 11, 0));
  await page.goto(story('add-today'));
  const add = page.getByRole('dialog', { name: 'Ещё одно занятие' });
  await add.getByRole('button', { name: '13:00', exact: true }).click();
  await add.getByRole('button', { name: /Выбрать комплекс/ }).click();

  await expect(page.getByRole('heading', { name: 'По темам', exact: true })).toBeVisible();
  const search = page.getByRole('searchbox', { name: 'Поиск по тренировкам и упражнениям' });
  await search.fill('перерыв на стуле');
  await page.getByRole('button', { name: /^Перерыв на стуле/ }).click();
  await expect(page.getByRole('heading', { name: 'Упражнения', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Выбрать для занятия', exact: true }).click();

  await expect(add.getByRole('button', { name: /Выбрать комплекс.*Перерыв на стуле/ })).toBeVisible();
  await expect(add.getByRole('button', { name: '13:00', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await add.getByRole('button', { name: 'Добавить на сегодня' }).click();
  await expect(add).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Сегодня · 2 занятия' })).toBeVisible();
  await expect(page.locator('main:not([inert]) .wk-session-row').getByText('Перерыв на стуле', { exact: true })).toBeVisible();
});

test('uses a secondary action for a future free day and shows a single date on a past free day', async ({ page }) => {
  await page.goto(story('free-month-day'));
  const month = page.getByRole('dialog', { name: 'Календарь на месяц' });
  const add = month.getByRole('button', { name: 'Добавить занятие', exact: true });
  await expect(add).toHaveClass(/wk-button--secondary/);
  await add.click();
  const sheet = page.getByRole('dialog', { name: /Занятие на/ });
  await expect(sheet.getByRole('button', { name: /Выбрать комплекс/ })).toBeVisible();

  await page.goto(story('past-free-month-day'));
  const card = month.locator('.wk-day-dock');
  await expect(card.getByText('25 ноября', { exact: true })).toHaveCount(1);
  await expect(card.getByText('Дни занятий по плану')).toBeVisible();
  await expect(month.getByRole('button', { name: 'Добавить занятие', exact: true })).toHaveCount(0);
});

test('edits a measurement in its slider sheet and persists a decimal value', async ({ page }) => {
  await page.addInitScript(key => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, '{"welcomed":true,"measurements":{"weight":64}}');
  }, storageKey);
  await page.goto('/');
  await page.getByRole('button', { name: 'Профиль', exact: true }).click();
  await page.getByRole('button', { name: /Измерения тела/ }).click();
  await page.getByRole('button', { name: 'Изменить измерения' }).click();
  const weight = page.getByRole('button', { name: /^Вес/ });
  await expect(weight).toContainText('64 кг');
  await weight.click();
  const sheet = page.getByRole('dialog', { name: 'Вес', exact: true });
  for (const name of ['Увеличить', 'Уменьшить']) {
    const step = sheet.getByRole('button', { name, exact: true });
    await expect(step).toHaveAttribute('data-size', '40');
    await expect(step).toHaveAttribute('data-corner', 'rounded');
  }
  const ruler = sheet.getByRole('slider', { name: 'Вес, кг' });
  await expect(ruler).toHaveAttribute('aria-valuenow', '64');
  await ruler.scrollIntoViewIfNeeded();
  const bounds = await ruler.boundingBox();
  const x = bounds.x + bounds.width / 2;
  const y = bounds.y + bounds.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 31, y, { steps: 7 });
  await page.mouse.up();
  await expect(ruler).toHaveAttribute('aria-valuenow', '64.5');
  await sheet.getByRole('button', { name: 'Готово', exact: true }).click();
  const save = page.getByRole('button', { name: 'Сохранить измерения' });
  await save.click();
  await expect(page.locator('.wk-measurement-summary dd')).toContainText('64,5');
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key)).measurements.weight, storageKey)).toBe('64,5');
});

test('loads account code only when opening the profile', async ({ page }) => {
  const starts = [];
  page.on('request', request => {
    if (request.resourceType() === 'script') starts.push(request.url());
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Посмотреть без расписания' }).click();
  const chunks = () => starts.filter(url => /\/(Account|CatalogScreens|WorkoutScreens)-.*\.js$/.test(url));
  expect(chunks()).toEqual([]);
  await page.getByRole('button', { name: 'Профиль', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Профиль', exact: true })).toBeVisible();
  await expect(page.getByText(/^Версия приложения \d+\.\d+\.\d+$/)).toBeVisible();
  expect(chunks()).toHaveLength(1);
  expect(chunks()[0]).toMatch(/\/Account-.*\.js$/);
});
