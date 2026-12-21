<script lang="ts">
	import type { Category } from './tidy.ts';

	let { category, variant = 0 }: { category: Category; variant?: 0 | 1 | 2 } = $props();
</script>

<!-- Crisp illustrated SVG items centred at (0, 0), roughly 60 × 60 -->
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
		<!-- Teal ankle sock -->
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
	{:else}
		<!-- Fuzzy polka sock -->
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
	{:else}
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
		<!-- Stacked paperback -->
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
	{:else}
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
	{:else}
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
	{:else}
		<!-- Choc-chip cookie -->
		<circle cx="0" cy="0" r="21" fill="#e89a4c" stroke="#6b3e14" stroke-width="3" />
		<circle cx="-8" cy="-7" r="3.2" fill="#543018" />
		<circle cx="9" cy="-5" r="3" fill="#543018" />
		<circle cx="-3" cy="8" r="3.4" fill="#543018" />
		<circle cx="10" cy="7" r="2.6" fill="#543018" />
		<circle cx="-13" cy="4" r="2.2" fill="#543018" />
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
	{:else}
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
	{:else}
		<!-- Mini folded sweater -->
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
	{/if}
{:else}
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
	{:else}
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
	{/if}
{/if}
