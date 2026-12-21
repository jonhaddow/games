<script lang="ts">
	import GamesButton from '#lib/components/GamesButton.svelte';
	import { postScore } from '#lib/scores.ts';
	import ItemArt from './ItemArt.svelte';
	import RoomBackdrop from './RoomBackdrop.svelte';
	import {
		isMuted,
		playBasket,
		playBasketComplete,
		playBlocked,
		playHint,
		playLose,
		playTray,
		playUndo,
		playWin,
		setMuted
	} from './audio.ts';
	import {
		CATEGORIES,
		ROOM_H,
		ROOM_W,
		THEME_LABELS,
		TRAY_SIZE,
		blockedIds,
		levelFor,
		pickItem,
		progress,
		useHint,
		useUndo,
		type GameState
	} from './tidy.ts';

	type Props = {
		best: number | null;
		signedIn: boolean;
	};
	let { best: serverBest, signedIn }: Props = $props();

	const SAVE = 'tidy-best';
	const SOUND_SAVE = 'tidy-sound';

	let phase = $state<'menu' | 'playing' | 'won' | 'lost'>('menu');
	let cleared = $state(0);
	let level = $state(1);
	let game = $state<GameState | null>(null);
	let muted = $state(false);
	let wiggleId = $state<number | null>(null);
	let popBasketIds = $state<Set<number>>(new Set());
	let flyingItem = $state<{
		id: number;
		category: GameState['items'][0]['category'];
		variant: 0 | 1 | 2;
		dest: 'basket' | 'tray';
	} | null>(null);
	let panEl = $state<HTMLDivElement | null>(null);
	let canPanLeft = $state(false);
	let canPanRight = $state(false);

	// Mouse drag-to-pan state (touch uses native horizontal scroll).
	let dragActive = false;
	let dragMoved = false;
	let dragStartX = 0;
	let dragStartScroll = 0;

	let wiggleTimer: ReturnType<typeof setTimeout> | null = null;
	let popTimer: ReturnType<typeof setTimeout> | null = null;
	let flyTimer: ReturnType<typeof setTimeout> | null = null;

	$effect(() => {
		const local = Number(localStorage.getItem(SAVE) ?? 0) || 0;
		cleared = Math.max(local, serverBest ?? 0);
		if (signedIn && local > (serverBest ?? 0)) void postScore('tidy', local);

		const savedMute = localStorage.getItem(SOUND_SAVE) === 'off';
		muted = savedMute;
		setMuted(savedMute);
	});

	$effect(() => {
		return () => {
			if (wiggleTimer) clearTimeout(wiggleTimer);
			if (popTimer) clearTimeout(popTimer);
			if (flyTimer) clearTimeout(flyTimer);
		};
	});

	// Expose read-only state hook in dev for e2e tests.
	$effect(() => {
		if (import.meta.env.DEV && typeof window !== 'undefined') {
			(window as unknown as { __tidy?: unknown }).__tidy = {
				get state() {
					return game;
				},
				get phase() {
					return phase;
				}
			};
		}
	});

	const blocked = $derived(game ? blockedIds(game.items) : new Set<number>());
	const sortedItems = $derived(
		game ? [...game.items].filter((i) => !i.picked).sort((a, b) => a.z - b.z) : []
	);
	const trayItems = $derived(
		game
			? game.tray
					.map((id) => game!.items.find((i) => i.id === id))
					.filter((i): i is NonNullable<typeof i> => !!i)
			: []
	);
	const prog = $derived(game ? progress(game) : { cleared: 0, total: 0 });
	const activeCats = $derived(game ? new Set(game.baskets.map((b) => b.category)) : new Set());

	function updatePanHints() {
		if (!panEl) return;
		canPanLeft = panEl.scrollLeft > 8;
		canPanRight = panEl.scrollLeft + panEl.clientWidth < panEl.scrollWidth - 8;
	}

	function centerPan() {
		if (!panEl) return;
		panEl.scrollLeft = Math.max(0, (panEl.scrollWidth - panEl.clientWidth) / 2);
		updatePanHints();
	}

	function play(targetLevel = cleared + 1) {
		level = targetLevel;
		game = levelFor(level);
		phase = 'playing';
		wiggleId = null;
		popBasketIds = new Set();
		requestAnimationFrame(() => centerPan());
	}

	function toggleMute() {
		muted = !isMuted();
		setMuted(muted);
		localStorage.setItem(SOUND_SAVE, muted ? 'off' : 'on');
	}

	function panBy(delta: number) {
		panEl?.scrollBy({ left: delta, behavior: 'smooth' });
	}

	function scrollToItem(itemId: number) {
		if (!panEl || !game) return;
		const item = game.items.find((i) => i.id === itemId);
		if (!item) return;
		const targetX = (item.x / ROOM_W) * panEl.scrollWidth - panEl.clientWidth / 2;
		panEl.scrollTo({
			left: Math.max(0, Math.min(panEl.scrollWidth - panEl.clientWidth, targetX)),
			behavior: 'smooth'
		});
	}

	function handleTapItem(itemId: number) {
		if (dragMoved || !game || phase !== 'playing') return;
		const item = game.items.find((i) => i.id === itemId);
		if (!item) return;

		const res = pickItem(game, itemId);
		if (res.kind === 'blocked') {
			playBlocked();
			wiggleId = itemId;
			if (wiggleTimer) clearTimeout(wiggleTimer);
			wiggleTimer = setTimeout(() => {
				wiggleId = null;
			}, 360);
			return;
		}
		if (res.kind === 'basket') {
			// Flash flying feedback pill briefly.
			flyingItem = { id: item.id, category: item.category, variant: item.variant, dest: 'basket' };
			if (flyTimer) clearTimeout(flyTimer);
			flyTimer = setTimeout(() => {
				flyingItem = null;
			}, 320);

			const targetBasket = game.baskets.find((b) => b.id === res.basketId);
			if (res.completedBaskets.length > 0) {
				playBasketComplete();
				popBasketIds = new Set(res.completedBaskets);
				if (popTimer) clearTimeout(popTimer);
				popTimer = setTimeout(() => {
					popBasketIds = new Set();
				}, 460);
			} else {
				playBasket(targetBasket ? targetBasket.got : 1);
			}

			if (res.won) {
				playWin();
				phase = 'won';
				if (level > cleared) {
					cleared = level;
					localStorage.setItem(SAVE, String(cleared));
					void postScore('tidy', cleared);
				}
			}
			return;
		}
		if (res.kind === 'tray') {
			flyingItem = { id: item.id, category: item.category, variant: item.variant, dest: 'tray' };
			if (flyTimer) clearTimeout(flyTimer);
			flyTimer = setTimeout(() => {
				flyingItem = null;
			}, 260);
			playTray();
			if (res.lost) {
				playLose();
				phase = 'lost';
			}
		}
	}

	function handleUndo() {
		if (!game) return;
		if (useUndo(game)) {
			playUndo();
			if (phase === 'lost') phase = 'playing';
		}
	}

	function handleHint() {
		if (!game || phase !== 'playing') return;
		const id = useHint(game);
		if (id !== null) {
			playHint();
			scrollToItem(id);
		}
	}

	function onPanPointerDown(e: PointerEvent) {
		if (e.pointerType !== 'mouse' || !panEl) return;
		dragActive = true;
		dragMoved = false;
		dragStartX = e.clientX;
		dragStartScroll = panEl.scrollLeft;
	}

	function onPanPointerMove(e: PointerEvent) {
		if (!dragActive || !panEl) return;
		const dx = e.clientX - dragStartX;
		if (Math.abs(dx) > 6) dragMoved = true;
		if (dragMoved) {
			panEl.scrollLeft = dragStartScroll - dx;
			updatePanHints();
		}
	}

	function onPanPointerUp() {
		dragActive = false;
		setTimeout(() => {
			dragMoved = false;
		}, 0);
	}
</script>

<div class="tidy">
	{#if phase === 'menu'}
		<GamesButton />
		<main class="menu">
			<div class="menu-card">
				<div class="menu-art" aria-hidden="true">
					<svg viewBox="0 0 220 120">
						<rect x="0" y="0" width="220" height="120" rx="18" fill="#f7e3d9" />
						<rect x="0" y="76" width="220" height="44" fill="#d9b18a" />
						<ellipse
							cx="110"
							cy="96"
							rx="76"
							ry="18"
							fill="#f8ede3"
							stroke="#e4a9a9"
							stroke-width="3"
						/>
						<g transform="translate(56, 66) rotate(-14)">
							<ItemArt category="sock" variant={0} />
						</g>
						<g transform="translate(110, 58) rotate(8)">
							<ItemArt category="mug" variant={0} />
						</g>
						<g transform="translate(164, 68) rotate(-8)">
							<ItemArt category="plant" variant={0} />
						</g>
					</svg>
				</div>
				<h1>Tidy Room</h1>
				<p class="subtitle">Dig through the clutter, fill the baskets, keep the tray clear.</p>
				<div class="menu-stats">
					<span>Rooms tidied</span>
					<strong>{cleared}</strong>
				</div>
				<button class="btn-primary" onclick={() => play(cleared + 1)}>
					{cleared > 0 ? `Play Room ${cleared + 1}` : 'Start Tidying'}
				</button>
			</div>
		</main>
	{:else if game}
		<!-- Top bar -->
		<header class="hud">
			<button class="icon-btn" aria-label="Menu" onclick={() => (phase = 'menu')}>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path
						d="M15 18l-6-6 6-6"
						fill="none"
						stroke="currentColor"
						stroke-width="2.6"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			</button>
			<div class="hud-title">
				<span class="room-name">Room {game.level} · {THEME_LABELS[game.theme]}</span>
				<span class="room-progress">{prog.cleared} / {prog.total} cleared</span>
			</div>
			<button
				class="icon-btn"
				aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
				onclick={toggleMute}
			>
				{#if muted}
					<svg viewBox="0 0 24 24" aria-hidden="true">
						<path
							d="M11 5L6 9H3v6h3l5 4V5zM16 9l5 6M21 9l-5 6"
							fill="none"
							stroke="currentColor"
							stroke-width="2.4"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				{:else}
					<svg viewBox="0 0 24 24" aria-hidden="true">
						<path
							d="M11 5L6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 010 7M18.8 5.8a9 9 0 010 12.4"
							fill="none"
							stroke="currentColor"
							stroke-width="2.4"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				{/if}
			</button>
		</header>

		<!-- Active baskets -->
		<section class="baskets" aria-label="Active baskets">
			{#each game.baskets as basket (basket.id)}
				{@const meta = CATEGORIES[basket.category]}
				<div
					class="basket"
					class:pop={popBasketIds.has(basket.id)}
					style:--accent={meta.colour}
					style:--tint={meta.tint}
					style:--dark={meta.dark}
				>
					<div class="basket-icon">
						<svg viewBox="-30 -30 60 60" aria-hidden="true">
							<ItemArt category={basket.category} variant={0} />
						</svg>
					</div>
					<div class="basket-info">
						<span class="basket-label">{meta.label}</span>
						<div class="basket-meter">
							<div class="basket-dots" aria-hidden="true">
								{#each Array.from({ length: basket.need }, (_v, i) => i) as i (i)}
									<span class="dot" class:filled={i < basket.got}></span>
								{/each}
							</div>
							<span class="basket-count">{basket.got}/{basket.need}</span>
						</div>
					</div>
				</div>
			{/each}
			{#if game.queue.length > 0}
				<div class="queue-badge" title="More baskets waiting">
					+{game.queue.length}
				</div>
			{/if}
		</section>

		<!-- Panoramic pannable room -->
		<section class="room-shell">
			{#if canPanLeft}
				<button class="pan-arrow left" aria-label="Pan left" onclick={() => panBy(-220)}>
					‹
				</button>
			{/if}
			{#if canPanRight}
				<button class="pan-arrow right" aria-label="Pan right" onclick={() => panBy(220)}>
					›
				</button>
			{/if}

			<div
				class="room-pan"
				bind:this={panEl}
				onscroll={updatePanHints}
				onpointerdown={onPanPointerDown}
				onpointermove={onPanPointerMove}
				onpointerup={onPanPointerUp}
				onpointerleave={onPanPointerUp}
				role="region"
				aria-label="Cluttered room — swipe left or right to look around"
			>
				<svg
					class="room-svg"
					viewBox={`0 0 ${ROOM_W} ${ROOM_H}`}
					preserveAspectRatio="xMidYMid meet"
				>
					<RoomBackdrop theme={game.theme} />

					{#each sortedItems as item (item.id)}
						{@const isBlocked = blocked.has(item.id)}
						{@const isHint = game.hintItemId === item.id}
						{@const isWiggle = wiggleId === item.id}
						{@const isMatch = activeCats.has(item.category)}
						{#if isHint}
							<circle
								class="hint-ring"
								cx="0"
								cy="0"
								r="38"
								transform={`translate(${item.x}, ${item.y})`}
							/>
						{/if}
						<g
							class="room-item"
							class:blocked={isBlocked}
							class:exposed={!isBlocked}
							class:hint={isHint}
							class:wiggle={isWiggle}
							class:matching={!isBlocked && isMatch}
							transform={`translate(${item.x}, ${item.y})`}
							role="button"
							tabindex="0"
							aria-label={`${CATEGORIES[item.category].label}${isBlocked ? ' (blocked)' : ''}`}
							data-item-id={item.id}
							onclick={() => handleTapItem(item.id)}
							onkeydown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault();
									handleTapItem(item.id);
								}
							}}
						>
							<!-- Soft grounding shadow -->
							<ellipse
								cx="0"
								cy="20"
								rx="24"
								ry="9"
								fill="#3b2618"
								opacity={isBlocked ? 0.16 : 0.28}
							/>
							<g class="item-art" transform={`rotate(${item.rot})`}>
								<ItemArt category={item.category} variant={item.variant} />
							</g>
							{#if isBlocked}
								<circle cx="0" cy="0" r="24" fill="#2c1d12" opacity="0.22" />
							{/if}
						</g>
					{/each}
				</svg>
			</div>

			{#if flyingItem}
				<div class="fly-toast" class:to-basket={flyingItem.dest === 'basket'} aria-hidden="true">
					<svg viewBox="-30 -30 60 60">
						<ItemArt category={flyingItem.category} variant={flyingItem.variant} />
					</svg>
				</div>
			{/if}
		</section>

		<!-- 5-slot holding tray -->
		<section
			class="tray"
			class:danger={game.tray.length >= TRAY_SIZE - 1}
			aria-label={`Holding tray (${game.tray.length} of ${TRAY_SIZE} used)`}
		>
			<div class="tray-slots">
				{#each Array.from({ length: TRAY_SIZE }, (_v, i) => i) as idx (idx)}
					{@const item = trayItems[idx]}
					<div class="tray-slot" class:filled={!!item}>
						{#if item}
							<svg viewBox="-30 -30 60 60" aria-hidden="true">
								<ItemArt category={item.category} variant={item.variant} />
							</svg>
						{/if}
					</div>
				{/each}
			</div>
		</section>

		<!-- Action bar: 1 undo, 1 hint, restart -->
		<footer class="actions">
			<button
				class="action-btn"
				disabled={game.undosLeft <= 0 || !game.undoSnapshot}
				onclick={handleUndo}
			>
				<span>Undo</span>
				<span class="badge">{game.undosLeft}</span>
			</button>
			<button class="action-btn" disabled={game.hintsLeft <= 0} onclick={handleHint}>
				<span>Hint</span>
				<span class="badge">{game.hintsLeft}</span>
			</button>
			<button class="action-btn restart" onclick={() => play(game!.level)}> Restart </button>
		</footer>

		{#if phase === 'won'}
			<div class="overlay" role="dialog" aria-label="Room tidied">
				<div class="dialog-card">
					<div class="dialog-emoji" aria-hidden="true">✨</div>
					<h2>Spotless!</h2>
					<p>Room {game.level} ({THEME_LABELS[game.theme]}) tidied in {game.moves} moves.</p>
					<div class="dialog-actions">
						<button class="btn-primary" onclick={() => play(game!.level + 1)}> Next Room </button>
						<button class="btn-secondary" onclick={() => (phase = 'menu')}> Menu </button>
					</div>
				</div>
			</div>
		{:else if phase === 'lost'}
			<div class="overlay" role="dialog" aria-label="Tray full">
				<div class="dialog-card">
					<div class="dialog-emoji" aria-hidden="true">🧺</div>
					<h2>Tray full!</h2>
					<p>No room left for another unmatched item.</p>
					<div class="dialog-actions">
						{#if game.undosLeft > 0 && game.undoSnapshot}
							<button class="btn-primary" onclick={handleUndo}>
								Use Undo ({game.undosLeft})
							</button>
						{/if}
						<button
							class={game.undosLeft > 0 ? 'btn-secondary' : 'btn-primary'}
							onclick={() => play(game!.level)}
						>
							Try Again
						</button>
					</div>
				</div>
			</div>
		{/if}
	{/if}
</div>

<style>
	:global(body:has(.tidy)) {
		background: #f5ebe0;
		color: #3a2618;
		overflow: hidden;
	}

	.tidy {
		position: fixed;
		inset: 0;
		display: flex;
		flex-direction: column;
		background: #f5ebe0;
		color: #3a2618;
		font-family:
			system-ui,
			-apple-system,
			sans-serif;
		user-select: none;
		-webkit-tap-highlight-color: transparent;
		padding: max(8px, env(safe-area-inset-top)) 0 max(10px, env(safe-area-inset-bottom));
	}

	/* Menu */
	.menu {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
	}
	.menu-card {
		width: 100%;
		max-width: 360px;
		background: #fffaf4;
		border: 3px solid #593a24;
		border-radius: 26px;
		box-shadow: 0 10px 0 #d8c2ab;
		padding: 24px 22px 26px;
		text-align: center;
	}
	.menu-art {
		margin-bottom: 14px;
	}
	.menu-art svg {
		width: 100%;
		height: auto;
		display: block;
		border: 3px solid #593a24;
		border-radius: 18px;
	}
	h1 {
		margin: 0 0 6px;
		font-family: 'Luckiest Guy', 'Bungee', system-ui, sans-serif;
		font-size: 38px;
		letter-spacing: 0.02em;
		color: #593a24;
		line-height: 1.05;
	}
	.subtitle {
		margin: 0 0 18px;
		font-size: 15px;
		color: #7a583f;
		line-height: 1.4;
	}
	.menu-stats {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #f5ebe0;
		border-radius: 14px;
		padding: 10px 16px;
		margin-bottom: 18px;
		font-size: 15px;
		color: #6b4c35;
	}
	.menu-stats strong {
		font-size: 20px;
		color: #3a2618;
	}

	/* Buttons */
	.btn-primary,
	.btn-secondary {
		width: 100%;
		border: 3px solid #4a2e1a;
		border-radius: 16px;
		font-size: 17px;
		font-weight: 800;
		padding: 13px 16px;
		cursor: pointer;
	}
	.btn-primary {
		background: #4ea358;
		color: #fff;
		box-shadow: 0 4px 0 #2c6b34;
	}
	.btn-primary:active {
		transform: translateY(3px);
		box-shadow: 0 1px 0 #2c6b34;
	}
	.btn-secondary {
		background: #f2e5d5;
		color: #4a2e1a;
		box-shadow: 0 4px 0 #c9b29a;
	}
	.btn-secondary:active {
		transform: translateY(3px);
		box-shadow: 0 1px 0 #c9b29a;
	}

	/* HUD */
	.hud {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 2px 12px 6px;
		gap: 10px;
	}
	.hud-title {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 0;
	}
	.room-name {
		font-weight: 800;
		font-size: 15px;
		color: #4a2e1a;
	}
	.room-progress {
		font-size: 12px;
		color: #7d5b42;
		font-weight: 600;
	}
	.icon-btn {
		width: 38px;
		height: 38px;
		border-radius: 12px;
		border: 2.5px solid #593a24;
		background: #fffaf4;
		color: #4a2e1a;
		display: grid;
		place-items: center;
		cursor: pointer;
		padding: 0;
	}
	.icon-btn svg {
		width: 20px;
		height: 20px;
	}

	/* Baskets */
	.baskets {
		display: flex;
		align-items: stretch;
		gap: 8px;
		padding: 4px 12px 8px;
	}
	.basket {
		flex: 1;
		min-width: 0;
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 6px 7px;
		background: var(--tint);
		border: 2.5px solid var(--accent);
		border-radius: 15px;
		box-shadow: 0 3px 0 rgba(74, 46, 26, 0.14);
	}
	.basket.pop {
		animation: basketPop 0.42s ease;
	}
	.basket-icon {
		flex: 0 0 30px;
		width: 30px;
		height: 30px;
	}
	.basket-icon svg {
		width: 100%;
		height: 100%;
	}
	.basket-info {
		display: flex;
		flex-direction: column;
		gap: 3px;
		min-width: 0;
		flex: 1;
	}
	.basket-meter {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 4px;
	}
	.basket-label {
		font-size: 12px;
		font-weight: 800;
		color: var(--dark);
		line-height: 1;
		white-space: nowrap;
	}
	.basket-count {
		font-size: 10px;
		font-weight: 800;
		color: var(--dark);
		opacity: 0.85;
	}
	.basket-dots {
		display: flex;
		gap: 3px;
	}
	.dot {
		width: 7px;
		height: 7px;
		border-radius: 999px;
		background: #fff;
		border: 1.5px solid var(--accent);
	}
	.dot.filled {
		background: var(--accent);
	}
	.queue-badge {
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 34px;
		padding: 0 6px;
		border-radius: 14px;
		background: #e6d5c3;
		border: 2px dashed #9e7e62;
		color: #6b4c35;
		font-size: 13px;
		font-weight: 800;
	}

	/* Panoramic room */
	.room-shell {
		position: relative;
		flex: 1;
		min-height: 0;
		margin: 0 8px;
		border: 3px solid #593a24;
		border-radius: 20px;
		overflow: hidden;
		background: #e8d5c2;
		box-shadow: inset 0 2px 6px rgba(58, 38, 24, 0.16);
	}
	.room-pan {
		width: 100%;
		height: 100%;
		overflow-x: auto;
		overflow-y: hidden;
		-webkit-overflow-scrolling: touch;
		touch-action: pan-x;
		scrollbar-width: thin;
		scrollbar-color: rgba(89, 58, 36, 0.35) transparent;
		cursor: grab;
	}
	.room-pan:active {
		cursor: grabbing;
	}
	.room-svg {
		height: 100%;
		width: auto;
		min-width: 100%;
		display: block;
	}

	.pan-arrow {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 4;
		width: 32px;
		height: 46px;
		border: 2px solid #593a24;
		border-radius: 12px;
		background: rgba(255, 250, 244, 0.88);
		color: #4a2e1a;
		font-size: 26px;
		line-height: 1;
		display: grid;
		place-items: center;
		cursor: pointer;
		padding: 0 0 3px;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);
	}
	.pan-arrow.left {
		left: 8px;
	}
	.pan-arrow.right {
		right: 8px;
	}

	/* Items */
	.room-item {
		cursor: pointer;
		outline: none;
	}
	.room-item.blocked {
		filter: brightness(0.84) saturate(0.65);
		opacity: 0.78;
	}
	.room-item.exposed:active .item-art {
		transform: scale(0.9);
	}
	.room-item.wiggle .item-art {
		animation: wiggle 0.34s ease;
	}
	.hint-ring {
		fill: rgba(255, 214, 66, 0.34);
		stroke: #f5b726;
		stroke-width: 4.5;
		pointer-events: none;
		animation: pulseHint 1.1s ease-in-out infinite;
	}

	/* Brief flying confirmation badge */
	.fly-toast {
		position: absolute;
		left: 50%;
		bottom: 14px;
		width: 48px;
		height: 48px;
		margin-left: -24px;
		background: #fffaf4;
		border: 2.5px solid #593a24;
		border-radius: 999px;
		padding: 4px;
		pointer-events: none;
		z-index: 5;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
		animation: flyDown 0.26s ease forwards;
	}
	.fly-toast.to-basket {
		top: 10px;
		bottom: auto;
		border-color: #4ea358;
		animation: flyUp 0.32s ease forwards;
	}

	/* 5-slot tray */
	.tray {
		margin: 8px 12px 6px;
		padding: 8px 10px;
		background: #d8b590;
		border: 3px solid #6b4423;
		border-radius: 18px;
		box-shadow: inset 0 3px 0 rgba(255, 255, 255, 0.3);
	}
	.tray.danger {
		border-color: #d94b43;
		box-shadow:
			inset 0 3px 0 rgba(255, 255, 255, 0.3),
			0 0 0 3px rgba(217, 75, 67, 0.28);
	}
	.tray-slots {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 8px;
	}
	.tray-slot {
		aspect-ratio: 1;
		max-height: 54px;
		width: 100%;
		margin: 0 auto;
		background: #be946b;
		border: 2px inset #8f653e;
		border-radius: 12px;
		display: grid;
		place-items: center;
		padding: 4px;
	}
	.tray-slot.filled {
		background: #fffaf4;
		border: 2.5px solid #593a24;
		animation: slotIn 0.18s ease;
	}
	.tray-slot svg {
		width: 100%;
		height: 100%;
	}

	/* Actions */
	.actions {
		display: grid;
		grid-template-columns: 1fr 1fr 0.9fr;
		gap: 8px;
		padding: 2px 12px 2px;
	}
	.action-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 10px 12px;
		background: #fffaf4;
		border: 2.5px solid #593a24;
		border-radius: 14px;
		box-shadow: 0 3px 0 #cbb29a;
		font-size: 15px;
		font-weight: 800;
		color: #4a2e1a;
		cursor: pointer;
	}
	.action-btn:active:not(:disabled) {
		transform: translateY(2px);
		box-shadow: 0 1px 0 #cbb29a;
	}
	.action-btn:disabled {
		opacity: 0.45;
		cursor: not-allowed;
		box-shadow: none;
	}
	.action-btn.restart {
		background: #f0e2d2;
	}
	.badge {
		display: inline-grid;
		place-items: center;
		min-width: 20px;
		height: 20px;
		padding: 0 5px;
		border-radius: 999px;
		background: #593a24;
		color: #fff;
		font-size: 12px;
		font-weight: 800;
	}

	/* Dialog overlays */
	.overlay {
		position: fixed;
		inset: 0;
		background: rgba(46, 30, 18, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
		z-index: 20;
	}
	.dialog-card {
		width: 100%;
		max-width: 320px;
		background: #fffaf4;
		border: 3px solid #593a24;
		border-radius: 24px;
		padding: 24px 20px;
		text-align: center;
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
	}
	.dialog-emoji {
		font-size: 42px;
		margin-bottom: 6px;
	}
	.dialog-card h2 {
		margin: 0 0 6px;
		font-family: 'Luckiest Guy', 'Bungee', system-ui, sans-serif;
		font-size: 32px;
		color: #4a2e1a;
	}
	.dialog-card p {
		margin: 0 0 18px;
		font-size: 15px;
		color: #7a583f;
	}
	.dialog-actions {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	@keyframes wiggle {
		0%,
		100% {
			transform: translateX(0);
		}
		20% {
			transform: translateX(-6px);
		}
		45% {
			transform: translateX(6px);
		}
		70% {
			transform: translateX(-4px);
		}
	}
	@keyframes pulseHint {
		0%,
		100% {
			opacity: 0.95;
		}
		50% {
			opacity: 0.35;
		}
	}
	@keyframes basketPop {
		0% {
			transform: scale(1);
		}
		40% {
			transform: scale(1.08);
		}
		100% {
			transform: scale(1);
		}
	}
	@keyframes slotIn {
		from {
			transform: scale(0.65);
			opacity: 0.4;
		}
		to {
			transform: scale(1);
			opacity: 1;
		}
	}
	@keyframes flyUp {
		from {
			transform: translateY(28px) scale(0.95);
			opacity: 1;
		}
		to {
			transform: translateY(-18px) scale(0.6);
			opacity: 0;
		}
	}
	@keyframes flyDown {
		from {
			transform: translateY(-20px) scale(0.95);
			opacity: 1;
		}
		to {
			transform: translateY(16px) scale(0.6);
			opacity: 0;
		}
	}
</style>
