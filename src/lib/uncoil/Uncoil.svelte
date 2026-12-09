<script lang="ts">
	import GamesButton from '#lib/components/GamesButton.svelte';
	import { postScore } from '#lib/scores.ts';
	import {
		bounds,
		isSolved,
		levelFor,
		slide,
		type Axis,
		type Puzzle,
		type Snake
	} from './uncoil.ts';

	type Props = {
		best: number | null;
		signedIn: boolean;
	};
	let { best: serverBest, signedIn }: Props = $props();

	/** Bumped to v2 when Uncoil switched to Rush Hour sliding puzzles. */
	const SAVE = 'uncoil-v2-best';

	const GOLD = { body: '#f5b726', stripe: '#fff0a6', dark: '#7c4f04' };
	const PALETTE = [
		{ body: '#e84c3d', stripe: '#ff968a', dark: '#8c2218' },
		{ body: '#27ae60', stripe: '#7ee6a6', dark: '#145e33' },
		{ body: '#2e86de', stripe: '#82c4ff', dark: '#164b80' },
		{ body: '#9b59b6', stripe: '#d7a8eb', dark: '#542a66' },
		{ body: '#16a085', stripe: '#6be6cd', dark: '#0b5748' },
		{ body: '#e84393', stripe: '#ff99c8', dark: '#821c4e' }
	];

	type Drag = {
		id: number;
		pointerId: number;
		axis: Axis;
		startClient: number;
		startPos: number;
		min: number;
		max: number;
		cellPx: number;
		currentPos: number;
	};

	let phase = $state<'menu' | 'playing' | 'cleared'>('menu');
	let cleared = $state(0);
	let level = $state(1);
	let puzzle = $state<Puzzle | null>(null);
	let startPuzzle = $state<Puzzle | null>(null);
	let history = $state<Puzzle[]>([]);
	let moves = $state(0);
	let saveFailed = $state(false);
	let drag = $state<Drag | null>(null);
	let boardEl = $state<SVGSVGElement | null>(null);

	let nextTimer: ReturnType<typeof setTimeout> | null = null;

	$effect(() => {
		const local = Number(localStorage.getItem(SAVE) ?? 0) || 0;
		cleared = Math.max(local, serverBest ?? 0);
		if (signedIn && local > (serverBest ?? 0)) void postScore('uncoil', local);
	});

	$effect(() => {
		return () => {
			if (nextTimer) clearTimeout(nextTimer);
		};
	});

	function clearTimer() {
		if (nextTimer) {
			clearTimeout(nextTimer);
			nextTimer = null;
		}
	}

	function play(targetLevel = cleared + 1) {
		clearTimer();
		level = targetLevel;
		saveFailed = false;
		drag = null;
		history = [];
		moves = 0;
		const p = levelFor(level);
		puzzle = p;
		startPuzzle = p;
		phase = 'playing';
	}

	function backToMenu() {
		clearTimer();
		drag = null;
		phase = 'menu';
	}

	function undo() {
		if (phase !== 'playing' || history.length === 0) return;
		drag = null;
		puzzle = history[history.length - 1];
		history = history.slice(0, -1);
		moves = Math.max(0, moves - 1);
	}

	function reset() {
		if (phase !== 'playing' || !startPuzzle || moves === 0) return;
		drag = null;
		puzzle = startPuzzle;
		history = [];
		moves = 0;
	}

	function commitMove(snakeId: number, to: number) {
		if (phase !== 'playing' || !puzzle) return;
		const before = puzzle;
		const prev = before.snakes.find((s) => s.id === snakeId);
		if (!prev) return;
		const after = slide(before, snakeId, to);
		const next = after.snakes.find((s) => s.id === snakeId);
		if (!next || next.pos === prev.pos) return;

		history = [...history, before];
		puzzle = after;
		moves += 1;
		navigator.vibrate?.(8);

		if (isSolved(after)) {
			phase = 'cleared';
			navigator.vibrate?.([15, 30, 20]);
			cleared = Math.max(cleared, level);
			localStorage.setItem(SAVE, String(cleared));
			if (signedIn) void postScore('uncoil', cleared).then((me) => (saveFailed = !me));
			nextTimer = setTimeout(() => {
				if (phase === 'cleared') play(level + 1);
			}, 1200);
		}
	}

	function onPointerDown(e: PointerEvent, snake: Snake) {
		if (phase !== 'playing' || !puzzle || !boardEl || drag) return;
		const { min, max } = bounds(puzzle, snake.id);
		const rect = boardEl.getBoundingClientRect();
		const cellPx = rect.width / puzzle.size;
		if (cellPx <= 0) return;
		(e.currentTarget as Element).setPointerCapture(e.pointerId);
		drag = {
			id: snake.id,
			pointerId: e.pointerId,
			axis: snake.axis,
			startClient: snake.axis === 'h' ? e.clientX : e.clientY,
			startPos: snake.pos,
			min,
			max,
			cellPx,
			currentPos: snake.pos
		};
	}

	function onPointerMove(e: PointerEvent) {
		if (!drag || e.pointerId !== drag.pointerId) return;
		const client = drag.axis === 'h' ? e.clientX : e.clientY;
		const delta = (client - drag.startClient) / drag.cellPx;
		drag.currentPos = Math.max(drag.min, Math.min(drag.max, drag.startPos + delta));
	}

	function onPointerUp(e: PointerEvent) {
		if (!drag || e.pointerId !== drag.pointerId) return;
		const { id, currentPos } = drag;
		drag = null;
		commitMove(id, Math.round(currentPos));
	}

	function onKeyDown(e: KeyboardEvent, snake: Snake) {
		if (phase !== 'playing') return;
		if (snake.axis === 'h' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
			e.preventDefault();
			commitMove(snake.id, snake.pos + (e.key === 'ArrowRight' ? 1 : -1));
		} else if (snake.axis === 'v' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
			e.preventDefault();
			commitMove(snake.id, snake.pos + (e.key === 'ArrowDown' ? 1 : -1));
		}
	}

	function snakeGeometry(snake: Snake) {
		const rawPos = drag && drag.id === snake.id ? drag.currentPos : snake.pos;
		const pos = phase === 'cleared' && snake.gold ? rawPos + 2.6 : rawPos;
		const x1 = snake.axis === 'h' ? pos + 0.5 : snake.lane + 0.5;
		const y1 = snake.axis === 'h' ? snake.lane + 0.5 : pos + 0.5;
		const x2 = snake.axis === 'h' ? pos + snake.length - 0.5 : snake.lane + 0.5;
		const y2 = snake.axis === 'h' ? snake.lane + 0.5 : pos + snake.length - 0.5;
		const head = snake.facing === 1 ? { x: x2, y: y2 } : { x: x1, y: y1 };
		const tail = snake.facing === 1 ? { x: x1, y: y1 } : { x: x2, y: y2 };
		const angle =
			snake.axis === 'h' ? (snake.facing === 1 ? 0 : 180) : snake.facing === 1 ? 90 : -90;
		const d = `M ${tail.x.toFixed(3)} ${tail.y.toFixed(3)} L ${head.x.toFixed(3)} ${head.y.toFixed(3)}`;
		return { d, head, tail, angle };
	}
</script>

<div class="uncoil" data-phase={phase}>
	{#if phase === 'menu'}
		<GamesButton />
		<nav class="corner"><a href="/boards/uncoil">Scores</a></nav>
		<div class="menu">
			<h1>Uncoil</h1>
			<p>Slide the snakes along their paths to get the golden snake to the burrow.</p>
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
			<span class="moves" data-testid="moves">
				{moves} <small>/ par {puzzle.par}</small>
			</span>
			<button class="small" onclick={backToMenu}>Menu</button>
		</div>
		{#if saveFailed}<p class="note">Couldn’t save that one.</p>{/if}

		<div class="stage" style:--n={puzzle.size} style:--exit={puzzle.exitRow}>
			<!-- Burrow exit marker on the right wall -->
			<div class="burrow" aria-hidden="true">
				<svg viewBox="0 0 12 18">
					<path d="M3 3l6 6-6 6" />
				</svg>
			</div>

			<svg
				bind:this={boardEl}
				class="board"
				viewBox="0 0 {puzzle.size} {puzzle.size}"
				role="group"
				aria-label="Uncoil board"
			>
				<!-- Sandstone floor tiles -->
				{#each Array.from({ length: puzzle.size }, (_, i) => i) as y (y)}
					{#each Array.from({ length: puzzle.size }, (_, i) => i) as x (x)}
						<rect
							class="cell"
							class:alt={(x + y) % 2 === 1}
							class:lane={y === puzzle.exitRow}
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
					{@const g = snakeGeometry(snake)}
					{@const pal = snake.gold ? GOLD : PALETTE[snake.colour % PALETTE.length]}
					{@const dragging = drag?.id === snake.id}
					<g
						class="snake"
						class:gold={snake.gold}
						class:dragging
						class:sliding={!dragging}
						data-snake={snake.id}
						data-axis={snake.axis}
						data-pos={snake.pos}
						role="slider"
						tabindex="0"
						aria-label={snake.gold ? 'Golden snake' : `Snake ${snake.id}`}
						aria-valuemin={0}
						aria-valuemax={puzzle.size - snake.length}
						aria-valuenow={snake.pos}
						onpointerdown={(e) => onPointerDown(e, snake)}
						onpointermove={onPointerMove}
						onpointerup={onPointerUp}
						onpointercancel={onPointerUp}
						onkeydown={(e) => onKeyDown(e, snake)}
					>
						<path class="hit" d={g.d} />
						<path class="outline" d={g.d} stroke={pal.dark} />
						<path class="body" d={g.d} stroke={pal.body} />
						<path class="spots" d={g.d} stroke={pal.stripe} />
						<g transform="translate({g.head.x.toFixed(3)} {g.head.y.toFixed(3)}) rotate({g.angle})">
							<path
								class="tongue"
								d="M 0.34 0 L 0.49 0 M 0.44 0 L 0.52 -0.07 M 0.44 0 L 0.52 0.07"
							/>
							<ellipse
								cx="0.06"
								cy="0"
								rx="0.33"
								ry="0.29"
								fill={pal.body}
								stroke={pal.dark}
								stroke-width="0.07"
							/>
							{#if snake.gold}
								<!-- Little crown crest on the golden snake -->
								<path
									class="crown"
									d="M -0.18 -0.12 L -0.04 -0.06 L -0.12 0 L -0.04 0.06 L -0.18 0.12 Z"
								/>
							{/if}
							<circle cx="0.1" cy="-0.12" r="0.095" fill="#fff" />
							<circle cx="0.1" cy="0.12" r="0.095" fill="#fff" />
							<circle cx="0.14" cy="-0.12" r="0.05" fill="#1e1510" />
							<circle cx="0.14" cy="0.12" r="0.05" fill="#1e1510" />
						</g>
					</g>
				{/each}
			</svg>

			{#if phase === 'cleared'}
				<div class="banner" role="status" aria-label="Level cleared!">
					{moves <= puzzle.par ? 'Par!' : 'Escaped!'}
				</div>
			{/if}
		</div>

		<div class="actions">
			<button class="small" onclick={undo} disabled={history.length === 0 || phase !== 'playing'}>
				Undo
			</button>
			<button class="small" onclick={reset} disabled={moves === 0 || phase !== 'playing'}>
				Reset
			</button>
		</div>
	{/if}
</div>

<style>
	/* Uncoil's own look: warm sandstone courtyard and bright sliding snakes. */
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
		padding: calc(var(--safe-top) + 20px) 16px 24px;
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
	.moves {
		font-size: 24px;
	}
	.moves small {
		font-size: 16px;
		opacity: 0.72;
	}
	.small {
		padding: 8px 14px;
		border: 0;
		border-radius: 10px;
		background: #fff;
		color: var(--ink);
		font: 15px var(--display);
		cursor: pointer;
	}
	.small:disabled {
		opacity: 0.4;
		cursor: default;
	}
	.stage {
		--size: min(
			calc((100vw - 48px) / var(--n)),
			calc((100dvh - var(--safe-top) - 180px) / var(--n)),
			76px
		);
		position: relative;
		margin: auto 0;
		width: calc(var(--size) * var(--n));
		height: calc(var(--size) * var(--n));
		padding: 6px;
		border: 4px solid var(--ink);
		border-radius: 18px;
		background: var(--board);
		box-shadow: 0 8px 0 rgb(44 31 20 / 0.25);
	}
	/* Open burrow on the right edge aligned with exitRow. */
	.burrow {
		position: absolute;
		right: -14px;
		top: calc(6px + var(--exit) * var(--size) + var(--size) * 0.08);
		width: 18px;
		height: calc(var(--size) * 0.84);
		display: grid;
		place-items: center;
		border-radius: 0 10px 10px 0;
		background: var(--ink);
		pointer-events: none;
	}
	.burrow svg {
		width: 10px;
		height: 16px;
		fill: none;
		stroke: #ffd670;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.board {
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
		touch-action: none;
	}
	.cell {
		fill: #d8b87e;
	}
	.cell.alt {
		fill: #d0ad70;
	}
	.cell.lane {
		fill: #e3c88f;
	}
	.cell.lane.alt {
		fill: #dcc084;
	}
	.snake {
		cursor: grab;
		outline: none;
		touch-action: none;
		-webkit-tap-highlight-color: transparent;
	}
	.snake.dragging {
		cursor: grabbing;
	}
	.snake path {
		fill: none;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.snake .hit {
		stroke: transparent;
		stroke-width: 0.96;
		pointer-events: stroke;
	}
	.snake .outline {
		stroke-width: 0.68;
	}
	.snake .body {
		stroke-width: 0.54;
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
	.snake .crown {
		fill: #fff6c2;
		stroke: #7c4f04;
		stroke-width: 0.035;
		stroke-linejoin: round;
	}
	.actions {
		display: flex;
		gap: 12px;
		margin-top: 12px;
	}
	.actions .small {
		min-width: 96px;
		padding: 10px 16px;
		border: 2px solid var(--ink);
		box-shadow: 0 3px 0 var(--ink);
	}
	.actions .small:active:not(:disabled) {
		transform: translateY(2px);
		box-shadow: 0 1px 0 var(--ink);
	}
	.banner {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		font-size: 48px;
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
</style>
