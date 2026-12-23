<script lang="ts">
	import type { Category, ItemVariant } from './tidy.ts';

	let { category, variant = 0 }: { category: Category; variant?: ItemVariant } = $props();
</script>

<!-- Crisp illustrated SVG items centred at (0, 0), roughly 54 × 54 (12 categories × 4 variants = 48 items) -->
{#if category === 'clothes'}
	{#if variant === 0}
		<!-- T-shirt -->
		<path
			d="M-11 -20 L-5 -20 Q0 -13 5 -20 L11 -20 L25 -9 L18 2 L12 -3 L12 22 L-12 22 L-12 -3 L-18 2 L-25 -9 Z"
			fill="#4da8e0"
			stroke="#1b4d6e"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path
			d="M-6 -20 Q0 -11 6 -20"
			fill="none"
			stroke="#ffffff"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<rect x="-10.5" y="1" width="21" height="5" fill="#ffffff" opacity="0.9" />
		<rect x="-10.5" y="9" width="21" height="4" fill="#ffd166" />
	{:else if variant === 1}
		<!-- Striped crew sock -->
		<path
			d="M-10 -24 L8 -24 L8 2 L20 9 C26 13 23 23 13 24 L-5 22 C-13 21 -14 14 -12 5 Z"
			fill="#ff8fa3"
			stroke="#4a262c"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<rect
			x="-10"
			y="-24"
			width="18"
			height="7"
			rx="2"
			fill="#ffffff"
			stroke="#4a262c"
			stroke-width="2.4"
		/>
		<line x1="-9" y1="-11" x2="7" y2="-11" stroke="#ffffff" stroke-width="3.5" />
		<path d="M-11 7 C-5 7 -4 14 -8 19" fill="#ffd166" stroke="#4a262c" stroke-width="2" />
		<path
			d="M12 7 C19 10 21 17 16 23"
			fill="none"
			stroke="#c94a5f"
			stroke-width="4"
			stroke-linecap="round"
		/>
	{:else if variant === 2}
		<!-- Denim jeans -->
		<path
			d="M-15 -22 L15 -22 L17 22 L4 22 L1 -2 L-1 -2 L-4 22 L-17 22 Z"
			fill="#4a7ab5"
			stroke="#1c3557"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<rect
			x="-15"
			y="-22"
			width="30"
			height="6"
			rx="1.5"
			fill="#3a6499"
			stroke="#1c3557"
			stroke-width="2.4"
		/>
		<circle cx="0" cy="-19" r="1.8" fill="#ffd166" />
		<line x1="0" y1="-16" x2="0" y2="-5" stroke="#1c3557" stroke-width="2" stroke-linecap="round" />
		<path
			d="M-13 -13 Q-8 -9 -6 -15"
			fill="none"
			stroke="#a6c8f0"
			stroke-width="2"
			stroke-linecap="round"
		/>
		<path
			d="M13 -13 Q8 -9 6 -15"
			fill="none"
			stroke="#a6c8f0"
			stroke-width="2"
			stroke-linecap="round"
		/>
	{:else}
		<!-- Summer dress -->
		<path
			d="M-9 -22 L-5 -22 L-4 -14 Q0 -11 4 -14 L5 -22 L9 -22 L11 -6 L21 20 Q0 25 -21 20 L-11 -6 Z"
			fill="#f27d9b"
			stroke="#662238"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<line x1="-11" y1="-4" x2="11" y2="-4" stroke="#ffd166" stroke-width="4" />
		<circle cx="0" cy="-4" r="2.8" fill="#ffffff" stroke="#662238" stroke-width="1.6" />
		<circle cx="-7" cy="9" r="2.2" fill="#fff0f4" />
		<circle cx="6" cy="7" r="2.2" fill="#fff0f4" />
		<circle cx="1" cy="15" r="2.2" fill="#fff0f4" />
	{/if}
{:else if category === 'shoes'}
	{#if variant === 0}
		<!-- Side-profile sneaker -->
		<path
			d="M-21 11 L21 11 C25 11 25 2 14 0 L4 -3 L-4 -17 L-19 -17 L-21 11 Z"
			fill="#d95d4b"
			stroke="#4d1f18"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path d="M11 0 C19 1 23 5 23 11 L10 11 Z" fill="#fffaf0" stroke="#4d1f18" stroke-width="2.2" />
		<rect
			x="-22"
			y="10"
			width="46"
			height="7"
			rx="3"
			fill="#fffaf0"
			stroke="#4d1f18"
			stroke-width="2.6"
		/>
		<line
			x1="-5"
			y1="-11"
			x2="2"
			y2="-9"
			stroke="#ffffff"
			stroke-width="2.6"
			stroke-linecap="round"
		/>
		<line
			x1="-3"
			y1="-5"
			x2="4"
			y2="-3"
			stroke="#ffffff"
			stroke-width="2.6"
			stroke-linecap="round"
		/>
		<path d="M-14 4 L-2 4" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round" />
	{:else if variant === 1}
		<!-- Yellow rain boot -->
		<path
			d="M-14 -22 L5 -22 L5 3 L19 5 C25 7 25 18 14 18 L-16 18 L-16 -20 Z"
			fill="#f5c43d"
			stroke="#5e4309"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<rect
			x="-15"
			y="-22"
			width="21"
			height="6"
			rx="2"
			fill="#d9941a"
			stroke="#5e4309"
			stroke-width="2.4"
		/>
		<path
			d="M-16 15 L22 15 L22 21 L-16 21 Z"
			fill="#4a3728"
			stroke="#261b12"
			stroke-width="2.2"
			stroke-linejoin="round"
		/>
		<circle cx="-11" cy="-12" r="2" fill="#fff5cc" />
		<line
			x1="-10"
			y1="-4"
			x2="-10"
			y2="8"
			stroke="#fff5cc"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
	{:else if variant === 2}
		<!-- Beach flip-flop -->
		<path
			d="M-2 -23 C10 -23 15 -12 13 2 C11 15 8 23 -1 23 C-10 23 -13 14 -12 2 C-11 -12 -12 -23 -2 -23 Z"
			fill="#4ecdc4"
			stroke="#184d49"
			stroke-width="2.8"
		/>
		<path
			d="M-10 2 Q0 -15 10 2"
			fill="none"
			stroke="#ef476f"
			stroke-width="4.5"
			stroke-linecap="round"
		/>
		<line x1="0" y1="-13" x2="0" y2="-7" stroke="#ef476f" stroke-width="4" stroke-linecap="round" />
		<circle cx="0" cy="-7" r="2.8" fill="#ffd166" stroke="#184d49" stroke-width="1.8" />
	{:else}
		<!-- Roller skate -->
		<path
			d="M-17 -20 L2 -20 L6 -2 L18 1 C23 3 22 10 14 10 L-17 10 Z"
			fill="#e8875a"
			stroke="#4d2914"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<line
			x1="-3"
			y1="-13"
			x2="3"
			y2="-11"
			stroke="#ffffff"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<line
			x1="-1"
			y1="-7"
			x2="5"
			y2="-5"
			stroke="#ffffff"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<line x1="-17" y1="12" x2="17" y2="12" stroke="#4d2914" stroke-width="3" />
		<circle cx="-11" cy="18" r="5.5" fill="#4ecdc4" stroke="#184d49" stroke-width="2.4" />
		<circle cx="9" cy="18" r="5.5" fill="#4ecdc4" stroke="#184d49" stroke-width="2.4" />
		<circle cx="-11" cy="18" r="2" fill="#ffffff" />
		<circle cx="9" cy="18" r="2" fill="#ffffff" />
		<rect
			x="17"
			y="13"
			width="5"
			height="6"
			rx="2"
			fill="#ef476f"
			stroke="#4d1f18"
			stroke-width="1.8"
		/>
	{/if}
{:else if category === 'food'}
	{#if variant === 0}
		<!-- Red apple -->
		<path
			d="M0 -13 C-12 -21 -23 -7 -19 9 C-15 22 -5 22 0 18 C5 22 15 22 19 9 C23 -7 12 -21 0 -13 Z"
			fill="#e64c3c"
			stroke="#661c14"
			stroke-width="2.8"
		/>
		<path
			d="M0 -13 Q2 -23 6 -24"
			fill="none"
			stroke="#6e4427"
			stroke-width="3.2"
			stroke-linecap="round"
		/>
		<ellipse
			cx="9"
			cy="-20"
			rx="7"
			ry="4"
			fill="#5cb85c"
			stroke="#245424"
			stroke-width="2"
			transform="rotate(-20 9 -20)"
		/>
		<path
			d="M-11 -4 Q-12 5 -8 9"
			fill="none"
			stroke="#ffb8b0"
			stroke-width="3"
			stroke-linecap="round"
		/>
	{:else if variant === 1}
		<!-- Yellow banana -->
		<path
			d="M-17 -15 C-19 10 -2 23 21 15 C11 10 1 1 -8 -16 Z"
			fill="#ffd84d"
			stroke="#6e5008"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path
			d="M-12 -6 C-11 7 0 15 14 14"
			fill="none"
			stroke="#e0a800"
			stroke-width="2.2"
			stroke-linecap="round"
		/>
		<path d="M-17 -15 L-20 -20 L-11 -21 L-8 -16" fill="#7a542e" stroke="#4a3116" stroke-width="2" />
		<circle cx="21" cy="15" r="2.4" fill="#4a3116" />
	{:else if variant === 2}
		<!-- Frosted donut -->
		<circle cx="0" cy="0" r="21" fill="#e6a96b" stroke="#6e4421" stroke-width="2.8" />
		<path
			d="M-20 -2 C-18 -16 -9 -21 0 -21 C10 -21 18 -15 20 -2 C17 5 11 1 8 6 C4 10 -2 4 -8 7 C-14 9 -18 4 -20 -2 Z"
			fill="#ff8fab"
			stroke="#6e2938"
			stroke-width="2.4"
		/>
		<circle cx="0" cy="0" r="7" fill="#fff6eb" stroke="#6e4421" stroke-width="2.4" />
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
		<rect
			x="-3"
			y="-16"
			width="5"
			height="2.4"
			rx="1.2"
			fill="#ffffff"
			transform="rotate(5 0 -15)"
		/>
	{:else}
		<!-- Pizza slice -->
		<path
			d="M-18 -18 Q0 -25 18 -18 L0 23 Z"
			fill="#ffd24d"
			stroke="#734510"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path
			d="M-20 -17 Q0 -26 20 -17 L17 -10 Q0 -18 -17 -10 Z"
			fill="#d9873d"
			stroke="#734510"
			stroke-width="2.6"
			stroke-linejoin="round"
		/>
		<circle cx="-5" cy="-6" r="4" fill="#d93829" stroke="#731b14" stroke-width="1.6" />
		<circle cx="6" cy="-4" r="3.6" fill="#d93829" stroke="#731b14" stroke-width="1.6" />
		<circle cx="0" cy="7" r="3.8" fill="#d93829" stroke="#731b14" stroke-width="1.6" />
	{/if}
{:else if category === 'drinks'}
	{#if variant === 0}
		<!-- Coffee mug -->
		<path d="M12 -6 C25 -6 25 14 12 14" fill="none" stroke="#184d49" stroke-width="6" />
		<path d="M12 -6 C25 -6 25 14 12 14" fill="none" stroke="#4ecdc4" stroke-width="2.4" />
		<rect
			x="-18"
			y="-13"
			width="31"
			height="34"
			rx="6"
			fill="#3dbbb2"
			stroke="#184d49"
			stroke-width="2.8"
		/>
		<ellipse
			cx="-2.5"
			cy="-13"
			rx="15.5"
			ry="4.8"
			fill="#f7f9f9"
			stroke="#184d49"
			stroke-width="2.4"
		/>
		<ellipse cx="-2.5" cy="-13" rx="10.5" ry="2.6" fill="#6f4e37" />
		<path
			d="M-7 -21 Q-9 -24 -6 -26"
			fill="none"
			stroke="#789996"
			stroke-width="2.2"
			stroke-linecap="round"
		/>
		<path
			d="M1 -20 Q-1 -23 2 -25"
			fill="none"
			stroke="#789996"
			stroke-width="2.2"
			stroke-linecap="round"
		/>
		<path d="M-11 -2 L-11 11" stroke="#96ebe4" stroke-width="3" stroke-linecap="round" />
	{:else if variant === 1}
		<!-- Takeaway coffee cup with sleeve & lid -->
		<polygon
			points="-14,-11 14,-11 10,22 -10,22"
			fill="#fff8ee"
			stroke="#4a311e"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<polygon
			points="-13,-2 13,-2 11.5,10 -11.5,10"
			fill="#d99a62"
			stroke="#4a311e"
			stroke-width="2.2"
		/>
		<circle cx="0" cy="4" r="3.2" fill="#3dbbb2" />
		<rect
			x="-17"
			y="-19"
			width="34"
			height="8"
			rx="3"
			fill="#2fa69e"
			stroke="#184d49"
			stroke-width="2.6"
		/>
		<rect
			x="-10"
			y="-24"
			width="20"
			height="5"
			rx="2"
			fill="#4ecdc4"
			stroke="#184d49"
			stroke-width="2.2"
		/>
	{:else if variant === 2}
		<!-- Sports water bottle -->
		<rect
			x="-5"
			y="-25"
			width="10"
			height="7"
			rx="2"
			fill="#267a74"
			stroke="#14403d"
			stroke-width="2.4"
		/>
		<rect
			x="-8"
			y="-19"
			width="16"
			height="5"
			rx="2"
			fill="#4ecdc4"
			stroke="#14403d"
			stroke-width="2.2"
		/>
		<path
			d="M-8 -14 L8 -14 L12 -7 L12 19 C12 22 9 23 0 23 C-9 23 -12 22 -12 19 L-12 -7 Z"
			fill="#bcebf5"
			stroke="#184d59"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path
			d="M-11 2 Q-5 -1 0 2 Q5 5 11 2 L11 18 C11 20 8 21 0 21 C-8 21 -11 20 -11 18 Z"
			fill="#4cb8db"
		/>
		<line
			x1="-6"
			y1="-5"
			x2="-6"
			y2="14"
			stroke="#ffffff"
			stroke-width="2.6"
			stroke-linecap="round"
			opacity="0.8"
		/>
	{:else}
		<!-- Juice box with bent straw -->
		<path
			d="M3 -11 L3 -22 L15 -24"
			fill="none"
			stroke="#ef476f"
			stroke-width="3.6"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<rect
			x="-14"
			y="-12"
			width="28"
			height="34"
			rx="4"
			fill="#ffb347"
			stroke="#6e3e0c"
			stroke-width="2.8"
		/>
		<rect
			x="-14"
			y="-12"
			width="28"
			height="7"
			rx="2"
			fill="#ffe1a8"
			stroke="#6e3e0c"
			stroke-width="2.2"
		/>
		<circle cx="0" cy="8" r="7" fill="#ff7b29" stroke="#6e3e0c" stroke-width="2" />
		<ellipse cx="3" cy="0" rx="4" ry="2" fill="#4ea358" transform="rotate(-25 3 0)" />
	{/if}
{:else if category === 'books'}
	{#if variant === 0}
		<!-- Hardcover book with pages & bookmark -->
		<rect
			x="-19"
			y="-22"
			width="38"
			height="44"
			rx="4"
			fill="#4e6bc9"
			stroke="#1f2e61"
			stroke-width="2.8"
		/>
		<rect
			x="-19"
			y="-22"
			width="9"
			height="44"
			rx="2"
			fill="#334a99"
			stroke="#1f2e61"
			stroke-width="2.4"
		/>
		<rect
			x="-11"
			y="14"
			width="29"
			height="7"
			rx="2"
			fill="#fff8e8"
			stroke="#1f2e61"
			stroke-width="2.2"
		/>
		<rect
			x="-4"
			y="-13"
			width="17"
			height="11"
			rx="2"
			fill="#fff5d4"
			stroke="#1f2e61"
			stroke-width="2"
		/>
		<path
			d="M5 18 L5 26 L9 23 L13 26 L13 18 Z"
			fill="#ef476f"
			stroke="#1f2e61"
			stroke-width="1.8"
		/>
	{:else if variant === 1}
		<!-- Open book -->
		<path
			d="M-23 -12 Q-11 -18 0 -12 L0 18 Q-11 12 -23 18 Z"
			fill="#fffdf5"
			stroke="#1f2e61"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path
			d="M23 -12 Q11 -18 0 -12 L0 18 Q11 12 23 18 Z"
			fill="#fffdf5"
			stroke="#1f2e61"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path
			d="M-23 18 Q-11 15 0 20 Q11 15 23 18"
			fill="none"
			stroke="#4e6bc9"
			stroke-width="4"
			stroke-linecap="round"
		/>
		<line
			x1="-18"
			y1="-5"
			x2="-5"
			y2="-5"
			stroke="#7d95db"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<line
			x1="-18"
			y1="2"
			x2="-5"
			y2="2"
			stroke="#7d95db"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<line
			x1="-18"
			y1="9"
			x2="-8"
			y2="9"
			stroke="#7d95db"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<line
			x1="5"
			y1="-5"
			x2="18"
			y2="-5"
			stroke="#7d95db"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<line x1="5" y1="2" x2="18" y2="2" stroke="#7d95db" stroke-width="2.4" stroke-linecap="round" />
		<line x1="5" y1="9" x2="15" y2="9" stroke="#7d95db" stroke-width="2.4" stroke-linecap="round" />
	{:else if variant === 2}
		<!-- Spiral notebook -->
		<rect
			x="-15"
			y="-22"
			width="34"
			height="44"
			rx="4"
			fill="#6e8ce0"
			stroke="#1f2e61"
			stroke-width="2.8"
		/>
		<rect
			x="-8"
			y="-14"
			width="21"
			height="28"
			rx="2"
			fill="#fffdf7"
			stroke="#1f2e61"
			stroke-width="2"
		/>
		{#each [-15, -5, 5, 15] as y (y)}
			<rect
				x="-21"
				y={y - 2.5}
				width="10"
				height="5"
				rx="2.5"
				fill="#dfe4f5"
				stroke="#1f2e61"
				stroke-width="2"
			/>
		{/each}
		<line
			x1="-3"
			y1="-6"
			x2="8"
			y2="-6"
			stroke="#8da6eb"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<line x1="-3" y1="1" x2="8" y2="1" stroke="#8da6eb" stroke-width="2.4" stroke-linecap="round" />
		<line x1="-3" y1="8" x2="5" y2="8" stroke="#8da6eb" stroke-width="2.4" stroke-linecap="round" />
	{:else}
		<!-- Stack of 3 books -->
		<rect
			x="-21"
			y="6"
			width="42"
			height="14"
			rx="3"
			fill="#4e6bc9"
			stroke="#1f2e61"
			stroke-width="2.6"
		/>
		<rect x="-15" y="9" width="33" height="8" rx="1.5" fill="#fff8e8" />
		<rect
			x="-18"
			y="-7"
			width="38"
			height="13"
			rx="3"
			fill="#e05a5a"
			stroke="#5e1b1b"
			stroke-width="2.6"
		/>
		<rect x="-12" y="-4" width="29" height="7" rx="1.5" fill="#fff8e8" />
		<rect
			x="-20"
			y="-20"
			width="36"
			height="13"
			rx="3"
			fill="#4ea358"
			stroke="#1f4d24"
			stroke-width="2.6"
		/>
		<rect x="-14" y="-17" width="27" height="7" rx="1.5" fill="#fff8e8" />
	{/if}
{:else if category === 'toys'}
	{#if variant === 0}
		<!-- Rubber duck -->
		<ellipse cx="1" cy="8" rx="20" ry="13" fill="#ffd23f" stroke="#755306" stroke-width="2.8" />
		<circle cx="-9" cy="-9" r="11" fill="#ffd23f" stroke="#755306" stroke-width="2.8" />
		<path
			d="M-24 -9 L-16 -12 L-16 -5 Z"
			fill="#f77f00"
			stroke="#755306"
			stroke-width="2.4"
			stroke-linejoin="round"
		/>
		<circle cx="-12" cy="-11" r="2.2" fill="#2d1e04" />
		<path
			d="M-1 7 Q8 2 14 9"
			fill="none"
			stroke="#d99a00"
			stroke-width="3"
			stroke-linecap="round"
		/>
	{:else if variant === 1}
		<!-- Teddy bear -->
		<circle cx="-13" cy="-14" r="7" fill="#c98e54" stroke="#593818" stroke-width="2.6" />
		<circle cx="13" cy="-14" r="7" fill="#c98e54" stroke="#593818" stroke-width="2.6" />
		<circle cx="-13" cy="-14" r="3.4" fill="#f4d5a6" />
		<circle cx="13" cy="-14" r="3.4" fill="#f4d5a6" />
		<circle cx="0" cy="-2" r="17" fill="#c98e54" stroke="#593818" stroke-width="2.8" />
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
		<path d="M-8 16 L0 19 L-8 22 Z" fill="#ef476f" stroke="#593818" stroke-width="1.6" />
		<path d="M8 16 L0 19 L8 22 Z" fill="#ef476f" stroke="#593818" stroke-width="1.6" />
		<circle cx="0" cy="19" r="2.5" fill="#ffd166" stroke="#593818" stroke-width="1.5" />
	{:else if variant === 2}
		<!-- Toy car -->
		<path
			d="M-12 -14 L8 -14 L15 -2 L24 0 L24 12 L-24 12 L-24 0 L-17 -2 Z"
			fill="#f4b92e"
			stroke="#664506"
			stroke-width="2.8"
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
		<circle cx="-13" cy="12" r="6" fill="#3a3d45" stroke="#1e2024" stroke-width="2.4" />
		<circle cx="13" cy="12" r="6" fill="#3a3d45" stroke="#1e2024" stroke-width="2.4" />
		<circle cx="-13" cy="12" r="2.2" fill="#e5e8ef" />
		<circle cx="13" cy="12" r="2.2" fill="#e5e8ef" />
	{:else}
		<!-- Rocket ship -->
		<path
			d="M0 -24 C10 -12 12 2 10 14 L-10 14 C-12 2 -10 -12 0 -24 Z"
			fill="#fff5d4"
			stroke="#593c06"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path d="M-6 -14 Q0 -11 6 -14 L0 -24 Z" fill="#ef476f" stroke="#593c06" stroke-width="2" />
		<path d="M-10 4 L-20 16 L-10 14 Z" fill="#ef476f" stroke="#593c06" stroke-width="2.4" />
		<path d="M10 4 L20 16 L10 14 Z" fill="#ef476f" stroke="#593c06" stroke-width="2.4" />
		<circle cx="0" cy="-2" r="5.5" fill="#73c6f0" stroke="#593c06" stroke-width="2.4" />
		<path d="M-5 14 L0 25 L5 14 Z" fill="#f77f00" stroke="#593c06" stroke-width="2" />
	{/if}
{:else if category === 'plants'}
	{#if variant === 0}
		<!-- Potted fern -->
		<ellipse
			cx="-11"
			cy="-9"
			rx="10"
			ry="6"
			fill="#5cb866"
			stroke="#1f4f25"
			stroke-width="2.4"
			transform="rotate(-35 -11 -9)"
		/>
		<ellipse
			cx="11"
			cy="-9"
			rx="10"
			ry="6"
			fill="#5cb866"
			stroke="#1f4f25"
			stroke-width="2.4"
			transform="rotate(35 11 -9)"
		/>
		<ellipse cx="0" cy="-16" rx="7" ry="11" fill="#73cf7d" stroke="#1f4f25" stroke-width="2.4" />
		<polygon
			points="-14,0 14,0 10,23 -10,23"
			fill="#d97b59"
			stroke="#632f1c"
			stroke-width="2.8"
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
			stroke-width="2.4"
		/>
	{:else if variant === 1}
		<!-- Potted cactus with flower -->
		<path
			d="M-7 2 L-7 -17 C-7 -24 7 -24 7 -17 L7 2 Z"
			fill="#4fa85b"
			stroke="#1f4f25"
			stroke-width="2.8"
		/>
		<path
			d="M-7 -5 L-15 -5 C-18 -5 -18 -13 -15 -13 L-12 -13 L-12 -9 L-7 -9"
			fill="#4fa85b"
			stroke="#1f4f25"
			stroke-width="2.4"
			stroke-linejoin="round"
		/>
		<path
			d="M7 -8 L15 -8 C18 -8 18 -16 15 -16 L12 -16 L12 -12 L7 -12"
			fill="#4fa85b"
			stroke="#1f4f25"
			stroke-width="2.4"
			stroke-linejoin="round"
		/>
		<circle cx="0" cy="-23" r="4" fill="#ff758f" stroke="#752334" stroke-width="1.8" />
		<polygon points="-13,1 13,1 10,22 -10,22" fill="#e28765" stroke="#632f1c" stroke-width="2.8" />
	{:else if variant === 2}
		<!-- Potted sunflower -->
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
	{:else}
		<!-- Potted tulip -->
		<line x1="0" y1="0" x2="0" y2="-14" stroke="#2e6f35" stroke-width="4" stroke-linecap="round" />
		<path d="M0 0 Q-12 -3 -12 -12 Q-4 -10 0 0 Z" fill="#5cb866" stroke="#1f4f25" stroke-width="2" />
		<path d="M0 0 Q12 -3 12 -12 Q4 -10 0 0 Z" fill="#5cb866" stroke="#1f4f25" stroke-width="2" />
		<path
			d="M-9 -15 C-9 -26 -2 -25 0 -20 C2 -25 9 -26 9 -15 C9 -8 -9 -8 -9 -15 Z"
			fill="#ff758f"
			stroke="#752334"
			stroke-width="2.4"
		/>
		<polygon points="-13,1 13,1 9,22 -9,22" fill="#d9a16c" stroke="#614223" stroke-width="2.8" />
		<rect
			x="-15"
			y="-4"
			width="30"
			height="6"
			rx="2.5"
			fill="#e8b684"
			stroke="#614223"
			stroke-width="2.4"
		/>
	{/if}
{:else if category === 'tech'}
	{#if variant === 0}
		<!-- Game controller -->
		<path
			d="M-14 -10 L14 -10 C22 -10 25 14 16 16 C10 17 7 8 4 8 L-4 8 C-7 8 -10 17 -16 16 C-25 14 -22 -10 -14 -10 Z"
			fill="#5a768e"
			stroke="#1c2b38"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<path
			d="M-12 -3 L-12 5 M-16 1 L-8 1"
			stroke="#ffffff"
			stroke-width="3"
			stroke-linecap="round"
		/>
		<circle cx="10" cy="-2" r="2.4" fill="#ff8fa3" />
		<circle cx="15" cy="2" r="2.4" fill="#ffd166" />
		<circle cx="10" cy="6" r="2.4" fill="#4ecdc4" />
	{:else if variant === 1}
		<!-- Camera -->
		<rect
			x="-21"
			y="-11"
			width="42"
			height="29"
			rx="6"
			fill="#637e96"
			stroke="#1c2b38"
			stroke-width="2.8"
		/>
		<rect
			x="-8"
			y="-18"
			width="16"
			height="8"
			rx="2.5"
			fill="#4b6378"
			stroke="#1c2b38"
			stroke-width="2.4"
		/>
		<circle cx="1" cy="3" r="10" fill="#dfe8f0" stroke="#1c2b38" stroke-width="2.6" />
		<circle cx="1" cy="3" r="5" fill="#2c4459" />
		<circle cx="-1" cy="1" r="1.6" fill="#ffffff" />
		<circle cx="14" cy="-5" r="2.6" fill="#ffd166" />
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
			stroke-width="2.8"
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
		<line
			x1="-4"
			y1="19"
			x2="4"
			y2="19"
			stroke="#cfdbe6"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<rect x="-7" y="-13" width="6" height="6" rx="1.5" fill="#ff8fa3" />
		<rect x="1" y="-13" width="6" height="6" rx="1.5" fill="#ffd166" />
		<rect x="-7" y="-4" width="6" height="6" rx="1.5" fill="#4ecdc4" />
		<rect x="1" y="-4" width="6" height="6" rx="1.5" fill="#ffffff" />
	{:else}
		<!-- Open laptop -->
		<rect
			x="-18"
			y="-20"
			width="36"
			height="24"
			rx="3.5"
			fill="#3a4e61"
			stroke="#182530"
			stroke-width="2.8"
		/>
		<rect x="-14" y="-16" width="28" height="16" rx="1.5" fill="#89c4f4" />
		<line
			x1="-10"
			y1="-11"
			x2="4"
			y2="-11"
			stroke="#ffffff"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<line
			x1="-10"
			y1="-6"
			x2="9"
			y2="-6"
			stroke="#d9f0ff"
			stroke-width="2.4"
			stroke-linecap="round"
		/>
		<polygon
			points="-20,4 20,4 25,18 -25,18"
			fill="#9ab0c2"
			stroke="#182530"
			stroke-width="2.8"
			stroke-linejoin="round"
		/>
		<line
			x1="-14"
			y1="9"
			x2="14"
			y2="9"
			stroke="#3a4e61"
			stroke-width="2.2"
			stroke-linecap="round"
		/>
		<rect x="-5" y="12" width="10" height="3.5" rx="1" fill="#5a768e" />
	{/if}
{:else if category === 'music'}
	{#if variant === 0}
		<!-- Acoustic guitar -->
		<g transform="rotate(-38)">
			<rect
				x="-3.5"
				y="-25"
				width="7"
				height="23"
				rx="2"
				fill="#8f5f36"
				stroke="#3b2618"
				stroke-width="2.4"
			/>
			<rect
				x="-5.5"
				y="-27"
				width="11"
				height="6"
				rx="2"
				fill="#5e3a1c"
				stroke="#3b2618"
				stroke-width="2"
			/>
			<circle cx="0" cy="1" r="9.5" fill="#d9944e" stroke="#4a2c11" stroke-width="2.6" />
			<circle cx="0" cy="13" r="12.5" fill="#d9944e" stroke="#4a2c11" stroke-width="2.6" />
			<circle cx="0" cy="1" r="8.2" fill="#d9944e" />
			<circle cx="0" cy="5" r="4.2" fill="#4a2c11" />
			<rect x="-5.5" y="15" width="11" height="3" rx="1.2" fill="#4a2c11" />
			<line x1="-1" y1="-21" x2="-1" y2="15" stroke="#fff3d4" stroke-width="1" />
			<line x1="1" y1="-21" x2="1" y2="15" stroke="#fff3d4" stroke-width="1" />
		</g>
	{:else if variant === 1}
		<!-- Vinyl record -->
		<circle cx="0" cy="0" r="22" fill="#2d3138" stroke="#14171a" stroke-width="2.8" />
		<circle cx="0" cy="0" r="16.5" fill="none" stroke="#4d555e" stroke-width="1.5" />
		<circle cx="0" cy="0" r="12.5" fill="none" stroke="#4d555e" stroke-width="1.3" />
		<circle cx="0" cy="0" r="8.5" fill="#a8c94b" stroke="#14171a" stroke-width="2" />
		<circle cx="0" cy="0" r="2.5" fill="#ffffff" />
	{:else if variant === 2}
		<!-- Toy drum with crossed drumsticks -->
		<line
			x1="-18"
			y1="-22"
			x2="10"
			y2="-8"
			stroke="#c98e54"
			stroke-width="3.6"
			stroke-linecap="round"
		/>
		<line
			x1="18"
			y1="-22"
			x2="-10"
			y2="-8"
			stroke="#c98e54"
			stroke-width="3.6"
			stroke-linecap="round"
		/>
		<circle cx="-18" cy="-22" r="3" fill="#fff5d4" stroke="#4a2e1a" stroke-width="1.8" />
		<circle cx="18" cy="-22" r="3" fill="#fff5d4" stroke="#4a2e1a" stroke-width="1.8" />
		<rect
			x="-19"
			y="-8"
			width="38"
			height="26"
			rx="4"
			fill="#e85d5d"
			stroke="#591c1c"
			stroke-width="2.8"
		/>
		<path
			d="M-18 -2 L-9 16 L0 -2 L9 16 L18 -2"
			fill="none"
			stroke="#ffd166"
			stroke-width="2.6"
			stroke-linejoin="round"
		/>
		<ellipse cx="0" cy="-8" rx="19" ry="5.5" fill="#fffaf0" stroke="#591c1c" stroke-width="2.6" />
	{:else}
		<!-- Piano keyboard -->
		<rect
			x="-24"
			y="-14"
			width="48"
			height="28"
			rx="4"
			fill="#ffffff"
			stroke="#1f252b"
			stroke-width="2.8"
		/>
		<line x1="-16" y1="-14" x2="-16" y2="14" stroke="#1f252b" stroke-width="2" />
		<line x1="-8" y1="-14" x2="-8" y2="14" stroke="#1f252b" stroke-width="2" />
		<line x1="0" y1="-14" x2="0" y2="14" stroke="#1f252b" stroke-width="2" />
		<line x1="8" y1="-14" x2="8" y2="14" stroke="#1f252b" stroke-width="2" />
		<line x1="16" y1="-14" x2="16" y2="14" stroke="#1f252b" stroke-width="2" />
		<rect x="-18.5" y="-14" width="5" height="17" rx="1" fill="#23292e" />
		<rect x="-10.5" y="-14" width="5" height="17" rx="1" fill="#23292e" />
		<rect x="5.5" y="-14" width="5" height="17" rx="1" fill="#23292e" />
		<rect x="13.5" y="-14" width="5" height="17" rx="1" fill="#23292e" />
	{/if}
{:else if category === 'art'}
	{#if variant === 0}
		<!-- Wooden paint palette -->
		<path
			d="M-21 2 C-22 -14 -8 -21 6 -19 C20 -17 24 -5 21 5 C19 11 10 9 10 15 C10 21 0 22 -8 19 C-18 16 -21 10 -21 2 Z"
			fill="#e6b88a"
			stroke="#6b3e14"
			stroke-width="2.8"
		/>
		<circle cx="10" cy="4" r="4" fill="#fffaf4" stroke="#6b3e14" stroke-width="2" />
		<circle cx="-10" cy="-7" r="4" fill="#ef476f" />
		<circle cx="2" cy="-11" r="4" fill="#ffd166" />
		<circle cx="12" cy="-6" r="3.6" fill="#06d6a0" />
		<circle cx="-10" cy="6" r="4" fill="#118ab2" />
	{:else if variant === 1}
		<!-- Craft scissors -->
		<line
			x1="-8"
			y1="6"
			x2="12"
			y2="-21"
			stroke="#6e7d8a"
			stroke-width="5.5"
			stroke-linecap="round"
		/>
		<line
			x1="8"
			y1="6"
			x2="-12"
			y2="-21"
			stroke="#9aa8b5"
			stroke-width="5.5"
			stroke-linecap="round"
		/>
		<circle cx="0" cy="-4" r="3" fill="#3a424a" />
		<circle cx="-11" cy="12" r="8" fill="none" stroke="#e04c96" stroke-width="5" />
		<circle cx="11" cy="12" r="8" fill="none" stroke="#e04c96" stroke-width="5" />
	{:else if variant === 2}
		<!-- Classic yellow pencil -->
		<g transform="rotate(38)">
			<rect
				x="-5.5"
				y="-12"
				width="11"
				height="27"
				fill="#ffd23f"
				stroke="#5e4309"
				stroke-width="2.6"
			/>
			<line x1="-1.5" y1="-12" x2="-1.5" y2="15" stroke="#e0a800" stroke-width="2" />
			<rect
				x="-5.5"
				y="-17"
				width="11"
				height="5"
				fill="#cfd8e0"
				stroke="#4a5560"
				stroke-width="2.2"
			/>
			<rect
				x="-5.5"
				y="-23"
				width="11"
				height="7"
				rx="2.5"
				fill="#ff8fab"
				stroke="#6e2938"
				stroke-width="2.4"
			/>
			<polygon
				points="-5.5,15 5.5,15 0,25"
				fill="#f0cfa0"
				stroke="#5e4309"
				stroke-width="2.4"
				stroke-linejoin="round"
			/>
			<polygon points="-2.2,21 2.2,21 0,25" fill="#2d3138" />
		</g>
	{:else}
		<!-- Paintbrush with pink paint tip -->
		<g transform="rotate(38)">
			<path
				d="M-3.5 -24 L3.5 -24 L5 4 L-5 4 Z"
				fill="#c9854d"
				stroke="#543014"
				stroke-width="2.6"
				stroke-linejoin="round"
			/>
			<rect
				x="-5.5"
				y="4"
				width="11"
				height="6"
				fill="#cfd8e0"
				stroke="#4a5560"
				stroke-width="2.4"
			/>
			<path
				d="M-6 10 L6 10 C8 17 5 22 0 25 C-5 22 -8 17 -6 10 Z"
				fill="#e04c96"
				stroke="#5e173c"
				stroke-width="2.6"
				stroke-linejoin="round"
			/>
			<path d="M-4.5 10 L4.5 10 L5 15 L-5 15 Z" fill="#f2d2a9" />
		</g>
	{/if}
{:else if category === 'sports'}
	{#if variant === 0}
		<!-- Classic football (soccer ball) -->
		<circle cx="0" cy="0" r="21" fill="#ffffff" stroke="#1f252b" stroke-width="2.8" />
		<polygon points="0,-8 8,-2 5,7 -5,7 -8,-2" fill="#23292e" />
		<line x1="0" y1="-8" x2="0" y2="-20" stroke="#23292e" stroke-width="2.4" />
		<line x1="8" y1="-2" x2="19" y2="-7" stroke="#23292e" stroke-width="2.4" />
		<line x1="5" y1="7" x2="13" y2="17" stroke="#23292e" stroke-width="2.4" />
		<line x1="-5" y1="7" x2="-13" y2="17" stroke="#23292e" stroke-width="2.4" />
		<line x1="-8" y1="-2" x2="-19" y2="-7" stroke="#23292e" stroke-width="2.4" />
		<polygon points="-5,-20 5,-20 0,-15" fill="#23292e" />
		<polygon points="18,-10 21,-1 15,-4" fill="#23292e" />
		<polygon points="-18,-10 -21,-1 -15,-4" fill="#23292e" />
	{:else if variant === 1}
		<!-- Basketball -->
		<circle cx="0" cy="0" r="21" fill="#f07824" stroke="#5e2a08" stroke-width="2.8" />
		<line x1="-21" y1="0" x2="21" y2="0" stroke="#3a1c08" stroke-width="2.4" />
		<line x1="0" y1="-21" x2="0" y2="21" stroke="#3a1c08" stroke-width="2.4" />
		<path d="M-15 -14 Q-4 0 -15 14" fill="none" stroke="#3a1c08" stroke-width="2.4" />
		<path d="M15 -14 Q4 0 15 14" fill="none" stroke="#3a1c08" stroke-width="2.4" />
	{:else if variant === 2}
		<!-- Tennis racket -->
		<g transform="rotate(35)">
			<ellipse cx="0" cy="-9" rx="13" ry="16" fill="#fffdf5" stroke="#cf3f3f" stroke-width="4" />
			<line x1="-7" y1="-22" x2="-7" y2="4" stroke="#99a8b5" stroke-width="1.6" />
			<line x1="0" y1="-24" x2="0" y2="6" stroke="#99a8b5" stroke-width="1.6" />
			<line x1="7" y1="-22" x2="7" y2="4" stroke="#99a8b5" stroke-width="1.6" />
			<line x1="-11" y1="-15" x2="11" y2="-15" stroke="#99a8b5" stroke-width="1.6" />
			<line x1="-12" y1="-9" x2="12" y2="-9" stroke="#99a8b5" stroke-width="1.6" />
			<line x1="-11" y1="-3" x2="11" y2="-3" stroke="#99a8b5" stroke-width="1.6" />
			<ellipse cx="0" cy="-9" rx="13" ry="16" fill="none" stroke="#661c1c" stroke-width="2.4" />
			<rect
				x="-3"
				y="7"
				width="6"
				height="18"
				rx="2.5"
				fill="#2d3740"
				stroke="#181e24"
				stroke-width="2.2"
			/>
		</g>
	{:else}
		<!-- Baseball bat & ball -->
		<g transform="rotate(40)">
			<path
				d="M-3 22 L-2 2 L-6 -20 C-6 -24 6 -24 6 -20 L2 2 L3 22 Z"
				fill="#d99a5b"
				stroke="#593514"
				stroke-width="2.6"
				stroke-linejoin="round"
			/>
			<rect x="-4" y="19" width="8" height="4" rx="2" fill="#4a2e1a" />
		</g>
		<circle cx="11" cy="10" r="9.5" fill="#fffaf0" stroke="#593514" stroke-width="2.4" />
		<path
			d="M6 4 Q10 10 6 16"
			fill="none"
			stroke="#d93829"
			stroke-width="2"
			stroke-dasharray="2.5 2"
		/>
		<path
			d="M16 4 Q12 10 16 16"
			fill="none"
			stroke="#d93829"
			stroke-width="2"
			stroke-dasharray="2.5 2"
		/>
	{/if}
{:else}
	{#if variant === 0}
		<!-- Toothbrush with toothpaste -->
		<g transform="rotate(-35)">
			<rect
				x="-4"
				y="-22"
				width="8"
				height="46"
				rx="4"
				fill="#9b62d6"
				stroke="#3f1e66"
				stroke-width="2.8"
			/>
			<rect
				x="4"
				y="-20"
				width="9"
				height="15"
				rx="2"
				fill="#ffffff"
				stroke="#3f1e66"
				stroke-width="2.2"
			/>
			<line x1="7" y1="-15" x2="12" y2="-15" stroke="#c39cf2" stroke-width="2" />
			<line x1="7" y1="-10" x2="12" y2="-10" stroke="#c39cf2" stroke-width="2" />
			<path
				d="M12 -19 C17 -19 18 -13 14 -10 C18 -8 15 -4 11 -6"
				fill="#4ecdc4"
				stroke="#184d49"
				stroke-width="2"
				stroke-linecap="round"
			/>
		</g>
	{:else if variant === 1}
		<!-- Comb -->
		<rect
			x="-22"
			y="-12"
			width="44"
			height="10"
			rx="4"
			fill="#a879e3"
			stroke="#3f1e66"
			stroke-width="2.8"
		/>
		{#each [-17, -10, -3, 4, 11, 17] as x (x)}
			<line
				x1={x}
				y1="-2"
				x2={x}
				y2="14"
				stroke="#3f1e66"
				stroke-width="4"
				stroke-linecap="round"
			/>
			<line
				x1={x}
				y1="-2"
				x2={x}
				y2="13"
				stroke="#d1b3f7"
				stroke-width="1.8"
				stroke-linecap="round"
			/>
		{/each}
	{:else if variant === 2}
		<!-- Bar of soap with bubbles -->
		<rect
			x="-21"
			y="-11"
			width="38"
			height="26"
			rx="12"
			fill="#f7a8c4"
			stroke="#6e2948"
			stroke-width="2.8"
			transform="rotate(-10)"
		/>
		<ellipse
			cx="-2"
			cy="2"
			rx="11"
			ry="6"
			fill="#ffd6e6"
			stroke="#b85c82"
			stroke-width="2"
			transform="rotate(-10)"
		/>
		<circle cx="16" cy="-14" r="5" fill="#d9f4ff" stroke="#3b7a99" stroke-width="2" />
		<circle cx="8" cy="-20" r="3" fill="#d9f4ff" stroke="#3b7a99" stroke-width="1.8" />
		<circle cx="21" cy="-6" r="2.6" fill="#d9f4ff" stroke="#3b7a99" stroke-width="1.6" />
	{:else}
		<!-- Toilet roll -->
		<rect
			x="-15"
			y="-16"
			width="28"
			height="30"
			rx="4"
			fill="#ffffff"
			stroke="#4a4f57"
			stroke-width="2.8"
		/>
		<path
			d="M13 -16 L21 -12 L21 20 L13 20 Z"
			fill="#f0f4f8"
			stroke="#4a4f57"
			stroke-width="2.6"
			stroke-linejoin="round"
		/>
		<line
			x1="14"
			y1="6"
			x2="20"
			y2="6"
			stroke="#b0b8c4"
			stroke-width="1.8"
			stroke-dasharray="2 2"
		/>
		<ellipse cx="-1" cy="-16" rx="14" ry="5" fill="#f7f9fc" stroke="#4a4f57" stroke-width="2.6" />
		<ellipse
			cx="-1"
			cy="-16"
			rx="5.5"
			ry="2.2"
			fill="#b8997a"
			stroke="#4a4f57"
			stroke-width="1.8"
		/>
	{/if}
{/if}
