// Synthesized Web Audio sound effects for Fruit Drop (no audio files to load).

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
	env.gain.setValueAtTime(0.0001, now);
	env.gain.linearRampToValueAtTime(peak, now + 0.008);
	env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

	osc.connect(env);
	env.connect(ac.destination);
	osc.start(now);
	osc.stop(now + duration + 0.02);
}

/** Soft plop when releasing a fruit. */
export function playDrop() {
	tone(360, 0.075, { type: 'sine', gain: 0.1, endFreq: 210 });
}

/** Gentle muffled thud on a firm bounce. */
export function playBounce() {
	tone(150, 0.055, { type: 'triangle', gain: 0.06, endFreq: 95 });
}

/** Juicy pop-chime on merge, climbing in pitch with tier and combo. */
export function playMerge(tier: number, combo: number) {
	const scale = [392, 440, 493.88, 523.25, 587.33, 659.25, 783.99, 880, 987.77, 1046.5, 1174.66];
	const base = scale[Math.min(tier, scale.length - 1)];
	const climb = Math.pow(2, Math.min(Math.max(0, combo - 1), 5) / 12);
	const freq = base * climb;
	tone(freq * 0.65, 0.08, { type: 'sine', gain: 0.14, endFreq: freq * 1.05 });
	tone(freq, 0.22, { type: 'triangle', gain: 0.13, delay: 0.02 });
}

/** Celebratory fanfare when two watermelons pop! */
export function playWatermelon() {
	const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
	notes.forEach((f, i) => {
		tone(f, 0.34, { type: 'triangle', gain: 0.13, delay: i * 0.055 });
	});
}

/** Gentle descending sigh when the jar overflows. */
export function playOver() {
	tone(350, 0.18, { type: 'triangle', gain: 0.11, endFreq: 280 });
	tone(260, 0.28, { type: 'triangle', gain: 0.1, delay: 0.14, endFreq: 190 });
}
