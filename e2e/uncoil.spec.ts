import { expect, test, type Page } from '@playwright/test';
import { open } from './helpers.ts';

/** Taps free snakes one by one until the level is cleared. */
async function solve(page: Page) {
	for (let step = 0; step < 30; step++) {
		if ((await page.locator('[data-phase=cleared]').count()) > 0) return;
		const free = page.locator('.snake[data-free=true]').first();
		await free.click({ force: true });
	}
}

test('uncoil snakes level by level, bonk costs a heart, and scores carry on', async ({ page }) => {
	await page.clock.install();
	await open(page, '/profile?back=/uncoil');
	await page.getByRole('button', { name: 'That’s me: Kim' }).click();
	await expect(page).toHaveURL('/uncoil');
	await page.getByRole('button', { name: 'Play level 1' }).click();
	await expect(page.getByTestId('level')).toHaveText('1');
	await expect(page.getByTestId('hearts')).toHaveAttribute('aria-label', '3 of 3 hearts left');

	// Tapping a blocked snake costs a heart (if level 1 has one).
	const blocked = page.locator('.snake[data-free=false]').first();
	if ((await blocked.count()) > 0) {
		await blocked.click({ force: true });
		await expect(page.getByTestId('hearts')).toHaveAttribute('aria-label', '2 of 3 hearts left');
	}

	await solve(page);
	await expect(page.getByLabel('Level cleared!')).toBeVisible();
	await page.clock.runFor(1500);
	await expect(page.getByTestId('level')).toHaveText('2');
	await expect(page.getByTestId('hearts')).toHaveAttribute('aria-label', '3 of 3 hearts left');

	await page.getByRole('button', { name: 'Menu' }).click();
	await expect(page.getByTestId('cleared')).toHaveText('1 level done');

	await page.reload();
	await expect(page.getByRole('button', { name: 'Play level 2' })).toBeVisible();
	await page.getByRole('link', { name: 'Scores' }).click();
	await expect(page).toHaveURL('/boards/uncoil');
	await expect(page.locator('.rows li.me')).toContainText(/Kim.*1 level/);
});
