import { expect, test, type Page } from '@playwright/test';
import { levelFor, slide, solve } from '../src/lib/uncoil/uncoil.ts';
import { open } from './helpers.ts';

/** Drags a snake along its axis by `deltaCells` grid squares. */
async function dragSnake(
	page: Page,
	snakeId: number,
	axis: 'h' | 'v',
	deltaCells: number,
	size: number
) {
	const board = page.locator('svg.board');
	const box = await board.boundingBox();
	expect(box).not.toBeNull();
	const cellPx = box!.width / size;

	const snake = page.locator(`.snake[data-snake="${snakeId}"]`);
	const sbox = await snake.boundingBox();
	expect(sbox).not.toBeNull();

	const startX = sbox!.x + sbox!.width / 2;
	const startY = sbox!.y + sbox!.height / 2;
	const endX = axis === 'h' ? startX + deltaCells * cellPx : startX;
	const endY = axis === 'v' ? startY + deltaCells * cellPx : startY;

	await page.mouse.move(startX, startY);
	await page.mouse.down();
	await page.mouse.move(endX, endY, { steps: 6 });
	await page.mouse.up();
}

test('slide snakes to free the golden snake, undo, and carry levels on', async ({ page }) => {
	await page.clock.install();
	await open(page, '/profile?back=/uncoil');
	await page.getByRole('button', { name: 'That’s me: Kim' }).click();
	await expect(page).toHaveURL('/uncoil');
	await page.getByRole('button', { name: 'Play level 1' }).click();
	await expect(page.getByTestId('level')).toHaveText('1');

	let state = levelFor(1);
	const moves = solve(state);
	expect(moves).not.toBeNull();

	// Make the first move, then undo it to verify Undo works.
	const first = moves![0];
	const firstSnake = state.snakes.find((s) => s.id === first.snakeId)!;
	await dragSnake(page, first.snakeId, firstSnake.axis, first.to - firstSnake.pos, state.size);
	await expect(page.getByTestId('moves')).toContainText('1');
	await page.getByRole('button', { name: 'Undo' }).click();
	await expect(page.getByTestId('moves')).toContainText('0');

	// Now play the full optimal solution.
	for (const m of moves!) {
		const s = state.snakes.find((sn) => sn.id === m.snakeId)!;
		await dragSnake(page, m.snakeId, s.axis, m.to - s.pos, state.size);
		state = slide(state, m.snakeId, m.to);
	}

	await expect(page.getByLabel('Level cleared!')).toBeVisible();
	await page.clock.runFor(1500);
	await expect(page.getByTestId('level')).toHaveText('2');

	await page.getByRole('button', { name: 'Menu' }).click();
	await expect(page.getByTestId('cleared')).toHaveText('1 level done');

	await page.reload();
	await expect(page.getByRole('button', { name: 'Play level 2' })).toBeVisible();
	await page.getByRole('link', { name: 'Scores' }).click();
	await expect(page).toHaveURL('/boards/uncoil');
	await expect(page.locator('.rows li.me')).toContainText(/Kim.*1 level/);
});
