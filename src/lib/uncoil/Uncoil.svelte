<script lang="ts">
	import { SvelteSet } from 'svelte/reactivity';
	import GamesButton from '#lib/components/GamesButton.svelte';
	import { postScore } from '#lib/scores.ts';
	import {
		blocker,
		levelFor,
		ray,
		sampleSpine,
		type Cell,
		type Dir,
		type Point,
		type Puzzle,
		type Snake
	} from './uncoil.ts';

	type Props = {
		best: number | null;
		signedIn: boolean;
	};
	let { best: serverBest, signedIn }: Props = $props();

	const SAVE = 'uncoil-best';
	const MAX_HEARTS = 3;

	const PALETTE = [
		{ body: '#e84c3d', stripe: '#ff968a', dark: '#8c2218' },
		{ body: '#27ae60', stripe: '#7ee6a6', dark: '#145e33' },
		{ body: '#2e86de', stripe: '#82c4ff', dark: '#164b80' },
		{ body: '#f39c12', stripe: '#ffd670', dark: '#8f5904' },
		{ body: '#9b59b6', stripe: '#d7a8eb', dark: '#542a66' },
		{ body: '#16a085', stripe: '#6be6cd', dark: '#0b5748' },
		{ body: '#e84393', stripe: '#ff99c8', dark: '#821c4e' }
	];

	const DIR_ANGLE: Record<Dir, number> = {
		E: 0,
		S: 90,
		W: 180,
		N: -90
	};

	type Anim =
		| { kind: 'exit'; start: number; duration: number; dist: number }
		| { kind: 'bonk'; start: number; duration: number; dist: number; hitCell: Cell };

	let phase = $state<'menu' | 'playing' | 'cleared' | 'tangled'>('menu');
	let cleared = $state(0);
	let level = $state(1);
	let hearts = $state(MAX_HEARTS);
	let puzzle = $state<Puzzle | null>(null);
	/** Snakes that have been tapped free (either still sliding off or already gone). */
	const freed = new SvelteSet<number>();
	/** Snakes whose exit animation has finished and should no longer be drawn. */
	const gone = new SvelteSet<number>();
	let saveFailed = $state(false);
	/** Current forward slide offset (in grid cells) for animating snakes. */
	let offsets = $state<Record<number, number>>({});
	/** Active bonk impact rings (cell + fade). */
	let bonkRing = $state<{ cell: Cell; id: number } | null>(null);
	/** Snakes currently showing dizzy eyes from a bonk. */
	const dizzy = new SvelteSet<number>();

	let anims: Record<number, Anim> = {};
	let rafId = 0;
	let nextTimer: ReturnType<typeof setTimeout> | null = null;
	let bonkCounter = 0;

	$effect(() => {
		const local = Number(localStorage.getItem(SAVE) ?? 0) || 0;
		cleared = Math.max(local, serverBest ?? 0);
		if (signedIn && local > (serverBest ?? 0)) void postScore('uncoil', local);
	});

	$effect(() => {
		return () => {
			cancelAnimationFrame(rafId);
			if (nextTimer) clearTimeout(nextTimer);
		};
	});

	function resetAnimations() {
		cancelAnimationFrame(rafId);
		rafId = 0;
		if (nextTimer) {
			clearTimeout(nextTimer);
			nextTimer = null;
		}
		anims = {};
		offsets = {};
		bonkRing = null;
		dizzy.clear();
	}

	function play(targetLevel = cleared + 1) {
		resetAnimations();
		level = targetLevel;
		hearts = MAX_HEARTS;
		saveFailed = false;
		freed.clear();
		gone.clear();
		puzzle = levelFor(level);
		phase = 'playing';
	}

	function backToMenu() {
		resetAnimations();
		phase = 'menu';
	}

	function ensureLoop() {
		if (!rafId) rafId = requestAnimationFrame(tick);
	}

	function tick(now: number) {
		rafId = 0;
		const entries = Object.entries(anims);
		if (entries.length === 0) return;

		const nextOffsets: Record<number, number> = { ...offsets };

		for (const [key, anim] of entries) {
			const id = Number(key);
			const t = Math.min(1, (now - anim.start) / anim.duration);
			if (anim.kind === 'exit') {
				// Ease-in-quad so the snake accelerates smoothly off the board.
				nextOffsets[id] = anim.dist * (t * t * 0.75 + t * 0.25);
				if (t >= 1) {
					delete anims[id];
					delete nextOffsets[id];
					gone.add(id);
				}
			} else {
				// Dart forward to hit (first 35%), then spring back.
				const p = t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65;
				const eased = Math.sin((p * Math.PI) / 2);
				nextOffsets[id] = anim.dist * eased;
				if (t >= 1) {
					delete anims[id];
					delete nextOffsets[id];
					dizzy.delete(id);
				}
			}
		}

		offsets = nextOffsets;
		if (Object.keys(anims).length > 0) rafId = requestAnimationFrame(tick);
	}

	function tap(snake: Snake) {
		if (phase !== 'playing' || !puzzle) return;
		if (freed.has(snake.id) || anims[snake.id]) return;

		const hit = blocker(puzzle, snake.id, freed);
		if (!hit) {
			freed.add(snake.id);

			const rayLen = ray(puzzle, snake.cells[0], snake.dir).length;
			const exitDist = rayLen + snake.cells.length + 1.2;
			const duration = Math.min(480, 220 + exitDist * 32);
			anims[snake.id] = { kind: 'exit', start: performance.now(), duration, dist: exitDist };
			ensureLoop();
			navigator.vibrate?.(12);

			if (freed.size === puzzle.snakes.length) {
				phase = 'cleared';
				cleared = Math.max(cleared, level);
				localStorage.setItem(SAVE, String(cleared));
				if (signedIn) void postScore('uncoil', cleared).then((me) => (saveFailed = !me));
				nextTimer = setTimeout(() => {
					if (phase === 'cleared') play(level + 1);
				}, 1150);
			}
			return;
		}

		// Blocked: bonk into the blocking snake and lose a heart.
		hearts = Math.max(0, hearts - 1);
		navigator.vibrate?.([20, 30, 20]);
		const dist = Math.max(0.28, hit.distance - 0.58);
		const duration = Math.min(440, 280 + dist * 45);
		anims[snake.id] = {
			kind: 'bonk',
			start: performance.now(),
			duration,
			dist,
			hitCell: hit.cell
		};
		dizzy.add(snake.id);
		const ringId = ++bonkCounter;
		bonkRing = { cell: hit.cell, id: ringId };
		setTimeout(() => {
			if (bonkRing?.id === ringId) bonkRing = null;
		}, 420);
		ensureLoop();

		if (hearts === 0) {
			setTimeout(() => {
				if (phase === 'playing' && hearts === 0) phase = 'tangled';
			}, 360);
		}
	}

	function pathD(pts: Point[]) {
		return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(3)} ${p.y.toFixed(3)}`).join(' ');
	}

	function isFree(snake: Snake) {
		if (!puzzle || freed.has(snake.id)) return false;
		return blocker(puzzle, snake.id, freed) === null;
	}
</script>

<div class="uncoil" data-phase={phase}>
	{#if phase === 'menu'}
		<GamesButton />
		<nav class="corner"><a href="/boards/uncoil">Scores</a></nav>
		<div class="menu">
			<h1>Uncoil</h1>
			<p>Tap a snake to slither it off the board. Watch out for snakes in its way!</p>
			{#if cleared}<p class="best" data-testid="cleared">
					{cleared}
					{cleared === 1 ? 'level' : 'levels'} done
				</p>{/if}
			<button class="big" onclick={() => play(cleared + 1)}>Play level {cleared + 1}</button>
			{#if !signedIn}
				<a class="big plain" href="/profile?back=/uncoil">Pick a name for the board</a>
			{/if}
		</div>
	{:else if puzzle}
		<div class="hud">
			<span>Level <strong data-testid="level">{level}</strong></span>
			<div class="hearts" aria-label="{hearts} of {MAX_HEARTS} hearts left" data-testid="hearts">
				{#each [0, 1, 2] as i (i)}
					<svg viewBox="0 0 24 24" class:lost={i >= hearts} aria-hidden="true">
						<path
							d="M12 21s-7.5-4.7-9.6-9.2C.9 8.6 2.8 5 6.4 5c2.1 0 3.7 1.1 5.6 3.1C13.9 6.1 15.5 5 17.6 5c3.6 0 5.5 3.6 4 6.8C19.5 16.3 12 21 12 21z"
						/>
					</svg>
				{/each}
			</div>
			<button class="small" onclick={backToMenu}>Menu</button>
		</div>
		{#if saveFailed}<p class="note">Couldn’t save that one.</p>{/if}

		<div class="stage" style:--cols={puzzle.cols} style:--rows={puzzle.rows}>
			<svg
				class="board"
				viewBox="0 0 {puzzle.cols} {puzzle.rows}"
				role="group"
				aria-label="Uncoil board"
			>
				<!-- Sandstone floor tiles -->
				{#each Array.from({ length: puzzle.rows }, (_, i) => i) as y (y)}
					{#each Array.from({ length: puzzle.cols }, (_, i) => i) as x (x)}
						<rect
							class="cell"
							class:alt={(x + y) % 2 === 1}
							x={x + 0.04}
							y={y + 0.04}
							width="0.92"
							height="0.92"
							rx="0.14"
						/>
					{/each}
				{/each}

				<!-- Snakes -->
				{#each puzzle.snakes as snake (snake.id)}
					{#if !gone.has(snake.id)}
						{@const offset = offsets[snake.id] ?? 0}
						{@const pts = sampleSpine(snake, offset)}
						{@const d = pathD(pts)}
						{@const head = pts[pts.length - 1]}
						{@const tail = pts[0]}
						{@const pal = PALETTE[snake.colour % PALETTE.length]}
						{@const angle = DIR_ANGLE[snake.dir]}
						{@const isDizzy = dizzy.has(snake.id)}
						{@const free = isFree(snake)}
						<g
							class="snake"
							class:exiting={freed.has(snake.id)}
							data-snake={snake.id}
							data-free={free ? 'true' : 'false'}
							role="button"
							tabindex="0"
							aria-label="Snake {snake.id + 1}"
							onclick={() => tap(snake)}
							onkeydown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault();
									tap(snake);
								}
							}}
						>
							<!-- Generous tap hit area -->
							<path class="hit" {d} />
							<!-- Dark outline -->
							<path class="outline" {d} stroke={pal.dark} />
							<!-- Coloured body -->
							<path class="body" {d} stroke={pal.body} />
							<!-- Dorsal spots -->
							<path class="spots" {d} stroke={pal.stripe} />
							<!-- Rounded tail tip -->
							<circle cx={tail.x} cy={tail.y} r="0.16" fill={pal.body} />
							<!-- Head with snout, tongue and eyes pointing in dir -->
							<g transform="translate({head.x.toFixed(3)} {head.y.toFixed(3)}) rotate({angle})">
								<!-- Forked tongue -->
								<path
									class="tongue"
									d="M 0.34 0 L 0.49 0 M 0.44 0 L 0.52 -0.07 M 0.44 0 L 0.52 0.07"
								/>
								<!-- Snout -->
								<ellipse
									cx="0.06"
									cy="0"
									rx="0.33"
									ry="0.29"
									fill={pal.body}
									stroke={pal.dark}
									stroke-width="0.07"
								/>
								{#if isDizzy}
									<!-- Bonked X-eyes -->
									<path
										class="xeye"
										d="M 0.04 -0.17 L 0.16 -0.05 M 0.16 -0.17 L 0.04 -0.05 M 0.04 0.05 L 0.16 0.17 M 0.16 0.05 L 0.04 0.17"
									/>
								{:else}
									<!-- Looking-ahead eyes -->
									<circle cx="0.1" cy="-0.12" r="0.095" fill="#fff" />
									<circle cx="0.1" cy="0.12" r="0.095" fill="#fff" />
									<circle cx="0.14" cy="-0.12" r="0.05" fill="#1e1510" />
									<circle cx="0.14" cy="0.12" r="0.05" fill="#1e1510" />
								{/if}
							</g>
						</g>
					{/if}
				{/each}

				<!-- Bonk impact ring -->
				{#if bonkRing}
					<circle class="bonk" cx={bonkRing.cell.x + 0.5} cy={bonkRing.cell.y + 0.5} r="0.46" />
				{/if}
			</svg>

			{#if phase === 'cleared'}
				<div class="banner" role="status" aria-label="Level cleared!">All free!</div>
			{:else if phase === 'tangled'}
				<div class="overlay">
					<div class="card">
						<h2>Tangled up!</h2>
						<p>Give level {level} another go.</p>
						<button class="big" onclick={() => play(level)}>Try again</button>
					</div>
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
	/* Uncoil's own look: warm sandstone courtyard and bright coiled snakes. */
	.uncoil {
		--sand: #e7c985;
		--board: #b98f52;
		--ink: #2c1f14;
		--accent: #d95d39;
		--safe-top: env(safe-area-inset-top);
		position: fixed;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: calc(var(--safe-top) + 20px) 12px 20px;
		background: radial-gradient(circle at 50% 0, #f8e9bf, var(--sand) 75%);
		color: var(--ink);
		font-family: var(--display);
		user-select: none;
		-webkit-user-select: none;
		overflow: hidden;
	}
	.corner {
		position: absolute;
		top: max(12px, var(--safe-top));
		right: 12px;
	}
	.corner a {
		display: block;
		padding: 8px 12px;
		background: var(--ink);
		border-radius: 10px;
		color: #fff;
		text-decoration: none;
	}
	.menu {
		margin-top: 70px;
		width: min(340px, 100%);
		display: grid;
		gap: 14px;
		text-align: center;
	}
	h1 {
		margin: 0;
		line-height: 1;
		font-size: 64px;
		color: var(--ink);
	}
	.menu p {
		margin: 0;
		font-family: system-ui, sans-serif;
		font-weight: 700;
	}
	.menu .best {
		font-family: var(--display);
		font-weight: 400;
		font-size: 22px;
	}
	.note {
		margin: 6px 0 0;
		font-family: system-ui, sans-serif;
		font-size: 14px;
		font-weight: 700;
	}
	.big {
		display: block;
		padding: 14px 18px;
		border: 3px solid var(--ink);
		border-radius: 14px;
		background: var(--accent);
		box-shadow: 0 5px 0 var(--ink);
		color: #fff;
		font: 24px/1 var(--display);
		text-decoration: none;
		cursor: pointer;
	}
	.big:active {
		transform: translateY(3px);
		box-shadow: 0 2px 0 var(--ink);
	}
	.big.plain {
		background: #fff;
		color: var(--ink);
		font-size: 18px;
	}
	.hud {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: min(440px, 100%);
		font-size: 20px;
	}
	.hud strong {
		font-size: 30px;
		font-weight: 400;
	}
	.hearts {
		display: flex;
		gap: 6px;
		align-items: center;
	}
	.hearts svg {
		width: 26px;
		height: 26px;
		fill: #e84c3d;
		stroke: var(--ink);
		stroke-width: 1.6;
		transition:
			transform 0.2s,
			opacity 0.2s,
			fill 0.2s;
	}
	.hearts svg.lost {
		fill: #cbb184;
		opacity: 0.45;
		transform: scale(0.85);
	}
	.small {
		padding: 8px 12px;
		border: 0;
		border-radius: 10px;
		background: #fff;
		color: var(--ink);
		font: 15px var(--display);
		cursor: pointer;
	}
	.stage {
		--size: min(
			calc((100vw - 32px) / var(--cols)),
			calc((100dvh - var(--safe-top) - 120px) / var(--rows)),
			80px
		);
		position: relative;
		margin: auto 0;
		width: calc(var(--size) * var(--cols));
		height: calc(var(--size) * var(--rows));
		padding: 6px;
		border: 4px solid var(--ink);
		border-radius: 18px;
		background: var(--board);
		box-shadow: 0 8px 0 rgb(44 31 20 / 0.25);
	}
	.board {
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
	.cell {
		fill: #d8b87e;
	}
	.cell.alt {
		fill: #d0ad70;
	}
	.snake {
		cursor: pointer;
		outline: none;
		touch-action: manipulation;
		-webkit-tap-highlight-color: transparent;
	}
	.snake.exiting {
		pointer-events: none;
	}
	.snake path {
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.snake .hit {
		stroke: transparent;
		stroke-width: 0.92;
		pointer-events: stroke;
	}
	.snake .outline {
		stroke-width: 0.66;
	}
	.snake .body {
		stroke-width: 0.52;
	}
	.snake .spots {
		stroke-width: 0.16;
		stroke-dasharray: 0.01 0.36;
		opacity: 0.85;
	}
	.snake .tongue {
		stroke: #ff4757;
		stroke-width: 0.055;
	}
	.snake .xeye {
		stroke: #1e1510;
		stroke-width: 0.06;
	}
	.bonk {
		fill: none;
		stroke: #ff4757;
		stroke-width: 0.1;
		animation: pop 0.4s ease-out forwards;
		pointer-events: none;
	}
	@keyframes pop {
		0% {
			opacity: 1;
			stroke-width: 0.14;
		}
		100% {
			opacity: 0;
			stroke-width: 0.02;
		}
	}
	.banner {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-size: 46px;
		color: #fff;
		text-shadow:
			0 3px 0 var(--ink),
			0 -2px 0 var(--ink),
			3px 0 0 var(--ink),
			-3px 0 0 var(--ink);
		pointer-events: none;
		animation: bounce 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
	}
	@keyframes bounce {
		from {
			transform: scale(0.5);
			opacity: 0;
		}
		to {
			transform: scale(1);
			opacity: 1;
		}
	}
	.overlay {
		position: absolute;
		inset: -4px;
		display: grid;
		place-items: center;
		border-radius: 18px;
		background: rgb(44 31 20 / 0.55);
	}
	.card {
		width: min(260px, 90%);
		padding: 20px;
		border: 3px solid var(--ink);
		border-radius: 16px;
		background: #fff7e2;
		box-shadow: 0 6px 0 var(--ink);
		display: grid;
		gap: 10px;
		text-align: center;
	}
	.card h2 {
		margin: 0;
		font-size: 32px;
		line-height: 1;
	}
	.card p {
		margin: 0;
		font-family: system-ui, sans-serif;
		font-weight: 700;
	}
</style>
