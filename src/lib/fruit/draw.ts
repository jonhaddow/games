// Canvas renderer for Fruit Drop: sunny wooden jar, expressive illustrated fruits,
// merge bursts, floating score popups, and danger-line countdown.
import { DANGER_Y, FRUITS, JAR_H, JAR_W, OVERFLOW_LIMIT, type Body, type World } from './engine.ts';

export type Particle = {
	x: number;
	y: number;
	vx: number;
	vy: number;
	r: number;
	colour: string;
	life: number;
	maxLife: number;
};

export type FloatingScore = {
	x: number;
	y: number;
	text: string;
	colour: string;
	life: number;
	maxLife: number;
};

/** Margin above the jar inside the canvas so the held fruit + guide sit cleanly. */
export const TOP_PAD = 72;
export const SIDE_PAD = 14;
export const BOTTOM_PAD = 18;
export const CANVAS_W = JAR_W + SIDE_PAD * 2;
export const CANVAS_H = JAR_H + TOP_PAD + BOTTOM_PAD;

/** Draws a single fruit centred at (x, y) with given radius and rotation. */
export function drawFruit(
	ctx: CanvasRenderingContext2D,
	tier: number,
	x: number,
	y: number,
	radius: number,
	angle = 0,
	scale = 1
) {
	const spec = FRUITS[tier];
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(angle);
	ctx.scale(scale, scale);

	const r = radius;

	// Main body with soft radial shading
	const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.32, r * 0.12, 0, 0, r);
	grad.addColorStop(0, spec.highlight);
	grad.addColorStop(0.38, spec.colour);
	grad.addColorStop(1, spec.shade);

	ctx.beginPath();
	ctx.arc(0, 0, r, 0, Math.PI * 2);
	ctx.fillStyle = grad;
	ctx.fill();

	// Fruit-specific surface details (clipped to circle)
	ctx.save();
	ctx.beginPath();
	ctx.arc(0, 0, r - 1, 0, Math.PI * 2);
	ctx.clip();

	if (tier === 1) {
		// Strawberry seeds
		ctx.fillStyle = '#ffe599';
		const pts = [
			[-0.45, -0.15],
			[0.45, -0.15],
			[-0.3, 0.38],
			[0.3, 0.38],
			[0, 0.55],
			[-0.55, 0.2],
			[0.55, 0.2]
		];
		for (const [px, py] of pts) {
			ctx.beginPath();
			ctx.ellipse(px * r, py * r, r * 0.06, r * 0.1, 0, 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (tier === 7) {
		// Pineapple diamond crosshatch
		ctx.strokeStyle = 'rgba(155, 92, 0, 0.28)';
		ctx.lineWidth = Math.max(1.5, r * 0.045);
		const step = r * 0.42;
		for (let i = -r * 2; i <= r * 2; i += step) {
			ctx.beginPath();
			ctx.moveTo(i, -r);
			ctx.lineTo(i + r * 1.4, r);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(i, -r);
			ctx.lineTo(i - r * 1.4, r);
			ctx.stroke();
		}
	} else if (tier === 8) {
		// Coconut inner cream ring
		ctx.strokeStyle = 'rgba(255, 248, 240, 0.45)';
		ctx.lineWidth = r * 0.12;
		ctx.beginPath();
		ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
		ctx.stroke();
	} else if (tier === 9) {
		// Melon subtle netting
		ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
		ctx.lineWidth = Math.max(1.5, r * 0.035);
		for (let i = -2; i <= 2; i++) {
			ctx.beginPath();
			ctx.arc(i * r * 0.45, 0, r * 0.9, -1.2, 1.2);
			ctx.stroke();
		}
	} else if (tier === 10) {
		// Watermelon dark stripes
		ctx.strokeStyle = '#14532d';
		ctx.lineWidth = r * 0.11;
		ctx.lineCap = 'round';
		for (const sx of [-0.62, -0.22, 0.22, 0.62]) {
			ctx.beginPath();
			ctx.moveTo(sx * r, -r * 1.05);
			ctx.quadraticCurveTo(sx * r * 1.25, 0, sx * r, r * 1.05);
			ctx.stroke();
		}
	}
	ctx.restore();

	// Crisp ink outline matching the app's comic style
	ctx.lineWidth = Math.max(2, Math.min(3.2, r * 0.065));
	ctx.strokeStyle = '#1f1a17';
	ctx.beginPath();
	ctx.arc(0, 0, r, 0, Math.PI * 2);
	ctx.stroke();

	// Glossy specular highlight
	ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
	ctx.beginPath();
	ctx.ellipse(-r * 0.32, -r * 0.36, r * 0.22, r * 0.12, -0.6, 0, Math.PI * 2);
	ctx.fill();

	// Top leaf / stem / crown
	drawTopAccent(ctx, tier, r);

	// Cute face (eyes + smile + rosy cheeks)
	const eyeY = -r * 0.04;
	const eyeX = r * 0.26;
	const eyeR = Math.max(1.8, r * 0.085);

	ctx.fillStyle = '#1f1a17';
	ctx.beginPath();
	ctx.arc(-eyeX, eyeY, eyeR, 0, Math.PI * 2);
	ctx.arc(eyeX, eyeY, eyeR, 0, Math.PI * 2);
	ctx.fill();

	// Eye sparkle
	ctx.fillStyle = '#ffffff';
	ctx.beginPath();
	ctx.arc(-eyeX - eyeR * 0.28, eyeY - eyeR * 0.28, eyeR * 0.35, 0, Math.PI * 2);
	ctx.arc(eyeX - eyeR * 0.28, eyeY - eyeR * 0.28, eyeR * 0.35, 0, Math.PI * 2);
	ctx.fill();

	// Rosy cheeks
	ctx.fillStyle = 'rgba(255, 110, 140, 0.35)';
	ctx.beginPath();
	ctx.ellipse(-eyeX * 1.38, eyeY + r * 0.14, r * 0.11, r * 0.07, 0, 0, Math.PI * 2);
	ctx.ellipse(eyeX * 1.38, eyeY + r * 0.14, r * 0.11, r * 0.07, 0, 0, Math.PI * 2);
	ctx.fill();

	// Little smile
	ctx.strokeStyle = '#1f1a17';
	ctx.lineWidth = Math.max(1.5, r * 0.055);
	ctx.lineCap = 'round';
	ctx.beginPath();
	ctx.arc(0, eyeY + r * 0.08, r * 0.14, 0.2, Math.PI - 0.2);
	ctx.stroke();

	ctx.restore();
}

function drawTopAccent(ctx: CanvasRenderingContext2D, tier: number, r: number) {
	ctx.save();
	ctx.lineWidth = Math.max(1.8, r * 0.055);
	ctx.strokeStyle = '#1f1a17';
	ctx.lineJoin = 'round';
	ctx.lineCap = 'round';

	if (tier === 0 || tier === 4 || tier === 5) {
		// Stem + little leaf (Cherry, Apple, Pear)
		ctx.beginPath();
		ctx.moveTo(0, -r * 0.88);
		ctx.quadraticCurveTo(r * 0.1, -r * 1.28, r * 0.22, -r * 1.24);
		ctx.strokeStyle = '#5c3a21';
		ctx.stroke();

		ctx.fillStyle = '#52b788';
		ctx.strokeStyle = '#1f1a17';
		ctx.beginPath();
		ctx.ellipse(r * 0.2, -r * 1.05, r * 0.22, r * 0.11, -0.45, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	} else if (tier === 1 || tier === 7) {
		// Leafy crown (Strawberry, Pineapple)
		const spikes = tier === 7 ? 5 : 3;
		const h = tier === 7 ? 0.34 : 0.24;
		ctx.fillStyle = tier === 7 ? '#2d936c' : '#40916c';
		ctx.beginPath();
		ctx.moveTo(-r * 0.38, -r * 0.86);
		for (let i = 0; i < spikes; i++) {
			const t = (i + 0.5) / spikes;
			const sx = -r * 0.38 + t * r * 0.76;
			const nx = -r * 0.38 + ((i + 1) / spikes) * r * 0.76;
			ctx.lineTo(sx, -r * (0.95 + h));
			ctx.lineTo(nx, -r * 0.86);
		}
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
	} else if (tier === 2 || tier === 3 || tier === 6) {
		// Small leaf
		ctx.fillStyle = '#52b788';
		ctx.beginPath();
		ctx.ellipse(r * 0.14, -r * 0.96, r * 0.2, r * 0.1, -0.35, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	}
	ctx.restore();
}

export function renderGame(
	ctx: CanvasRenderingContext2D,
	world: World,
	particles: Particle[],
	popups: FloatingScore[],
	nowSec: number
) {
	ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

	ctx.save();
	ctx.translate(SIDE_PAD, TOP_PAD);

	// 1. Jar interior background (warm cream glass)
	const jarGrad = ctx.createLinearGradient(0, 0, 0, JAR_H);
	jarGrad.addColorStop(0, '#fffaf0');
	jarGrad.addColorStop(1, '#f7ebd5');
	ctx.fillStyle = jarGrad;
	roundRect(ctx, 0, 0, JAR_W, JAR_H, 0, 0, 22, 22);
	ctx.fill();

	// Subtle vertical glass sheen
	ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
	ctx.fillRect(14, 12, 16, JAR_H - 36);

	// 2. Danger line
	const dangerRatio = Math.min(1, world.overflowTimer / OVERFLOW_LIMIT);
	ctx.save();
	ctx.setLineDash([8, 7]);
	ctx.lineWidth = dangerRatio > 0 ? 3 : 2;
	const pulse = dangerRatio > 0 ? 0.55 + 0.45 * Math.sin(nowSec * 14) : 0.45;
	ctx.strokeStyle = dangerRatio > 0 ? `rgba(230, 57, 70, ${pulse})` : 'rgba(150, 110, 75, 0.35)';
	ctx.beginPath();
	ctx.moveTo(8, DANGER_Y);
	ctx.lineTo(JAR_W - 8, DANGER_Y);
	ctx.stroke();
	ctx.restore();

	// Overflow warning bar along danger line
	if (dangerRatio > 0 && !world.over) {
		ctx.fillStyle = 'rgba(230, 57, 70, 0.14)';
		ctx.fillRect(0, 0, JAR_W, DANGER_Y);
		ctx.fillStyle = '#e63946';
		ctx.fillRect(0, DANGER_Y - 3, JAR_W * dangerRatio, 4);
	}

	// 3. Aim guide & held fruit (only when playing & ready to drop)
	if (!world.over && world.cooldown <= 0) {
		const held = FRUITS[world.currentTier];
		const gx = world.aimX;
		ctx.save();
		ctx.setLineDash([5, 6]);
		ctx.strokeStyle = 'rgba(31, 26, 23, 0.24)';
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(gx, -22 + held.radius);
		ctx.lineTo(gx, JAR_H - 4);
		ctx.stroke();
		ctx.restore();

		drawFruit(ctx, world.currentTier, gx, -26, held.radius, 0, 1);
	}

	// 4. All fruits inside the jar
	for (const b of world.bodies) {
		drawBody(ctx, b);
	}

	// 5. Particles
	for (const p of particles) {
		const alpha = Math.max(0, p.life / p.maxLife);
		ctx.save();
		ctx.globalAlpha = alpha;
		ctx.fillStyle = p.colour;
		ctx.beginPath();
		ctx.arc(p.x, p.y, p.r * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
		ctx.fill();
		ctx.restore();
	}

	// 6. Floating score popups
	for (const f of popups) {
		const alpha = Math.max(0, Math.min(1, (f.life / f.maxLife) * 1.4));
		ctx.save();
		ctx.globalAlpha = alpha;
		ctx.font = '800 20px system-ui, -apple-system, sans-serif';
		ctx.textAlign = 'center';
		ctx.lineWidth = 4;
		ctx.strokeStyle = '#1f1a17';
		ctx.strokeText(f.text, f.x, f.y);
		ctx.fillStyle = f.colour;
		ctx.fillText(f.text, f.x, f.y);
		ctx.restore();
	}

	// 7. Jar walls & bottom rim (drawn over fruit edges for crisp framing)
	ctx.strokeStyle = '#1f1a17';
	ctx.lineWidth = 5;
	ctx.lineCap = 'round';
	ctx.lineJoin = 'round';
	ctx.beginPath();
	ctx.moveTo(0, 0);
	ctx.lineTo(0, JAR_H - 22);
	ctx.quadraticCurveTo(0, JAR_H, 22, JAR_H);
	ctx.lineTo(JAR_W - 22, JAR_H);
	ctx.quadraticCurveTo(JAR_W, JAR_H, JAR_W, JAR_H - 22);
	ctx.lineTo(JAR_W, 0);
	ctx.stroke();

	// Little jar lip flare at the top corners
	ctx.beginPath();
	ctx.moveTo(-6, 0);
	ctx.lineTo(8, 0);
	ctx.moveTo(JAR_W - 8, 0);
	ctx.lineTo(JAR_W + 6, 0);
	ctx.stroke();

	ctx.restore();
}

function drawBody(ctx: CanvasRenderingContext2D, b: Body) {
	const r = FRUITS[b.tier].radius;
	// Gentle spring overshoot when freshly merged
	const scale = b.pop > 0 ? 1 + Math.sin(b.pop * Math.PI) * 0.2 : 1;
	drawFruit(ctx, b.tier, b.x, b.y, r, b.angle, scale);
}

function roundRect(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	w: number,
	h: number,
	tl: number,
	tr: number,
	br: number,
	bl: number
) {
	ctx.beginPath();
	ctx.moveTo(x + tl, y);
	ctx.lineTo(x + w - tr, y);
	ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
	ctx.lineTo(x + w, y + h - br);
	ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
	ctx.lineTo(x + bl, y + h);
	ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
	ctx.lineTo(x, y + tl);
	ctx.quadraticCurveTo(x, y, x + tl, y);
	ctx.closePath();
}
