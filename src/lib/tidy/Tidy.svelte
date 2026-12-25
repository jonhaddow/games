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
		TOTAL_UNIQUE_ITEMS,
		TRAY_SIZE,
		coverDepths,
		levelFor,
		pickItem,
		progress,
		useHint,
		useUndo,
		type Category,
		type GameState,
		type ItemVariant
	} from './tidy.ts';

	type Props = {
		best: number | null;
		signedIn: boolean;
	};
	let { best: serverBest, signedIn }: Props = $props();

	const SAVE = 'tidy-best';
	const SOUND_SAVE = 'tidy-sound';

	type Flyer = {
		uid: number;
		category: Category;
		variant: ItemVariant;
		sx: number;
		sy: number;
		ex: number;
		ey: number;
		arc: number;
		dest: 'basket' | 'tray';
	};

	type Spark = {
		uid: number;
		x: number;
		y: number;
		colour: string;
	};

	const CONFETTI_COLOURS = [
		'#ef6c7b',
		'#2fa69e',
		'#5572c6',
		'#eab32e',
		'#ec7c32',
		'#4ea358',
		'#9b6ad6'
	];

	let phase = $state<'menu' | 'playing' | 'won' | 'lost'>('menu');
	let cleared = $state(0);
	let level = $state(1);
	let game = $state<GameState | null>(null);
	let muted = $state(false);
	let streak = $state(0);
	let streakPop = $state<{ uid: number; count: number } | null>(null);
	let wiggleId = $state<number | null>(null);
	let popBasketSlots = $state<number[]>([]);
	let basketPopTimers: (ReturnType<typeof setTimeout> | null)[] = [];
	let trayPopIdx = $state<number | null>(null);
	let flyers = $state<Flyer[]>([]);
	let sparks = $state<Spark[]>([]);
	let panEl = $state<HTMLDivElement | null>(null);
	let basketEls: (HTMLButtonElement | null)[] = [];
	let trayEls: (HTMLDivElement | null)[] = [];
	let inspectCat = $state<Category | null>(null);

	let fxUid = 1;

	// Mouse drag-to-pan state (touch uses native horizontal scroll).
	let dragActive = false;
	let dragMoved = false;
	let dragStartX = 0;
	let dragStartScroll = 0;

	let wiggleTimer: ReturnType<typeof setTimeout> | null = null;
	let streakTimer: ReturnType<typeof setTimeout> | null = null;
	let trayPopTimer: ReturnType<typeof setTimeout> | null = null;
	let pendingTimers: ReturnType<typeof setTimeout>[] = [];

	function schedule(fn: () => void, ms: number) {
		const t = setTimeout(() => {
			pendingTimers = pendingTimers.filter((id) => id !== t);
			fn();
		}, ms);
		pendingTimers.push(t);
	}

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
			if (streakTimer) clearTimeout(streakTimer);
			if (trayPopTimer) clearTimeout(trayPopTimer);
			for (const t of basketPopTimers) if (t) clearTimeout(t);
			basketPopTimers = [];
			for (const t of pendingTimers) clearTimeout(t);
			pendingTimers = [];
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

	const depths = $derived(game ? coverDepths(game.items) : new Map<number, number>());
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

	function centerPan() {
		if (!panEl) return;
		panEl.scrollLeft = Math.max(0, (panEl.scrollWidth - panEl.clientWidth) / 2);
	}

	function play(targetLevel = cleared + 1) {
		level = targetLevel;
		game = levelFor(level);
		phase = 'playing';
		streak = 0;
		streakPop = null;
		wiggleId = null;
		popBasketSlots = [];
		trayPopIdx = null;
		flyers = [];
		sparks = [];
		inspectCat = null;
		requestAnimationFrame(() => centerPan());
	}

	function toggleMute() {
		muted = !isMuted();
		setMuted(muted);
		localStorage.setItem(SOUND_SAVE, muted ? 'off' : 'on');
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

	function spawnFlyer(
		category: Category,
		variant: ItemVariant,
		fromEl: Element | null,
		toEl: Element | null,
		dest: 'basket' | 'tray'
	) {
		if (!fromEl || !toEl) return;
		const fr = fromEl.getBoundingClientRect();
		const tr = toEl.getBoundingClientRect();
		const sx = fr.left + fr.width / 2;
		const sy = fr.top + fr.height / 2;
		const ex = tr.left + tr.width / 2;
		const ey = tr.top + tr.height / 2;
		const uid = fxUid++;
		const arc = dest === 'basket' ? -Math.min(72, Math.max(28, Math.abs(ex - sx) * 0.25)) : -34;
		flyers = [...flyers, { uid, category, variant, sx, sy, ex, ey, arc, dest }];
		schedule(
			() => {
				flyers = flyers.filter((f) => f.uid !== uid);
			},
			dest === 'basket' ? 380 : 300
		);
	}

	function spawnSpark(el: Element | null, colour: string) {
		if (!el) return;
		const r = el.getBoundingClientRect();
		const uid = fxUid++;
		sparks = [...sparks, { uid, x: r.left + r.width / 2, y: r.top + r.height / 2, colour }];
		schedule(() => {
			sparks = sparks.filter((s) => s.uid !== uid);
		}, 560);
	}

	function triggerBasketPop(slotIdx: number, ms: number) {
		const prev = basketPopTimers[slotIdx];
		if (prev) clearTimeout(prev);
		if (!popBasketSlots.includes(slotIdx)) {
			popBasketSlots = [...popBasketSlots, slotIdx];
		}
		basketPopTimers[slotIdx] = setTimeout(() => {
			basketPopTimers[slotIdx] = null;
			popBasketSlots = popBasketSlots.filter((i) => i !== slotIdx);
		}, ms);
	}

	function handleTapItem(itemId: number, e?: Event) {
		if (dragMoved || !game || phase !== 'playing') return;
		inspectCat = null;
		const item = game.items.find((i) => i.id === itemId);
		if (!item) return;

		// Measure source & candidate target BEFORE pickItem mutates baskets/tray.
		const sourceEl = (e?.currentTarget as Element | null) ?? null;
		const basketIdxBefore = game.baskets.findIndex(
			(b) => b.category === item.category && b.got < b.need
		);
		const basketColourBefore =
			basketIdxBefore >= 0 ? CATEGORIES[game.baskets[basketIdxBefore].category].colour : '#4ea358';
		const trayIdxBefore = game.tray.length;

		const res = pickItem(game, itemId);
		if (res.kind === 'blocked') {
			streak = 0;
			playBlocked();
			wiggleId = itemId;
			if (wiggleTimer) clearTimeout(wiggleTimer);
			wiggleTimer = setTimeout(() => {
				wiggleId = null;
			}, 340);
			return;
		}
		if (res.kind === 'basket') {
			streak += 1;
			if (streak >= 3) {
				const uid = fxUid++;
				streakPop = { uid, count: streak };
				if (streakTimer) clearTimeout(streakTimer);
				streakTimer = setTimeout(() => {
					streakPop = null;
				}, 750);
			}

			const targetEl = basketIdxBefore >= 0 ? basketEls[basketIdxBefore] : null;
			spawnFlyer(item.category, item.variant, sourceEl, targetEl, 'basket');

			if (res.completedBaskets.length > 0) {
				playBasketComplete();
				if (basketIdxBefore >= 0) {
					spawnSpark(targetEl, basketColourBefore);
					triggerBasketPop(basketIdxBefore, 460);
				}
			} else {
				const targetBasket = game.baskets.find((b) => b.id === res.basketId);
				playBasket(targetBasket ? targetBasket.got : 1, streak);
				if (basketIdxBefore >= 0) {
					triggerBasketPop(basketIdxBefore, 260);
				}
			}

			if (res.won) {
				playWin();
				phase = 'won';
				if (level > cleared) {
					cleared = level;
					localStorage.setItem(SAVE, String(cleared));
					if (signedIn && cleared > (serverBest ?? 0)) void postScore('tidy', cleared);
				}
			} else if (res.lost) {
				playLose();
				phase = 'lost';
			}
			return;
		}
		if (res.kind === 'tray') {
			streak = 0;
			const targetEl = trayEls[trayIdxBefore] ?? null;
			spawnFlyer(item.category, item.variant, sourceEl, targetEl, 'tray');
			trayPopIdx = trayIdxBefore;
			if (trayPopTimer) clearTimeout(trayPopTimer);
			trayPopTimer = setTimeout(() => {
				trayPopIdx = null;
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
			inspectCat = null;
			streak = 0;
			playUndo();
			if (phase === 'lost') phase = 'playing';
		}
	}

	function handleHint() {
		if (!game || phase !== 'playing') return;
		const id = useHint(game);
		if (id !== null) {
			inspectCat = null;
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
						<g transform="translate(34, 74) rotate(-18) scale(0.82)">
							<ItemArt category="shoes" variant={0} />
						</g>
						<g transform="translate(72, 54) rotate(10) scale(0.84)">
							<ItemArt category="clothes" variant={1} />
						</g>
						<g transform="translate(110, 32) rotate(-6) scale(0.74)">
							<ItemArt category="music" variant={0} />
						</g>
						<g transform="translate(110, 78) rotate(2) scale(0.88)">
							<ItemArt category="drinks" variant={0} />
						</g>
						<g transform="translate(150, 52) rotate(14) scale(0.84)">
							<ItemArt category="tech" variant={0} />
						</g>
						<g transform="translate(186, 74) rotate(-10) scale(0.84)">
							<ItemArt category="plants" variant={2} />
						</g>
					</svg>
				</div>
				<h1>Tidy Room</h1>
				<p class="subtitle">
					Dig through {TOTAL_UNIQUE_ITEMS} unique items, fill the baskets, keep the tray clear.
				</p>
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

		<!-- Active baskets (tap a basket to see all items in that category) -->
		<section class="baskets" aria-label="Active baskets">
			{#each game.baskets as basket, slotIdx (basket.id)}
				{@const meta = CATEGORIES[basket.category]}
				{@const active = inspectCat === basket.category}
				<button
					type="button"
					class="basket basket-enter"
					class:pop={popBasketSlots.includes(slotIdx)}
					class:inspecting={active}
					bind:this={basketEls[slotIdx]}
					style:--accent={meta.colour}
					style:--tint={meta.tint}
					style:--dark={meta.dark}
					aria-expanded={active}
					aria-label={`${meta.label}, ${basket.got} of ${basket.need} — tap to see items`}
					onclick={() => (inspectCat = active ? null : basket.category)}
				>
					<div class="basket-icon">
						<svg viewBox="-30 -30 60 60" aria-hidden="true">
							<ItemArt category={basket.category} variant={0} />
						</svg>
					</div>
					<div class="basket-info">
						<span class="basket-label">{meta.label}</span>
						<div class="basket-meter">
							<div class="basket-bar" aria-hidden="true">
								<span
									class="basket-bar-fill"
									style:width={`${Math.min(100, (basket.got / basket.need) * 100)}%`}
								></span>
							</div>
							<span class="basket-count">{basket.got}/{basket.need}</span>
						</div>
					</div>
				</button>
			{/each}
			{#if game.queue.length > 0}
				<div class="queue-badge" title="More baskets waiting">
					+{game.queue.length}
				</div>
			{/if}
		</section>

		<!-- Panoramic pannable room -->
		<section class="room-shell">
			{#if inspectCat}
				{@const meta = CATEGORIES[inspectCat]}
				<div
					class="basket-peek"
					role="region"
					aria-label={`${meta.label} items`}
					style:--accent={meta.colour}
					style:--tint={meta.tint}
					style:--dark={meta.dark}
				>
					<div class="peek-head">
						<span>{meta.label}</span>
						<button
							type="button"
							class="peek-close"
							aria-label="Close category preview"
							onclick={() => (inspectCat = null)}
						>
							×
						</button>
					</div>
					<div class="peek-items">
						{#each [0, 1, 2, 3] as v (v)}
							{@const variant = v as ItemVariant}
							<div class="peek-item">
								<svg viewBox="-30 -30 60 60" aria-hidden="true">
									<ItemArt category={inspectCat} {variant} />
								</svg>
								<span>{meta.items[variant]}</span>
							</div>
						{/each}
					</div>
				</div>
			{/if}
			<div
				class="room-pan"
				bind:this={panEl}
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
						{@const depth = depths.get(item.id) ?? 0}
						{@const isBlocked = depth > 0}
						{@const isHint = game.hintItemId === item.id}
						{@const isWiggle = wiggleId === item.id}
						{@const depthScale = depth === 0 ? 1 : depth === 1 ? 0.96 : depth === 2 ? 0.93 : 0.9}
						{#if isHint}
							<circle
								class="hint-ring"
								cx="0"
								cy="0"
								r="44"
								transform={`translate(${item.x}, ${item.y})`}
							/>
						{/if}
						<g
							class="room-item"
							class:blocked={isBlocked}
							class:deep={depth === 2}
							class:deepest={depth >= 3}
							class:exposed={!isBlocked}
							class:hint={isHint}
							class:wiggle={isWiggle}
							transform={`translate(${item.x}, ${item.y})`}
							role="button"
							tabindex="0"
							aria-label={`${CATEGORIES[item.category].items[item.variant]} (${CATEGORIES[item.category].label})${isBlocked ? ' (blocked)' : ''}`}
							data-item-id={item.id}
							onclick={(e) => handleTapItem(item.id, e)}
							onkeydown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault();
									handleTapItem(item.id, e);
								}
							}}
						>
							<!-- Soft grounding shadow -->
							<ellipse
								cx="2"
								cy={isBlocked ? 17 : 20}
								rx={isBlocked ? 22 : 26}
								ry={isBlocked ? 9 : 11}
								fill="#3b2618"
								opacity={isBlocked ? 0.2 : 0.3}
							/>
							<g class="item-art">
								<g transform={`scale(${(item.scale * depthScale).toFixed(3)}) rotate(${item.rot})`}>
									<ItemArt category={item.category} variant={item.variant} />
								</g>
							</g>
						</g>
					{/each}
				</svg>
			</div>

			{#if streakPop}
				{#key streakPop.uid}
					<div class="streak-pill" aria-hidden="true">×{streakPop.count}!</div>
				{/key}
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
					<div
						class="tray-slot"
						class:filled={!!item}
						class:bounce={trayPopIdx === idx}
						bind:this={trayEls[idx]}
					>
						{#if item}
							<svg
								viewBox="-30 -30 60 60"
								aria-label={`${CATEGORIES[item.category].items[item.variant]} (${CATEGORIES[item.category].label})`}
							>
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
			<button
				class="action-btn"
				disabled={game.hintsLeft <= 0 || game.hintItemId !== null}
				onclick={handleHint}
			>
				<span>Hint</span>
				<span class="badge">{game.hintsLeft}</span>
			</button>
			<button class="action-btn restart" onclick={() => play(game!.level)}> Restart </button>
		</footer>

		<!-- Flying items & basket sparkle bursts (fixed overlay so they arc smoothly across UI) -->
		<div class="fx-layer" aria-hidden="true">
			{#each flyers as f (f.uid)}
				<div
					class="flyer"
					class:to-basket={f.dest === 'basket'}
					style:--sx={`${f.sx}px`}
					style:--sy={`${f.sy}px`}
					style:--dx={`${f.ex - f.sx}px`}
					style:--dy={`${f.ey - f.sy}px`}
					style:--arc={`${f.arc}px`}
				>
					<svg viewBox="-30 -30 60 60">
						<ItemArt category={f.category} variant={f.variant} />
					</svg>
				</div>
			{/each}

			{#each sparks as s (s.uid)}
				<div
					class="spark-burst"
					style:left={`${s.x}px`}
					style:top={`${s.y}px`}
					style:--c={s.colour}
				>
					{#each [0, 45, 90, 135, 180, 225, 270, 315] as deg (deg)}
						<span class="spark-dot" style:--deg={`${deg}deg`}></span>
					{/each}
				</div>
			{/each}
		</div>

		{#if phase === 'won'}
			<div class="overlay" role="dialog" aria-label="Room tidied">
				<GamesButton />
				<div class="confetti" aria-hidden="true">
					{#each Array.from({ length: 24 }, (_v, i) => i) as i (i)}
						<span
							class="confetti-piece"
							style:--x={`${(i * 4.3 + (i % 3) * 1.5) % 100}%`}
							style:--delay={`${(i % 8) * 0.09}s`}
							style:--dur={`${1.6 + (i % 5) * 0.25}s`}
							style:--rot={`${(i % 2 === 0 ? 1 : -1) * (180 + (i % 4) * 90)}deg`}
							style:background={CONFETTI_COLOURS[i % CONFETTI_COLOURS.length]}
						></span>
					{/each}
				</div>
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
				<GamesButton />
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
						<button class="btn-secondary" onclick={() => (phase = 'menu')}> Menu </button>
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
		gap: 6px;
		padding: 4px 10px 8px;
	}
	.basket {
		flex: 1;
		min-width: 0;
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 5px 6px;
		background: var(--tint);
		border: 2.5px solid var(--accent);
		border-radius: 14px;
		box-shadow: 0 3px 0 rgba(74, 46, 26, 0.14);
		cursor: pointer;
		text-align: left;
		font: inherit;
	}
	.basket.inspecting {
		box-shadow:
			0 0 0 2.5px #fffaf4,
			0 0 0 5px var(--accent);
	}
	.basket-peek {
		position: absolute;
		top: 8px;
		left: 8px;
		right: 8px;
		z-index: 8;
		background: #fffaf4;
		border: 2.5px solid var(--accent);
		border-radius: 16px;
		padding: 8px 10px 10px;
		box-shadow: 0 8px 20px rgba(58, 38, 24, 0.22);
		animation: basketSlideIn 0.2s cubic-bezier(0.22, 1.3, 0.36, 1);
	}
	.peek-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 6px;
		font-size: 13px;
		font-weight: 800;
		color: var(--dark);
	}
	.peek-close {
		width: 24px;
		height: 24px;
		border: none;
		border-radius: 999px;
		background: var(--tint);
		color: var(--dark);
		font-size: 16px;
		font-weight: 800;
		line-height: 1;
		cursor: pointer;
		display: grid;
		place-items: center;
	}
	.peek-items {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 6px;
	}
	.peek-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 3px;
		padding: 6px 4px;
		background: var(--tint);
		border-radius: 11px;
	}
	.peek-item svg {
		width: 40px;
		height: 40px;
	}
	.peek-item span {
		font-size: 10.5px;
		font-weight: 700;
		color: var(--dark);
		text-align: center;
		line-height: 1.1;
	}
	.basket-enter {
		animation: basketSlideIn 0.28s cubic-bezier(0.22, 1.3, 0.36, 1);
	}
	.basket.pop {
		animation: basketPop 0.32s cubic-bezier(0.22, 1.4, 0.36, 1);
	}
	.basket-icon {
		flex: 0 0 26px;
		width: 26px;
		height: 26px;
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
		font-size: 11.5px;
		font-weight: 800;
		color: var(--dark);
		line-height: 1.05;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.basket-count {
		font-size: 10px;
		font-weight: 800;
		color: var(--dark);
		opacity: 0.85;
	}
	.basket-bar {
		flex: 1;
		height: 7px;
		border-radius: 999px;
		background: #fff;
		border: 1.5px solid var(--accent);
		overflow: hidden;
	}
	.basket-bar-fill {
		display: block;
		height: 100%;
		background: var(--accent);
		transition: width 0.2s ease;
	}
	.queue-badge {
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 30px;
		padding: 0 5px;
		border-radius: 13px;
		background: #e6d5c3;
		border: 2px dashed #9e7e62;
		color: #6b4c35;
		font-size: 12px;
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

	/* Items: clean layered depth instead of muddy dark circles */
	.room-item {
		cursor: pointer;
		outline: none;
		transition:
			filter 0.2s ease,
			opacity 0.2s ease;
	}
	.room-item.blocked {
		filter: brightness(0.92) saturate(0.86);
	}
	.room-item.deep {
		filter: brightness(0.85) saturate(0.76);
	}
	.room-item.deepest {
		filter: brightness(0.78) saturate(0.68);
	}
	.room-item .item-art {
		transition: transform 0.18s cubic-bezier(0.22, 1.3, 0.36, 1);
	}
	.room-item.exposed:active .item-art {
		transform: scale(0.88);
	}
	.room-item.wiggle .item-art {
		animation: wiggle 0.34s ease;
	}
	.hint-ring {
		fill: rgba(255, 214, 66, 0.36);
		stroke: #f5b726;
		stroke-width: 4.5;
		pointer-events: none;
		animation: pulseHint 1.05s ease-in-out infinite;
	}

	/* Combo streak pill */
	.streak-pill {
		position: absolute;
		top: 10px;
		left: 50%;
		transform: translateX(-50%);
		padding: 4px 12px;
		border-radius: 999px;
		background: #ffcf4d;
		border: 2.5px solid #6b4410;
		color: #4a2e08;
		font-weight: 900;
		font-size: 16px;
		letter-spacing: 0.02em;
		box-shadow: 0 3px 0 rgba(74, 46, 26, 0.25);
		pointer-events: none;
		z-index: 6;
		animation: streakPop 0.72s cubic-bezier(0.22, 1.4, 0.36, 1) forwards;
	}

	/* Fixed FX layer for flying items and sparkle bursts */
	.fx-layer {
		position: fixed;
		inset: 0;
		pointer-events: none;
		z-index: 15;
		overflow: hidden;
	}
	.flyer {
		position: fixed;
		left: var(--sx);
		top: var(--sy);
		width: 46px;
		height: 46px;
		margin-left: -23px;
		margin-top: -23px;
		animation: flyArc 0.3s cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
	}
	.flyer.to-basket {
		animation-duration: 0.36s;
	}
	.flyer svg {
		width: 100%;
		height: 100%;
		filter: drop-shadow(0 6px 8px rgba(58, 38, 24, 0.28));
	}
	.spark-burst {
		position: fixed;
		width: 0;
		height: 0;
	}
	.spark-dot {
		position: absolute;
		width: 8px;
		height: 8px;
		margin: -4px 0 0 -4px;
		border-radius: 999px;
		background: var(--c);
		border: 1.5px solid #fff;
		animation: sparkOut 0.52s cubic-bezier(0.16, 1, 0.3, 1) forwards;
	}

	/* 7-slot tray */
	.tray {
		margin: 8px 10px 6px;
		padding: 7px 8px;
		background: #d8b590;
		border: 3px solid #6b4423;
		border-radius: 18px;
		box-shadow: inset 0 3px 0 rgba(255, 255, 255, 0.3);
	}
	.tray.danger {
		border-color: #d94b43;
		animation: dangerPulse 1s ease-in-out infinite;
	}
	.tray-slots {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		gap: 5px;
	}
	.tray-slot {
		aspect-ratio: 1;
		max-height: 46px;
		width: 100%;
		margin: 0 auto;
		background: #be946b;
		border: 2px inset #8f653e;
		border-radius: 10px;
		display: grid;
		place-items: center;
		padding: 3px;
	}
	.tray-slot.filled {
		background: #fffaf4;
		border: 2.5px solid #593a24;
		animation: slotIn 0.2s cubic-bezier(0.22, 1.35, 0.36, 1);
	}
	.tray-slot.bounce {
		animation: basketPop 0.26s ease;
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

	/* Dialog overlays + confetti */
	.overlay {
		position: fixed;
		inset: 0;
		background: rgba(46, 30, 18, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
		z-index: 20;
		overflow: hidden;
	}
	.confetti {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
	}
	.confetti-piece {
		position: absolute;
		top: -16px;
		left: var(--x);
		width: 10px;
		height: 16px;
		border-radius: 3px;
		opacity: 0.95;
		animation: confettiFall var(--dur) var(--delay) ease-in infinite;
	}
	.dialog-card {
		position: relative;
		width: 100%;
		max-width: 320px;
		background: #fffaf4;
		border: 3px solid #593a24;
		border-radius: 24px;
		padding: 24px 20px;
		text-align: center;
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
		animation: basketSlideIn 0.3s cubic-bezier(0.22, 1.3, 0.36, 1);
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
	@keyframes basketSlideIn {
		0% {
			transform: scale(0.84) translateY(-6px);
			opacity: 0.4;
		}
		100% {
			transform: scale(1) translateY(0);
			opacity: 1;
		}
	}
	@keyframes basketPop {
		0% {
			transform: scale(1);
		}
		40% {
			transform: scale(1.1);
		}
		100% {
			transform: scale(1);
		}
	}
	@keyframes slotIn {
		from {
			transform: scale(0.6);
			opacity: 0.35;
		}
		to {
			transform: scale(1);
			opacity: 1;
		}
	}
	@keyframes flyArc {
		0% {
			transform: translate(0, 0) scale(1);
			opacity: 1;
		}
		48% {
			transform: translate(calc(var(--dx) * 0.5), calc(var(--dy) * 0.5 + var(--arc))) scale(1.22);
			opacity: 1;
		}
		100% {
			transform: translate(var(--dx), var(--dy)) scale(0.62);
			opacity: 0.2;
		}
	}
	@keyframes sparkOut {
		0% {
			transform: rotate(var(--deg)) translateY(0) scale(1);
			opacity: 1;
		}
		100% {
			transform: rotate(var(--deg)) translateY(-38px) scale(0.2);
			opacity: 0;
		}
	}
	@keyframes streakPop {
		0% {
			transform: translateX(-50%) translateY(8px) scale(0.6);
			opacity: 0;
		}
		22% {
			transform: translateX(-50%) translateY(0) scale(1.15);
			opacity: 1;
		}
		75% {
			transform: translateX(-50%) translateY(-4px) scale(1);
			opacity: 1;
		}
		100% {
			transform: translateX(-50%) translateY(-16px) scale(0.85);
			opacity: 0;
		}
	}
	@keyframes dangerPulse {
		0%,
		100% {
			box-shadow:
				inset 0 3px 0 rgba(255, 255, 255, 0.3),
				0 0 0 2px rgba(217, 75, 67, 0.25);
		}
		50% {
			box-shadow:
				inset 0 3px 0 rgba(255, 255, 255, 0.3),
				0 0 0 5px rgba(217, 75, 67, 0.5);
		}
	}
	@keyframes confettiFall {
		0% {
			transform: translateY(0) rotate(0deg);
			opacity: 1;
		}
		100% {
			transform: translateY(105vh) rotate(var(--rot));
			opacity: 0.85;
		}
	}
</style>
