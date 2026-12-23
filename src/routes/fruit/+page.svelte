<script lang="ts">
	import FruitDrop from '#lib/fruit/FruitDrop.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Fruit Drop · Games</title></svelte:head>

<FruitDrop best={data.best} signedIn={!!data.player} />
