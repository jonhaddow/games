<script lang="ts">
	import { ROOM_H, ROOM_W, type RoomTheme } from './tidy.ts';

	let { theme }: { theme: RoomTheme } = $props();
</script>

<!-- Cozy high-angle 3/4 room backdrops (720 × 560): narrow top wall strip, 80% floor & furniture -->
<g class="room-backdrop" pointer-events="none">
	{#if theme === 'bedroom'}
		<!-- Top wall strip & baseboard -->
		<rect x="0" y="0" width={ROOM_W} height="98" fill="#f7e3d9" />
		<rect x="0" y="98" width={ROOM_W} height="12" fill="#fff4ed" />
		<!-- Warm honey oak floor filling the room -->
		<rect x="0" y="110" width={ROOM_W} height={ROOM_H - 110} fill="#d9b18a" />
		{#each [155, 200, 245, 290, 335, 380, 425, 470, 515] as y (y)}
			<line x1="0" y1={y} x2={ROOM_W} y2={y} stroke="#c1956c" stroke-width="2" opacity="0.55" />
		{/each}
		<!-- Sunlit window & curtains in top-left wall -->
		<g transform="translate(56, 12)">
			<rect
				x="0"
				y="0"
				width="120"
				height="78"
				rx="6"
				fill="#bce6f5"
				stroke="#fffaf5"
				stroke-width="7"
			/>
			<circle cx="90" cy="24" r="12" fill="#fff3b0" />
			<path d="M0 54 Q40 42 120 58 L120 78 L0 78 Z" fill="#a8d8a2" opacity="0.7" />
			<line x1="60" y1="0" x2="60" y2="78" stroke="#fffaf5" stroke-width="5" />
			<line x1="0" y1="40" x2="120" y2="40" stroke="#fffaf5" stroke-width="5" />
			<path d="M-12 -4 Q14 34 -4 86 L14 86 Q28 40 14 -4 Z" fill="#f09a9d" opacity="0.9" />
			<path d="M132 -4 Q106 34 124 86 L106 86 Q92 40 106 -4 Z" fill="#f09a9d" opacity="0.9" />
		</g>
		<!-- Framed wall art top-right -->
		<g transform="translate(568, 16)">
			<rect
				x="0"
				y="0"
				width="66"
				height="68"
				rx="4"
				fill="#fffaf4"
				stroke="#b08463"
				stroke-width="4"
			/>
			<circle cx="33" cy="28" r="14" fill="#f4b6c2" />
			<path d="M12 56 Q33 38 54 56 Z" fill="#9bc9a3" />
		</g>
		<!-- High-angle dresser (left) -->
		<g transform="translate(36, 128)">
			<rect
				x="0"
				y="0"
				width="128"
				height="72"
				rx="10"
				fill="#c79572"
				stroke="#8b5e42"
				stroke-width="4"
			/>
			<rect x="10" y="10" width="108" height="22" rx="4" fill="#d9aa89" />
			<rect x="10" y="38" width="108" height="24" rx="4" fill="#d9aa89" />
		</g>
		<!-- High-angle cozy bed (center-top) -->
		<g transform="translate(212, 82)">
			<rect x="0" y="0" width="296" height="44" rx="12" fill="#8b5e42" />
			<rect
				x="12"
				y="22"
				width="272"
				height="194"
				rx="12"
				fill="#fffaf4"
				stroke="#8b5e42"
				stroke-width="4"
			/>
			<rect
				x="26"
				y="32"
				width="112"
				height="48"
				rx="14"
				fill="#f8d4d4"
				stroke="#e2a8ad"
				stroke-width="2.5"
			/>
			<rect
				x="158"
				y="32"
				width="112"
				height="48"
				rx="14"
				fill="#f8d4d4"
				stroke="#e2a8ad"
				stroke-width="2.5"
			/>
			<rect x="12" y="88" width="272" height="128" rx="10" fill="#e88a96" />
			<rect x="12" y="88" width="272" height="28" rx="6" fill="#f9f2ec" />
			<rect x="4" y="206" width="288" height="18" rx="6" fill="#8b5e42" />
		</g>
		<!-- Nightstand (right) -->
		<g transform="translate(548, 122)">
			<rect
				x="0"
				y="0"
				width="110"
				height="86"
				rx="10"
				fill="#b48361"
				stroke="#8b5e42"
				stroke-width="4"
			/>
			<rect x="12" y="12" width="86" height="62" rx="6" fill="#c79572" />
			<circle cx="55" cy="43" r="14" fill="#ffe699" stroke="#d4aa4c" stroke-width="3" />
		</g>
		<!-- Large cozy oval rug filling the lower bedroom -->
		<ellipse cx="360" cy="408" rx="288" ry="118" fill="#f8ede3" stroke="#e4a9a9" stroke-width="7" />
		<ellipse
			cx="360"
			cy="408"
			rx="246"
			ry="92"
			fill="none"
			stroke="#f0cbd0"
			stroke-width="4"
			stroke-dasharray="12 10"
		/>
	{:else if theme === 'kitchen'}
		<!-- Top backsplash & wall strip -->
		<rect x="0" y="0" width={ROOM_W} height="106" fill="#dcebe2" />
		<rect x="0" y="64" width={ROOM_W} height="44" fill="#f7fbf8" />
		{#each [80, 96] as y (y)}
			<line x1="0" y1={y} x2={ROOM_W} y2={y} stroke="#cfe0d6" stroke-width="2" />
		{/each}
		{#each [60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660] as x (x)}
			<line x1={x} y1="64" x2={x} y2="108" stroke="#cfe0d6" stroke-width="2" />
		{/each}
		<!-- Sunlit kitchen window -->
		<g transform="translate(268, 10)">
			<rect
				x="0"
				y="0"
				width="184"
				height="72"
				rx="6"
				fill="#c4e9f5"
				stroke="#ffffff"
				stroke-width="7"
			/>
			<line x1="92" y1="0" x2="92" y2="72" stroke="#ffffff" stroke-width="5" />
			<line x1="0" y1="36" x2="184" y2="36" stroke="#ffffff" stroke-width="5" />
		</g>
		<!-- Warm checkered tile kitchen floor -->
		<rect x="0" y="108" width={ROOM_W} height={ROOM_H - 108} fill="#f2e4cc" />
		{#each [152, 206, 260, 314, 368, 422, 476, 530] as y (y)}
			<line x1="0" y1={y} x2={ROOM_W} y2={y} stroke="#dec9a9" stroke-width="2" />
		{/each}
		{#each [64, 128, 192, 256, 320, 384, 448, 512, 576, 640] as x (x)}
			<line x1={x} y1="108" x2={x} y2={ROOM_H} stroke="#dec9a9" stroke-width="2" />
		{/each}
		<!-- Wrap-around butcher block counter & cabinets -->
		<rect
			x="0"
			y="106"
			width={ROOM_W}
			height="76"
			fill="#d9a573"
			stroke="#9e6d42"
			stroke-width="4"
		/>
		<!-- Sink (left) -->
		<rect
			x="64"
			y="118"
			width="96"
			height="50"
			rx="10"
			fill="#b8d0d4"
			stroke="#6f8c91"
			stroke-width="4"
		/>
		<circle cx="112" cy="143" r="6" fill="#6f8c91" />
		<!-- Stove (right) -->
		<rect
			x="520"
			y="114"
			width="136"
			height="62"
			rx="8"
			fill="#f7f9fa"
			stroke="#7d8a91"
			stroke-width="4"
		/>
		{#each [{ x: 554, y: 132 }, { x: 622, y: 132 }, { x: 554, y: 158 }, { x: 622, y: 158 }] as b (`${b.x}-${b.y}`)}
			<circle cx={b.x} cy={b.y} r="10" fill="#464f54" />
		{/each}
		<!-- Front cabinet face -->
		<rect x="0" y="182" width={ROOM_W} height="34" fill="#5c8a79" />
		<!-- Round wooden dining table & chairs in center -->
		<g transform="translate(360, 344)">
			<rect
				x="-148"
				y="-26"
				width="54"
				height="54"
				rx="10"
				fill="#73a38c"
				stroke="#466e5b"
				stroke-width="4"
			/>
			<rect
				x="94"
				y="-26"
				width="54"
				height="54"
				rx="10"
				fill="#73a38c"
				stroke="#466e5b"
				stroke-width="4"
			/>
			<rect
				x="-27"
				y="-128"
				width="54"
				height="46"
				rx="10"
				fill="#73a38c"
				stroke="#466e5b"
				stroke-width="4"
			/>
			<rect
				x="-27"
				y="84"
				width="54"
				height="46"
				rx="10"
				fill="#73a38c"
				stroke="#466e5b"
				stroke-width="4"
			/>
			<ellipse cx="0" cy="0" rx="116" ry="86" fill="#d9a573" stroke="#96653a" stroke-width="6" />
			<ellipse cx="0" cy="0" rx="94" ry="66" fill="none" stroke="#c7915d" stroke-width="3" />
		</g>
	{:else if theme === 'desk'}
		<!-- Cozy olive study top wall strip -->
		<rect x="0" y="0" width={ROOM_W} height="98" fill="#e5e8da" />
		<rect x="0" y="98" width={ROOM_W} height="12" fill="#f7f7ef" />
		<!-- Corkboard & books on top wall -->
		<g transform="translate(52, 12)">
			<rect
				x="0"
				y="0"
				width="166"
				height="74"
				rx="6"
				fill="#d4a472"
				stroke="#8f653e"
				stroke-width="6"
			/>
			<rect
				x="18"
				y="14"
				width="38"
				height="36"
				rx="2"
				fill="#fff4a8"
				transform="rotate(-4 37 32)"
			/>
			<rect
				x="68"
				y="18"
				width="42"
				height="32"
				rx="2"
				fill="#ffd9dc"
				transform="rotate(3 89 34)"
			/>
			<rect
				x="118"
				y="14"
				width="34"
				height="40"
				rx="2"
				fill="#d8efff"
				transform="rotate(-2 135 34)"
			/>
		</g>
		<g transform="translate(490, 12)">
			<rect x="0" y="0" width="176" height="78" rx="6" fill="#9e7452" />
			<rect x="12" y="12" width="152" height="54" rx="2" fill="#7c593c" />
			<rect x="22" y="20" width="16" height="42" rx="2" fill="#d97268" />
			<rect x="40" y="24" width="14" height="38" rx="2" fill="#e8ba54" />
			<rect x="56" y="18" width="18" height="44" rx="2" fill="#6395c2" />
			<rect x="110" y="22" width="16" height="40" rx="2" fill="#76b07f" />
			<rect x="128" y="18" width="18" height="44" rx="2" fill="#b382c9" />
		</g>
		<!-- Warm parquet study floor -->
		<rect x="0" y="110" width={ROOM_W} height={ROOM_H - 110} fill="#c8a27a" />
		{#each [160, 210, 260, 310, 360, 410, 460, 510] as y (y)}
			<line x1="0" y1={y} x2={ROOM_W} y2={y} stroke="#b38c64" stroke-width="2" opacity="0.55" />
		{/each}
		<!-- Huge wide oak desk across upper-middle -->
		<rect
			x="36"
			y="114"
			width="648"
			height="162"
			rx="14"
			fill="#d8b087"
			stroke="#8f623d"
			stroke-width="5"
		/>
		<rect x="176" y="144" width="368" height="106" rx="12" fill="#6d8f7d" opacity="0.34" />
		<!-- Study rug below desk -->
		<rect
			x="64"
			y="318"
			width="592"
			height="202"
			rx="20"
			fill="#efe6d5"
			stroke="#8da693"
			stroke-width="6"
		/>
		<rect
			x="88"
			y="340"
			width="544"
			height="158"
			rx="14"
			fill="none"
			stroke="#b8c9bc"
			stroke-width="4"
			stroke-dasharray="14 10"
		/>
	{:else if theme === 'living'}
		<!-- Warm cream top wall strip with gallery frames -->
		<rect x="0" y="0" width={ROOM_W} height="98" fill="#f8ecd2" />
		<rect x="0" y="98" width={ROOM_W} height="12" fill="#fffaf0" />
		<rect
			x="74"
			y="14"
			width="76"
			height="68"
			rx="4"
			fill="#fffdf8"
			stroke="#c08e5a"
			stroke-width="4"
		/>
		<rect x="86" y="24" width="52" height="48" fill="#9bc2b1" />
		<rect
			x="174"
			y="20"
			width="96"
			height="60"
			rx="4"
			fill="#fffdf8"
			stroke="#c08e5a"
			stroke-width="4"
		/>
		<circle cx="222" cy="50" r="18" fill="#eb9f7a" />
		<rect
			x="530"
			y="16"
			width="112"
			height="66"
			rx="4"
			fill="#fffdf8"
			stroke="#c08e5a"
			stroke-width="4"
		/>
		<path d="M542 72 L572 34 L602 60 L630 38 L630 72 Z" fill="#82a3b8" />
		<!-- Hardwood floor -->
		<rect x="0" y="110" width={ROOM_W} height={ROOM_H - 110} fill="#cfa77d" />
		{#each [160, 210, 260, 310, 360, 410, 460, 510] as y (y)}
			<line x1="0" y1={y} x2={ROOM_W} y2={y} stroke="#b88f65" stroke-width="2" opacity="0.5" />
		{/each}
		<!-- Side tables -->
		<rect
			x="34"
			y="138"
			width="96"
			height="92"
			rx="12"
			fill="#a8774e"
			stroke="#754f2f"
			stroke-width="4"
		/>
		<rect
			x="590"
			y="138"
			width="96"
			height="92"
			rx="12"
			fill="#a8774e"
			stroke="#754f2f"
			stroke-width="4"
		/>
		<!-- Wide plush sofa (high-angle) -->
		<g transform="translate(148, 108)">
			<rect x="0" y="0" width="424" height="44" rx="16" fill="#4f7873" />
			<rect x="-14" y="20" width="38" height="122" rx="14" fill="#4f7873" />
			<rect x="400" y="20" width="38" height="122" rx="14" fill="#4f7873" />
			<rect x="20" y="34" width="384" height="108" rx="12" fill="#73a39d" />
			<rect
				x="36"
				y="22"
				width="58"
				height="48"
				rx="12"
				fill="#f3c677"
				transform="rotate(-8 65 46)"
			/>
			<rect
				x="330"
				y="22"
				width="58"
				height="48"
				rx="12"
				fill="#eb8f86"
				transform="rotate(8 359 46)"
			/>
		</g>
		<!-- Big woven rug & coffee table -->
		<rect
			x="64"
			y="294"
			width="592"
			height="236"
			rx="22"
			fill="#f4e6d4"
			stroke="#d99f77"
			stroke-width="6"
		/>
		<rect
			x="88"
			y="316"
			width="544"
			height="192"
			rx="14"
			fill="none"
			stroke="#e4c3a4"
			stroke-width="4"
			stroke-dasharray="14 10"
		/>
		<rect
			x="220"
			y="344"
			width="280"
			height="132"
			rx="18"
			fill="#c79568"
			stroke="#8c5f38"
			stroke-width="5"
		/>
	{:else}
		<!-- Playroom top wall strip & bunting -->
		<rect x="0" y="0" width={ROOM_W} height="98" fill="#d9eef9" />
		<rect x="0" y="98" width={ROOM_W} height="12" fill="#f6f9fb" />
		<path d="M0 18 Q180 62 360 22 Q540 62 720 18" fill="none" stroke="#9b8b7b" stroke-width="3" />
		{#each [{ x: 64, y: 32, c: '#ef6c7b' }, { x: 146, y: 44, c: '#f2c14e' }, { x: 228, y: 42, c: '#4ea358' }, { x: 310, y: 32, c: '#5572c6' }, { x: 410, y: 32, c: '#ec7c32' }, { x: 492, y: 42, c: '#9b6ad6' }, { x: 574, y: 44, c: '#ef6c7b' }, { x: 656, y: 32, c: '#f2c14e' }] as f (f.x)}
			<polygon
				points={`${f.x - 18},${f.y - 2} ${f.x + 18},${f.y - 2} ${f.x},${f.y + 32}`}
				fill={f.c}
			/>
		{/each}
		<!-- Warm wood playroom floor -->
		<rect x="0" y="110" width={ROOM_W} height={ROOM_H - 110} fill="#e2be96" />
		{#each [160, 210, 260, 310, 360, 410, 460, 510] as y (y)}
			<line x1="0" y1={y} x2={ROOM_W} y2={y} stroke="#cca57c" stroke-width="2" opacity="0.55" />
		{/each}
		<!-- Toy cubbies (top-left) -->
		<g transform="translate(46, 118)">
			<rect
				x="0"
				y="0"
				width="236"
				height="94"
				rx="10"
				fill="#e9c89b"
				stroke="#c39964"
				stroke-width="4"
			/>
			<rect x="14" y="14" width="96" height="30" rx="6" fill="#f29b9b" />
			<rect x="124" y="14" width="98" height="30" rx="6" fill="#f5d27a" />
			<rect x="14" y="52" width="96" height="30" rx="6" fill="#8ad0c7" />
			<rect x="124" y="52" width="98" height="30" rx="6" fill="#b39ddb" />
		</g>
		<!-- Toy chest bench (top-right) -->
		<g transform="translate(454, 124)">
			<rect
				x="0"
				y="0"
				width="220"
				height="84"
				rx="12"
				fill="#85c4e6"
				stroke="#5393b8"
				stroke-width="4"
			/>
			<rect x="16" y="14" width="188" height="56" rx="8" fill="#a8d8f0" />
		</g>
		<!-- Giant round polka play mat -->
		<ellipse cx="360" cy="390" rx="284" ry="136" fill="#fff7e2" stroke="#85c4e6" stroke-width="8" />
		{#each [{ x: 185, y: 365, c: '#f7a5af' }, { x: 290, y: 445, c: '#a2d9a8' }, { x: 430, y: 345, c: '#f9d478' }, { x: 525, y: 425, c: '#b8a3e6' }, { x: 355, y: 390, c: '#9cd4f0' }] as dot (`${dot.x}-${dot.y}`)}
			<circle cx={dot.x} cy={dot.y} r="22" fill={dot.c} opacity="0.6" />
		{/each}
	{/if}
</g>
