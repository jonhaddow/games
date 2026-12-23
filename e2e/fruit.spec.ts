import { expect, test } from '@playwright/test';
import { open } from './helpers.ts';

test('opens from home, starts a game, and drops fruit', async ({ page }) => {
	await open(page, '/');
	await page
		.getByRole('link', { name: /Fruit Drop/ })
		.first()
		.click();
	await expect(page.getByRole('heading', { name: 'Fruit Drop' })).toBeVisible();

	await page.getByRole('button', { name: 'Play' }).click();
	await expect(page.getByTestId('score')).toHaveText('0');

	const canvas = page.locator('.jar-canvas');
	const box = (await canvas.boundingBox())!;
	await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.5);
	await page.mouse.down();
	await page.mouse.up();
	await page.waitForTimeout(420);
	await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.5);
	await page.mouse.down();
	await page.mouse.up();

	await expect(canvas).toBeVisible();
});

test('a best from before the name was picked goes on the board', async ({ page }) => {
	await page.addInitScript(() => localStorage.setItem('fruit-best', '420'));
	await open(page, '/profile?back=/fruit');
	await page.getByRole('button', { name: 'That’s me: Sam' }).click();
	await expect(page).toHaveURL('/fruit');
	await expect(page.getByTestId('best')).toHaveText('420');
	await open(page, '/boards/fruit');
	await expect(page.locator('.rows li').first()).toContainText(/Sam.*420/);
});
