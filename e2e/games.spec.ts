import { expect, test } from '@playwright/test';
import { open } from './helpers.ts';

test('pick a name, post a score, see it on the board', async ({ page }) => {
	await open(page, '/');
	await expect(page.getByRole('link', { name: /Stack/ }).first()).toHaveAttribute('href', '/stack');
	await page.getByRole('link', { name: 'Pick a name' }).click();
	await page.getByLabel('Name').fill('  Alex  ');
	await page.getByText('#3a86ff').click();
	await page.getByRole('button', { name: 'Save' }).click();
	await expect(page).toHaveURL('/');
	await expect(page.getByRole('link', { name: 'Alex' })).toBeVisible();

	// What a game does at the end of a round.
	const res = await page.request.post('/api/scores/stack', { data: { value: 20 } });
	const body = (await res.json()) as { player: { name: string }; me: { rank: number } };
	expect(body.player.name).toBe('Alex');
	expect(body.me.rank).toBe(2);

	await open(page, '/');
	await expect(page.getByText('You: 20 blocks')).toBeVisible();
	await page.getByRole('link', { name: 'Tallest tower' }).click();
	await expect(page.locator('.rows li')).toHaveText([/Sam.*42/, /Alex.*20/, /Kim.*17/]);
	await expect(page.locator('.rows li.me')).toContainText('Alex');

	await page.getByRole('link', { name: 'Race', exact: true }).click();
	await expect(page.locator('.rows li')).toHaveText([/Kim.*1:11\.23/]);

	// Renaming changes every board.
	await page.getByRole('link', { name: 'Alex' }).click();
	await page.getByLabel('Name').fill('Lex');
	await page.getByRole('button', { name: 'Save' }).click();
	await expect(page).toHaveURL('/boards/race');
	await open(page, '/boards/stack');
	await expect(page.locator('.rows li.me')).toContainText('Lex');
});

test('scores need a name, and sane values', async ({ request }) => {
	const anon = await request.post('/api/scores/stack', { data: { value: 99 } });
	expect(((await anon.json()) as { player: null }).player).toBeNull();
	expect((await request.post('/api/scores/stack', { data: { value: -1 } })).status()).toBe(400);
	expect((await request.get('/api/scores/not-a-game')).status()).toBe(404);
});

test('opening a game records a play', async ({ page, request }) => {
	const posted = page.waitForResponse(
		(r) => r.url().endsWith('/api/plays/pipes') && r.request().method() === 'POST'
	);
	await open(page, '/pipes');
	expect((await posted).status()).toBe(204);
	expect((await request.post('/api/plays/not-a-game')).status()).toBe(404);
});

test('claim an existing player on another device', async ({ page }) => {
	await open(page, '/profile?back=/boards/stack');
	await page.getByRole('button', { name: 'That’s me: Kim' }).click();
	await expect(page).toHaveURL('/boards/stack');
	await expect(page.locator('.rows li.me')).toContainText('Kim');
});

test('every game leads back to the home screen the same way', async ({ page }) => {
	await page.setViewportSize({ width: 844, height: 390 }); // Squid wants landscape.
	for (const path of ['/stack', '/race', '/squid', '/pipes']) {
		await open(page, path);
		await page.getByRole('link', { name: 'Games', exact: true }).click();
		// Race's software-rendered 3D (headless) can take a while to let go of the page.
		await expect(page).toHaveURL('/', { timeout: 20_000 });
	}
});
