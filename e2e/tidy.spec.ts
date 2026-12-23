import { expect, test } from '@playwright/test';
import { open } from './helpers.ts';

test('play tidy room, pan horizontally, use single hint and undo', async ({ page }) => {
	await open(page, '/tidy');
	await page.screenshot({ path: 'test-results/tidy-menu.png' });
	await page.getByRole('button', { name: 'Start Tidying' }).click();

	await expect(page.getByText('Room 1 · Bedroom')).toBeVisible();
	await expect(page.getByText('0 / 140 cleared')).toBeVisible();
	await expect(page.getByRole('button', { name: 'Pan left' })).toHaveCount(0);
	await expect(page.getByRole('button', { name: 'Pan right' })).toHaveCount(0);

	// Room should be wider than a portrait phone screen so player can pan side to side.
	const pan = page.locator('.room-pan');
	const dims = await pan.evaluate((el) => ({
		scrollWidth: el.scrollWidth,
		clientWidth: el.clientWidth
	}));
	expect(dims.scrollWidth).toBeGreaterThan(dims.clientWidth);

	// Tapping a basket opens a preview of all items in that category.
	await page.locator('.basket').first().click();
	const peek = page.locator('.basket-peek');
	await expect(peek).toBeVisible();
	await expect(peek.locator('.peek-item')).toHaveCount(4);
	await page.screenshot({ path: 'test-results/tidy-peek.png' });
	await page.getByRole('button', { name: 'Close category preview' }).click();
	await expect(peek).toHaveCount(0);

	// Hint highlights an item and decrements remaining hints.
	const hintBtn = page.getByRole('button', { name: /Hint/ });
	await expect(hintBtn).toBeEnabled();
	await hintBtn.click();
	await expect(hintBtn).toContainText('1');
	await expect(page.locator('.room-item.hint')).toBeVisible();
	await page.waitForTimeout(350);
	await page.screenshot({ path: 'test-results/tidy-play.png' });

	// Tapping the hinted item collects it.
	const hinted = page.locator('.room-item.hint .item-art');
	await hinted.click();
	await expect(page.getByText('1 / 140 cleared')).toBeVisible();

	// Undo restores the item and disables until another move is made.
	const undoBtn = page.getByRole('button', { name: /Undo/ });
	await expect(undoBtn).toBeEnabled();
	await undoBtn.click();
	await expect(page.getByText('0 / 140 cleared')).toBeVisible();
	await expect(undoBtn).toBeDisabled();
});
