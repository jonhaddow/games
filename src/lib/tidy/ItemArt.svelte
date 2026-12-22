<script lang="ts">
	import type { Category, ItemVariant } from './tidy.ts';

	let { category, variant = 0 }: { category: Category; variant?: ItemVariant } = $props();
</script>

<!-- Crisp illustrated SVG items centred at (0, 0), roughly 60 × 60 (14 categories × 6 unique variants = 84 items) -->
{#if category === 'sock'}
	{#if variant === 0}
		<!-- Striped crew sock -->
		<path
			d="M-10 -26 L8 -26 L8 2 L20 8 C26 12 24 23 14 24 L-4 22 C-12 21 -14 14 -12 5 Z"
			fill="#ff8fa3"
			stroke="#4a262c"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-10"
			y="-26"
			width="18"
			height="8"
			rx="2"
			fill="#fff"
			stroke="#4a262c"
			stroke-width="2.5"
		/>
		<line x1="-10" y1="-10" x2="8" y2="-10" stroke="#fff" stroke-width="4" />
		<path
			d="M12 7 C18 10 21 16 17 22"
			fill="none"
			stroke="#c94a5f"
			stroke-width="3.5"
			stroke-linecap="round"
		/>
	{:else if variant === 1}
		<!-- Polka ankle sock -->
		<path
			d="M-8 -18 L10 -18 L10 0 L22 7 C26 11 23 22 13 22 L-4 20 C-11 19 -12 12 -10 4 Z"
			fill="#f26b7a"
			stroke="#4a262c"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-8"
			y="-18"
			width="18"
			height="7"
			rx="2"
			fill="#ffd166"
			stroke="#4a262c"
			stroke-width="2.5"
		/>
		<circle cx="-1" cy="4" r="3" fill="#fff" />
		<circle cx="6" cy="11" r="2.5" fill="#fff" />
	{:else if variant === 2}
		<!-- Fuzzy lounge sock -->
		<path
			d="M-12 -24 L6 -24 L8 3 L21 10 C25 14 21 24 12 24 L-6 21 C-13 20 -14 12 -12 3 Z"
			fill="#ffb3c1"
			stroke="#4a262c"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-14"
			y="-26"
			width="22"
			height="9"
			rx="4"
			fill="#fff5f7"
			stroke="#4a262c"
			stroke-width="2.5"
		/>
		<path
			d="M11 8 C19 11 20 19 15 23"
			fill="none"
			stroke="#ef476f"
			stroke-width="3.5"
			stroke-linecap="round"
		/>
	{:else if variant === 3}
		<!-- Argyle knee sock -->
		<path
			d="M-10 -27 L8 -27 L8 3 L21 10 C26 14 23 23 13 24 L-5 22 C-12 21 -14 14 -12 4 Z"
			fill="#f7a0b0"
			stroke="#4a262c"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-10"
			y="-27"
			width="18"
			height="7"
			rx="2"
			fill="#c94a5f"
			stroke="#4a262c"
			stroke-width="2.5"
		/>
		<polygon points="-1,-16 5,-9 -1,-2 -7,-9" fill="#fff3c4" stroke="#4a262c" stroke-width="1.5" />
		<polygon points="-1,0 5,7 -1,14 -7,7" fill="#fff" stroke="#4a262c" stroke-width="1.5" />
	{:else if variant === 4}
		<!-- Starry tube sock -->
		<path
			d="M-11 -25 L7 -25 L7 2 L19 9 C24 13 22 23 12 24 L-5 22 C-12 20 -13 13 -11 4 Z"
			fill="#e85d75"
			stroke="#4a262c"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<line x1="-10" y1="-19" x2="6" y2="-19" stroke="#ffd166" stroke-width="3.5" />
		<line x1="-10" y1="-12" x2="6" y2="-12" stroke="#fff" stroke-width="3" />
		<circle cx="-1" cy="2" r="3" fill="#ffd166" />
		<circle cx="8" cy="14" r="2.5" fill="#ffd166" />
		<circle cx="-5" cy="12" r="2" fill="#fff" />
	{:else}
		<!-- Frilly bow sock -->
		<path
			d="M-10 -20 L8 -20 L8 2 L20 9 C25 13 23 23 13 24 L-4 22 C-12 21 -13 14 -11 5 Z"
			fill="#ffd6de"
			stroke="#4a262c"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<path
			d="M-13 -20 Q-8 -27 -4 -20 Q0 -27 4 -20 Q8 -27 11 -20 Z"
			fill="#fff"
			stroke="#4a262c"
			stroke-width="2.2"
			stroke-linejoin="round"
		/>
		<circle cx="-1" cy="-16" r="3" fill="#ef476f" />
		<path d="M-7 -18 L-1 -16 L-7 -13 Z" fill="#ef476f" />
		<path d="M5 -18 L-1 -16 L5 -13 Z" fill="#ef476f" />
	{/if}
{:else if category === 'mug'}
	{#if variant === 0}
		<!-- Classic coffee mug -->
		<path d="M13 -8 C27 -8 27 14 13 14" fill="none" stroke="#18635e" stroke-width="6" />
		<path d="M13 -8 C27 -8 27 14 13 14" fill="none" stroke="#4ecdc4" stroke-width="2.5" />
		<rect
			x="-18"
			y="-16"
			width="32"
			height="36"
			rx="7"
			fill="#3dbbb2"
			stroke="#184d49"
			stroke-width="3"
		/>
		<ellipse cx="-2" cy="-16" rx="16" ry="5" fill="#f7f9f9" stroke="#184d49" stroke-width="2.5" />
		<ellipse cx="-2" cy="-16" rx="11" ry="2.8" fill="#6f4e37" />
		<path d="M-11 -4 L-11 10" stroke="#96ebe4" stroke-width="3" stroke-linecap="round" />
	{:else if variant === 1}
		<!-- Cute teacup -->
		<path d="M14 -4 C25 -4 25 10 14 10" fill="none" stroke="#184d49" stroke-width="5.5" />
		<path
			d="M-18 -8 L16 -8 C16 14 8 18 -1 18 C-10 18 -18 14 -18 -8 Z"
			fill="#a8e6cf"
			stroke="#184d49"
			stroke-width="3"
		/>
		<ellipse cx="-1" cy="-8" rx="17" ry="5" fill="#fff" stroke="#184d49" stroke-width="2.5" />
		<ellipse cx="-1" cy="-8" rx="12" ry="2.5" fill="#c28e5c" />
		<path d="M-10 16 L8 16" stroke="#184d49" stroke-width="3" stroke-linecap="round" />
	{:else if variant === 2}
		<!-- Travel cup with lid -->
		<polygon
			points="-14,-12 14,-12 10,22 -10,22"
			fill="#2fa69e"
			stroke="#184d49"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-13"
			y="-2"
			width="26"
			height="10"
			rx="2"
			fill="#f4d5a6"
			stroke="#184d49"
			stroke-width="2"
		/>
		<rect
			x="-16"
			y="-20"
			width="32"
			height="8"
			rx="3"
			fill="#fff"
			stroke="#184d49"
			stroke-width="2.8"
		/>
		<rect
			x="-9"
			y="-25"
			width="18"
			height="5"
			rx="2"
			fill="#dfe8e7"
			stroke="#184d49"
			stroke-width="2"
		/>
	{:else if variant === 3}
		<!-- Heart latte mug -->
		<path d="M12 -6 C25 -6 25 14 12 14" fill="none" stroke="#184d49" stroke-width="6" />
		<path d="M12 -6 C25 -6 25 14 12 14" fill="none" stroke="#96ebe4" stroke-width="2.5" />
		<rect
			x="-18"
			y="-15"
			width="32"
			height="35"
			rx="8"
			fill="#f2f9f8"
			stroke="#184d49"
			stroke-width="3"
		/>
		<path
			d="M-2 9 C-10 3 -10 -4 -5 -4 C-3 -4 -2 -2 -2 -1 C-2 -2 -1 -4 1 -4 C6 -4 6 3 -2 9 Z"
			fill="#ef6c7b"
			stroke="#184d49"
			stroke-width="1.8"
		/>
		<ellipse cx="-2" cy="-15" rx="16" ry="4.5" fill="#fff" stroke="#184d49" stroke-width="2.5" />
	{:else if variant === 4}
		<!-- Camping enamel mug -->
		<path d="M13 -7 C25 -7 25 13 13 13" fill="none" stroke="#184d49" stroke-width="5.5" />
		<rect
			x="-18"
			y="-13"
			width="32"
			height="32"
			rx="4"
			fill="#5ec4bc"
			stroke="#184d49"
			stroke-width="3"
		/>
		<ellipse cx="-2" cy="-13" rx="16" ry="4.5" fill="#214d49" stroke="#184d49" stroke-width="2.5" />
		<ellipse cx="-2" cy="-13" rx="12" ry="2.8" fill="#6f4e37" />
		<circle cx="-8" cy="4" r="2.2" fill="#fff" opacity="0.8" />
		<circle cx="5" cy="9" r="2" fill="#fff" opacity="0.8" />
		<circle cx="3" cy="-2" r="1.5" fill="#fff" opacity="0.8" />
	{:else}
		<!-- Striped cocoa mug with marshmallow -->
		<path d="M12 -4 C24 -4 24 14 12 14" fill="none" stroke="#184d49" stroke-width="5.5" />
		<rect
			x="-18"
			y="-12"
			width="32"
			height="32"
			rx="6"
			fill="#2a9d8f"
			stroke="#184d49"
			stroke-width="3"
		/>
		<line x1="-17" y1="0" x2="13" y2="0" stroke="#fff" stroke-width="4" />
		<line x1="-17" y1="10" x2="13" y2="10" stroke="#ffd166" stroke-width="3.5" />
		<ellipse cx="-2" cy="-12" rx="16" ry="4.5" fill="#7a4c2d" stroke="#184d49" stroke-width="2.5" />
		<rect
			x="-10"
			y="-20"
			width="9"
			height="9"
			rx="2.5"
			fill="#fffdf8"
			stroke="#184d49"
			stroke-width="2"
		/>
		<rect
			x="0"
			y="-18"
			width="8"
			height="8"
			rx="2.5"
			fill="#fffdf8"
			stroke="#184d49"
			stroke-width="2"
		/>
	{/if}
{:else if category === 'book'}
	{#if variant === 0}
		<!-- Hardcover book -->
		<rect
			x="-20"
			y="-22"
			width="38"
			height="44"
			rx="4"
			fill="#5572c6"
			stroke="#22305e"
			stroke-width="3"
		/>
		<rect
			x="-20"
			y="-22"
			width="10"
			height="44"
			rx="2"
			fill="#3a529c"
			stroke="#22305e"
			stroke-width="2.5"
		/>
		<rect
			x="-4"
			y="-12"
			width="16"
			height="10"
			rx="2"
			fill="#fff5d4"
			stroke="#22305e"
			stroke-width="2"
		/>
		<line x1="-3" y1="6" x2="11" y2="6" stroke="#dce4ff" stroke-width="3" stroke-linecap="round" />
		<line x1="-3" y1="13" x2="7" y2="13" stroke="#dce4ff" stroke-width="3" stroke-linecap="round" />
	{:else if variant === 1}
		<!-- Tilted paperback -->
		<path
			d="M-20 -12 L18 -18 L22 14 L-16 20 Z"
			fill="#6b8ce0"
			stroke="#22305e"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<path
			d="M-16 20 L22 14 L22 21 L-16 26 Z"
			fill="#fffaf0"
			stroke="#22305e"
			stroke-width="2.5"
			stroke-linejoin="round"
		/>
		<circle cx="2" cy="1" r="6" fill="#ffd166" stroke="#22305e" stroke-width="2" />
	{:else if variant === 2}
		<!-- Spiral notebook -->
		<rect
			x="-17"
			y="-22"
			width="36"
			height="44"
			rx="4"
			fill="#7c98e8"
			stroke="#22305e"
			stroke-width="3"
		/>
		<rect
			x="-9"
			y="-14"
			width="21"
			height="28"
			rx="2"
			fill="#fffdf7"
			stroke="#22305e"
			stroke-width="2"
		/>
		{#each [-15, -5, 5, 15] as y (y)}
			<circle cx="-16" cy={y} r="3" fill="#dfe4f5" stroke="#22305e" stroke-width="2" />
		{/each}
		<line x1="-4" y1="-5" x2="7" y2="-5" stroke="#99b0ea" stroke-width="2.5" />
		<line x1="-4" y1="3" x2="7" y2="3" stroke="#99b0ea" stroke-width="2.5" />
	{:else if variant === 3}
		<!-- Thick atlas / encyclopedia -->
		<rect
			x="-22"
			y="-20"
			width="44"
			height="38"
			rx="4"
			fill="#3f5aa8"
			stroke="#22305e"
			stroke-width="3"
		/>
		<rect
			x="-20"
			y="12"
			width="40"
			height="10"
			rx="2"
			fill="#fff8e8"
			stroke="#22305e"
			stroke-width="2.4"
		/>
		<circle cx="0" cy="-3" r="10" fill="#73b8e8" stroke="#22305e" stroke-width="2" />
		<path d="M-5 -6 Q0 -2 4 -8 M-6 2 Q2 0 6 4" stroke="#63b35c" stroke-width="3" fill="none" />
	{:else if variant === 4}
		<!-- Pocket comic / zine -->
		<rect
			x="-17"
			y="-22"
			width="34"
			height="44"
			rx="3"
			fill="#ffd166"
			stroke="#22305e"
			stroke-width="3"
		/>
		<rect
			x="-13"
			y="-18"
			width="26"
			height="18"
			rx="2"
			fill="#5572c6"
			stroke="#22305e"
			stroke-width="2"
		/>
		<polygon points="0,-16 4,-10 10,-9 5,-5 7,1 0,-3 -6,1 -4,-5 -9,-9 -3,-10" fill="#fff" />
		<rect x="-13" y="5" width="12" height="12" fill="#ff8fa3" stroke="#22305e" stroke-width="1.8" />
		<rect x="1" y="5" width="12" height="12" fill="#a8e6cf" stroke="#22305e" stroke-width="1.8" />
	{:else}
		<!-- Ribbon-bookmark diary -->
		<rect
			x="-18"
			y="-23"
			width="36"
			height="44"
			rx="5"
			fill="#435ca8"
			stroke="#22305e"
			stroke-width="3"
		/>
		<path
			d="M4 -23 L4 18 L9 14 L14 18 L14 -23 Z"
			fill="#ef6c7b"
			stroke="#22305e"
			stroke-width="2"
		/>
		<rect
			x="-11"
			y="-10"
			width="12"
			height="12"
			rx="2"
			fill="#ffd166"
			stroke="#22305e"
			stroke-width="2"
		/>
		<line x1="18" y1="-8" x2="18" y2="8" stroke="#ffd166" stroke-width="4" stroke-linecap="round" />
	{/if}
{:else if category === 'toy'}
	{#if variant === 0}
		<!-- Rubber duck -->
		<ellipse cx="0" cy="8" rx="21" ry="13" fill="#ffd23f" stroke="#755306" stroke-width="3" />
		<circle cx="-9" cy="-10" r="11" fill="#ffd23f" stroke="#755306" stroke-width="3" />
		<path
			d="M-24 -10 L-16 -13 L-16 -6 Z"
			fill="#f77f00"
			stroke="#755306"
			stroke-width="2.5"
			stroke-linejoin="round"
		/>
		<circle cx="-12" cy="-12" r="2.2" fill="#2d1e04" />
		<path
			d="M-2 7 Q7 2 14 9"
			fill="none"
			stroke="#e0a800"
			stroke-width="3"
			stroke-linecap="round"
		/>
	{:else if variant === 1}
		<!-- Wooden ABC block -->
		<rect
			x="-19"
			y="-19"
			width="38"
			height="38"
			rx="6"
			fill="#ffbe3b"
			stroke="#755306"
			stroke-width="3"
		/>
		<rect
			x="-12"
			y="-12"
			width="24"
			height="24"
			rx="3"
			fill="#fff3c4"
			stroke="#d49b1a"
			stroke-width="2"
		/>
		<path
			d="M0 -7 L6 7 M0 -7 L-6 7 M-4 3 L4 3"
			stroke="#e05a47"
			stroke-width="3.2"
			stroke-linecap="round"
		/>
	{:else if variant === 2}
		<!-- Toy car -->
		<path
			d="M-12 -14 L8 -14 L15 -2 L24 0 L24 12 L-24 12 L-24 0 L-17 -2 Z"
			fill="#f4b92e"
			stroke="#664506"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-9"
			y="-10"
			width="15"
			height="8"
			rx="2"
			fill="#bce6f5"
			stroke="#664506"
			stroke-width="2"
		/>
		<circle cx="-13" cy="12" r="6" fill="#3a3d45" stroke="#1e2024" stroke-width="2.5" />
		<circle cx="13" cy="12" r="6" fill="#3a3d45" stroke="#1e2024" stroke-width="2.5" />
		<circle cx="-13" cy="12" r="2.2" fill="#e5e8ef" />
		<circle cx="13" cy="12" r="2.2" fill="#e5e8ef" />
	{:else if variant === 3}
		<!-- Teddy bear -->
		<circle cx="-13" cy="-14" r="7" fill="#d9a15b" stroke="#664506" stroke-width="2.8" />
		<circle cx="13" cy="-14" r="7" fill="#d9a15b" stroke="#664506" stroke-width="2.8" />
		<circle cx="-13" cy="-14" r="3.5" fill="#f4d5a6" />
		<circle cx="13" cy="-14" r="3.5" fill="#f4d5a6" />
		<circle cx="0" cy="-2" r="17" fill="#d9a15b" stroke="#664506" stroke-width="3" />
		<ellipse cx="0" cy="4" rx="7.5" ry="6" fill="#f4d5a6" />
		<circle cx="-6" cy="-5" r="2.2" fill="#2d1e04" />
		<circle cx="6" cy="-5" r="2.2" fill="#2d1e04" />
		<ellipse cx="0" cy="2" rx="3" ry="2.2" fill="#4a2e1a" />
		<path
			d="M-3 7 Q0 10 3 7"
			fill="none"
			stroke="#4a2e1a"
			stroke-width="2"
			stroke-linecap="round"
		/>
	{:else if variant === 4}
		<!-- Spinning top -->
		<rect
			x="-4"
			y="-23"
			width="8"
			height="12"
			rx="3"
			fill="#f77f00"
			stroke="#664506"
			stroke-width="2.5"
		/>
		<path
			d="M-21 -3 C-21 -12 21 -12 21 -3 L0 23 Z"
			fill="#ffca3a"
			stroke="#664506"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<path d="M-17 2 L17 2" stroke="#ef6c7b" stroke-width="4" />
		<path d="M-11 9 L11 9" stroke="#3fa2d6" stroke-width="3.5" />
	{:else}
		<!-- Mini rocket ship -->
		<path
			d="M0 -24 C10 -12 12 2 10 14 L-10 14 C-12 2 -10 -12 0 -24 Z"
			fill="#ffe169"
			stroke="#664506"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<path d="M-10 4 L-20 16 L-10 14 Z" fill="#ef6c7b" stroke="#664506" stroke-width="2.5" />
		<path d="M10 4 L20 16 L10 14 Z" fill="#ef6c7b" stroke="#664506" stroke-width="2.5" />
		<circle cx="0" cy="-4" r="5.5" fill="#73c6f0" stroke="#664506" stroke-width="2.5" />
		<path d="M-5 14 L0 25 L5 14 Z" fill="#f77f00" stroke="#664506" stroke-width="2" />
	{/if}
{:else if category === 'snack'}
	{#if variant === 0}
		<!-- Red apple -->
		<path
			d="M0 -14 C-12 -22 -24 -8 -20 8 C-16 22 -5 22 0 18 C5 22 16 22 20 8 C24 -8 12 -22 0 -14 Z"
			fill="#f26b3a"
			stroke="#6e2912"
			stroke-width="3"
		/>
		<path
			d="M0 -14 Q2 -24 6 -25"
			fill="none"
			stroke="#6e4427"
			stroke-width="3.5"
			stroke-linecap="round"
		/>
		<ellipse
			cx="9"
			cy="-21"
			rx="7"
			ry="4"
			fill="#63b35c"
			stroke="#2c5c28"
			stroke-width="2"
			transform="rotate(-20 9 -21)"
		/>
		<path
			d="M-11 -4 Q-12 5 -8 9"
			fill="none"
			stroke="#ffc2a8"
			stroke-width="3"
			stroke-linecap="round"
		/>
	{:else if variant === 1}
		<!-- Frosted donut -->
		<circle cx="0" cy="0" r="21" fill="#e6a96b" stroke="#6e4421" stroke-width="3" />
		<path
			d="M-20 -2 C-18 -16 -9 -21 0 -21 C10 -21 18 -15 20 -2 C17 5 11 1 8 6 C4 10 -2 4 -8 7 C-14 9 -18 4 -20 -2 Z"
			fill="#ff8fab"
			stroke="#6e2938"
			stroke-width="2.5"
		/>
		<circle cx="0" cy="0" r="7" fill="#fff6eb" stroke="#6e4421" stroke-width="2.5" />
		<rect
			x="-12"
			y="-11"
			width="5"
			height="2.4"
			rx="1.2"
			fill="#ffd23f"
			transform="rotate(25 -10 -10)"
		/>
		<rect
			x="6"
			y="-13"
			width="5"
			height="2.4"
			rx="1.2"
			fill="#4ecdc4"
			transform="rotate(-20 8 -12)"
		/>
		<rect x="-3" y="-16" width="5" height="2.4" rx="1.2" fill="#fff" transform="rotate(5 0 -15)" />
	{:else if variant === 2}
		<!-- Choc-chip cookie -->
		<circle cx="0" cy="0" r="21" fill="#e89a4c" stroke="#6b3e14" stroke-width="3" />
		<circle cx="-8" cy="-7" r="3.2" fill="#543018" />
		<circle cx="9" cy="-5" r="3" fill="#543018" />
		<circle cx="-3" cy="8" r="3.4" fill="#543018" />
		<circle cx="10" cy="7" r="2.6" fill="#543018" />
		<circle cx="-13" cy="4" r="2.2" fill="#543018" />
	{:else if variant === 3}
		<!-- Banana -->
		<path
			d="M-18 -14 C-16 8 -2 20 20 16 C12 8 2 2 -8 -16 Z"
			fill="#ffd84d"
			stroke="#73560b"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<path d="M-18 -14 L-21 -19 L-11 -20 L-8 -16" fill="#7a542e" stroke="#4f3518" stroke-width="2" />
		<circle cx="20" cy="16" r="2.4" fill="#4f3518" />
	{:else if variant === 4}
		<!-- Soft pretzel -->
		<path
			d="M-16 8 C-24 -6 -10 -20 0 -8 C10 -20 24 -6 16 8 C10 18 0 18 0 8 C0 18 -10 18 -16 8 Z"
			fill="none"
			stroke="#6e3e14"
			stroke-width="9"
			stroke-linejoin="round"
		/>
		<path
			d="M-16 8 C-24 -6 -10 -20 0 -8 C10 -20 24 -6 16 8 C10 18 0 18 0 8 C0 18 -10 18 -16 8 Z"
			fill="none"
			stroke="#d9873d"
			stroke-width="4.5"
			stroke-linejoin="round"
		/>
		<circle cx="-12" cy="-7" r="1.8" fill="#fff" />
		<circle cx="11" cy="-6" r="1.8" fill="#fff" />
		<circle cx="0" cy="-2" r="1.8" fill="#fff" />
	{:else}
		<!-- Cupcake with cherry -->
		<polygon
			points="-15,4 15,4 11,22 -11,22"
			fill="#f2a46f"
			stroke="#6e3e14"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<line x1="-6" y1="6" x2="-4" y2="20" stroke="#c97236" stroke-width="2" />
		<line x1="6" y1="6" x2="4" y2="20" stroke="#c97236" stroke-width="2" />
		<path
			d="M-19 5 C-19 -8 -9 -14 0 -14 C9 -14 19 -8 19 5 Z"
			fill="#ffb3c6"
			stroke="#6e2938"
			stroke-width="2.8"
		/>
		<circle cx="0" cy="-16" r="5.5" fill="#e63946" stroke="#6e1920" stroke-width="2.4" />
		<path
			d="M2 -20 Q6 -25 9 -24"
			fill="none"
			stroke="#456b2e"
			stroke-width="2.2"
			stroke-linecap="round"
		/>
	{/if}
{:else if category === 'plant'}
	{#if variant === 0}
		<!-- Potted fern -->
		<ellipse
			cx="-10"
			cy="-10"
			rx="10"
			ry="6"
			fill="#5cb866"
			stroke="#225227"
			stroke-width="2.5"
			transform="rotate(-35 -10 -10)"
		/>
		<ellipse
			cx="10"
			cy="-10"
			rx="10"
			ry="6"
			fill="#5cb866"
			stroke="#225227"
			stroke-width="2.5"
			transform="rotate(35 10 -10)"
		/>
		<ellipse cx="0" cy="-16" rx="7" ry="11" fill="#73cf7d" stroke="#225227" stroke-width="2.5" />
		<polygon
			points="-14,0 14,0 10,23 -10,23"
			fill="#d97b59"
			stroke="#632f1c"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-17"
			y="-5"
			width="34"
			height="7"
			rx="3"
			fill="#e88d6a"
			stroke="#632f1c"
			stroke-width="2.5"
		/>
	{:else if variant === 1}
		<!-- Cute cactus -->
		<path
			d="M-7 2 L-7 -18 C-7 -25 7 -25 7 -18 L7 2 Z"
			fill="#4fa85b"
			stroke="#1f4f25"
			stroke-width="3"
		/>
		<path
			d="M-7 -6 L-15 -6 C-18 -6 -18 -14 -15 -14 L-12 -14 L-12 -10 L-7 -10"
			fill="#4fa85b"
			stroke="#1f4f25"
			stroke-width="2.5"
			stroke-linejoin="round"
		/>
		<path
			d="M7 -9 L14 -9 C17 -9 17 -16 14 -16 L11 -16 L11 -12 L7 -12"
			fill="#4fa85b"
			stroke="#1f4f25"
			stroke-width="2.5"
			stroke-linejoin="round"
		/>
		<polygon points="-13,1 13,1 10,22 -10,22" fill="#e28765" stroke="#632f1c" stroke-width="3" />
	{:else if variant === 2}
		<!-- Potted tulip -->
		<line x1="0" y1="-2" x2="0" y2="-16" stroke="#2e6f35" stroke-width="4" stroke-linecap="round" />
		<path
			d="M-9 -16 C-9 -27 -2 -26 0 -21 C2 -26 9 -27 9 -16 C9 -9 -9 -9 -9 -16 Z"
			fill="#ff758f"
			stroke="#752334"
			stroke-width="2.5"
		/>
		<polygon points="-13,1 13,1 9,22 -9,22" fill="#d9a16c" stroke="#614223" stroke-width="3" />
		<rect
			x="-15"
			y="-4"
			width="30"
			height="6"
			rx="2.5"
			fill="#e8b684"
			stroke="#614223"
			stroke-width="2.5"
		/>
	{:else if variant === 3}
		<!-- Succulent rosette -->
		<polygon points="-12,4 12,4 9,22 -9,22" fill="#f0f4f2" stroke="#2e5940" stroke-width="2.8" />
		{#each [-55, -20, 20, 55] as ang (ang)}
			<ellipse
				cx="0"
				cy="-6"
				rx="6.5"
				ry="12"
				fill="#67c482"
				stroke="#225227"
				stroke-width="2.2"
				transform={`rotate(${ang} 0 4)`}
			/>
		{/each}
		<circle cx="0" cy="-3" r="5" fill="#98e0ac" stroke="#225227" stroke-width="2" />
	{:else if variant === 4}
		<!-- Leafy monstera sprout -->
		<path d="M0 10 L-8 -8 M0 10 L9 -10 M0 10 L0 -18" stroke="#225227" stroke-width="3" />
		<circle cx="-11" cy="-9" r="8" fill="#3fa352" stroke="#1f4f25" stroke-width="2.5" />
		<circle cx="11" cy="-11" r="8" fill="#52b866" stroke="#1f4f25" stroke-width="2.5" />
		<circle cx="0" cy="-17" r="7" fill="#68c97a" stroke="#1f4f25" stroke-width="2.5" />
		<rect
			x="-12"
			y="4"
			width="24"
			height="19"
			rx="5"
			fill="#cf8a63"
			stroke="#632f1c"
			stroke-width="2.8"
		/>
	{:else}
		<!-- Sunflower pot -->
		<line x1="0" y1="3" x2="0" y2="-11" stroke="#2e6f35" stroke-width="4" />
		{#each [0, 45, 90, 135, 180, 225, 270, 315] as ang (ang)}
			<ellipse
				cx="0"
				cy="-21"
				rx="4"
				ry="6"
				fill="#ffd23f"
				stroke="#7a5707"
				stroke-width="1.5"
				transform={`rotate(${ang} 0 -12)`}
			/>
		{/each}
		<circle cx="0" cy="-12" r="7" fill="#6b3e14" stroke="#42260b" stroke-width="2" />
		<polygon points="-13,3 13,3 9,22 -9,22" fill="#d97b59" stroke="#632f1c" stroke-width="2.8" />
	{/if}
{:else if category === 'shirt'}
	{#if variant === 0}
		<!-- Folded T-shirt -->
		<path
			d="M-12 -18 L-5 -18 Q0 -11 5 -18 L12 -18 L24 -8 L17 1 L12 -3 L12 20 L-12 20 L-12 -3 L-17 1 L-24 -8 Z"
			fill="#5ab2e6"
			stroke="#1b4d6e"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<line
			x1="-10"
			y1="6"
			x2="10"
			y2="6"
			stroke="#bce3fa"
			stroke-width="3.5"
			stroke-linecap="round"
		/>
	{:else if variant === 1}
		<!-- Baseball cap -->
		<path d="M-18 6 C-18 -14 14 -14 16 6 Z" fill="#3fa2d6" stroke="#1b4d6e" stroke-width="3" />
		<path
			d="M-18 6 C-6 6 16 5 25 11 C24 16 6 14 -18 11 Z"
			fill="#2c84b3"
			stroke="#1b4d6e"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<circle cx="-1" cy="-10" r="3" fill="#ffd166" stroke="#1b4d6e" stroke-width="2" />
	{:else if variant === 2}
		<!-- Folded sweater -->
		<rect
			x="-19"
			y="-15"
			width="38"
			height="30"
			rx="7"
			fill="#6cc1ed"
			stroke="#1b4d6e"
			stroke-width="3"
		/>
		<path d="M-19 -2 L19 -2" stroke="#1b4d6e" stroke-width="2.5" />
		<path
			d="M-12 -15 L0 -7 L12 -15"
			fill="none"
			stroke="#fff"
			stroke-width="3"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	{:else if variant === 3}
		<!-- Knitted beanie -->
		<circle cx="0" cy="-20" r="6" fill="#fff" stroke="#1b4d6e" stroke-width="2.5" />
		<path d="M-18 10 C-18 -14 18 -14 18 10 Z" fill="#3fa2d6" stroke="#1b4d6e" stroke-width="3" />
		<rect
			x="-21"
			y="6"
			width="42"
			height="11"
			rx="5"
			fill="#7cc7f0"
			stroke="#1b4d6e"
			stroke-width="2.8"
		/>
		<line x1="-11" y1="7" x2="-11" y2="16" stroke="#1b4d6e" stroke-width="1.8" />
		<line x1="0" y1="7" x2="0" y2="16" stroke="#1b4d6e" stroke-width="1.8" />
		<line x1="11" y1="7" x2="11" y2="16" stroke="#1b4d6e" stroke-width="1.8" />
	{:else if variant === 4}
		<!-- Striped scarf -->
		<path
			d="M-20 -10 L14 -10 C22 -10 22 4 14 4 L-14 4 Z"
			fill="#5ab2e6"
			stroke="#1b4d6e"
			stroke-width="2.8"
		/>
		<path
			d="M4 2 L16 2 L16 21 L4 21 Z"
			fill="#3b95c9"
			stroke="#1b4d6e"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<line x1="5" y1="10" x2="15" y2="10" stroke="#fff" stroke-width="3" />
		<line x1="-10" y1="-9" x2="-10" y2="3" stroke="#fff" stroke-width="3.5" />
		<line x1="0" y1="-9" x2="0" y2="3" stroke="#ffd166" stroke-width="3.5" />
	{:else}
		<!-- Cozy mitten -->
		<path
			d="M-12 10 L-12 -8 C-12 -22 12 -22 12 -8 L12 10 Z"
			fill="#55b5e8"
			stroke="#1b4d6e"
			stroke-width="3"
		/>
		<path
			d="M12 0 C22 -2 22 10 12 11 Z"
			fill="#55b5e8"
			stroke="#1b4d6e"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<rect
			x="-15"
			y="10"
			width="30"
			height="9"
			rx="4"
			fill="#fff"
			stroke="#1b4d6e"
			stroke-width="2.5"
		/>
		<circle cx="0" cy="-7" r="3" fill="#fff" />
	{/if}
{:else if category === 'brush'}
	{#if variant === 0}
		<!-- Hairbrush -->
		<rect
			x="-5"
			y="4"
			width="10"
			height="20"
			rx="5"
			fill="#9b6ad6"
			stroke="#422469"
			stroke-width="3"
		/>
		<ellipse cx="0" cy="-10" rx="13" ry="15" fill="#b489eb" stroke="#422469" stroke-width="3" />
		<ellipse cx="0" cy="-10" rx="8" ry="10" fill="#e9d8fd" stroke="#6d43a3" stroke-width="1.8" />
		<circle cx="-3" cy="-13" r="1.4" fill="#422469" />
		<circle cx="3" cy="-13" r="1.4" fill="#422469" />
		<circle cx="0" cy="-7" r="1.4" fill="#422469" />
	{:else if variant === 1}
		<!-- Comb -->
		<rect
			x="-22"
			y="-12"
			width="44"
			height="10"
			rx="4"
			fill="#a879e3"
			stroke="#422469"
			stroke-width="2.8"
		/>
		{#each [-17, -10, -3, 4, 11, 17] as x (x)}
			<line
				x1={x}
				y1="-2"
				x2={x}
				y2="14"
				stroke="#422469"
				stroke-width="4"
				stroke-linecap="round"
			/>
			<line
				x1={x}
				y1="-2"
				x2={x}
				y2="13"
				stroke="#c39cf2"
				stroke-width="1.8"
				stroke-linecap="round"
			/>
		{/each}
	{:else if variant === 2}
		<!-- Toothbrush -->
		<g transform="rotate(-32)">
			<rect
				x="-4"
				y="-24"
				width="8"
				height="48"
				rx="4"
				fill="#b489eb"
				stroke="#422469"
				stroke-width="2.8"
			/>
			<rect
				x="4"
				y="-22"
				width="9"
				height="15"
				rx="2"
				fill="#ffffff"
				stroke="#422469"
				stroke-width="2.2"
			/>
			<line x1="8" y1="-17" x2="12" y2="-17" stroke="#b489eb" stroke-width="2" />
			<line x1="8" y1="-12" x2="12" y2="-12" stroke="#b489eb" stroke-width="2" />
		</g>
	{:else if variant === 3}
		<!-- Pump soap bottle -->
		<path
			d="M-8 -18 L8 -18 M0 -18 L0 -10"
			stroke="#422469"
			stroke-width="4"
			stroke-linecap="round"
		/>
		<rect
			x="-14"
			y="-10"
			width="28"
			height="32"
			rx="8"
			fill="#b892eb"
			stroke="#422469"
			stroke-width="3"
		/>
		<rect
			x="-9"
			y="0"
			width="18"
			height="13"
			rx="3"
			fill="#f7f0ff"
			stroke="#422469"
			stroke-width="2"
		/>
		<circle cx="0" cy="6.5" r="3" fill="#9b62d6" />
	{:else if variant === 4}
		<!-- Hand mirror -->
		<rect
			x="-4"
			y="6"
			width="8"
			height="17"
			rx="4"
			fill="#9b62d6"
			stroke="#422469"
			stroke-width="2.8"
		/>
		<circle cx="0" cy="-8" r="16" fill="#b489eb" stroke="#422469" stroke-width="3" />
		<circle cx="0" cy="-8" r="11" fill="#d9f0fc" stroke="#422469" stroke-width="2" />
		<line
			x1="-6"
			y1="-13"
			x2="-2"
			y2="-9"
			stroke="#fff"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	{:else}
		<!-- Lotion / lip balm tube -->
		<polygon
			points="-12,-18 12,-18 8,14 -8,14"
			fill="#c8a8f0"
			stroke="#422469"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<rect
			x="-7"
			y="14"
			width="14"
			height="8"
			rx="2"
			fill="#7c4fb5"
			stroke="#422469"
			stroke-width="2.5"
		/>
		<line x1="-12" y1="-12" x2="12" y2="-12" stroke="#422469" stroke-width="2" />
		<circle cx="0" cy="-1" r="4" fill="#fff" />
	{/if}
{:else if category === 'shoe'}
	{#if variant === 0}
		<!-- High-top sneaker -->
		<path
			d="M-20 14 L22 14 C25 14 25 4 14 2 L4 -2 L-4 -18 L-18 -18 L-20 14 Z"
			fill="#c47a4e"
			stroke="#4d2914"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-20"
			y="10"
			width="44"
			height="7"
			rx="3"
			fill="#fffaf0"
			stroke="#4d2914"
			stroke-width="2.5"
		/>
		<line x1="-6" y1="-10" x2="2" y2="-8" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
		<line x1="-4" y1="-3" x2="5" y2="-1" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
	{:else if variant === 1}
		<!-- Fuzzy slipper -->
		<path
			d="M-22 10 C-22 -6 4 -10 18 4 C24 10 22 18 12 18 L-16 18 C-21 18 -22 14 -22 10 Z"
			fill="#e6a073"
			stroke="#4d2914"
			stroke-width="3"
		/>
		<ellipse cx="-8" cy="-4" rx="11" ry="7" fill="#fff6eb" stroke="#4d2914" stroke-width="2.5" />
		<circle cx="11" cy="7" r="3" fill="#fff6eb" />
	{:else if variant === 2}
		<!-- Yellow rain boot -->
		<path
			d="M-14 -22 L6 -22 L6 4 L19 6 C25 7 25 20 14 20 L-16 20 L-16 -20 Z"
			fill="#f2c14e"
			stroke="#5e4309"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<rect
			x="-15"
			y="-22"
			width="22"
			height="7"
			rx="2"
			fill="#d9941a"
			stroke="#5e4309"
			stroke-width="2.4"
		/>
		<rect
			x="-16"
			y="15"
			width="38"
			height="6"
			rx="2"
			fill="#4a3728"
			stroke="#2e2117"
			stroke-width="2"
		/>
	{:else if variant === 3}
		<!-- Beach flip-flop -->
		<ellipse cx="0" cy="0" rx="14" ry="23" fill="#e89a68" stroke="#4d2914" stroke-width="3" />
		<path
			d="M-11 2 Q0 -14 11 2"
			fill="none"
			stroke="#2e9bd6"
			stroke-width="4.5"
			stroke-linecap="round"
		/>
		<circle cx="0" cy="-7" r="2.8" fill="#4d2914" />
	{:else if variant === 4}
		<!-- Roller skate -->
		<path
			d="M-18 -18 L2 -18 L6 -1 L18 2 C22 4 22 10 14 10 L-18 10 Z"
			fill="#d9875e"
			stroke="#4d2914"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<circle cx="-11" cy="17" r="5.5" fill="#4ecdc4" stroke="#184d49" stroke-width="2.4" />
		<circle cx="11" cy="17" r="5.5" fill="#4ecdc4" stroke="#184d49" stroke-width="2.4" />
		<line x1="-18" y1="12" x2="18" y2="12" stroke="#4d2914" stroke-width="3" />
	{:else}
		<!-- Ballet flat with bow -->
		<path
			d="M-23 6 C-22 18 18 20 23 10 C24 3 16 0 6 4 C-4 8 -14 2 -23 6 Z"
			fill="#b86b4b"
			stroke="#4d2914"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<circle cx="12" cy="3" r="3" fill="#ff8fa3" stroke="#4d2914" stroke-width="1.8" />
		<path d="M6 0 L12 3 L6 6 Z" fill="#ff8fa3" stroke="#4d2914" stroke-width="1.5" />
	{/if}
{:else if category === 'craft'}
	{#if variant === 0}
		<!-- Wooden paint palette -->
		<ellipse cx="0" cy="0" rx="22" ry="18" fill="#e6b88a" stroke="#6b3e14" stroke-width="3" />
		<circle cx="10" cy="6" r="4.5" fill="#fffaf4" stroke="#6b3e14" stroke-width="2" />
		<circle cx="-10" cy="-6" r="4" fill="#ef476f" />
		<circle cx="1" cy="-10" r="4" fill="#ffd166" />
		<circle cx="12" cy="-5" r="3.6" fill="#06d6a0" />
		<circle cx="-10" cy="6" r="4" fill="#118ab2" />
	{:else if variant === 1}
		<!-- Chunky crayon -->
		<g transform="rotate(-38)">
			<rect
				x="-8"
				y="-12"
				width="16"
				height="32"
				rx="2"
				fill="#e04c96"
				stroke="#5e173c"
				stroke-width="2.8"
			/>
			<polygon
				points="-8,-12 8,-12 2,-24 -2,-24"
				fill="#ff7cb8"
				stroke="#5e173c"
				stroke-width="2.6"
				stroke-linejoin="round"
			/>
			<rect x="-8" y="-4" width="16" height="14" fill="#fff0f6" stroke="#5e173c" stroke-width="2" />
			<ellipse cx="0" cy="3" rx="5" ry="3.2" fill="#e04c96" />
		</g>
	{:else if variant === 2}
		<!-- Craft scissors -->
		<line
			x1="-8"
			y1="6"
			x2="12"
			y2="-20"
			stroke="#7d8c99"
			stroke-width="5"
			stroke-linecap="round"
		/>
		<line
			x1="8"
			y1="6"
			x2="-12"
			y2="-20"
			stroke="#9aa8b5"
			stroke-width="5"
			stroke-linecap="round"
		/>
		<circle cx="0" cy="-4" r="3" fill="#424a52" />
		<circle cx="-11" cy="12" r="8" fill="none" stroke="#e04c96" stroke-width="5" />
		<circle cx="11" cy="12" r="8" fill="none" stroke="#e04c96" stroke-width="5" />
	{:else if variant === 3}
		<!-- Roll of tape -->
		<circle cx="0" cy="0" r="20" fill="#ffd9a0" stroke="#6b4423" stroke-width="3" />
		<circle cx="0" cy="0" r="9" fill="#e89cb8" stroke="#6b4423" stroke-width="2.5" />
		<rect
			x="8"
			y="-18"
			width="14"
			height="9"
			rx="2"
			fill="#fff3d6"
			stroke="#6b4423"
			stroke-width="2"
			transform="rotate(20 15 -14)"
		/>
	{:else if variant === 4}
		<!-- Yarn ball with needles -->
		<line
			x1="-22"
			y1="-16"
			x2="20"
			y2="14"
			stroke="#a87c54"
			stroke-width="4"
			stroke-linecap="round"
		/>
		<circle cx="0" cy="2" r="17" fill="#e86ca8" stroke="#661c40" stroke-width="3" />
		<path d="M-12 -5 Q0 4 13 -6" fill="none" stroke="#a8326b" stroke-width="2.5" />
		<path d="M-14 6 Q0 14 14 4" fill="none" stroke="#a8326b" stroke-width="2.5" />
		<path d="M-6 -14 Q2 2 -6 17" fill="none" stroke="#ffc2e0" stroke-width="2.5" />
	{:else}
		<!-- Glue stick -->
		<rect
			x="-11"
			y="-14"
			width="22"
			height="32"
			rx="4"
			fill="#fff6f9"
			stroke="#5e173c"
			stroke-width="2.8"
		/>
		<rect
			x="-11"
			y="-22"
			width="22"
			height="10"
			rx="3"
			fill="#e04c96"
			stroke="#5e173c"
			stroke-width="2.8"
		/>
		<rect
			x="-11"
			y="13"
			width="22"
			height="8"
			rx="3"
			fill="#df4e9a"
			stroke="#5e173c"
			stroke-width="2.6"
		/>
		<rect x="-6" y="-6" width="12" height="12" rx="2" fill="#ffd166" />
	{/if}
{:else if category === 'tech'}
	{#if variant === 0}
		<!-- Game controller -->
		<path
			d="M-14 -10 L14 -10 C22 -10 25 14 16 16 C10 17 7 8 4 8 L-4 8 C-7 8 -10 17 -16 16 C-25 14 -22 -10 -14 -10 Z"
			fill="#5a768e"
			stroke="#203140"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<path d="M-12 -3 L-12 5 M-16 1 L-8 1" stroke="#fff" stroke-width="3" stroke-linecap="round" />
		<circle cx="10" cy="-2" r="2.4" fill="#ff8fa3" />
		<circle cx="15" cy="2" r="2.4" fill="#ffd166" />
		<circle cx="10" cy="6" r="2.4" fill="#4ecdc4" />
	{:else if variant === 1}
		<!-- Retro camera -->
		<rect
			x="-21"
			y="-12"
			width="42"
			height="30"
			rx="6"
			fill="#637e96"
			stroke="#203140"
			stroke-width="3"
		/>
		<rect
			x="-8"
			y="-18"
			width="16"
			height="7"
			rx="2"
			fill="#4b6378"
			stroke="#203140"
			stroke-width="2.5"
		/>
		<circle cx="2" cy="3" r="10" fill="#dfe8f0" stroke="#203140" stroke-width="2.8" />
		<circle cx="2" cy="3" r="5" fill="#2c4459" />
		<circle cx="14" cy="-6" r="2.6" fill="#ffd166" />
	{:else if variant === 2}
		<!-- Smartphone -->
		<rect
			x="-14"
			y="-23"
			width="28"
			height="46"
			rx="6"
			fill="#3a4e61"
			stroke="#182530"
			stroke-width="3"
		/>
		<rect
			x="-10"
			y="-17"
			width="20"
			height="32"
			rx="2"
			fill="#89c4f4"
			stroke="#182530"
			stroke-width="2"
		/>
		<circle cx="0" cy="19" r="2" fill="#cfdbe6" />
		<rect x="-7" y="-13" width="6" height="6" rx="1.5" fill="#ff8fa3" />
		<rect x="1" y="-13" width="6" height="6" rx="1.5" fill="#ffd166" />
	{:else if variant === 3}
		<!-- Over-ear headphones -->
		<path
			d="M-16 4 C-16 -22 16 -22 16 4"
			fill="none"
			stroke="#203140"
			stroke-width="5.5"
			stroke-linecap="round"
		/>
		<rect
			x="-22"
			y="-2"
			width="10"
			height="20"
			rx="5"
			fill="#5a768e"
			stroke="#203140"
			stroke-width="2.8"
		/>
		<rect
			x="12"
			y="-2"
			width="10"
			height="20"
			rx="5"
			fill="#5a768e"
			stroke="#203140"
			stroke-width="2.8"
		/>
	{:else if variant === 4}
		<!-- Cassette tape -->
		<rect
			x="-22"
			y="-15"
			width="44"
			height="30"
			rx="4"
			fill="#4b6378"
			stroke="#182530"
			stroke-width="3"
		/>
		<rect
			x="-17"
			y="-10"
			width="34"
			height="14"
			rx="2"
			fill="#fff5d4"
			stroke="#182530"
			stroke-width="2"
		/>
		<circle cx="-9" cy="-3" r="4" fill="#304152" stroke="#182530" stroke-width="1.5" />
		<circle cx="9" cy="-3" r="4" fill="#304152" stroke="#182530" stroke-width="1.5" />
		<polygon points="-14,15 14,15 10,8 -10,8" fill="#2c3e4f" />
	{:else}
		<!-- Smartwatch -->
		<rect
			x="-7"
			y="-24"
			width="14"
			height="48"
			rx="4"
			fill="#5a768e"
			stroke="#182530"
			stroke-width="2.5"
		/>
		<rect
			x="-14"
			y="-13"
			width="28"
			height="26"
			rx="7"
			fill="#2d3e4f"
			stroke="#182530"
			stroke-width="3"
		/>
		<rect x="-10" y="-9" width="20" height="18" rx="4" fill="#8fd6c6" />
		<line x1="0" y1="0" x2="0" y2="-5" stroke="#182530" stroke-width="2.2" stroke-linecap="round" />
		<line x1="0" y1="0" x2="5" y2="2" stroke="#182530" stroke-width="2.2" stroke-linecap="round" />
	{/if}
{:else if category === 'dish'}
	{#if variant === 0}
		<!-- Ceramic soup bowl -->
		<path
			d="M-21 -4 L21 -4 C20 15 10 20 0 20 C-10 20 -20 15 -21 -4 Z"
			fill="#e86f68"
			stroke="#66221f"
			stroke-width="3"
		/>
		<ellipse cx="0" cy="-4" rx="21" ry="6" fill="#fff5ed" stroke="#66221f" stroke-width="2.8" />
		<ellipse cx="0" cy="-4" rx="15" ry="3.5" fill="#f5b867" />
		<line
			x1="-10"
			y1="8"
			x2="10"
			y2="8"
			stroke="#fff"
			stroke-width="3"
			stroke-linecap="round"
			opacity="0.7"
		/>
	{:else if variant === 1}
		<!-- Round dinner plate -->
		<circle cx="0" cy="0" r="22" fill="#fffaf5" stroke="#7d2e2a" stroke-width="3" />
		<circle cx="0" cy="0" r="14" fill="none" stroke="#cf3f3f" stroke-width="3" />
		<circle cx="0" cy="0" r="10" fill="#fde5e4" />
	{:else if variant === 2}
		<!-- Cute teapot -->
		<path
			d="M-16 -2 L-24 -8 L-22 4 L-15 8"
			fill="#e05858"
			stroke="#66221f"
			stroke-width="2.6"
			stroke-linejoin="round"
		/>
		<path d="M14 -4 C25 -4 25 12 14 12" fill="none" stroke="#66221f" stroke-width="5" />
		<ellipse cx="0" cy="4" rx="17" ry="15" fill="#e05858" stroke="#66221f" stroke-width="3" />
		<ellipse cx="0" cy="-10" rx="9" ry="4" fill="#fff" stroke="#66221f" stroke-width="2.5" />
		<circle cx="0" cy="-16" r="3.5" fill="#cf3f3f" stroke="#66221f" stroke-width="2.2" />
	{:else if variant === 3}
		<!-- Water bottle -->
		<rect
			x="-10"
			y="-14"
			width="20"
			height="36"
			rx="7"
			fill="#ed7979"
			stroke="#66221f"
			stroke-width="3"
		/>
		<rect
			x="-7"
			y="-23"
			width="14"
			height="9"
			rx="2.5"
			fill="#422a29"
			stroke="#241514"
			stroke-width="2"
		/>
		<rect x="-9" y="0" width="18" height="10" fill="#fff" opacity="0.85" />
	{:else if variant === 4}
		<!-- Honey jar -->
		<rect
			x="-15"
			y="-10"
			width="30"
			height="30"
			rx="9"
			fill="#f7be4f"
			stroke="#6e440c"
			stroke-width="3"
		/>
		<rect
			x="-13"
			y="-18"
			width="26"
			height="9"
			rx="3"
			fill="#cf3f3f"
			stroke="#66221f"
			stroke-width="2.6"
		/>
		<rect
			x="-9"
			y="0"
			width="18"
			height="12"
			rx="3"
			fill="#fffdf5"
			stroke="#6e440c"
			stroke-width="2"
		/>
		<circle cx="0" cy="6" r="2.6" fill="#cf3f3f" />
	{:else}
		<!-- Wooden spoon -->
		<g transform="rotate(-30)">
			<rect
				x="-3.5"
				y="-6"
				width="7"
				height="30"
				rx="3.5"
				fill="#d99b66"
				stroke="#613d1e"
				stroke-width="2.6"
			/>
			<ellipse cx="0" cy="-12" rx="10" ry="12" fill="#e6b07c" stroke="#613d1e" stroke-width="2.8" />
			<ellipse cx="0" cy="-13" rx="5" ry="7" fill="#c9854d" opacity="0.55" />
		</g>
	{/if}
{:else if category === 'music'}
	{#if variant === 0}
		<!-- Vinyl record -->
		<circle cx="0" cy="0" r="22" fill="#32373d" stroke="#181b1f" stroke-width="3" />
		<circle cx="0" cy="0" r="16" fill="none" stroke="#4d555e" stroke-width="1.5" />
		<circle cx="0" cy="0" r="9" fill="#a8c94b" stroke="#181b1f" stroke-width="2" />
		<circle cx="0" cy="0" r="2.5" fill="#fff" />
	{:else if variant === 1}
		<!-- Maraca -->
		<g transform="rotate(28)">
			<rect
				x="-4"
				y="2"
				width="8"
				height="22"
				rx="4"
				fill="#c98e54"
				stroke="#4a3118"
				stroke-width="2.8"
			/>
			<ellipse cx="0" cy="-10" rx="14" ry="15" fill="#9bc23c" stroke="#364a0f" stroke-width="3" />
			<line x1="-13" y1="-10" x2="13" y2="-10" stroke="#ffd166" stroke-width="4" />
			<circle cx="-5" cy="-17" r="2" fill="#ef6c7b" />
			<circle cx="5" cy="-17" r="2" fill="#ef6c7b" />
		</g>
	{:else if variant === 2}
		<!-- Tambourine -->
		<circle cx="0" cy="0" r="20" fill="#f7eed3" stroke="#5c4714" stroke-width="5" />
		<circle cx="0" cy="0" r="15" fill="none" stroke="#76942a" stroke-width="3" />
		{#each [0, 72, 144, 216, 288] as ang (ang)}
			<circle
				cx="0"
				cy="-20"
				r="4"
				fill="#ffd23f"
				stroke="#5c4714"
				stroke-width="1.8"
				transform={`rotate(${ang} 0 0)`}
			/>
		{/each}
	{:else if variant === 3}
		<!-- Mini ukulele -->
		<g transform="rotate(-32)">
			<rect
				x="-3.5"
				y="-24"
				width="7"
				height="24"
				rx="2"
				fill="#8f5f36"
				stroke="#3b2618"
				stroke-width="2.4"
			/>
			<ellipse cx="0" cy="10" rx="13" ry="14" fill="#b5cf57" stroke="#364a0f" stroke-width="3" />
			<circle cx="0" cy="6" r="4.5" fill="#465915" />
			<rect x="-6" y="15" width="12" height="3.5" rx="1.5" fill="#4a3118" />
		</g>
	{:else if variant === 4}
		<!-- Harmonica -->
		<rect
			x="-22"
			y="-9"
			width="44"
			height="18"
			rx="4"
			fill="#dfe6ed"
			stroke="#2c353d"
			stroke-width="2.8"
		/>
		<rect x="-20" y="-1" width="40" height="8" fill="#76942a" stroke="#2c353d" stroke-width="2" />
		{#each [-13, -6, 1, 8, 15] as x (x)}
			<rect x={x - 1.5} y="1" width="3" height="4" fill="#2c353d" />
		{/each}
	{:else}
		<!-- Brass desk bell -->
		<circle cx="0" cy="-16" r="4" fill="#ffd166" stroke="#5c4714" stroke-width="2.4" />
		<path d="M-19 10 C-19 -14 19 -14 19 10 Z" fill="#a8c94b" stroke="#364a0f" stroke-width="3" />
		<rect
			x="-22"
			y="10"
			width="44"
			height="7"
			rx="3"
			fill="#4a3b2c"
			stroke="#261d14"
			stroke-width="2.5"
		/>
		<path
			d="M-10 -2 Q-8 -7 -2 -8"
			fill="none"
			stroke="#eef7cf"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	{/if}
{:else}
	{#if variant === 0}
		<!-- Scented jar candle -->
		<path
			d="M0 -24 C5 -18 5 -11 0 -9 C-5 -11 -5 -18 0 -24 Z"
			fill="#ffbe3b"
			stroke="#8c540b"
			stroke-width="2"
		/>
		<rect
			x="-15"
			y="-6"
			width="30"
			height="28"
			rx="7"
			fill="#d99cb4"
			stroke="#5e2c41"
			stroke-width="3"
		/>
		<rect
			x="-10"
			y="3"
			width="20"
			height="12"
			rx="3"
			fill="#fff6fa"
			stroke="#5e2c41"
			stroke-width="1.8"
		/>
		<ellipse cx="0" cy="-6" rx="15" ry="4" fill="#fff0f5" stroke="#5e2c41" stroke-width="2.5" />
	{:else if variant === 1}
		<!-- Throw pillow -->
		<path
			d="M-20 -16 Q0 -11 20 -16 Q15 0 20 16 Q0 11 -20 16 Q-15 0 -20 -16 Z"
			fill="#d68ca8"
			stroke="#5e2c41"
			stroke-width="3"
			stroke-linejoin="round"
		/>
		<circle cx="0" cy="0" r="4" fill="#ffd6e6" stroke="#5e2c41" stroke-width="2" />
	{:else if variant === 2}
		<!-- Classic alarm clock -->
		<circle cx="-14" cy="-16" r="6" fill="#ffd166" stroke="#5e2c41" stroke-width="2.5" />
		<circle cx="14" cy="-16" r="6" fill="#ffd166" stroke="#5e2c41" stroke-width="2.5" />
		<circle cx="0" cy="2" r="18" fill="#c77d9b" stroke="#5e2c41" stroke-width="3" />
		<circle cx="0" cy="2" r="12" fill="#fffaf5" stroke="#5e2c41" stroke-width="2.2" />
		<line x1="0" y1="2" x2="0" y2="-6" stroke="#5e2c41" stroke-width="2.5" stroke-linecap="round" />
		<line x1="0" y1="2" x2="6" y2="5" stroke="#5e2c41" stroke-width="2.5" stroke-linecap="round" />
	{:else if variant === 3}
		<!-- Snow globe -->
		<circle cx="0" cy="-6" r="17" fill="#d9eef9" stroke="#425866" stroke-width="3" />
		<circle cx="-6" cy="-11" r="2.2" fill="#fff" />
		<circle cx="7" cy="-9" r="2" fill="#fff" />
		<circle cx="0" cy="-14" r="1.8" fill="#fff" />
		<polygon points="0,-10 -8,4 8,4" fill="#4ea358" stroke="#225227" stroke-width="1.8" />
		<rect
			x="-13"
			y="9"
			width="26"
			height="12"
			rx="4"
			fill="#b36a88"
			stroke="#5e2c41"
			stroke-width="2.8"
		/>
	{:else if variant === 4}
		<!-- Sleep mask -->
		<path
			d="M-22 -2 C-22 -14 -4 -14 0 -6 C4 -14 22 -14 22 -2 C22 14 8 14 0 8 C-8 14 -22 14 -22 -2 Z"
			fill="#c78ca6"
			stroke="#5e2c41"
			stroke-width="3"
		/>
		<path
			d="M-14 0 Q-10 5 -6 0"
			fill="none"
			stroke="#5e2c41"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
		<path
			d="M6 0 Q10 5 14 0"
			fill="none"
			stroke="#5e2c41"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	{:else}
		<!-- Folded plaid blanket -->
		<rect
			x="-21"
			y="-14"
			width="42"
			height="28"
			rx="6"
			fill="#c77d9b"
			stroke="#5e2c41"
			stroke-width="3"
		/>
		<line x1="-20" y1="0" x2="20" y2="0" stroke="#ffe3ee" stroke-width="4" />
		<line x1="-8" y1="-13" x2="-8" y2="13" stroke="#ffe3ee" stroke-width="3.5" />
		<line x1="8" y1="-13" x2="8" y2="13" stroke="#ffe3ee" stroke-width="3.5" />
		<rect
			x="-21"
			y="6"
			width="42"
			height="8"
			rx="3"
			fill="#a65a79"
			stroke="#5e2c41"
			stroke-width="2.2"
		/>
	{/if}
{/if}
