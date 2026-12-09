<script lang="ts">
	import Uncoil from '#lib/uncoil/Uncoil.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Uncoil · Games</title></svelte:head>

<Uncoil best={data.best} signedIn={!!data.player} />
