// Cozy synthesized Web Audio sounds for Tidy Room (no audio files to load).

let ctx: AudioContext | null = null;
let muted = false;

function ensureContext(): AudioContext | null {
	if (muted || typeof window === 'undefined') return null;
	if (!ctx) {
		const AudioCtor =
			window.AudioContext ||
			(window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
		if (!AudioCtor) return null;
		ctx = new AudioCtor();
	}
	if (ctx.state === 'suspended') {
		ctx.resume().catch(() => {});
	}
	return ctx;
}

export function setMuted(value: boolean) {
	muted = value;
}

export function isMuted(): boolean {
	return muted;
}

function tone(
	freq: number,
	duration: number,
	opts: {
		type?: OscillatorType;
		gain?: number;
		delay?: number;
		endFreq?: number;
		attack?: number;
	} = {}
) {
	const ac = ensureContext();
	if (!ac) return;
	const now = ac.currentTime + (opts.delay ?? 0);
	const osc = ac.createOscillator();
	const env = ac.createGain();

	osc.type = opts.type ?? 'sine';
	osc.frequency.setValueAtTime(freq, now);
	if (opts.endFreq) {
		osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.endFreq), now + duration);
	}

	const peak = opts.gain ?? 0.14;
	const attack = opts.attack ?? 0.008;
	env.gain.setValueAtTime(0.0001, now);
	env.gain.linearRampToValueAtTime(peak, now + attack);
	env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

	osc.connect(env);
	env.connect(ac.destination);
	osc.start(now);
	osc.stop(now + duration + 0.02);
}

/** Crisp warm pop as an item lifts into a basket, rising in pitch with streak. */
export function playBasket(step: number, streak = 1) {
	const scale = [523.25, 587.33, 659.25, 783.99, 880.0];
	const base = scale[Math.min(Math.max(0, step - 1), scale.length - 1)];
	const climb = Math.pow(2, Math.min(Math.max(0, streak - 1), 6) / 12);
	const freq = base * climb;
	tone(freq * 0.72, 0.09, { type: 'triangle', gain: 0.12, endFreq: freq });
	tone(freq, 0.24, { type: 'sine', gain: 0.16, delay: 0.02 });
	tone(freq * 2, 0.14, { type: 'sine', gain: 0.055, delay: 0.02 });
}

/** Sparkly chime when a basket reaches its quota and slides out. */
export function playBasketComplete() {
	const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
	notes.forEach((f, i) => {
		tone(f, 0.34, { type: 'triangle', gain: 0.12, delay: i * 0.048 });
		tone(f * 2, 0.2, { type: 'sine', gain: 0.045, delay: i * 0.048 });
	});
}

/** Soft felt/ceramic tap when placing an item into the holding tray. */
export function playTray() {
	tone(330, 0.09, { type: 'sine', gain: 0.11, endFreq: 210 });
	tone(480, 0.045, { type: 'triangle', gain: 0.05, delay: 0.005 });
}

/** Soft wooden thud when tapping an item buried underneath another. */
export function playBlocked() {
	tone(160, 0.09, { type: 'triangle', gain: 0.12, endFreq: 105 });
	tone(120, 0.08, { type: 'sine', gain: 0.07, delay: 0.06, endFreq: 90 });
}

/** Subtle reverse chirp on Undo. */
export function playUndo() {
	tone(520, 0.1, { type: 'triangle', gain: 0.1, endFreq: 340 });
	tone(390, 0.12, { type: 'sine', gain: 0.08, delay: 0.05, endFreq: 280 });
}

/** Delicate twin bell sparkle on Hint. */
export function playHint() {
	tone(987.77, 0.25, { type: 'sine', gain: 0.1 });
	tone(1318.5, 0.35, { type: 'sine', gain: 0.09, delay: 0.09 });
}

/** Joyful cozy chord progression when a room is tidied. */
export function playWin() {
	const seq = [
		[523.25, 0],
		[659.25, 0.08],
		[783.99, 0.16],
		[1046.5, 0.26],
		[1318.5, 0.34]
	] as const;
	for (const [f, d] of seq) {
		tone(f, 0.42, { type: 'triangle', gain: 0.12, delay: d });
		tone(f * 1.5, 0.28, { type: 'sine', gain: 0.04, delay: d + 0.02 });
	}
}

/** Gentle descending sigh when the tray overflows. */
export function playLose() {
	tone(370, 0.2, { type: 'triangle', gain: 0.11, endFreq: 330 });
	tone(311, 0.28, { type: 'triangle', gain: 0.1, delay: 0.14, endFreq: 246 });
}
