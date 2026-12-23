<script lang="ts">
	import GamesButton from '#lib/components/GamesButton.svelte';
	import { postScore } from '#lib/scores.ts';
	import {
		isMuted,
		playBounce,
		playDrop,
		playMerge,
		playOver,
		playWatermelon,
		setMuted
	} from './audio.ts';
	import {
		CANVAS_H,
		CANVAS_W,
		SIDE_PAD,
		drawFruit,
		renderGame,
		type FloatingScore,
		type Particle
	} from './draw.ts';
	import {
		FRUITS,
		JAR_W,
		createWorld,
		dropFruit,
		setAim,
		stepWorld,
		type World
	} from './engine.ts';

	type Props = {
		best: number | null;
		signedIn: boolean;
	};
	let { best: serverBest, signedIn }: Props = $props();

	const LOCAL_BEST = 'fruit-best';
	const LOCAL_SOUND = 'fruit-sound';

	let phase = $state<'ready' | 'playing' | 'over'>('ready');
	let score = $state(0);
	let best = $state(0);
	let nextTier = $state(0);
	let maxTier = $state(0);
	let newBest = $state(false);
	let saving = $state(false);
	let saveFailed = $state(false);
	let muted = $state(false);

	let canvas = $state<HTMLCanvasElement | null>(null);
	let nextCanvas = $state<HTMLCanvasElement | null>(null);
	let stripCanvas = $state<HTMLCanvasElement | null>(null);

	// Simulation & VFX state kept in plain objects (mutated every frame).
	let world: World = createWorld();
	let particles: Particle[] = [];
	let popups: FloatingScore[] = [];
	let dragging = false;
	let lastBounceAt = 0;

	$effect(() => {
		const initial = serverBest ?? 0;
		const local = Number(localStorage.getItem(LOCAL_BEST) ?? 0);
		best = Math.max(initial, local);
		if (signedIn && local > initial) {
			void postScore('fruit', local).then((me) => {
				if (me) best = Math.max(best, me.value);
			});
		}
		if (localStorage.getItem(LOCAL_SOUND) === 'off') {
			muted = true;
			setMuted(true);
		}
	});

	// Draw the Next-fruit preview whenever nextTier changes.
	$effect(() => {
		const el = nextCanvas;
		const tier = nextTier;
		if (!el) return;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const size = 44;
		el.width = size * dpr;
		el.height = size * dpr;
		const ctx = el.getContext('2d');
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, size, size);
		drawFruit(ctx, tier, size / 2, size / 2 + 2, 15, 0, 1);
	});

	// Draw the fruit evolution strip once when mounted.
	$effect(() => {
		const el = stripCanvas;
		if (!el) return;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = 360;
		const h = 34;
		el.width = w * dpr;
		el.height = h * dpr;
		const ctx = el.getContext('2d');
		if (!ctx) return;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, w, h);
		const step = w / FRUITS.length;
		for (let i = 0; i < FRUITS.length; i++) {
			const cx = step * (i + 0.5);
			const r = 7 + i * 0.55;
			drawFruit(ctx, i, cx, h / 2 + 2, r, 0, 1);
		}
	});

	// Main animation loop.
	$effect(() => {
		const el = canvas;
		if (!el) return;
		const ctx = el.getContext('2d');
		if (!ctx) return;

		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		el.width = CANVAS_W * dpr;
		el.height = CANVAS_H * dpr;

		let raf = 0;
		let prev = performance.now();

		const frame = (now: number) => {
			const dt = Math.min((now - prev) / 1000, 0.05);
			prev = now;

			if (phase === 'playing') {
				const ev = stepWorld(world, dt);
				if (ev.bounced && now - lastBounceAt > 110) {
					lastBounceAt = now;
					playBounce();
				}
				for (const m of ev.merges) {
					if (m.watermelonPop) {
						playWatermelon();
					} else {
						playMerge(m.tier, m.combo);
					}
					spawnBurst(m.x, m.y, FRUITS[m.tier].colour, m.watermelonPop ? 26 : 12);
					const label = m.combo > 1 ? `+${m.points} ×${m.combo}` : `+${m.points}`;
					popups.push({
						x: m.x,
						y: m.y - 10,
						text: label,
						colour: m.combo > 1 ? '#ffd166' : '#ffffff',
						life: 0.85,
						maxLife: 0.85
					});
				}
				if (world.score !== score) score = world.score;
				if (world.nextTier !== nextTier) nextTier = world.nextTier;
				if (world.maxTierReached !== maxTier) maxTier = world.maxTierReached;

				if (world.over) {
					finishGame();
				}
			}

			// Step particles & score popups
			for (let i = particles.length - 1; i >= 0; i--) {
				const p = particles[i];
				p.x += p.vx * dt;
				p.y += p.vy * dt;
				p.vy += 420 * dt;
				p.life -= dt;
				if (p.life <= 0) particles.splice(i, 1);
			}
			for (let i = popups.length - 1; i >= 0; i--) {
				const f = popups[i];
				f.y -= 42 * dt;
				f.life -= dt;
				if (f.life <= 0) popups.splice(i, 1);
			}

			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			renderGame(ctx, world, particles, popups, now / 1000);
			raf = requestAnimationFrame(frame);
		};

		raf = requestAnimationFrame(frame);
		return () => cancelAnimationFrame(raf);
	});

	function spawnBurst(x: number, y: number, colour: string, count: number) {
		for (let i = 0; i < count; i++) {
			const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
			const speed = 70 + Math.random() * 170;
			particles.push({
				x,
				y,
				vx: Math.cos(ang) * speed,
				vy: Math.sin(ang) * speed - 40,
				r: 3 + Math.random() * 4,
				colour,
				life: 0.45 + Math.random() * 0.25,
				maxLife: 0.7
			});
		}
	}

	function start() {
		world = createWorld();
		particles = [];
		popups = [];
		dragging = false;
		score = 0;
		nextTier = world.nextTier;
		maxTier = world.maxTierReached;
		newBest = false;
		saving = false;
		saveFailed = false;
		phase = 'playing';
	}

	function finishGame() {
		phase = 'over';
		dragging = false;
		playOver();
		if (score > best) {
			best = score;
			newBest = true;
			localStorage.setItem(LOCAL_BEST, String(score));
		}
		if (signedIn && score > 0) {
			saving = true;
			saveFailed = false;
			void postScore('fruit', score).then((me) => {
				saving = false;
				if (me) best = Math.max(best, me.value);
				else saveFailed = true;
			});
		}
	}

	function toggleMute() {
		const next = !isMuted();
		muted = next;
		setMuted(next);
		localStorage.setItem(LOCAL_SOUND, next ? 'off' : 'on');
	}

	function clientToJarX(clientX: number): number {
		if (!canvas) return JAR_W / 2;
		const rect = canvas.getBoundingClientRect();
		return ((clientX - rect.left) / rect.width) * CANVAS_W - SIDE_PAD;
	}

	function onPointerDown(e: PointerEvent) {
		if (phase !== 'playing') return;
		dragging = true;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		setAim(world, clientToJarX(e.clientX));
	}

	function onPointerMove(e: PointerEvent) {
		if (phase !== 'playing' || !dragging) return;
		setAim(world, clientToJarX(e.clientX));
	}

	function onPointerUp(e: PointerEvent) {
		if (phase !== 'playing' || !dragging) return;
		dragging = false;
		setAim(world, clientToJarX(e.clientX));
		if (dropFruit(world)) {
			nextTier = world.nextTier;
			playDrop();
		}
	}

	function onKeyDown(e: KeyboardEvent) {
		if (phase !== 'playing') return;
		if (e.key === 'ArrowLeft' || e.key === 'a') {
			e.preventDefault();
			setAim(world, world.aimX - 18);
		} else if (e.key === 'ArrowRight' || e.key === 'd') {
			e.preventDefault();
			setAim(world, world.aimX + 18);
		} else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') {
			e.preventDefault();
			if (dropFruit(world)) {
				nextTier = world.nextTier;
				playDrop();
			}
		}
	}
</script>

<svelte:window onkeydown={onKeyDown} />

<main class="screen">
	<header class="hud" class:playing={phase === 'playing'}>
		{#if phase !== 'playing'}
			<div class="nav-slot">
				<GamesButton />
			</div>
		{:else}
			<div class="stat">
				<span class="label">Score</span>
				<strong data-testid="score">{score}</strong>
			</div>
			<div class="stat">
				<span class="label">Best</span>
				<strong data-testid="best">{best}</strong>
			</div>
			<div class="next-pill" aria-label="Next fruit: {FRUITS[nextTier].name}">
				<span class="label">Next</span>
				<canvas bind:this={nextCanvas} class="next-canvas"></canvas>
			</div>
		{/if}
		<button
			type="button"
			class="icon-btn"
			onclick={toggleMute}
			aria-label={muted ? 'Unmute sound' : 'Mute sound'}
		>
			{muted ? '🔇' : '🔊'}
		</button>
	</header>

	<div class="stage">
		<canvas
			bind:this={canvas}
			class="jar-canvas"
			onpointerdown={onPointerDown}
			onpointermove={onPointerMove}
			onpointerup={onPointerUp}
			onpointercancel={() => (dragging = false)}
		></canvas>

		{#if phase === 'ready'}
			<div class="overlay">
				<div class="card">
					<h1>Fruit Drop</h1>
					<p class="subtitle">
						Drag to aim, release to drop. Merge matching fruit into bigger ones!
					</p>
					{#if best > 0}
						<p class="best-line">Best <strong data-testid="best">{best}</strong></p>
					{/if}
					<button type="button" class="primary" onclick={start}>Play</button>
					<a class="secondary" href="/boards/fruit">Scores</a>
				</div>
			</div>
		{:else if phase === 'over'}
			<div class="overlay">
				<div class="card">
					<h1>Jar full!</h1>
					<p class="final-score">{score} pts</p>
					{#if newBest}
						<p class="badge">New best!</p>
					{/if}
					<p class="subtitle">Biggest fruit: <strong>{FRUITS[maxTier].name}</strong></p>
					{#if saving}
						<p class="note">Saving score…</p>
					{:else if saveFailed}
						<p class="note">Couldn’t reach the board — saved on this device.</p>
					{/if}
					<button type="button" class="primary" onclick={start}>Play again</button>
					{#if signedIn}
						<a class="secondary" href="/boards/fruit">Scores</a>
					{:else}
						<a class="secondary" href="/profile?back=/fruit">Pick a name for the board</a>
					{/if}
				</div>
			</div>
		{/if}
	</div>

	<footer class="strip" aria-label="Fruit order from smallest to largest">
		<canvas bind:this={stripCanvas} class="strip-canvas"></canvas>
	</footer>
</main>

<style>
	.screen {
		position: relative;
		height: 100dvh;
		width: 100%;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		padding: max(10px, env(safe-area-inset-top)) 12px max(10px, env(safe-area-inset-bottom));
		background: radial-gradient(circle at 50% 0%, #fff4d6 0%, #f6dfba 65%, #eac696 100%);
		color: #1f1a17;
		user-select: none;
		-webkit-user-select: none;
	}

	.hud {
		width: 100%;
		max-width: 420px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		min-height: 50px;
		z-index: 20;
	}

	.hud.playing {
		justify-content: center;
	}

	.nav-slot {
		display: flex;
		align-items: center;
	}

	.stat,
	.next-pill {
		display: flex;
		align-items: center;
		gap: 6px;
		background: #fffaf0;
		border: 2.5px solid #1f1a17;
		border-radius: 12px;
		padding: 4px 10px;
		box-shadow: 0 3px 0 #1f1a17;
	}

	.stat {
		flex-direction: column;
		gap: 0;
		min-width: 68px;
		align-items: center;
	}

	.label {
		font-size: 10px;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: #7c5c43;
	}

	.stat strong {
		font-size: 18px;
		line-height: 1.15;
		font-variant-numeric: tabular-nums;
	}

	.next-pill {
		padding: 2px 8px;
	}

	.next-canvas {
		width: 38px;
		height: 38px;
		display: block;
	}

	.icon-btn {
		width: 42px;
		height: 42px;
		border-radius: 12px;
		border: 2.5px solid #1f1a17;
		background: #fffaf0;
		box-shadow: 0 3px 0 #1f1a17;
		font-size: 18px;
		cursor: pointer;
		display: grid;
		place-items: center;
	}

	.icon-btn:active {
		transform: translateY(2px);
		box-shadow: 0 1px 0 #1f1a17;
	}

	.stage {
		position: relative;
		flex: 1;
		min-height: 0;
		width: 100%;
		max-width: 420px;
		container-type: size;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.jar-canvas {
		width: min(100cqw, calc(100cqh * 388 / 560));
		height: auto;
		aspect-ratio: 388 / 560;
		touch-action: none;
		cursor: pointer;
		display: block;
	}

	.overlay {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		padding: 16px;
		background: rgba(246, 223, 186, 0.58);
		backdrop-filter: blur(3px);
		z-index: 10;
	}

	.card {
		width: 100%;
		max-width: 300px;
		background: #fffaf0;
		border: 3px solid #1f1a17;
		border-radius: 18px;
		box-shadow: 0 6px 0 #1f1a17;
		padding: 22px 20px;
		text-align: center;
		display: grid;
		gap: 10px;
	}

	.card h1 {
		margin: 0;
		font: 34px/1 var(--display);
	}

	.subtitle {
		margin: 0;
		font-size: 14px;
		line-height: 1.35;
		color: #5c4534;
	}

	.best-line {
		margin: 0;
		font-size: 15px;
		font-weight: 700;
		color: #1f1a17;
	}

	.final-score {
		margin: 0;
		font: 36px/1 var(--display);
		color: #e63946;
	}

	.badge {
		margin: 0 auto;
		display: inline-block;
		background: #ffd166;
		border: 2px solid #1f1a17;
		border-radius: 999px;
		padding: 3px 12px;
		font-size: 13px;
		font-weight: 800;
	}

	.note {
		margin: 0;
		font-size: 12px;
		color: #7c5c43;
	}

	.primary {
		margin-top: 4px;
		padding: 12px 18px;
		border: 2.5px solid #1f1a17;
		border-radius: 12px;
		background: #2b9348;
		color: #fff;
		font: 22px/1 var(--display);
		letter-spacing: 0.03em;
		box-shadow: 0 4px 0 #1f1a17;
		cursor: pointer;
	}

	.primary:active {
		transform: translateY(2px);
		box-shadow: 0 2px 0 #1f1a17;
	}

	.secondary {
		display: block;
		padding: 8px 12px;
		border: 2px solid #1f1a17;
		border-radius: 10px;
		background: #f6dfba;
		color: #1f1a17;
		font-weight: 700;
		font-size: 14px;
		text-decoration: none;
	}

	.strip {
		width: 100%;
		max-width: 380px;
		background: rgba(255, 250, 240, 0.85);
		border: 2px solid #1f1a17;
		border-radius: 999px;
		padding: 2px 10px;
		display: flex;
		justify-content: center;
	}

	.strip-canvas {
		width: 100%;
		height: 30px;
		display: block;
	}
</style>
