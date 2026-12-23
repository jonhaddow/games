// Pure 2D circle-physics engine for Fruit Drop (Suika-style merge game).
// No DOM or canvas calls here so the simulation stays fast and unit-testable.

export const JAR_W = 360;
export const JAR_H = 470;
export const DANGER_Y = 78;
export const DROP_Y = -26;
export const OVERFLOW_LIMIT = 2.2;
export const DROP_COOLDOWN = 0.36;
export const WATERMELON_BONUS = 150;

export type FruitSpec = {
	tier: number;
	name: string;
	radius: number;
	points: number;
	colour: string;
	shade: string;
	highlight: string;
};

export const FRUITS: readonly FruitSpec[] = [
	{
		tier: 0,
		name: 'Cherry',
		radius: 15,
		points: 1,
		colour: '#e63946',
		shade: '#9d0208',
		highlight: '#ff8fa3'
	},
	{
		tier: 1,
		name: 'Strawberry',
		radius: 20,
		points: 3,
		colour: '#ff4d6d',
		shade: '#c9184a',
		highlight: '#ffccd5'
	},
	{
		tier: 2,
		name: 'Grape',
		radius: 26,
		points: 6,
		colour: '#8338ec',
		shade: '#4a1d96',
		highlight: '#c4b5fd'
	},
	{
		tier: 3,
		name: 'Clementine',
		radius: 32,
		points: 10,
		colour: '#fb8500',
		shade: '#c85a00',
		highlight: '#ffd166'
	},
	{
		tier: 4,
		name: 'Apple',
		radius: 39,
		points: 15,
		colour: '#ef233c',
		shade: '#a4161a',
		highlight: '#ffb3c1'
	},
	{
		tier: 5,
		name: 'Pear',
		radius: 46,
		points: 21,
		colour: '#b5c933',
		shade: '#7a8f14',
		highlight: '#e9f59e'
	},
	{
		tier: 6,
		name: 'Peach',
		radius: 54,
		points: 28,
		colour: '#ff8fab',
		shade: '#e05780',
		highlight: '#ffe5ec'
	},
	{
		tier: 7,
		name: 'Pineapple',
		radius: 63,
		points: 36,
		colour: '#f4b942',
		shade: '#b57b12',
		highlight: '#fff1b8'
	},
	{
		tier: 8,
		name: 'Coconut',
		radius: 72,
		points: 45,
		colour: '#8d5b4c',
		shade: '#583125',
		highlight: '#c9a292'
	},
	{
		tier: 9,
		name: 'Melon',
		radius: 82,
		points: 55,
		colour: '#80ed99',
		shade: '#38a169',
		highlight: '#d8f3dc'
	},
	{
		tier: 10,
		name: 'Watermelon',
		radius: 94,
		points: 66,
		colour: '#2b9348',
		shade: '#14532d',
		highlight: '#80ed99'
	}
] as const;

export const MAX_TIER = FRUITS.length - 1;

/** Spawn weights for tiers 0..4 (Cherry through Apple). */
const SPAWN_WEIGHTS = [0.26, 0.24, 0.22, 0.17, 0.11] as const;

export type Body = {
	id: number;
	tier: number;
	x: number;
	y: number;
	vx: number;
	vy: number;
	angle: number;
	va: number;
	/** Seconds since this fruit was dropped or created. */
	age: number;
	/** 0..1 squash/pop animation timer after spawning from a merge. */
	pop: number;
};

export type MergeEvent = {
	x: number;
	y: number;
	/** Resulting tier (or MAX_TIER on a double-watermelon pop). */
	tier: number;
	points: number;
	combo: number;
	watermelonPop: boolean;
};

export type StepEvents = {
	merges: MergeEvent[];
	bounced: boolean;
};

export type World = {
	bodies: Body[];
	nextId: number;
	score: number;
	currentTier: number;
	nextTier: number;
	aimX: number;
	cooldown: number;
	time: number;
	lastMergeAt: number;
	combo: number;
	overflowTimer: number;
	maxTierReached: number;
	over: boolean;
};

const GRAVITY = 1350;
const SUBSTEPS = 5;
const SOLVER_ITERS = 3;
const RESTITUTION = 0.16;
const FRICTION = 0.24;
const LINEAR_DAMPING = 0.9985;
const ANGULAR_DAMPING = 0.988;
const SETTLED_AGE = 0.75;
const COMBO_WINDOW = 1.2;

export function pickSpawnTier(rng: () => number = Math.random): number {
	const r = rng();
	let acc = 0;
	for (let i = 0; i < SPAWN_WEIGHTS.length; i++) {
		acc += SPAWN_WEIGHTS[i];
		if (r < acc) return i;
	}
	return SPAWN_WEIGHTS.length - 1;
}

export function clampAimX(x: number, tier: number): number {
	const r = FRUITS[tier].radius;
	const pad = 4;
	return Math.max(r + pad, Math.min(JAR_W - r - pad, x));
}

export function createWorld(rng: () => number = Math.random): World {
	const currentTier = pickSpawnTier(rng);
	const nextTier = pickSpawnTier(rng);
	return {
		bodies: [],
		nextId: 1,
		score: 0,
		currentTier,
		nextTier,
		aimX: JAR_W / 2,
		cooldown: 0,
		time: 0,
		lastMergeAt: -10,
		combo: 0,
		overflowTimer: 0,
		maxTierReached: currentTier,
		over: false
	};
}

export function setAim(world: World, x: number): void {
	world.aimX = clampAimX(x, world.currentTier);
}

/** Drops the currently held fruit into the jar. Returns the new body, or null if cooling down / over. */
export function dropFruit(world: World, rng: () => number = Math.random): Body | null {
	if (world.over || world.cooldown > 0) return null;
	const tier = world.currentTier;
	const x = clampAimX(world.aimX, tier);
	// Tiny deterministic-friendly jitter avoids perfectly vertical unstable stacks.
	const jitter = (rng() - 0.5) * 6;
	const body: Body = {
		id: world.nextId++,
		tier,
		x,
		y: DROP_Y,
		vx: jitter,
		vy: 60,
		angle: (rng() - 0.5) * 0.4,
		va: 0,
		age: 0,
		pop: 0
	};
	world.bodies.push(body);
	if (tier > world.maxTierReached) world.maxTierReached = tier;
	world.currentTier = world.nextTier;
	world.nextTier = pickSpawnTier(rng);
	world.aimX = clampAimX(world.aimX, world.currentTier);
	world.cooldown = DROP_COOLDOWN;
	return body;
}

/** Advances the physics simulation by `dt` seconds (clamped for stability). */
export function stepWorld(world: World, rawDt: number): StepEvents {
	const events: StepEvents = { merges: [], bounced: false };
	if (world.over) return events;

	const dt = Math.min(rawDt, 1 / 30);
	world.time += dt;
	world.cooldown = Math.max(0, world.cooldown - dt);

	const subDt = dt / SUBSTEPS;
	const linDamp = Math.pow(LINEAR_DAMPING, subDt * 300);
	const angDamp = Math.pow(ANGULAR_DAMPING, subDt * 300);

	for (let s = 0; s < SUBSTEPS; s++) {
		const bodies = world.bodies;

		// 1. Integrate forces & decay pop animation
		for (const b of bodies) {
			b.vy += GRAVITY * subDt;
			b.vx *= linDamp;
			b.vy *= linDamp;
			b.va *= angDamp;
			b.x += b.vx * subDt;
			b.y += b.vy * subDt;
			b.angle += b.va * subDt;
			b.age += subDt;
			if (b.pop > 0) b.pop = Math.max(0, b.pop - subDt * 4.5);
		}

		// 2. Collision resolution & merge detection
		const mergedIds = new Set<number>();
		const pendingMerges: [Body, Body][] = [];

		for (let iter = 0; iter < SOLVER_ITERS; iter++) {
			// Wall & floor constraints
			for (const b of bodies) {
				const r = FRUITS[b.tier].radius;
				if (b.x - r < 0) {
					b.x = r;
					if (b.vx < 0) b.vx = -b.vx * RESTITUTION;
					b.vy *= 1 - FRICTION * 0.15;
				} else if (b.x + r > JAR_W) {
					b.x = JAR_W - r;
					if (b.vx > 0) b.vx = -b.vx * RESTITUTION;
					b.vy *= 1 - FRICTION * 0.15;
				}
				if (b.y + r > JAR_H) {
					b.y = JAR_H - r;
					if (b.vy > 0) {
						if (b.vy > 140) events.bounced = true;
						b.vy = b.vy > 24 ? -b.vy * RESTITUTION : 0;
					}
					b.vx *= 1 - FRICTION * 0.22;
					b.va = b.vx / r;
				}
			}

			// Circle-circle pairs
			for (let i = 0; i < bodies.length; i++) {
				const a = bodies[i];
				if (mergedIds.has(a.id)) continue;
				const ra = FRUITS[a.tier].radius;

				for (let j = i + 1; j < bodies.length; j++) {
					const b = bodies[j];
					if (mergedIds.has(b.id)) continue;
					const rb = FRUITS[b.tier].radius;

					const dx = b.x - a.x;
					const dy = b.y - a.y;
					const minDist = ra + rb;
					const distSq = dx * dx + dy * dy;
					if (distSq >= minDist * minDist) continue;

					// Same tier -> merge!
					if (a.tier === b.tier) {
						mergedIds.add(a.id);
						mergedIds.add(b.id);
						pendingMerges.push([a, b]);
						break;
					}

					const dist = Math.sqrt(distSq) || 0.001;
					const nx = dx / dist;
					const ny = dy / dist;
					const overlap = minDist - dist;

					const invMa = 1 / (ra * ra);
					const invMb = 1 / (rb * rb);
					const invSum = invMa + invMb;

					// Positional correction (slightly relaxed to avoid jitter in dense piles)
					const corr = (overlap * 0.82) / invSum;
					a.x -= nx * corr * invMa;
					a.y -= ny * corr * invMa;
					b.x += nx * corr * invMb;
					b.y += ny * corr * invMb;

					// Relative velocity along normal
					const rvx = b.vx - a.vx;
					const rvy = b.vy - a.vy;
					const vn = rvx * nx + rvy * ny;
					if (vn < 0) {
						if (vn < -160) events.bounced = true;
						const jn = (-(1 + RESTITUTION) * vn) / invSum;
						a.vx -= jn * nx * invMa;
						a.vy -= jn * ny * invMa;
						b.vx += jn * nx * invMb;
						b.vy += jn * ny * invMb;

						// Tangential friction + rolling spin
						const tx = -ny;
						const ty = nx;
						const vt = rvx * tx + rvy * ty;
						const jt = Math.max(-jn * FRICTION, Math.min(jn * FRICTION, -vt / invSum));
						a.vx -= jt * tx * invMa;
						a.vy -= jt * ty * invMa;
						b.vx += jt * tx * invMb;
						b.vy += jt * ty * invMb;
						a.va -= (jt * invMa) / ra;
						b.va += (jt * invMb) / rb;
					}
				}
			}
		}

		// 3. Apply merges
		if (pendingMerges.length > 0) {
			world.bodies = world.bodies.filter((b) => !mergedIds.has(b.id));
			for (const [a, b] of pendingMerges) {
				const mx = (a.x + b.x) / 2;
				const my = (a.y + b.y) / 2;

				if (world.time - world.lastMergeAt <= COMBO_WINDOW) {
					world.combo = Math.min(world.combo + 1, 8);
				} else {
					world.combo = 1;
				}
				world.lastMergeAt = world.time;

				const watermelonPop = a.tier === MAX_TIER;
				const nextTier = watermelonPop ? MAX_TIER : a.tier + 1;
				const basePts = watermelonPop ? WATERMELON_BONUS : FRUITS[nextTier].points;
				const mult = Math.min(1 + (world.combo - 1) * 0.25, 2.5);
				const points = Math.round(basePts * mult);
				world.score += points;

				if (!watermelonPop) {
					const nr = FRUITS[nextTier].radius;
					const clampedX = Math.max(nr, Math.min(JAR_W - nr, mx));
					const clampedY = Math.min(JAR_H - nr, my);
					world.bodies.push({
						id: world.nextId++,
						tier: nextTier,
						x: clampedX,
						y: clampedY,
						vx: (a.vx + b.vx) * 0.3,
						vy: Math.min((a.vy + b.vy) * 0.3, -85),
						angle: (a.angle + b.angle) * 0.5,
						va: (a.va + b.va) * 0.3,
						age: 0.4,
						pop: 1
					});
					if (nextTier > world.maxTierReached) world.maxTierReached = nextTier;
				}

				events.merges.push({
					x: mx,
					y: my,
					tier: nextTier,
					points,
					combo: world.combo,
					watermelonPop
				});
			}
		}
	}

	// 4. Overflow check: any settled fruit poking above the danger line
	const overflowing = world.bodies.some(
		(b) => b.age >= SETTLED_AGE && b.y - FRUITS[b.tier].radius < DANGER_Y
	);
	if (overflowing) {
		world.overflowTimer += dt;
		if (world.overflowTimer >= OVERFLOW_LIMIT) {
			world.over = true;
		}
	} else {
		world.overflowTimer = Math.max(0, world.overflowTimer - dt * 2.5);
	}

	return events;
}
