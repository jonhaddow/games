import { expect, test } from '@playwright/test';
import { open } from './helpers.ts';

test('play tidy room, pan horizontally, use single hint and undo', async ({ page }) => {
	await open(page, '/tidy');
	await page.screenshot({ path: 'test-results/tidy-menu.png' });
	await page.getByRole('button', { name: 'Start Tidying' }).click();

	await expect(page.getByText('Room 1 · Bedroom')).toBeVisible();
	await expect(page.getByText('0 / 120 cleared')).toBeVisible();
	await expect(page.getByRole('button', { name: 'Pan left' })).toHaveCount(0);
	await expect(page.getByRole('button', { name: 'Pan right' })).toHaveCount(0);

	// Room should be wider than a portrait phone screen so player can pan side to side.
	const pan = page.locator('.room-pan');
	const dims = await pan.evaluate((el) => ({
		scrollWidth: el.scrollWidth,
		clientWidth: el.clientWidth
	}));
	expect(dims.scrollWidth).toBeGreaterThan(dims.clientWidth);

	// Hint works once, highlights an item, and disables afterward.
	const hintBtn = page.getByRole('button', { name: /Hint/ });
	await expect(hintBtn).toBeEnabled();
	await hintBtn.click();
	await expect(hintBtn).toBeDisabled();
	await expect(page.locator('.room-item.hint')).toBeVisible();
	await page.waitForTimeout(350);
	await page.screenshot({ path: 'test-results/tidy-play.png' });

	// Tapping the hinted item collects it.
	const hinted = page.locator('.room-item.hint .item-art');
	await hinted.click();
	await expect(page.getByText('1 / 120 cleared')).toBeVisible();

	// Undo works once, restores the item, and disables afterward.
	const undoBtn = page.getByRole('button', { name: /Undo/ });
	await expect(undoBtn).toBeEnabled();
	await undoBtn.click();
	await expect(page.getByText('0 / 120 cleared')).toBeVisible();
	await expect(undoBtn).toBeDisabled();
});
