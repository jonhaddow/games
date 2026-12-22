<script lang="ts">
	import { ROOM_H, ROOM_W, type RoomTheme } from './tidy.ts';

	let { theme }: { theme: RoomTheme } = $props();
</script>

<!-- Illustrated panoramic room backdrop (860 × 500) -->
<g class="room-backdrop" pointer-events="none">
	{#if theme === 'bedroom'}
		<!-- Warm dusty rose wall & honey oak floor -->
		<rect x="0" y="0" width={ROOM_W} height="285" fill="#f7e3d9" />
		<rect x="0" y="285" width={ROOM_W} height="16" fill="#fff4ed" />
		<rect x="0" y="301" width={ROOM_W} height={ROOM_H - 301} fill="#d9b18a" />
		<!-- Floorboards -->
		{#each [336, 372, 412, 456] as y (y)}
			<line x1="0" y1={y} x2={ROOM_W} y2={y} stroke="#c1956c" stroke-width="2" opacity="0.6" />
		{/each}
		<!-- Sunlit window -->
		<g transform="translate(86, 44)">
			<rect
				x="0"
				y="0"
				width="150"
				height="165"
				rx="8"
				fill="#bce6f5"
				stroke="#fffaf5"
				stroke-width="10"
			/>
			<path d="M0 105 Q50 85 150 112 L150 165 L0 165 Z" fill="#a8d8a2" opacity="0.65" />
			<circle cx="112" cy="44" r="18" fill="#fff3b0" opacity="0.9" />
			<line x1="75" y1="0" x2="75" y2="165" stroke="#fffaf5" stroke-width="7" />
			<line x1="0" y1="84" x2="150" y2="84" stroke="#fffaf5" stroke-width="7" />
			<!-- Curtains -->
			<path d="M-16 -6 Q22 65 -6 178 L18 178 Q38 80 18 -6 Z" fill="#f09a9d" opacity="0.88" />
			<path d="M166 -6 Q128 65 156 178 L132 178 Q112 80 132 -6 Z" fill="#f09a9d" opacity="0.88" />
			<!-- Window sill -->
			<rect
				x="-12"
				y="164"
				width="174"
				height="14"
				rx="5"
				fill="#fffaf4"
				stroke="#d9b9a6"
				stroke-width="2.5"
			/>
		</g>
		<!-- Bed -->
		<g transform="translate(300, 145)">
			<rect x="0" y="0" width="260" height="110" rx="14" fill="#9c6f52" />
			<rect x="16" y="16" width="228" height="84" rx="10" fill="#fffaf4" />
			<rect x="26" y="26" width="96" height="44" rx="14" fill="#f8d4d4" />
			<rect x="136" y="26" width="96" height="44" rx="14" fill="#f8d4d4" />
			<rect x="0" y="88" width="260" height="115" rx="12" fill="#e88a96" />
			<rect x="0" y="88" width="260" height="28" rx="10" fill="#f9f2ec" />
			<rect x="-8" y="192" width="276" height="22" rx="6" fill="#8b5e42" />
		</g>
		<!-- Nightstand & lamp -->
		<g transform="translate(615, 210)">
			<rect x="0" y="45" width="94" height="90" rx="8" fill="#b48361" />
			<rect x="10" y="57" width="74" height="30" rx="4" fill="#c79572" />
			<circle cx="47" cy="72" r="5" fill="#f5d57a" />
			<rect x="10" y="95" width="74" height="30" rx="4" fill="#c79572" />
			<circle cx="47" cy="110" r="5" fill="#f5d57a" />
			<rect x="42" y="15" width="10" height="30" fill="#e6cfa8" />
			<polygon points="22,18 72,18 62,-18 32,-18" fill="#ffe699" />
		</g>
		<!-- Framed poster -->
		<g transform="translate(740, 68)">
			<rect
				x="0"
				y="0"
				width="78"
				height="96"
				rx="4"
				fill="#fffaf4"
				stroke="#b08463"
				stroke-width="5"
			/>
			<circle cx="39" cy="40" r="18" fill="#f4b6c2" />
			<path d="M16 74 Q39 52 62 74 Z" fill="#9bc9a3" />
		</g>
		<!-- Cozy oval rug -->
		<ellipse cx="430" cy="410" rx="295" ry="62" fill="#f8ede3" stroke="#e4a9a9" stroke-width="6" />
		<ellipse
			cx="430"
			cy="410"
			rx="260"
			ry="44"
			fill="none"
			stroke="#f0cbd0"
			stroke-width="3"
			stroke-dasharray="10 8"
		/>
	{:else if theme === 'kitchen'}
		<!-- Sage wall, tiled backsplash, butcher block & warm floor -->
		<rect x="0" y="0" width={ROOM_W} height="225" fill="#dcebe2" />
		<rect x="0" y="225" width={ROOM_W} height="86" fill="#f7fbf8" />
		{#each [246, 268, 290] as y (y)}
			<line x1="0" y1={y} x2={ROOM_W} y2={y} stroke="#cfe0d6" stroke-width="2" />
		{/each}
		{#each [60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660, 720, 780] as x (x)}
			<line x1={x} y1="225" x2={x} y2="311" stroke="#cfe0d6" stroke-width="2" />
		{/each}
		<!-- Lower cabinets -->
		<rect x="0" y="311" width={ROOM_W} height="24" rx="3" fill="#d9a573" />
		<rect x="0" y="335" width={ROOM_W} height={ROOM_H - 335} fill="#5c8a79" />
		{#each [24, 164, 304, 444, 584, 724] as x (x)}
			<rect
				{x}
				y="352"
				width="118"
				height="122"
				rx="8"
				fill="#6d9d8b"
				stroke="#4c7465"
				stroke-width="3"
			/>
			<rect x={x + 48} y="366" width="22" height="7" rx="3" fill="#f2d282" />
		{/each}
		<!-- Wall shelves -->
		<rect x="52" y="102" width="230" height="14" rx="5" fill="#c99362" />
		<rect x="52" y="166" width="230" height="14" rx="5" fill="#c99362" />
		<!-- Window -->
		<g transform="translate(348, 42)">
			<rect
				x="0"
				y="0"
				width="174"
				height="146"
				rx="8"
				fill="#c4e9f5"
				stroke="#ffffff"
				stroke-width="10"
			/>
			<line x1="87" y1="0" x2="87" y2="146" stroke="#ffffff" stroke-width="7" />
			<line x1="0" y1="73" x2="174" y2="73" stroke="#ffffff" stroke-width="7" />
			<!-- Window sill -->
			<rect
				x="-12"
				y="142"
				width="198"
				height="13"
				rx="5"
				fill="#f7fbf8"
				stroke="#c3d4ca"
				stroke-width="2.5"
			/>
		</g>
		<!-- Pegboard & hanging utensils -->
		<g transform="translate(596, 54)">
			<rect
				x="0"
				y="0"
				width="196"
				height="128"
				rx="10"
				fill="#efe2cc"
				stroke="#c9b492"
				stroke-width="4"
			/>
			<rect x="24" y="24" width="148" height="10" rx="5" fill="#b08463" />
			<circle cx="52" cy="70" r="18" fill="#708090" opacity="0.55" />
			<rect x="49" y="34" width="6" height="24" fill="#708090" opacity="0.55" />
			<rect x="100" y="34" width="8" height="58" rx="4" fill="#c99362" opacity="0.7" />
			<rect x="138" y="34" width="8" height="62" rx="4" fill="#d97777" opacity="0.65" />
		</g>
	{:else if theme === 'desk'}
		<!-- Cozy olive study wall & wide oak desk -->
		<rect x="0" y="0" width={ROOM_W} height="290" fill="#e5e8da" />
		<rect x="0" y="290" width={ROOM_W} height="16" fill="#f7f7ef" />
		<rect x="0" y="306" width={ROOM_W} height={ROOM_H - 306} fill="#c8a27a" />
		<!-- Corkboard -->
		<g transform="translate(76, 48)">
			<rect
				x="0"
				y="0"
				width="220"
				height="145"
				rx="8"
				fill="#d4a472"
				stroke="#8f653e"
				stroke-width="10"
			/>
			<rect
				x="24"
				y="22"
				width="52"
				height="50"
				rx="2"
				fill="#fff4a8"
				transform="rotate(-4 50 47)"
			/>
			<rect
				x="98"
				y="28"
				width="56"
				height="44"
				rx="2"
				fill="#ffd9dc"
				transform="rotate(3 126 50)"
			/>
			<rect
				x="148"
				y="68"
				width="50"
				height="54"
				rx="2"
				fill="#d8efff"
				transform="rotate(-3 173 95)"
			/>
			<circle cx="50" cy="28" r="4" fill="#e05a5a" />
			<circle cx="126" cy="34" r="4" fill="#4f8cc9" />
		</g>
		<!-- Bookshelf -->
		<g transform="translate(592, 34)">
			<rect x="0" y="0" width="206" height="240" rx="6" fill="#9e7452" />
			<rect x="14" y="16" width="178" height="60" rx="2" fill="#7c593c" />
			<rect x="14" y="92" width="178" height="60" rx="2" fill="#7c593c" />
			<rect x="14" y="168" width="178" height="56" rx="2" fill="#7c593c" />
			<rect x="26" y="28" width="16" height="48" rx="2" fill="#d97268" />
			<rect x="44" y="34" width="14" height="42" rx="2" fill="#e8ba54" />
			<rect x="60" y="24" width="18" height="52" rx="2" fill="#6395c2" />
			<rect x="128" y="106" width="18" height="46" rx="2" fill="#76b07f" />
			<rect x="148" y="100" width="16" height="52" rx="2" fill="#b382c9" />
			<rect x="166" y="112" width="14" height="40" rx="2" fill="#e8ba54" />
			<rect x="28" y="182" width="15" height="42" rx="2" fill="#6395c2" />
			<rect x="46" y="176" width="17" height="48" rx="2" fill="#d97268" />
		</g>
		<!-- Wide desk surface -->
		<rect x="48" y="274" width="764" height="22" rx="5" fill="#a8774e" />
		<rect x="48" y="296" width="764" height="162" rx="10" fill="#d8b087" opacity="0.92" />
		<rect x="220" y="316" width="420" height="122" rx="12" fill="#6d8f7d" opacity="0.28" />
	{:else if theme === 'living'}
		<!-- Warm butter/cream living room with sofa & coffee table -->
		<rect x="0" y="0" width={ROOM_W} height="288" fill="#f8ecd2" />
		<rect x="0" y="288" width={ROOM_W} height="16" fill="#fffaf0" />
		<rect x="0" y="304" width={ROOM_W} height={ROOM_H - 304} fill="#cfa77d" />
		<!-- Gallery wall frames -->
		<rect
			x="88"
			y="54"
			width="84"
			height="106"
			rx="4"
			fill="#fffdf8"
			stroke="#c08e5a"
			stroke-width="5"
		/>
		<rect x="102" y="68" width="56" height="78" fill="#9bc2b1" />
		<rect
			x="196"
			y="72"
			width="110"
			height="80"
			rx="4"
			fill="#fffdf8"
			stroke="#c08e5a"
			stroke-width="5"
		/>
		<circle cx="251" cy="112" r="24" fill="#eb9f7a" />
		<rect
			x="650"
			y="58"
			width="128"
			height="94"
			rx="4"
			fill="#fffdf8"
			stroke="#c08e5a"
			stroke-width="5"
		/>
		<path d="M664 138 L704 88 L738 122 L764 98 L764 138 Z" fill="#82a3b8" />
		<!-- Cozy sofa -->
		<g transform="translate(205, 168)">
			<rect x="0" y="0" width="450" height="108" rx="22" fill="#5e8c87" />
			<rect x="-18" y="34" width="42" height="114" rx="18" fill="#4f7873" />
			<rect x="426" y="34" width="42" height="114" rx="18" fill="#4f7873" />
			<rect x="20" y="72" width="410" height="76" rx="12" fill="#73a39d" />
			<rect
				x="34"
				y="24"
				width="66"
				height="58"
				rx="14"
				fill="#f3c677"
				transform="rotate(-8 67 53)"
			/>
			<rect
				x="350"
				y="24"
				width="66"
				height="58"
				rx="14"
				fill="#eb8f86"
				transform="rotate(8 383 53)"
			/>
		</g>
		<!-- Left & right side tables -->
		<g transform="translate(64, 286)">
			<rect x="0" y="0" width="96" height="16" rx="6" fill="#a8774e" />
			<rect x="10" y="16" width="12" height="52" rx="3" fill="#8f623d" />
			<rect x="74" y="16" width="12" height="52" rx="3" fill="#8f623d" />
		</g>
		<g transform="translate(700, 286)">
			<rect x="0" y="0" width="96" height="16" rx="6" fill="#a8774e" />
			<rect x="10" y="16" width="12" height="52" rx="3" fill="#8f623d" />
			<rect x="74" y="16" width="12" height="52" rx="3" fill="#8f623d" />
		</g>
		<!-- Woven rug -->
		<rect
			x="108"
			y="352"
			width="644"
			height="118"
			rx="18"
			fill="#f4e6d4"
			stroke="#d99f77"
			stroke-width="5"
		/>
		<rect
			x="132"
			y="370"
			width="596"
			height="82"
			rx="12"
			fill="none"
			stroke="#e4c3a4"
			stroke-width="4"
			stroke-dasharray="14 10"
		/>
	{:else}
		<!-- Playroom: sky blue wall, bunting, wainscoting & polka rug -->
		<rect x="0" y="0" width={ROOM_W} height="220" fill="#d9eef9" />
		<rect x="0" y="220" width={ROOM_W} height="74" fill="#f6f9fb" />
		<rect x="0" y="294" width={ROOM_W} height={ROOM_H - 294} fill="#e2be96" />
		<!-- Bunting flags -->
		<path d="M0 36 Q215 92 430 42 Q645 92 860 36" fill="none" stroke="#9b8b7b" stroke-width="3" />
		{#each [{ x: 75, y: 54, c: '#ef6c7b' }, { x: 165, y: 69, c: '#f2c14e' }, { x: 255, y: 72, c: '#4ea358' }, { x: 345, y: 62, c: '#5572c6' }, { x: 515, y: 62, c: '#ec7c32' }, { x: 605, y: 72, c: '#9b6ad6' }, { x: 695, y: 69, c: '#ef6c7b' }, { x: 785, y: 54, c: '#f2c14e' }] as f (f.x)}
			<polygon
				points={`${f.x - 22},${f.y - 4} ${f.x + 22},${f.y - 4} ${f.x},${f.y + 42}`}
				fill={f.c}
			/>
		{/each}
		<!-- Toy cubby shelves -->
		<g transform="translate(80, 178)">
			<rect
				x="0"
				y="0"
				width="230"
				height="122"
				rx="8"
				fill="#e9c89b"
				stroke="#c39964"
				stroke-width="4"
			/>
			<rect x="16" y="16" width="90" height="40" rx="6" fill="#f29b9b" />
			<rect x="122" y="16" width="92" height="40" rx="6" fill="#f5d27a" />
			<rect x="16" y="68" width="90" height="40" rx="6" fill="#8ad0c7" />
			<rect x="122" y="68" width="92" height="40" rx="6" fill="#b39ddb" />
		</g>
		<!-- Toy chest bench -->
		<g transform="translate(592, 248)">
			<rect
				x="0"
				y="18"
				width="206"
				height="58"
				rx="10"
				fill="#d9a573"
				stroke="#9e7452"
				stroke-width="4"
			/>
			<rect
				x="-8"
				y="6"
				width="222"
				height="22"
				rx="8"
				fill="#85c4e6"
				stroke="#5393b8"
				stroke-width="3"
			/>
			<rect x="86" y="38" width="34" height="10" rx="5" fill="#9e7452" />
		</g>
		<!-- Round play rug -->
		<ellipse cx="470" cy="408" rx="300" ry="68" fill="#fff7e2" stroke="#85c4e6" stroke-width="7" />
		{#each [{ x: 290, y: 396, c: '#f7a5af' }, { x: 400, y: 428, c: '#a2d9a8' }, { x: 540, y: 390, c: '#f9d478' }, { x: 645, y: 422, c: '#b8a3e6' }] as dot (dot.x)}
			<circle cx={dot.x} cy={dot.y} r="14" fill={dot.c} opacity="0.65" />
		{/each}
	{/if}
</g>
